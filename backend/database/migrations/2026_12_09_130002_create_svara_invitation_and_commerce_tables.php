<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('invitation_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('icon')->nullable();
            $table->string('thumbnail')->nullable();
            $table->unsignedInteger('sort_order')->default(1);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('invitation_templates', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('category');
            $table->string('thumbnail')->nullable();
            $table->string('preview_url');
            $table->text('description')->nullable();
            $table->string('tier')->default('free'); // free | premium
            $table->string('badge')->default('Free');
            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('sort_order')->default(1);
            $table->string('status')->default('published');
            $table->timestamps();
        });

        Schema::create('customer_invitations', function (Blueprint $table) {
            $table->id();
            $table->string('invitation_code')->unique();
            $table->string('owner_name');
            $table->string('category');
            $table->string('template_name');
            $table->string('url');
            $table->string('status')->default('active');
            $table->date('expires_at')->nullable();
            $table->timestamps();
        });

        Schema::create('payment_methods', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('code')->unique();
            $table->string('category'); // bank_transfer | e_wallet | qris
            $table->text('description')->nullable();
            $table->string('logo')->nullable();
            $table->json('instructions')->nullable();
            $table->string('account_name')->nullable();
            $table->string('account_number')->nullable();
            $table->string('qris_image')->nullable();
            $table->unsignedInteger('admin_fee')->default(0);
            $table->string('provider')->default('manual');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(1);
            $table->timestamps();
        });

        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_number')->unique();
            $table->string('customer_name');
            $table->string('customer_email');
            $table->string('customer_whatsapp');
            $table->string('event_category_name');
            $table->string('event_name');
            $table->string('event_date');
            $table->string('event_location');
            $table->text('notes')->nullable();
            // Snapshot package & pricing at order time
            $table->foreignId('package_id')->nullable()->constrained('packages')->nullOnDelete();
            $table->string('package_name_snapshot');
            $table->string('template_name')->default('Mulyo');
            $table->unsignedInteger('original_price');
            $table->unsignedInteger('discount_amount')->default(0);
            $table->unsignedInteger('total_amount');
            $table->string('payment_method_code')->nullable();
            $table->string('payment_method_name')->nullable();
            $table->string('order_status')->default('waiting_payment');
            $table->string('payment_status')->default('unpaid');
            $table->text('internal_notes')->nullable();
            $table->json('status_history')->nullable();
            $table->timestamps();

            $table->index(['order_status', 'payment_status']);
        });

        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->string('transaction_id')->unique();
            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->string('order_number');
            $table->string('customer_name');
            $table->string('method_name');
            $table->text('method_snapshot');
            $table->unsignedInteger('amount');
            $table->string('proof_path'); // Private storage path
            $table->timestamp('uploaded_at');
            $table->string('status')->default('pending_verification'); // pending_verification | verified | rejected
            $table->text('rejection_reason')->nullable();
            $table->foreignId('verified_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('verified_by_name')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();

            $table->index('status');
        });

        Schema::create('admin_notifications', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('type')->default('system'); // order | payment | system
            $table->boolean('is_read')->default(false);
            $table->timestamps();
        });

        Schema::create('admin_activity_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('actor_name');
            $table->string('actor_role');
            $table->string('activity');
            $table->string('module');
            $table->string('record_id')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('admin_activity_logs');
        Schema::dropIfExists('admin_notifications');
        Schema::dropIfExists('transactions');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('payment_methods');
        Schema::dropIfExists('customer_invitations');
        Schema::dropIfExists('invitation_templates');
        Schema::dropIfExists('invitation_categories');
    }
};
