<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('invitation_templates', function (Blueprint $table) {
            if (!Schema::hasColumn('invitation_templates', 'category_id')) {
                $table->foreignId('category_id')->nullable()->after('id')->constrained('invitation_categories')->nullOnDelete();
            }
            if (!Schema::hasColumn('invitation_templates', 'registry_key')) {
                $table->string('registry_key')->nullable()->after('category');
            }
            if (!Schema::hasColumn('invitation_templates', 'template_type')) {
                $table->string('template_type')->default('free')->after('tier');
            }
            if (!Schema::hasColumn('invitation_templates', 'price')) {
                $table->unsignedInteger('price')->default(0)->after('template_type');
            }
            if (!Schema::hasColumn('invitation_templates', 'catalogue_thumbnail_path')) {
                $table->string('catalogue_thumbnail_path')->nullable()->after('thumbnail');
            }
            if (!Schema::hasColumn('invitation_templates', 'last_screenshot_at')) {
                $table->timestamp('last_screenshot_at')->nullable()->after('status');
            }
            if (!Schema::hasColumn('invitation_templates', 'published_at')) {
                $table->timestamp('published_at')->nullable()->after('last_screenshot_at');
            }
            if (!Schema::hasColumn('invitation_templates', 'created_by')) {
                $table->foreignId('created_by')->nullable()->after('published_at')->constrained('users')->nullOnDelete();
            }
            if (!Schema::hasColumn('invitation_templates', 'updated_by')) {
                $table->foreignId('updated_by')->nullable()->after('created_by')->constrained('users')->nullOnDelete();
            }
            if (!Schema::hasColumn('invitation_templates', 'deleted_at')) {
                $table->softDeletes();
            }
        });

        // Backfill registry_key & template_type for existing seeded templates
        DB::table('invitation_templates')->get()->each(function ($tpl) {
            $regKey = str_replace('-', '_', $tpl->slug);
            DB::table('invitation_templates')->where('id', $tpl->id)->update([
                'registry_key' => $tpl->registry_key ?: $regKey,
                'template_type' => $tpl->tier ?: 'free',
                'published_at' => $tpl->status === 'published' ? ($tpl->published_at ?? now()) : null,
            ]);
        });

        Schema::create('template_assets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('template_id')->constrained('invitation_templates')->cascadeOnDelete();
            $table->string('asset_type'); // original_screenshot | edited_screenshot | catalogue_thumbnail
            $table->string('file_path');
            $table->string('mime_type', 80)->default('image/webp');
            $table->unsignedInteger('file_size')->default(0);
            $table->unsignedInteger('width')->default(0);
            $table->unsignedInteger('height')->default(0);
            $table->string('viewport', 40)->nullable();
            $table->boolean('is_primary')->default(false);
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->index(['template_id', 'asset_type']);
        });

        Schema::create('template_screenshot_jobs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('template_id')->constrained('invitation_templates')->cascadeOnDelete();
            $table->foreignId('requested_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('viewport', 40)->default('mobile'); // mobile | mobile_large | tablet | desktop
            $table->string('screenshot_mode', 40)->default('viewport'); // full_page | viewport
            $table->string('status', 30)->default('pending'); // pending | processing | completed | failed
            $table->text('error_message')->nullable();
            $table->foreignId('result_asset_id')->nullable()->constrained('template_assets')->nullOnDelete();
            $table->timestamp('started_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();

            $table->index(['template_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('template_screenshot_jobs');
        Schema::dropIfExists('template_assets');
    }
};
