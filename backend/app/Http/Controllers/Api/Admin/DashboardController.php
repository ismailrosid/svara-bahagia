<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $totalOrders = DB::table('orders')->count();
        $totalRevenue = (int) DB::table('orders')->where('payment_status', 'paid')->sum('total_amount');
        $totalInvitations = DB::table('customer_invitations')->count();
        $totalCustomers = DB::table('orders')->distinct('customer_email')->count('customer_email');
        $pendingOrders = DB::table('orders')->where('order_status', 'waiting_payment')->count();
        $pendingVerification = DB::table('transactions')->where('status', 'pending_verification')->count();

        $recentOrders = DB::table('orders')
            ->orderByDesc('created_at')
            ->limit(10)
            ->get()
            ->map(function ($o) {
                $o->status_history = json_decode($o->status_history ?? '[]', true);
                return $o;
            });

        $recentActivities = DB::table('admin_activity_logs')
            ->orderByDesc('created_at')
            ->limit(15)
            ->get();

        $popularTemplates = DB::table('invitation_templates')
            ->where('status', 'published')
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'summary' => [
                    'total_orders' => $totalOrders,
                    'total_revenue' => $totalRevenue,
                    'total_invitations' => $totalInvitations,
                    'total_customers' => $totalCustomers,
                    'pending_orders' => $pendingOrders,
                    'pending_payment_verification' => $pendingVerification,
                ],
                'recent_orders' => $recentOrders,
                'recent_activities' => $recentActivities,
                'popular_templates' => $popularTemplates,
            ],
        ]);
    }
}
