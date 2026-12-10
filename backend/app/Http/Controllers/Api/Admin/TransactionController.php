<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Services\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class TransactionController extends Controller
{
    public function orders(Request $request): JsonResponse
    {
        $query = DB::table('orders')->orderByDesc('created_at');

        if ($request->filled('order_status')) {
            $query->where('order_status', $request->string('order_status'));
        }
        if ($request->filled('payment_status')) {
            $query->where('payment_status', $request->string('payment_status'));
        }
        if ($request->filled('search')) {
            $term = '%' . $request->string('search') . '%';
            $query->where(function ($q) use ($term) {
                $q->where('order_number', 'like', $term)
                    ->orWhere('customer_name', 'like', $term)
                    ->orWhere('event_name', 'like', $term);
            });
        }

        $orders = $query->get()->map(function ($order) {
            $order->status_history = $order->status_history ? json_decode($order->status_history, true) : [];
            return $order;
        });

        return response()->json(['success' => true, 'data' => $orders]);
    }

    public function showOrder(int $id): JsonResponse
    {
        $order = DB::table('orders')->where('id', $id)->first();
        if (!$order) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak ditemukan.'], 404);
        }

        $order->status_history = $order->status_history ? json_decode($order->status_history, true) : [];
        $transactions = DB::table('transactions')
            ->where('order_id', $order->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'order' => $order,
                'transactions' => $transactions,
            ],
        ]);
    }

    public function updateOrderStatus(Request $request, int $id): JsonResponse
    {
        $order = DB::table('orders')->where('id', $id)->first();
        if (!$order) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'order_status' => ['required', 'in:waiting_payment,pending_verification,paid,processing,completed,cancelled'],
            'internal_notes' => ['nullable', 'string'],
        ]);

        $history = $order->status_history ? json_decode($order->status_history, true) : [];
        $history[] = [
            'status' => $validated['order_status'],
            'actor' => $request->user()->name,
            'note' => $validated['internal_notes'] ?? 'Status pesanan diperbarui oleh admin',
            'at' => now()->toIso8601String(),
        ];

        DB::table('orders')->where('id', $id)->update([
            'order_status' => $validated['order_status'],
            'internal_notes' => $validated['internal_notes'] ?? $order->internal_notes,
            'status_history' => json_encode($history),
            'updated_at' => now(),
        ]);

        ActivityLogger::log(
            $request,
            "Mengubah status pesanan {$order->order_number} menjadi {$validated['order_status']}",
            'Pesanan',
            $order->order_number
        );

        return response()->json([
            'success' => true,
            'message' => 'Status pesanan berhasil diperbarui.',
            'data' => DB::table('orders')->where('id', $id)->first(),
        ]);
    }

    public function paymentMethods(): JsonResponse
    {
        $methods = DB::table('payment_methods')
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

    public function storePaymentMethod(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => ['required', 'string', 'max:100', 'unique:payment_methods,code'],
            'category' => ['required', 'in:bank_transfer,e_wallet,qris'],
            'description' => ['nullable', 'string'],
            'logo' => ['nullable', 'string', 'max:500'],
            'instructions' => ['nullable', 'array'],
            'account_name' => ['nullable', 'string', 'max:255'],
            'account_number' => ['nullable', 'string', 'max:255'],
            'qris_image' => ['nullable', 'string', 'max:500'],
            'admin_fee' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
        ]);

        $id = DB::table('payment_methods')->insertGetId([
            'name' => $validated['name'],
            'code' => strtoupper($validated['code']),
            'category' => $validated['category'],
            'description' => $validated['description'] ?? null,
            'logo' => $validated['logo'] ?? null,
            'instructions' => json_encode($validated['instructions'] ?? []),
            'account_name' => $validated['account_name'] ?? null,
            'account_number' => $validated['account_number'] ?? null,
            'qris_image' => $validated['qris_image'] ?? null,
            'admin_fee' => $validated['admin_fee'] ?? 0,
            'provider' => 'manual',
            'is_active' => $validated['is_active'] ?? true,
            'sort_order' => $validated['sort_order'] ?? 1,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request, 'Menambah metode pembayaran: ' . $validated['name'], 'Metode Pembayaran', (string) $id);

        return response()->json([
            'success' => true,
            'message' => 'Metode pembayaran berhasil ditambahkan.',
            'data' => DB::table('payment_methods')->where('id', $id)->first(),
        ], 201);
    }

    public function updatePaymentMethod(Request $request, int $id): JsonResponse
    {
        $existing = DB::table('payment_methods')->where('id', $id)->first();
        if (!$existing) {
            return response()->json(['success' => false, 'message' => 'Metode pembayaran tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => ['required', 'string', 'max:100', 'unique:payment_methods,code,' . $id],
            'category' => ['required', 'in:bank_transfer,e_wallet,qris'],
            'description' => ['nullable', 'string'],
            'logo' => ['nullable', 'string', 'max:500'],
            'instructions' => ['nullable', 'array'],
            'account_name' => ['nullable', 'string', 'max:255'],
            'account_number' => ['nullable', 'string', 'max:255'],
            'qris_image' => ['nullable', 'string', 'max:500'],
            'admin_fee' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
        ]);

        DB::table('payment_methods')->where('id', $id)->update([
            'name' => $validated['name'],
            'code' => strtoupper($validated['code']),
            'category' => $validated['category'],
            'description' => $validated['description'] ?? $existing->description,
            'logo' => $validated['logo'] ?? $existing->logo,
            'instructions' => isset($validated['instructions']) ? json_encode($validated['instructions']) : $existing->instructions,
            'account_name' => $validated['account_name'] ?? $existing->account_name,
            'account_number' => $validated['account_number'] ?? $existing->account_number,
            'qris_image' => $validated['qris_image'] ?? $existing->qris_image,
            'admin_fee' => $validated['admin_fee'] ?? $existing->admin_fee,
            'is_active' => $validated['is_active'] ?? $existing->is_active,
            'sort_order' => $validated['sort_order'] ?? $existing->sort_order,
            'updated_at' => now(),
        ]);

        ActivityLogger::log($request, 'Mengubah metode pembayaran: ' . $validated['name'], 'Metode Pembayaran', (string) $id);

        return response()->json([
            'success' => true,
            'message' => 'Metode pembayaran berhasil diperbarui.',
            'data' => DB::table('payment_methods')->where('id', $id)->first(),
        ]);
    }

    public function destroyPaymentMethod(Request $request, int $id): JsonResponse
    {
        $existing = DB::table('payment_methods')->where('id', $id)->first();
        if (!$existing) {
            return response()->json(['success' => false, 'message' => 'Metode pembayaran tidak ditemukan.'], 404);
        }

        DB::table('payment_methods')->where('id', $id)->delete();
        ActivityLogger::log($request, 'Menghapus metode pembayaran: ' . $existing->name, 'Metode Pembayaran', (string) $id);

        return response()->json(['success' => true, 'message' => 'Metode pembayaran berhasil dihapus.']);
    }

    public function transactions(Request $request): JsonResponse
    {
        $query = DB::table('transactions')->orderByDesc('created_at');

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        $transactions = $query->get()->map(function ($trx) {
            $trx->proof_url = url('/api/admin/transactions/' . $trx->id . '/proof');
            return $trx;
        });

        return response()->json(['success' => true, 'data' => $transactions]);
    }

    public function showProof(int $id): StreamedResponse|JsonResponse
    {
        $trx = DB::table('transactions')->where('id', $id)->first();
        if (!$trx || !$trx->proof_path) {
            return response()->json(['success' => false, 'message' => 'Bukti pembayaran tidak ditemukan.'], 404);
        }

        if (!Storage::disk('local')->exists($trx->proof_path)) {
            return response()->json(['success' => false, 'message' => 'File bukti pembayaran belum tersedia di server.'], 404);
        }

        return Storage::disk('local')->response($trx->proof_path);
    }

    public function verify(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'action' => ['required', 'in:verify,reject'],
            'rejection_reason' => ['required_if:action,reject', 'nullable', 'string', 'max:1000'],
        ]);

        try {
            $result = DB::transaction(function () use ($request, $id, $validated) {
                $trx = DB::table('transactions')->where('id', $id)->lockForUpdate()->first();
                if (!$trx) {
                    return ['error' => 'Transaksi tidak ditemukan.', 'code' => 404];
                }

                if ($trx->status !== 'pending_verification') {
                    return ['error' => 'Transaksi ini sudah diverifikasi sebelumnya dan tidak dapat diproses ulang.', 'code' => 422];
                }

                $order = DB::table('orders')->where('id', $trx->order_id)->lockForUpdate()->first();
                if (!$order) {
                    return ['error' => 'Pesanan terkait transaksi ini tidak ditemukan.', 'code' => 404];
                }

                if ($validated['action'] === 'verify' && (int) $trx->amount < (int) $order->total_amount) {
                    return ['error' => 'Nominal transaksi kurang dari total tagihan pesanan.', 'code' => 422];
                }

                $newTrxStatus = $validated['action'] === 'verify' ? 'verified' : 'rejected';
                $newPaymentStatus = $validated['action'] === 'verify' ? 'paid' : 'rejected';
                $newOrderStatus = $validated['action'] === 'verify' ? 'processing' : 'waiting_payment';

                DB::table('transactions')->where('id', $id)->update([
                    'status' => $newTrxStatus,
                    'rejection_reason' => $validated['action'] === 'reject' ? $validated['rejection_reason'] : null,
                    'verified_by_user_id' => $request->user()->id,
                    'verified_by_name' => $request->user()->name,
                    'verified_at' => now(),
                    'updated_at' => now(),
                ]);

                $history = $order->status_history ? json_decode($order->status_history, true) : [];
                $history[] = [
                    'status' => $newOrderStatus,
                    'actor' => $request->user()->name,
                    'note' => $validated['action'] === 'verify'
                        ? "Pembayaran {$trx->transaction_id} diverifikasi"
                        : "Pembayaran {$trx->transaction_id} ditolak: {$validated['rejection_reason']}",
                    'at' => now()->toIso8601String(),
                ];

                DB::table('orders')->where('id', $order->id)->update([
                    'payment_status' => $newPaymentStatus,
                    'order_status' => $newOrderStatus,
                    'status_history' => json_encode($history),
                    'updated_at' => now(),
                ]);

                DB::table('admin_notifications')->insert([
                    'title' => $validated['action'] === 'verify' ? 'Pembayaran Diverifikasi' : 'Pembayaran Ditolak',
                    'description' => "{$trx->transaction_id} ({$order->order_number}) — {$newTrxStatus} oleh {$request->user()->name}",
                    'type' => 'payment',
                    'is_read' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                return [
                    'transaction' => DB::table('transactions')->where('id', $id)->first(),
                    'order' => DB::table('orders')->where('id', $order->id)->first(),
                ];
            });

            if (isset($result['error'])) {
                return response()->json(['success' => false, 'message' => $result['error']], $result['code']);
            }

            ActivityLogger::log(
                $request,
                ($validated['action'] === 'verify' ? 'Memverifikasi' : 'Menolak') . ' transaksi ' . $result['transaction']->transaction_id,
                'Pembayaran',
                $result['transaction']->transaction_id
            );

            return response()->json([
                'success' => true,
                'message' => $validated['action'] === 'verify'
                    ? 'Pembayaran berhasil diverifikasi.'
                    : 'Pembayaran telah ditolak.',
                'data' => $result,
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat memverifikasi transaksi.',
            ], 500);
        }
    }
}
