<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Jobs\CaptureTemplateScreenshotJob;
use App\Models\InvitationTemplate;
use App\Models\TemplateAsset;
use App\Models\TemplateScreenshotJob;
use App\Services\ActivityLogger;
use App\Services\TemplateRegistryWhitelist;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class TemplateStudioController extends Controller
{
    public function registry(): JsonResponse
    {
        $usedKeys = InvitationTemplate::whereNull('deleted_at')
            ->whereNotNull('registry_key')
            ->pluck('registry_key')
            ->values()
            ->all();

        return response()->json([
            'success' => true,
            'data' => TemplateRegistryWhitelist::all(),
            'used_keys' => $usedKeys,
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $query = InvitationTemplate::query()->with(['assets']);

        if ($request->filled('search')) {
            $term = '%' . $request->string('search') . '%';
            $query->where(function ($q) use ($term) {
                $q->where('name', 'like', $term)
                    ->orWhere('slug', 'like', $term)
                    ->orWhere('category', 'like', $term);
            });
        }

        if ($request->filled('category') && $request->string('category') !== 'all') {
            $query->where('category', $request->string('category'));
        }

        if ($request->filled('status') && $request->string('status') !== 'all') {
            $query->where('status', $request->string('status'));
        }

        if ($request->filled('template_type') && $request->string('template_type') !== 'all') {
            $query->where('template_type', $request->string('template_type'));
        }

        $sortBy = $request->string('sort_by', 'sort_order')->toString();
        $allowedSorts = ['sort_order', 'name', 'updated_at', 'last_screenshot_at', 'created_at'];
        if (!in_array($sortBy, $allowedSorts, true)) {
            $sortBy = 'sort_order';
        }
        $sortDir = $request->string('sort_dir', 'asc')->toString() === 'desc' ? 'desc' : 'asc';
        $query->orderBy($sortBy, $sortDir)->orderBy('id');

        $perPage = min(50, max(1, (int) $request->input('per_page', 12)));
        $paginated = $query->paginate($perPage);

        $paginated->getCollection()->transform(function (InvitationTemplate $tpl) {
            return $this->formatTemplate($tpl);
        });

        return response()->json([
            'success' => true,
            'data' => $paginated->items(),
            'meta' => [
                'current_page' => $paginated->currentPage(),
                'last_page' => $paginated->lastPage(),
                'per_page' => $paginated->perPage(),
                'total' => $paginated->total(),
            ],
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $tpl = InvitationTemplate::with(['assets', 'screenshotJobs' => fn ($q) => $q->limit(10)])->find($id);
        if (!$tpl) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $this->formatTemplate($tpl, true),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:invitation_templates,slug'],
            'category' => ['required', 'string', 'max:100'],
            'category_id' => ['nullable', 'integer', 'exists:invitation_categories,id'],
            'registry_key' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:2000'],
            'template_type' => ['required', 'in:free,premium'],
            'price' => ['nullable', 'integer', 'min:0'],
            'badge' => ['nullable', 'string', 'max:50'],
            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
            'status' => ['required', 'in:draft,published,archived'],
        ]);

        if (!TemplateRegistryWhitelist::isValid($validated['registry_key'])) {
            return response()->json([
                'success' => false,
                'message' => 'Template registry key tidak valid atau belum didaftarkan developer.',
            ], 422);
        }

        $slug = !empty($validated['slug']) ? Str::slug($validated['slug']) : Str::slug($validated['name']);
        if (InvitationTemplate::withTrashed()->where('slug', $slug)->exists()) {
            $slug .= '-' . Str::random(4);
        }

        $categoryId = $validated['category_id'] ?? DB::table('invitation_categories')
            ->where('name', $validated['category'])
            ->value('id');

        $tpl = InvitationTemplate::create([
            'category_id' => $categoryId,
            'name' => $validated['name'],
            'slug' => $slug,
            'category' => $validated['category'],
            'registry_key' => $validated['registry_key'],
            'preview_url' => "/template-preview/{$slug}",
            'description' => $validated['description'] ?? null,
            'tier' => $validated['template_type'],
            'template_type' => $validated['template_type'],
            'price' => $validated['price'] ?? 0,
            'badge' => $validated['badge'] ?? ($validated['template_type'] === 'premium' ? 'Premium' : 'Free'),
            'is_featured' => $validated['is_featured'] ?? false,
            'sort_order' => $validated['sort_order'] ?? 1,
            'status' => $validated['status'],
            'published_at' => $validated['status'] === 'published' ? now() : null,
            'created_by' => $request->user()?->id,
            'updated_by' => $request->user()?->id,
        ]);

        ActivityLogger::log($request, "Membuat template studio: {$tpl->name}", 'Template Studio', (string) $tpl->id);

        return response()->json([
            'success' => true,
            'message' => 'Template berhasil dibuat.',
            'data' => $this->formatTemplate($tpl->fresh('assets')),
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        if (!$tpl) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:invitation_templates,slug,' . $id],
            'category' => ['required', 'string', 'max:100'],
            'category_id' => ['nullable', 'integer', 'exists:invitation_categories,id'],
            'registry_key' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:2000'],
            'template_type' => ['required', 'in:free,premium'],
            'price' => ['nullable', 'integer', 'min:0'],
            'badge' => ['nullable', 'string', 'max:50'],
            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
            'status' => ['required', 'in:draft,published,archived'],
        ]);

        if (!TemplateRegistryWhitelist::isValid($validated['registry_key'])) {
            return response()->json([
                'success' => false,
                'message' => 'Template registry key tidak valid.',
            ], 422);
        }

        $slug = !empty($validated['slug']) ? Str::slug($validated['slug']) : $tpl->slug;
        $categoryId = $validated['category_id'] ?? DB::table('invitation_categories')
            ->where('name', $validated['category'])
            ->value('id');

        $tpl->update([
            'category_id' => $categoryId,
            'name' => $validated['name'],
            'slug' => $slug,
            'category' => $validated['category'],
            'registry_key' => $validated['registry_key'],
            'preview_url' => "/template-preview/{$slug}",
            'description' => $validated['description'] ?? $tpl->description,
            'tier' => $validated['template_type'],
            'template_type' => $validated['template_type'],
            'price' => $validated['price'] ?? $tpl->price,
            'badge' => $validated['badge'] ?? $tpl->badge,
            'is_featured' => $validated['is_featured'] ?? $tpl->is_featured,
            'sort_order' => $validated['sort_order'] ?? $tpl->sort_order,
            'status' => $validated['status'],
            'published_at' => $validated['status'] === 'published' ? ($tpl->published_at ?? now()) : $tpl->published_at,
            'updated_by' => $request->user()?->id,
        ]);

        ActivityLogger::log($request, "Memperbarui metadata template: {$tpl->name}", 'Template Studio', (string) $tpl->id);

        return response()->json([
            'success' => true,
            'message' => 'Metadata template berhasil diperbarui.',
            'data' => $this->formatTemplate($tpl->fresh('assets')),
        ]);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        if (!$tpl) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        $usedCount = DB::table('orders')->where('template_name', $tpl->name)->count();
        if ($usedCount > 0) {
            return response()->json([
                'success' => false,
                'message' => "Template tidak dapat dihapus karena tercatat pada {$usedCount} pesanan. Gunakan Archive sebagai gantinya.",
            ], 422);
        }

        $tpl->delete();
        ActivityLogger::log($request, "Menghapus template: {$tpl->name}", 'Template Studio', (string) $id);

        return response()->json(['success' => true, 'message' => 'Template berhasil dihapus.']);
    }

    public function publish(Request $request, int $id): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        if (!$tpl) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        $tpl->update([
            'status' => 'published',
            'published_at' => now(),
            'updated_by' => $request->user()?->id,
        ]);

        ActivityLogger::log($request, "Mempublikasikan template: {$tpl->name}", 'Template Studio', (string) $tpl->id);

        return response()->json([
            'success' => true,
            'message' => 'Template berhasil dipublikasikan ke halaman Koleksi.',
            'data' => $this->formatTemplate($tpl->fresh('assets')),
        ]);
    }

    public function archive(Request $request, int $id): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        if (!$tpl) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        $tpl->update([
            'status' => 'archived',
            'updated_by' => $request->user()?->id,
        ]);

        ActivityLogger::log($request, "Mengarsipkan template: {$tpl->name}", 'Template Studio', (string) $tpl->id);

        return response()->json([
            'success' => true,
            'message' => 'Template berhasil diarsipkan.',
            'data' => $this->formatTemplate($tpl->fresh('assets')),
        ]);
    }

    public function captureScreenshot(Request $request, int $id): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        if (!$tpl) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        if (!TemplateRegistryWhitelist::isValid($tpl->registry_key)) {
            return response()->json([
                'success' => false,
                'message' => 'Template registry key belum valid untuk diambil screenshot.',
            ], 422);
        }

        $validated = $request->validate([
            'viewport' => ['required', 'in:mobile,mobile_large,tablet,desktop'],
            'screenshot_mode' => ['required', 'in:full_page,viewport'],
            'scroll_y' => ['nullable', 'integer', 'min:0', 'max:50000'],
            'open_cover' => ['nullable', 'boolean'],
        ]);

        $activeCount = TemplateScreenshotJob::whereIn('status', ['pending', 'processing'])->count();
        if ($activeCount >= 3) {
            return response()->json([
                'success' => false,
                'message' => 'Antrean screenshot sedang penuh (maks 3 job bersamaan). Coba beberapa detik lagi.',
            ], 429);
        }

        $job = TemplateScreenshotJob::create([
            'template_id' => $tpl->id,
            'requested_by' => $request->user()?->id,
            'viewport' => $validated['viewport'],
            'screenshot_mode' => $validated['screenshot_mode'],
            'status' => 'pending',
        ]);

        CaptureTemplateScreenshotJob::dispatchAfterResponse(
            $job->id,
            (int) ($validated['scroll_y'] ?? 0),
            (bool) ($validated['open_cover'] ?? false)
        );

        ActivityLogger::log($request, "Mengambil screenshot {$tpl->name} ({$validated['viewport']})", 'Template Studio', (string) $tpl->id);

        return response()->json([
            'success' => true,
            'message' => 'Proses screenshot dimulai.',
            'data' => $job,
        ], 202);
    }

    public function screenshotJobStatus(Request $request, int $jobId): JsonResponse
    {
        $job = TemplateScreenshotJob::with('resultAsset')->find($jobId);
        if (!$job) {
            return response()->json(['success' => false, 'message' => 'Screenshot job tidak ditemukan.'], 404);
        }

        $user = $request->user();
        if ($job->requested_by && $user && !$user->isSuperAdmin() && $job->requested_by !== $user->id && !$user->hasPermission('templates.view')) {
            return response()->json(['success' => false, 'message' => 'Akses ke job screenshot ditolak.'], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $job,
        ]);
    }

    public function assets(int $id): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        if (!$tpl) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $tpl->assets()->get(),
        ]);
    }

    public function streamAsset(int $assetId)
    {
        $asset = TemplateAsset::find($assetId);
        if (!$asset || !Storage::disk('public')->exists($asset->file_path)) {
            return response()->json(['success' => false, 'message' => 'Asset tidak ditemukan.'], 404);
        }

        return Storage::disk('public')->response($asset->file_path);
    }

    public function uploadAsset(Request $request, int $id): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        if (!$tpl) {
            return response()->json(['success' => false, 'message' => 'Template tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'file' => ['required', 'file', 'mimes:webp,jpg,jpeg,png', 'max:8192'],
            'asset_type' => ['required', 'in:original_screenshot,edited_screenshot,catalogue_thumbnail'],
            'viewport' => ['nullable', 'string', 'max:40'],
            'is_primary' => ['nullable', 'boolean'],
        ]);

        $folder = $validated['asset_type'] === 'catalogue_thumbnail' ? 'thumbnails' : 'screenshots';
        $prefix = match ($validated['asset_type']) {
            'catalogue_thumbnail' => 'catalogue',
            'edited_screenshot' => 'edited',
            default => 'original',
        };

        $file = $request->file('file');
        $ext = strtolower($file->getClientOriginalExtension() ?: 'webp');
        $filename = "{$prefix}-" . now()->format('YmdHis') . '-' . Str::random(5) . ".{$ext}";
        $relPath = "templates/{$tpl->slug}/{$folder}/{$filename}";

        Storage::disk('public')->putFileAs("templates/{$tpl->slug}/{$folder}", $file, $filename);
        $absPath = Storage::disk('public')->path($relPath);
        $imgInfo = @getimagesize($absPath);

        $hasExistingPrimary = TemplateAsset::where('template_id', $tpl->id)
            ->where('is_primary', true)
            ->exists();

        $isPrimary = $request->has('is_primary')
            ? $request->boolean('is_primary')
            : (!$hasExistingPrimary || $validated['asset_type'] === 'catalogue_thumbnail');

        $asset = DB::transaction(function () use ($tpl, $validated, $relPath, $file, $imgInfo, $isPrimary, $request) {
            if ($isPrimary) {
                TemplateAsset::where('template_id', $tpl->id)
                    ->where('asset_type', $validated['asset_type'])
                    ->update(['is_primary' => false]);
            }

            $created = TemplateAsset::create([
                'template_id' => $tpl->id,
                'asset_type' => $validated['asset_type'],
                'file_path' => $relPath,
                'mime_type' => $file->getMimeType() ?: 'image/webp',
                'file_size' => $file->getSize() ?: 0,
                'width' => (int) ($imgInfo[0] ?? 0),
                'height' => (int) ($imgInfo[1] ?? 0),
                'viewport' => $validated['viewport'] ?? null,
                'is_primary' => $isPrimary,
                'created_by' => $request->user()?->id,
            ]);

            $hasDedicatedThumbnail = TemplateAsset::where('template_id', $tpl->id)
                ->where('asset_type', 'catalogue_thumbnail')
                ->exists();

            if ($isPrimary && ($validated['asset_type'] === 'catalogue_thumbnail' || !$hasDedicatedThumbnail)) {
                $publicUrl = url('/api/public/media/' . ltrim($relPath, '/'));
                $tpl->update([
                    'catalogue_thumbnail_path' => $relPath,
                    'thumbnail' => $publicUrl,
                    'last_screenshot_at' => now(),
                    'updated_by' => $request->user()?->id,
                ]);
            }

            return $created;
        });

        ActivityLogger::log($request, "Menyimpan asset {$validated['asset_type']} untuk {$tpl->name}", 'Template Studio', (string) $asset->id);

        return response()->json([
            'success' => true,
            'message' => 'Asset gambar berhasil disimpan.',
            'data' => $asset,
        ], 201);
    }

    public function setPrimaryAsset(Request $request, int $id, int $assetId): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        $asset = TemplateAsset::where('template_id', $id)->find($assetId);
        if (!$tpl || !$asset) {
            return response()->json(['success' => false, 'message' => 'Template atau asset tidak ditemukan.'], 404);
        }

        DB::transaction(function () use ($tpl, $asset, $request) {
            TemplateAsset::where('template_id', $tpl->id)
                ->update(['is_primary' => false]);

            $asset->update(['is_primary' => true]);

            $publicUrl = url('/api/public/media/' . ltrim($asset->file_path, '/'));
            $tpl->update([
                'catalogue_thumbnail_path' => $asset->file_path,
                'thumbnail' => $publicUrl,
                'updated_by' => $request->user()?->id,
            ]);
        });

        ActivityLogger::log($request, "Menjadikan asset #{$assetId} sebagai thumbnail utama {$tpl->name}", 'Template Studio', (string) $tpl->id);

        return response()->json([
            'success' => true,
            'message' => 'Thumbnail utama berhasil diperbarui.',
            'data' => $this->formatTemplate($tpl->fresh('assets')),
        ]);
    }

    public function deleteAsset(Request $request, int $id, int $assetId): JsonResponse
    {
        $tpl = InvitationTemplate::find($id);
        $asset = TemplateAsset::where('template_id', $id)->find($assetId);
        if (!$tpl || !$asset) {
            return response()->json(['success' => false, 'message' => 'Asset tidak ditemukan.'], 404);
        }

        if ($asset->is_primary || $tpl->catalogue_thumbnail_path === $asset->file_path) {
            return response()->json([
                'success' => false,
                'message' => 'Asset yang sedang aktif sebagai thumbnail utama tidak dapat dihapus.',
            ], 422);
        }

        $stillReferenced = TemplateAsset::where('file_path', $asset->file_path)
            ->where('id', '!=', $asset->id)
            ->exists();

        $path = $asset->file_path;
        $asset->delete();

        if (!$stillReferenced && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }

        ActivityLogger::log($request, "Menghapus asset #{$assetId} dari {$tpl->name}", 'Template Studio', (string) $assetId);

        return response()->json(['success' => true, 'message' => 'Asset berhasil dihapus.']);
    }

    private function formatTemplate(InvitationTemplate $tpl, bool $withJobs = false): array
    {
        $fallbackAsset = $tpl->relationLoaded('assets')
            ? ($tpl->assets->firstWhere('is_primary', true) ?? $tpl->assets->first())
            : null;
        $effectivePath = $tpl->catalogue_thumbnail_path ?: $fallbackAsset?->file_path;
        $catalogueUrl = $effectivePath
            ? url('/api/public/media/' . ltrim($effectivePath, '/'))
            : $tpl->thumbnail;

        $data = [
            'id' => $tpl->id,
            'category_id' => $tpl->category_id,
            'name' => $tpl->name,
            'slug' => $tpl->slug,
            'category' => $tpl->category,
            'registry_key' => $tpl->registry_key,
            'description' => $tpl->description,
            'template_type' => $tpl->template_type ?: ($tpl->tier ?: 'free'),
            'tier' => $tpl->tier ?: 'free',
            'price' => (int) $tpl->price,
            'badge' => $tpl->badge,
            'is_featured' => (bool) $tpl->is_featured,
            'sort_order' => (int) $tpl->sort_order,
            'status' => $tpl->status,
            'preview_url' => $tpl->preview_url,
            'thumbnail' => $catalogueUrl,
            'catalogue_thumbnail_url' => $catalogueUrl,
            'last_screenshot_at' => $tpl->last_screenshot_at?->toIso8601String(),
            'published_at' => $tpl->published_at?->toIso8601String(),
            'updated_at' => $tpl->updated_at?->toIso8601String(),
            'assets' => $tpl->relationLoaded('assets') ? $tpl->assets : [],
        ];

        if ($withJobs && $tpl->relationLoaded('screenshotJobs')) {
            $data['screenshot_jobs'] = $tpl->screenshotJobs;
        }

        return $data;
    }
}
