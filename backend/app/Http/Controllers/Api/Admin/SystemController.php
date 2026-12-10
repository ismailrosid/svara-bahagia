<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class SystemController extends Controller
{
    public function users(): JsonResponse
    {
        $users = User::query()
            ->orderBy('id')
            ->get()
            ->map(function (User $u) {
                return [
                    'id' => $u->id,
                    'name' => $u->name,
                    'email' => $u->email,
                    'role' => $u->role,
                    'is_active' => (bool) $u->is_active,
                    'avatar_initials' => $u->avatar_initials ?: strtoupper(substr($u->name, 0, 2)),
                    'last_login_at' => $u->last_login_at?->toIso8601String(),
                    'created_at' => $u->created_at?->toIso8601String(),
                ];
            });

        return response()->json(['success' => true, 'data' => $users]);
    }

    public function storeUser(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:6'],
            'role' => ['required', 'in:super_admin,admin'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        if ($validated['role'] === 'super_admin' && !$request->user()->isSuperAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Hanya Super Admin yang dapat membuat akun Super Admin.',
            ], 403);
        }

        $parts = preg_split('/\s+/', trim($validated['name']));
        $initials = strtoupper(substr($parts[0] ?? 'SB', 0, 1) . substr($parts[1] ?? ($parts[0] ?? 'B'), 0, 1));

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'is_active' => $validated['is_active'] ?? true,
            'avatar_initials' => $initials,
        ]);

        ActivityLogger::log($request, 'Menambah admin baru: ' . $user->email, 'Admin & Role', (string) $user->id);

        return response()->json([
            'success' => true,
            'message' => 'Akun admin berhasil dibuat.',
            'data' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'is_active' => (bool) $user->is_active,
                'avatar_initials' => $user->avatar_initials,
            ],
        ], 201);
    }

    public function updateUser(Request $request, int $id): JsonResponse
    {
        $target = User::find($id);
        if (!$target) {
            return response()->json(['success' => false, 'message' => 'User tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email,' . $id],
            'password' => ['nullable', 'string', 'min:6'],
            'role' => ['required', 'in:super_admin,admin'],
            'is_active' => ['required', 'boolean'],
        ]);

        if (!$request->user()->isSuperAdmin()) {
            if ($target->role === 'super_admin' || $validated['role'] === 'super_admin') {
                return response()->json([
                    'success' => false,
                    'message' => 'Akses ditolak: Admin tidak dapat mengubah role Super Admin.',
                ], 403);
            }
        }

        if ($target->id === $request->user()->id && !$validated['is_active']) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak dapat menonaktifkan akun Anda sendiri.',
            ], 422);
        }

        $target->name = $validated['name'];
        $target->email = $validated['email'];
        $target->role = $validated['role'];
        $target->is_active = $validated['is_active'];
        if (!empty($validated['password'])) {
            $target->password = Hash::make($validated['password']);
        }
        $target->save();

        ActivityLogger::log($request, 'Mengubah data admin: ' . $target->email, 'Admin & Role', (string) $target->id);

        return response()->json([
            'success' => true,
            'message' => 'Data admin berhasil diperbarui.',
            'data' => [
                'id' => $target->id,
                'name' => $target->name,
                'email' => $target->email,
                'role' => $target->role,
                'is_active' => (bool) $target->is_active,
                'avatar_initials' => $target->avatar_initials,
            ],
        ]);
    }

    public function destroyUser(Request $request, int $id): JsonResponse
    {
        $target = User::find($id);
        if (!$target) {
            return response()->json(['success' => false, 'message' => 'User tidak ditemukan.'], 404);
        }

        if ($target->id === $request->user()->id) {
            return response()->json(['success' => false, 'message' => 'Tidak dapat menghapus akun sendiri.'], 422);
        }

        if ($target->role === 'super_admin' && !$request->user()->isSuperAdmin()) {
            return response()->json(['success' => false, 'message' => 'Akses ditolak.'], 403);
        }

        $email = $target->email;
        $target->tokens()->delete();
        $target->delete();

        ActivityLogger::log($request, 'Menghapus akun admin: ' . $email, 'Admin & Role', (string) $id);

        return response()->json(['success' => true, 'message' => 'Akun admin berhasil dihapus.']);
    }

    public function roles(): JsonResponse
    {
        $permissions = DB::table('permissions')->orderBy('group')->orderBy('id')->get();
        $roles = DB::table('roles')->orderBy('id')->get()->map(function ($role) {
            $permKeys = DB::table('role_permissions')
                ->join('permissions', 'permissions.id', '=', 'role_permissions.permission_id')
                ->where('role_permissions.role_id', $role->id)
                ->pluck('permissions.key')
                ->toArray();

            return [
                'id' => $role->id,
                'name' => $role->name,
                'slug' => $role->slug,
                'description' => $role->description,
                'permissions' => $permKeys,
            ];
        });

        return response()->json([
            'success' => true,
            'data' => [
                'roles' => $roles,
                'permissions' => $permissions,
            ],
        ]);
    }

    public function updateRolePermissions(Request $request, string $roleSlug): JsonResponse
    {
        if (!$request->user()->isSuperAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Hanya Super Admin yang dapat mengatur permission role.',
            ], 403);
        }

        if ($roleSlug === 'super_admin') {
            return response()->json([
                'success' => false,
                'message' => 'Permission Super Admin selalu penuh dan tidak dapat dibatasi.',
            ], 422);
        }

        $role = DB::table('roles')->where('slug', $roleSlug)->first();
        if (!$role) {
            return response()->json(['success' => false, 'message' => 'Role tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'permissions' => ['required', 'array'],
            'permissions.*' => ['string', 'exists:permissions,key'],
        ]);

        $permIds = DB::table('permissions')
            ->whereIn('key', $validated['permissions'])
            ->pluck('id');

        DB::transaction(function () use ($role, $permIds) {
            DB::table('role_permissions')->where('role_id', $role->id)->delete();
            $rows = $permIds->map(fn ($pid) => [
                'role_id' => $role->id,
                'permission_id' => $pid,
            ])->all();
            if (!empty($rows)) {
                DB::table('role_permissions')->insert($rows);
            }
        });

        ActivityLogger::log($request, "Memperbarui permission role {$roleSlug}", 'Admin & Role', $roleSlug);

        return response()->json([
            'success' => true,
            'message' => 'Permission role berhasil diperbarui.',
        ]);
    }

    public function activityLogs(): JsonResponse
    {
        $logs = DB::table('admin_activity_logs')
            ->orderByDesc('created_at')
            ->limit(100)
            ->get();

        return response()->json(['success' => true, 'data' => $logs]);
    }

    public function notifications(): JsonResponse
    {
        $notifications = DB::table('admin_notifications')
            ->orderByDesc('created_at')
            ->limit(50)
            ->get()
            ->map(function ($n) {
                $n->is_read = (bool) $n->is_read;
                return $n;
            });

        return response()->json(['success' => true, 'data' => $notifications]);
    }

    public function markAllNotificationsRead(): JsonResponse
    {
        DB::table('admin_notifications')->where('is_read', false)->update([
            'is_read' => true,
            'updated_at' => now(),
        ]);

        return response()->json(['success' => true, 'message' => 'Semua notifikasi ditandai sudah dibaca.']);
    }
}
