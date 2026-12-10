<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Services\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CmsController extends Controller
{
    public function getSection(string $key): JsonResponse
    {
        $row = DB::table('cms_contents')->where('section_key', $key)->first();
        $data = $row ? json_decode($row->payload, true) : null;
        if (is_array($data) && isset($data['payload']) && is_array($data['payload'])) {
            $data = $data['payload'];
        }

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    public function updateSection(Request $request, string $key): JsonResponse
    {
        $payload = $request->has('payload') && is_array($request->input('payload'))
            ? $request->input('payload')
            : $request->all();
        DB::table('cms_contents')->updateOrInsert(
            ['section_key' => $key],
            ['payload' => json_encode($payload), 'updated_at' => now(), 'created_at' => now()]
        );

        ActivityLogger::log($request->user(), "Memperbarui konten {$key}", 'Website CMS', $key, $request);

        return response()->json([
            'success' => true,
            'message' => 'Konten berhasil diperbarui.',
            'data' => $payload,
        ]);
    }

    public function listServices(): JsonResponse
    {
        $items = DB::table('services')->orderBy('sort_order')->get()->map(function ($s) {
            $s->features = json_decode($s->features ?? '[]', true);
            $s->is_featured = (bool) $s->is_featured;
            return $s;
        });

        return response()->json(['success' => true, 'data' => $items]);
    }

    public function storeService(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'description' => ['required', 'string'],
            'icon_name' => ['nullable', 'string'],
            'features' => ['nullable', 'array'],
            'sort_order' => ['nullable', 'integer'],
            'is_featured' => ['nullable', 'boolean'],
            'status' => ['nullable', 'in:published,draft'],
        ]);

        $id = DB::table('services')->insertGetId([
            'name' => $data['name'],
            'slug' => Str::slug($data['name']).'-'.Str::random(4),
            'description' => $data['description'],
            'icon_name' => $data['icon_name'] ?? 'Sparkles',
            'features' => json_encode($data['features'] ?? []),
            'sort_order' => $data['sort_order'] ?? 1,
            'is_featured' => $data['is_featured'] ?? false,
            'status' => $data['status'] ?? 'published',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request->user(), "Menambah layanan {$data['name']}", 'Layanan', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Layanan berhasil ditambahkan.', 'data' => DB::table('services')->find($id)], 201);
    }

    public function updateService(Request $request, int $id): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'description' => ['required', 'string'],
            'icon_name' => ['nullable', 'string'],
            'features' => ['nullable', 'array'],
            'sort_order' => ['nullable', 'integer'],
            'is_featured' => ['nullable', 'boolean'],
            'status' => ['nullable', 'in:published,draft'],
        ]);

        DB::table('services')->where('id', $id)->update([
            'name' => $data['name'],
            'description' => $data['description'],
            'icon_name' => $data['icon_name'] ?? 'Sparkles',
            'features' => json_encode($data['features'] ?? []),
            'sort_order' => $data['sort_order'] ?? 1,
            'is_featured' => $data['is_featured'] ?? false,
            'status' => $data['status'] ?? 'published',
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request->user(), "Memperbarui layanan {$data['name']}", 'Layanan', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Layanan berhasil diperbarui.', 'data' => DB::table('services')->find($id)]);
    }

    public function deleteService(Request $request, int $id): JsonResponse
    {
        DB::table('services')->where('id', $id)->delete();
        ActivityLogger::log($request->user(), "Menghapus layanan #{$id}", 'Layanan', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Layanan berhasil dihapus.']);
    }

    public function listPackages(): JsonResponse
    {
        $packages = DB::table('packages')->orderBy('sort_order')->get();
        $features = DB::table('package_features')->orderBy('sort_order')->get()->groupBy('package_id');

        $data = $packages->map(function ($pkg) use ($features) {
            $pkg->is_popular = (bool) $pkg->is_popular;
            $pkg->is_active = (bool) $pkg->is_active;
            $pkg->features = ($features[$pkg->id] ?? collect())->values();
            return $pkg;
        });

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function storePackage(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'slug' => ['nullable', 'string', 'max:160'],
            'description' => ['required', 'string'],
            'price' => ['required', 'integer', 'min:0'],
            'discounted_price' => ['nullable', 'integer', 'min:0'],
            'category' => ['nullable', 'string'],
            'accent_color' => ['nullable', 'string'],
            'is_popular' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
            'features' => ['nullable', 'array'],
        ]);

        $pkgId = DB::transaction(function () use ($data) {
            $slug = $data['slug'] ? Str::slug($data['slug']) : Str::slug($data['name']).'-'.Str::random(4);
            $id = DB::table('packages')->insertGetId([
                'name' => $data['name'],
                'slug' => $slug,
                'description' => $data['description'],
                'price' => $data['price'],
                'discounted_price' => $data['discounted_price'] ?? null,
                'discount_percentage' => (! empty($data['discounted_price']) && $data['price'] > 0)
                    ? (int) round((($data['price'] - $data['discounted_price']) / $data['price']) * 100)
                    : null,
                'category' => $data['category'] ?? 'Wedding',
                'accent_color' => $data['accent_color'] ?? '#F48FB1',
                'is_popular' => $data['is_popular'] ?? false,
                'is_active' => $data['is_active'] ?? true,
                'sort_order' => $data['sort_order'] ?? 1,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            foreach (($data['features'] ?? []) as $i => $feat) {
                $label = is_array($feat) ? ($feat['label'] ?? '') : (string) $feat;
                if (! $label) continue;
                DB::table('package_features')->insert([
                    'package_id' => $id,
                    'key' => "feature_{$i}",
                    'label' => $label,
                    'sort_order' => $i + 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            return $id;
        });

        ActivityLogger::log($request->user(), "Menambah paket {$data['name']}", 'Paket & Harga', (string) $pkgId, $request);

        return response()->json(['success' => true, 'message' => 'Paket berhasil ditambahkan.', 'data' => ['id' => $pkgId]], 201);
    }

    public function updatePackage(Request $request, int $id): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'description' => ['required', 'string'],
            'price' => ['required', 'integer', 'min:0'],
            'discounted_price' => ['nullable', 'integer', 'min:0'],
            'is_popular' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
            'features' => ['nullable', 'array'],
        ]);

        DB::transaction(function () use ($id, $data) {
            DB::table('packages')->where('id', $id)->update([
                'name' => $data['name'],
                'description' => $data['description'],
                'price' => $data['price'],
                'discounted_price' => $data['discounted_price'] ?? null,
                'discount_percentage' => (! empty($data['discounted_price']) && $data['price'] > 0)
                    ? (int) round((($data['price'] - $data['discounted_price']) / $data['price']) * 100)
                    : null,
                'is_popular' => $data['is_popular'] ?? false,
                'is_active' => $data['is_active'] ?? true,
                'sort_order' => $data['sort_order'] ?? 1,
                'updated_at' => now(),
            ]);

            if (array_key_exists('features', $data)) {
                DB::table('package_features')->where('package_id', $id)->delete();
                foreach ($data['features'] as $i => $feat) {
                    $label = is_array($feat) ? ($feat['label'] ?? '') : (string) $feat;
                    if (! $label) continue;
                    DB::table('package_features')->insert([
                        'package_id' => $id,
                        'key' => "feature_{$i}",
                        'label' => $label,
                        'sort_order' => $i + 1,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        });

        ActivityLogger::log($request->user(), "Memperbarui paket {$data['name']}", 'Paket & Harga', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Paket berhasil diperbarui.']);
    }

    public function deletePackage(Request $request, int $id): JsonResponse
    {
        DB::table('packages')->where('id', $id)->delete();
        ActivityLogger::log($request->user(), "Menghapus paket #{$id}", 'Paket & Harga', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Paket berhasil dihapus.']);
    }

    public function listPortfolios(): JsonResponse
    {
        return response()->json(['success' => true, 'data' => DB::table('portfolios')->orderBy('sort_order')->get()]);
    }

    public function storePortfolio(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'category' => ['required', 'string', 'max:100'],
            'thumbnail_url' => ['required', 'string'],
            'description' => ['nullable', 'string'],
            'preview_url' => ['nullable', 'string'],
            'status' => ['nullable', 'in:published,draft'],
        ]);

        $id = DB::table('portfolios')->insertGetId([
            ...$data,
            'status' => $data['status'] ?? 'published',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request->user(), "Menambah portfolio {$data['title']}", 'Portfolio', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Portfolio berhasil disimpan.', 'data' => DB::table('portfolios')->find($id)], 201);
    }

    public function updatePortfolio(Request $request, int $id): JsonResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'category' => ['required', 'string', 'max:100'],
            'thumbnail_url' => ['required', 'string'],
            'description' => ['nullable', 'string'],
            'preview_url' => ['nullable', 'string'],
            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
            'status' => ['nullable', 'in:published,draft'],
        ]);

        DB::table('portfolios')->where('id', $id)->update([
            ...$data,
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request->user(), "Memperbarui portfolio {$data['title']}", 'Portfolio', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Portfolio berhasil diperbarui.', 'data' => DB::table('portfolios')->find($id)]);
    }

    public function deletePortfolio(Request $request, int $id): JsonResponse
    {
        DB::table('portfolios')->where('id', $id)->delete();
        ActivityLogger::log($request->user(), "Menghapus portfolio #{$id}", 'Portfolio', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Portfolio berhasil dihapus.']);
    }

    public function listTestimonials(): JsonResponse
    {
        return response()->json(['success' => true, 'data' => DB::table('testimonials')->orderBy('sort_order')->get()]);
    }

    public function storeTestimonial(Request $request): JsonResponse
    {
        $data = $request->validate([
            'customer_name' => ['required', 'string', 'max:160'],
            'event_label' => ['nullable', 'string'],
            'quote' => ['required', 'string'],
            'rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'is_published' => ['nullable', 'boolean'],
        ]);

        $id = DB::table('testimonials')->insertGetId([
            ...$data,
            'rating' => $data['rating'] ?? 5,
            'is_published' => $data['is_published'] ?? true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['success' => true, 'message' => 'Testimoni berhasil disimpan.', 'data' => DB::table('testimonials')->find($id)], 201);
    }

    public function updateTestimonial(Request $request, int $id): JsonResponse
    {
        $data = $request->validate([
            'customer_name' => ['required', 'string', 'max:160'],
            'event_label' => ['nullable', 'string'],
            'quote' => ['required', 'string'],
            'rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'date_label' => ['nullable', 'string'],
            'is_published' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        DB::table('testimonials')->where('id', $id)->update([
            ...$data,
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request->user(), "Memperbarui testimoni {$data['customer_name']}", 'Testimoni', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Testimoni berhasil diperbarui.', 'data' => DB::table('testimonials')->find($id)]);
    }

    public function deleteTestimonial(Request $request, int $id): JsonResponse
    {
        DB::table('testimonials')->where('id', $id)->delete();
        ActivityLogger::log($request->user(), "Menghapus testimoni #{$id}", 'Testimoni', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'Testimoni berhasil dihapus.']);
    }

    public function listFaqs(): JsonResponse
    {
        return response()->json(['success' => true, 'data' => DB::table('faqs')->orderBy('sort_order')->get()]);
    }

    public function storeFaq(Request $request): JsonResponse
    {
        $data = $request->validate([
            'question' => ['required', 'string', 'max:255'],
            'answer' => ['required', 'string'],
            'category' => ['nullable', 'string'],
            'is_published' => ['nullable', 'boolean'],
        ]);

        $id = DB::table('faqs')->insertGetId([
            ...$data,
            'category' => $data['category'] ?? 'Umum',
            'is_published' => $data['is_published'] ?? true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['success' => true, 'message' => 'FAQ berhasil disimpan.', 'data' => DB::table('faqs')->find($id)], 201);
    }

    public function updateFaq(Request $request, int $id): JsonResponse
    {
        $data = $request->validate([
            'question' => ['required', 'string', 'max:255'],
            'answer' => ['required', 'string'],
            'category' => ['nullable', 'string'],
            'is_published' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        DB::table('faqs')->where('id', $id)->update([
            ...$data,
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request->user(), "Memperbarui FAQ #{$id}", 'FAQ', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'FAQ berhasil diperbarui.', 'data' => DB::table('faqs')->find($id)]);
    }

    public function deleteFaq(Request $request, int $id): JsonResponse
    {
        DB::table('faqs')->where('id', $id)->delete();
        ActivityLogger::log($request->user(), "Menghapus FAQ #{$id}", 'FAQ', (string) $id, $request);

        return response()->json(['success' => true, 'message' => 'FAQ berhasil dihapus.']);
    }

    public function uploadPublicAsset(Request $request): JsonResponse
    {
        $request->validate([
            'file' => ['required', 'file', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $path = $request->file('file')->store('cms-assets', 'public');

        return response()->json([
            'success' => true,
            'message' => 'File berhasil diunggah.',
            'data' => [
                'path' => $path,
                'url' => asset("storage/{$path}"),
            ],
        ]);
    }
}
