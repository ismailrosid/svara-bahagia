<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Services\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class InvitationAdminController extends Controller
{
    public function categories(): JsonResponse
    {
        $counts = DB::table('invitation_templates')
            ->select('category', DB::raw('COUNT(*) as total'))
            ->groupBy('category')
            ->pluck('total', 'category');

        $categories = DB::table('invitation_categories')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($cat) use ($counts) {
                return [
                    'id' => $cat->id,
                    'name' => $cat->name,
                    'slug' => $cat->slug,
                    'description' => $cat->description,
                    'icon' => $cat->icon,
                    'thumbnail' => $cat->thumbnail,
                    'sort_order' => (int) $cat->sort_order,
                    'is_active' => (bool) $cat->is_active,
                    'template_count' => (int) ($counts[$cat->name] ?? 0),
                ];
            });

        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }

    public function storeCategory(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:invitation_categories,slug'],
            'description' => ['nullable', 'string'],
            'icon' => ['nullable', 'string', 'max:100'],
            'thumbnail' => ['nullable', 'string', 'max:500'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $slug = $validated['slug'] ?: Str::slug($validated['name']);
        if (DB::table('invitation_categories')->where('slug', $slug)->exists()) {
            $slug .= '-' . Str::random(4);
        }

        $id = DB::table('invitation_categories')->insertGetId([
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'icon' => $validated['icon'] ?? 'Sparkles',
            'thumbnail' => $validated['thumbnail'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 1,
            'is_active' => $validated['is_active'] ?? true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request, 'Menambah kategori undangan: ' . $validated['name'], 'Kategori Undangan', (string) $id);

        return response()->json([
            'success' => true,
            'message' => 'Kategori undangan berhasil ditambahkan.',
            'data' => DB::table('invitation_categories')->where('id', $id)->first(),
        ], 201);
    }

    public function updateCategory(Request $request, int $id): JsonResponse
    {
        $existing = DB::table('invitation_categories')->where('id', $id)->first();
        if (!$existing) {
            return response()->json(['success' => false, 'message' => 'Kategori tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:invitation_categories,slug,' . $id],
            'description' => ['nullable', 'string'],
            'icon' => ['nullable', 'string', 'max:100'],
            'thumbnail' => ['nullable', 'string', 'max:500'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        DB::table('invitation_categories')->where('id', $id)->update([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?? $existing->slug,
            'description' => $validated['description'] ?? $existing->description,
            'icon' => $validated['icon'] ?? $existing->icon,
            'thumbnail' => $validated['thumbnail'] ?? $existing->thumbnail,
            'sort_order' => $validated['sort_order'] ?? $existing->sort_order,
            'is_active' => $validated['is_active'] ?? $existing->is_active,
            'updated_at' => now(),
        ]);

        if ($existing->name !== $validated['name']) {
            DB::table('invitation_templates')
                ->where('category', $existing->name)
                ->update(['category' => $validated['name'], 'updated_at' => now()]);
        }

        ActivityLogger::log($request, 'Mengubah kategori undangan: ' . $validated['name'], 'Kategori Undangan', (string) $id);

        return response()->json([
            'success' => true,
            'message' => 'Kategori undangan berhasil diperbarui.',
            'data' => DB::table('invitation_categories')->where('id', $id)->first(),
        ]);
    }

    public function destroyCategory(Request $request, int $id): JsonResponse
    {
        $existing = DB::table('invitation_categories')->where('id', $id)->first();
        if (!$existing) {
            return response()->json(['success' => false, 'message' => 'Kategori tidak ditemukan.'], 404);
        }

        $usedCount = DB::table('invitation_templates')->where('category', $existing->name)->count();
        if ($usedCount > 0) {
            return response()->json([
                'success' => false,
                'message' => "Kategori tidak dapat dihapus karena masih digunakan oleh {$usedCount} template.",
            ], 422);
        }

        DB::table('invitation_categories')->where('id', $id)->delete();
        ActivityLogger::log($request, 'Menghapus kategori undangan: ' . $existing->name, 'Kategori Undangan', (string) $id);

        return response()->json(['success' => true, 'message' => 'Kategori undangan berhasil dihapus.']);
    }

    public function templates(): JsonResponse
    {
        $templates = DB::table('invitation_templates')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($tpl) {
                return [
                    'id' => $tpl->id,
                    'name' => $tpl->name,
                    'slug' => $tpl->slug,
                    'category' => $tpl->category,
                    'thumbnail' => $tpl->thumbnail,
                    'preview_url' => $tpl->preview_url,
                    'description' => $tpl->description,
                    'tier' => $tpl->tier,
                    'badge' => $tpl->badge,
                    'is_featured' => (bool) $tpl->is_featured,
                    'sort_order' => (int) $tpl->sort_order,
                    'status' => $tpl->status,
                ];
            });

        return response()->json(['success' => true, 'data' => $templates]);
    }

    public function storeTemplate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:invitation_templates,slug'],
            'category' => ['required', 'string', 'max:100'],
            'thumbnail' => ['nullable', 'string', 'max:500'],
            'preview_url' => ['required', 'string', 'max:500'],
            'description' => ['nullable', 'string'],
            'tier' => ['required', 'in:free,premium'],
            'badge' => ['nullable', 'string', 'max:50'],
            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
            'status' => ['required', 'in:published,draft'],
        ]);

        $slug = $validated['slug'] ?: Str::slug($validated['name']);
        if (DB::table('invitation_templates')->where('slug', $slug)->exists()) {
            $slug .= '-' . Str::random(4);
        }

        $id = DB::table('invitation_templates')->insertGetId([
            'name' => $validated['name'],
            'slug' => $slug,
            'category' => $validated['category'],
            'thumbnail' => $validated['thumbnail'] ?? null,
            'preview_url' => $validated['preview_url'],
            'description' => $validated['description'] ?? null,
            'tier' => $validated['tier'],
            'badge' => $validated['badge'] ?? ($validated['tier'] === 'premium' ? 'Premium' : 'Free'),
            'is_featured' => $validated['is_featured'] ?? false,
            'sort_order' => $validated['sort_order'] ?? 1,
            'status' => $validated['status'],
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request, 'Menambah template undangan: ' . $validated['name'], 'Template Undangan', (string) $id);

        return response()->json([
            'success' => true,
            'message' => 'Template undangan berhasil ditambahkan.',
            'data' => DB::table('invitation_templates')->where('id', $id)->first(),
        ], 201);
    }

    public function updateTemplate(Request $request, int $id): JsonResponse
    {
        $existing = DB::table('invitation_templates')->where('id', $id)->first();
        if (!$existing) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:invitation_templates,slug,' . $id],
            'category' => ['required', 'string', 'max:100'],
            'thumbnail' => ['nullable', 'string', 'max:500'],
            'preview_url' => ['required', 'string', 'max:500'],
            'description' => ['nullable', 'string'],
            'tier' => ['required', 'in:free,premium'],
            'badge' => ['nullable', 'string', 'max:50'],
            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
            'status' => ['required', 'in:published,draft'],
        ]);

        DB::table('invitation_templates')->where('id', $id)->update([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?? $existing->slug,
            'category' => $validated['category'],
            'thumbnail' => $validated['thumbnail'] ?? $existing->thumbnail,
            'preview_url' => $validated['preview_url'],
            'description' => $validated['description'] ?? $existing->description,
            'tier' => $validated['tier'],
            'badge' => $validated['badge'] ?? ($validated['tier'] === 'premium' ? 'Premium' : 'Free'),
            'is_featured' => $validated['is_featured'] ?? $existing->is_featured,
            'sort_order' => $validated['sort_order'] ?? $existing->sort_order,
            'status' => $validated['status'],
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request, 'Mengubah template undangan: ' . $validated['name'], 'Template Undangan', (string) $id);

        return response()->json([
            'success' => true,
            'message' => 'Template undangan berhasil diperbarui.',
            'data' => DB::table('invitation_templates')->where('id', $id)->first(),
        ]);
    }

    public function destroyTemplate(Request $request, int $id): JsonResponse
    {
        $existing = DB::table('invitation_templates')->where('id', $id)->first();
        if (!$existing) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        DB::table('invitation_templates')->where('id', $id)->delete();
        ActivityLogger::log($request, 'Menghapus template undangan: ' . $existing->name, 'Template Undangan', (string) $id);

        return response()->json(['success' => true, 'message' => 'Template undangan berhasil dihapus.']);
    }

    public function invitations(): JsonResponse
    {
        $invitations = DB::table('customer_invitations')
            ->orderByDesc('created_at')
            ->get();

        return response()->json(['success' => true, 'data' => $invitations]);
    }
}
