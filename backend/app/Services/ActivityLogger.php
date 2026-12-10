<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ActivityLogger
{
    public static function log(User|Request|null $actor, string $activity, string $module, ?string $recordId = null, ?Request $request = null): void
    {
        $user = $actor instanceof Request ? $actor->user() : $actor;
        $req = $actor instanceof Request ? $actor : $request;

        DB::table('admin_activity_logs')->insert([
            'user_id' => $user?->id,
            'actor_name' => $user?->name ?? 'System',
            'actor_role' => $user?->role ?? 'system',
            'activity' => $activity,
            'module' => $module,
            'record_id' => $recordId,
            'ip_address' => $req?->ip(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
