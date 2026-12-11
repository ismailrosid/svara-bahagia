<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PublicApiController extends Controller
{
    public function bootstrap(): JsonResponse
    {
        $services = DB::table('services')
            ->where('status', 'published')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($s) {
                $s->features = $s->features ? json_decode($s->features, true) : [];
                $s->is_featured = (bool) $s->is_featured;
                return $s;
            });

        $portfolios = DB::table('portfolios')
            ->where('status', 'published')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($item) {
                $item->is_featured = (bool) $item->is_featured;
                return $item;
            });

        $testimonials = DB::table('testimonials')
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $assetsByTemplate = DB::table('template_assets')
            ->orderByDesc('is_primary')
            ->orderBy('created_at')
            ->orderBy('id')
            ->get()
            ->groupBy('template_id');

        $templates = DB::table('invitation_templates')
            ->whereNull('deleted_at')
            ->where('status', 'published')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($tpl) use ($assetsByTemplate) {
                $tplAssets = $assetsByTemplate->get($tpl->id, collect());
                $fallbackPath = $tplAssets->first()?->file_path;
                $effectivePath = !empty($tpl->catalogue_thumbnail_path)
                    ? $tpl->catalogue_thumbnail_path
                    : $fallbackPath;

                $catalogueUrl = !empty($effectivePath)
                    ? url('/api/public/media/' . ltrim($effectivePath, '/'))
                    : $tpl->thumbnail;

                $galleryUrls = $tplAssets
                    ->map(fn ($a) => url('/api/public/media/' . ltrim($a->file_path, '/')))
                    ->values()
                    ->all();

                if ($catalogueUrl && !in_array($catalogueUrl, $galleryUrls, true)) {
                    array_unshift($galleryUrls, $catalogueUrl);
                }

                $tpl->is_featured = (bool) $tpl->is_featured;
                $tpl->catalogue_thumbnail_url = $catalogueUrl;
                $tpl->thumbnail = $catalogueUrl;
                $tpl->gallery_urls = $galleryUrls;
                $tpl->template_type = $tpl->template_type ?: ($tpl->tier ?: 'free');
                $tpl->price = (int) ($tpl->price ?? 0);
                return $tpl;
            });

        return response()->json([
            'success' => true,
            'data' => [
                'homepage' => $this->getCmsPayload('homepage'),
                'about' => $this->getCmsPayload('about'),
                'contact_footer' => $this->getCmsPayload('contact_footer'),
                'settings' => $this->getCmsPayload('website_settings'),
                'services' => $services,
                'portfolios' => $portfolios,
                'testimonials' => $testimonials,
                'templates' => $templates,
            ],
        ]);
    }

    public function homepage(): JsonResponse
    {
        $homepage = $this->getCmsPayload('homepage');
        $settings = $this->getCmsPayload('website_settings');

        return response()->json([
            'success' => true,
            'data' => [
                'homepage' => $homepage,
                'settings' => $settings,
            ],
        ]);
    }

    public function about(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->getCmsPayload('about'),
        ]);
    }

    public function contact(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->getCmsPayload('contact_footer'),
        ]);
    }

    public function footer(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'contact_footer' => $this->getCmsPayload('contact_footer'),
                'settings' => $this->getCmsPayload('website_settings'),
            ],
        ]);
    }

    public function services(): JsonResponse
    {
        $services = DB::table('services')
            ->where('status', 'published')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($s) {
                $s->features = $s->features ? json_decode($s->features, true) : [];
                $s->is_featured = (bool) $s->is_featured;
                return $s;
            });

        return response()->json(['success' => true, 'data' => $services]);
    }

    public function packages(): JsonResponse
    {
        $packages = DB::table('packages')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($pkg) {
                $features = DB::table('package_features')
                    ->where('package_id', $pkg->id)
                    ->orderBy('sort_order')
                    ->get()
                    ->map(fn ($f) => [
                        'id' => (string) $f->id,
                        'key' => $f->key,
                        'label' => $f->label,
                        'description' => $f->description,
                        'is_highlighted' => (bool) $f->is_highlighted,
                    ])
                    ->values()
                    ->all();

                return [
                    'id' => (string) $pkg->id,
                    'name' => $pkg->name,
                    'slug' => $pkg->slug,
                    'description' => $pkg->description,
                    'price' => (int) $pkg->price,
                    'discounted_price' => $pkg->discounted_price !== null ? (int) $pkg->discounted_price : null,
                    'discount_percentage' => $pkg->discount_percentage !== null ? (int) $pkg->discount_percentage : null,
                    'thumbnail' => $pkg->thumbnail,
                    'category' => $pkg->category,
                    'accent_color' => $pkg->accent_color,
                    'features' => $features,
                    'is_popular' => (bool) $pkg->is_popular,
                    'is_active' => (bool) $pkg->is_active,
                    'sort_order' => (int) $pkg->sort_order,
                    'created_at' => $pkg->created_at,
                    'updated_at' => $pkg->updated_at,
                ];
            });

        return response()->json(['success' => true, 'data' => $packages]);
    }

    public function packageBySlug(string $slug): JsonResponse
    {
        $pkg = DB::table('packages')->where('slug', $slug)->where('is_active', true)->first();
        if (!$pkg) {
            return response()->json(['success' => false, 'message' => 'Paket tidak ditemukan.'], 404);
        }

        $features = DB::table('package_features')
            ->where('package_id', $pkg->id)
            ->orderBy('sort_order')
            ->get()
            ->map(fn ($f) => [
                'id' => (string) $f->id,
                'key' => $f->key,
                'label' => $f->label,
                'description' => $f->description,
                'is_highlighted' => (bool) $f->is_highlighted,
            ])
            ->values()
            ->all();

        return response()->json([
            'success' => true,
            'data' => [
                'id' => (string) $pkg->id,
                'name' => $pkg->name,
                'slug' => $pkg->slug,
                'description' => $pkg->description,
                'price' => (int) $pkg->price,
                'discounted_price' => $pkg->discounted_price !== null ? (int) $pkg->discounted_price : null,
                'discount_percentage' => $pkg->discount_percentage !== null ? (int) $pkg->discount_percentage : null,
                'thumbnail' => $pkg->thumbnail,
                'category' => $pkg->category,
                'accent_color' => $pkg->accent_color,
                'features' => $features,
                'is_popular' => (bool) $pkg->is_popular,
                'is_active' => (bool) $pkg->is_active,
                'sort_order' => (int) $pkg->sort_order,
            ],
        ]);
    }

    public function invitationCategories(): JsonResponse
    {
        $categories = DB::table('invitation_categories')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($cat) {
                $cat->is_active = (bool) $cat->is_active;
                return $cat;
            });

        return response()->json(['success' => true, 'data' => $categories]);
    }

    public function invitationTemplates(Request $request): JsonResponse
    {
        $query = DB::table('invitation_templates')
            ->whereNull('deleted_at')
            ->where('status', 'published');

        if ($request->filled('category') && $request->string('category') !== 'All') {
            $query->where('category', $request->string('category'));
        }
        if ($request->filled('template_type')) {
            $query->where('template_type', $request->string('template_type'));
        }
        if ($request->filled('featured')) {
            $query->where('is_featured', filter_var($request->input('featured'), FILTER_VALIDATE_BOOLEAN));
        }
        if ($request->filled('search')) {
            $term = '%' . $request->string('search') . '%';
            $query->where(function ($q) use ($term) {
                $q->where('name', 'like', $term)->orWhere('description', 'like', $term);
            });
        }

        $templates = $query
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($tpl) {
                $catalogueUrl = !empty($tpl->catalogue_thumbnail_path)
                    ? url('/api/public/media/' . ltrim($tpl->catalogue_thumbnail_path, '/'))
                    : $tpl->thumbnail;
                $tpl->is_featured = (bool) $tpl->is_featured;
                $tpl->catalogue_thumbnail_url = $catalogueUrl;
                $tpl->thumbnail = $catalogueUrl;
                $tpl->template_type = $tpl->template_type ?: ($tpl->tier ?: 'free');
                $tpl->price = (int) ($tpl->price ?? 0);
                return $tpl;
            });

        return response()->json(['success' => true, 'data' => $templates]);
    }

    public function portfolio(): JsonResponse
    {
        $items = DB::table('portfolios')
            ->where('status', 'published')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($item) {
                $item->is_featured = (bool) $item->is_featured;
                return $item;
            });

        return response()->json(['success' => true, 'data' => $items]);
    }

    public function testimonials(): JsonResponse
    {
        $items = DB::table('testimonials')
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return response()->json(['success' => true, 'data' => $items]);
    }

    public function faqs(): JsonResponse
    {
        $items = DB::table('faqs')
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return response()->json(['success' => true, 'data' => $items]);
    }

    public function paymentMethods(): JsonResponse
    {
        $methods = DB::table('payment_methods')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function ($m) {
                $m->instructions = $m->instructions ? json_decode($m->instructions, true) : [];
                $m->is_active = (bool) $m->is_active;
                return $m;
            });

        return response()->json(['success' => true, 'data' => $methods]);
    }

    public function createOrder(Request $request): JsonResponse
    {
        $categoryName = $request->input('event_category_name')
            ?? $request->input('event.event_category_name');
        if (!$categoryName && $request->filled('event.event_category_id')) {
            $cat = DB::table('invitation_categories')
                ->where('id', $request->input('event.event_category_id'))
                ->first();
            $categoryName = $cat?->name;
        }

        $normalized = [
            'package_id' => $request->input('package_id') ?? $request->input('package_slug'),
            'payment_method_code' => $request->input('payment_method_code'),
            'template_name' => $request->input('template_name')
                ?? $request->input('event.preferred_design')
                ?? 'Mulyo',
            'customer_name' => $request->input('customer_name') ?? $request->input('customer.full_name'),
            'customer_email' => $request->input('customer_email') ?? $request->input('customer.email'),
            'customer_whatsapp' => $request->input('customer_whatsapp') ?? $request->input('customer.whatsapp'),
            'event_category_name' => $categoryName,
            'event_name' => $request->input('event_name') ?? $request->input('event.event_name'),
            'event_date' => $request->input('event_date') ?? $request->input('event.event_date'),
            'event_location' => $request->input('event_location') ?? $request->input('event.event_location'),
            'notes' => $request->input('notes') ?? $request->input('event.notes'),
        ];

        $validated = validator($normalized, [
            'package_id' => ['required'],
            'payment_method_code' => ['nullable', 'string', 'max:100'],
            'template_name' => ['nullable', 'string', 'max:255'],
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_email' => ['required', 'email', 'max:255'],
            'customer_whatsapp' => ['required', 'string', 'max:50'],
            'event_category_name' => ['required', 'string', 'max:100'],
            'event_name' => ['required', 'string', 'max:255'],
            'event_date' => ['required', 'string', 'max:100'],
            'event_location' => ['required', 'string', 'max:255'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ], [
            'required' => 'Kolom :attribute wajib diisi.',
            'email' => 'Format :attribute tidak valid.',
        ])->validate();

        // Always lookup package & compute pricing on the backend
        $pkg = DB::table('packages')
            ->where('is_active', true)
            ->where(function ($q) use ($validated) {
                $q->where('id', $validated['package_id'])
                    ->orWhere('slug', (string) $validated['package_id']);
            })
            ->first();

        if (!$pkg) {
            return response()->json(['success' => false, 'message' => 'Paket yang dipilih tidak tersedia.'], 422);
        }

        $method = null;
        if (!empty($validated['payment_method_code'])) {
            $method = DB::table('payment_methods')
                ->whereRaw('LOWER(code) = ?', [strtolower($validated['payment_method_code'])])
                ->where('is_active', true)
                ->first();
        }

        $originalPrice = (int) $pkg->price;
        $sellingPrice = $pkg->discounted_price !== null ? (int) $pkg->discounted_price : $originalPrice;
        $discountAmount = max(0, $originalPrice - $sellingPrice);
        $adminFee = $method ? (int) $method->admin_fee : 0;
        $totalAmount = $sellingPrice + $adminFee;

        $orderNumber = 'SB-' . date('Y') . '-' . strtoupper(Str::random(6));
        $history = [[
            'status' => 'waiting_payment',
            'actor' => 'System',
            'note' => 'Pesanan dibuat oleh pelanggan',
            'at' => now()->toIso8601String(),
        ]];

        $orderId = DB::table('orders')->insertGetId([
            'order_number' => $orderNumber,
            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'],
            'customer_whatsapp' => $validated['customer_whatsapp'],
            'event_category_name' => $validated['event_category_name'],
            'event_name' => $validated['event_name'],
            'event_date' => $validated['event_date'],
            'event_location' => $validated['event_location'],
            'notes' => $validated['notes'] ?? null,
            'package_id' => $pkg->id,
            'package_name_snapshot' => $pkg->name,
            'template_name' => $validated['template_name'] ?? 'Mulyo',
            'original_price' => $originalPrice,
            'discount_amount' => $discountAmount,
            'total_amount' => $totalAmount,
            'payment_method_code' => $method?->code,
            'payment_method_name' => $method?->name,
            'order_status' => 'waiting_payment',
            'payment_status' => 'unpaid',
            'status_history' => json_encode($history),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('admin_notifications')->insert([
            'title' => 'Pesanan Baru Masuk',
            'description' => "{$orderNumber} dari {$validated['customer_name']} ({$pkg->name})",
            'type' => 'order',
            'is_read' => false,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Pesanan berhasil dibuat.',
            'data' => DB::table('orders')->where('id', $orderId)->first(),
        ], 201);
    }

    public function showOrder(string $orderNumber): JsonResponse
    {
        $order = DB::table('orders')->where('order_number', $orderNumber)->first();
        if (!$order) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak ditemukan.'], 404);
        }

        $latestTransaction = DB::table('transactions')
            ->select('transaction_id', 'method_name', 'amount', 'status', 'rejection_reason', 'uploaded_at', 'verified_at')
            ->where('order_id', $order->id)
            ->orderByDesc('created_at')
            ->first();

        return response()->json([
            'success' => true,
            'data' => [
                'order_number' => $order->order_number,
                'customer_name' => $order->customer_name,
                'event_name' => $order->event_name,
                'package_name_snapshot' => $order->package_name_snapshot,
                'original_price' => (int) $order->original_price,
                'discount_amount' => (int) $order->discount_amount,
                'total_amount' => (int) $order->total_amount,
                'payment_method_code' => $order->payment_method_code,
                'payment_method_name' => $order->payment_method_name,
                'order_status' => $order->order_status,
                'payment_status' => $order->payment_status,
                'latest_transaction' => $latestTransaction,
            ],
        ]);
    }

    public function createPayment(Request $request, string $orderNumber): JsonResponse
    {
        $order = DB::table('orders')->where('order_number', $orderNumber)->first();
        if (!$order) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'payment_method_code' => ['required', 'string', 'max:100'],
        ]);

        $method = DB::table('payment_methods')
            ->whereRaw('LOWER(code) = ?', [strtolower($validated['payment_method_code'])])
            ->where('is_active', true)
            ->first();

        if (!$method) {
            return response()->json(['success' => false, 'message' => 'Metode pembayaran tidak tersedia.'], 422);
        }

        DB::table('orders')->where('id', $order->id)->update([
            'payment_method_code' => $method->code,
            'payment_method_name' => $method->name,
            'updated_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Metode pembayaran berhasil dipilih.',
            'data' => [
                'order_number' => $order->order_number,
                'payment_method_code' => $method->code,
                'payment_method_name' => $method->name,
                'payment_status' => $order->payment_status,
                'amount' => (int) $order->total_amount,
                'account_name' => $method->account_name,
                'account_number' => $method->account_number,
            ],
        ]);
    }

    public function getPaymentStatus(string $orderNumber): JsonResponse
    {
        $order = DB::table('orders')->where('order_number', $orderNumber)->first();
        if (!$order) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak ditemukan.'], 404);
        }

        $latestTransaction = DB::table('transactions')
            ->where('order_id', $order->id)
            ->orderByDesc('created_at')
            ->first();

        return response()->json([
            'success' => true,
            'data' => [
                'order_number' => $order->order_number,
                'transaction_id' => $latestTransaction?->transaction_id,
                'payment_method_code' => $order->payment_method_code,
                'payment_method_name' => $order->payment_method_name,
                'payment_status' => $order->payment_status,
                'order_status' => $order->order_status,
                'amount' => (int) $order->total_amount,
                'rejection_reason' => $latestTransaction?->rejection_reason,
                'verified_at' => $latestTransaction?->verified_at,
            ],
        ]);
    }

    public function uploadProof(Request $request, string $orderNumber): JsonResponse
    {
        $order = DB::table('orders')->where('order_number', $orderNumber)->first();
        if (!$order) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'proof' => ['required_without:proof_file', 'nullable', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:5120'],
            'proof_file' => ['required_without:proof', 'nullable', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:5120'],
            'payment_method_code' => ['nullable', 'string', 'max:100'],
        ]);

        $uploadedFile = $request->file('proof') ?: $request->file('proof_file');
        $method = null;
        if (!empty($validated['payment_method_code'])) {
            $method = DB::table('payment_methods')
                ->where('code', strtoupper($validated['payment_method_code']))
                ->first();
        } elseif ($order->payment_method_code) {
            $method = DB::table('payment_methods')
                ->where('code', $order->payment_method_code)
                ->first();
        }

        $storedPath = Storage::disk('local')->putFile('payment-proofs', $uploadedFile);
        $transactionId = 'TRX-' . strtoupper(Str::random(6));
        $methodName = $method?->name ?? ($order->payment_method_name ?: 'Transfer Manual');
        $methodSnapshot = $method
            ? trim("{$method->name} — {$method->account_number} ({$method->account_name})")
            : $methodName;

        $trxId = DB::table('transactions')->insertGetId([
            'transaction_id' => $transactionId,
            'order_id' => $order->id,
            'order_number' => $order->order_number,
            'customer_name' => $order->customer_name,
            'method_name' => $methodName,
            'method_snapshot' => $methodSnapshot,
            'amount' => $order->total_amount,
            'proof_path' => $storedPath,
            'uploaded_at' => now(),
            'status' => 'pending_verification',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $history = $order->status_history ? json_decode($order->status_history, true) : [];
        $history[] = [
            'status' => 'pending_verification',
            'actor' => $order->customer_name,
            'note' => "Bukti transfer diunggah ({$transactionId})",
            'at' => now()->toIso8601String(),
        ];

        DB::table('orders')->where('id', $order->id)->update([
            'order_status' => 'pending_verification',
            'payment_status' => 'pending_verification',
            'payment_method_code' => $method?->code ?? $order->payment_method_code,
            'payment_method_name' => $methodName,
            'status_history' => json_encode($history),
            'updated_at' => now(),
        ]);

        DB::table('admin_notifications')->insert([
            'title' => 'Bukti Pembayaran Diunggah',
            'description' => "{$order->customer_name} mengunggah bukti untuk {$order->order_number} ({$transactionId}).",
            'type' => 'payment',
            'is_read' => false,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Bukti pembayaran berhasil diunggah dan menunggu verifikasi admin.',
            'data' => [
                'transaction_id' => $transactionId,
                'id' => $trxId,
                'status' => 'pending_verification',
            ],
        ], 201);
    }

    private function getCmsPayload(string $key): array
    {
        $row = DB::table('cms_contents')->where('section_key', $key)->first();
        if (!$row || !$row->payload) {
            return [];
        }

        $data = json_decode($row->payload, true) ?: [];
        if (isset($data['payload']) && is_array($data['payload'])) {
            return $data['payload'];
        }

        return $data;
    }
}
