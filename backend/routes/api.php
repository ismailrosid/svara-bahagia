<?php

use App\Http\Controllers\Api\Admin\AuthController;
use App\Http\Controllers\Api\Admin\CmsController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\InvitationAdminController;
use App\Http\Controllers\Api\Admin\SystemController;
use App\Http\Controllers\Api\Admin\TemplateStudioController;
use App\Http\Controllers\Api\Admin\TransactionController;
use App\Http\Controllers\Api\Public\PublicApiController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Website & Checkout API Routes
|--------------------------------------------------------------------------
*/
Route::prefix('public')->group(function () {
    Route::get('/media/{path}', function (string $path) {
        $cleanPath = ltrim(str_replace(['..', '\\'], ['', '/'], $path), '/');
        if ($cleanPath === '' || !\Illuminate\Support\Facades\Storage::disk('public')->exists($cleanPath)) {
            abort(404);
        }

        return \Illuminate\Support\Facades\Storage::disk('public')->response($cleanPath, null, [
            'Cache-Control' => 'public, max-age=3600',
        ]);
    })->where('path', '.*');
    Route::get('/bootstrap', [PublicApiController::class, 'bootstrap']);
    Route::get('/homepage', [PublicApiController::class, 'homepage']);
    Route::get('/about', [PublicApiController::class, 'about']);
    Route::get('/services', [PublicApiController::class, 'services']);
    Route::get('/packages', [PublicApiController::class, 'packages']);
    Route::get('/packages/{slug}', [PublicApiController::class, 'packageBySlug']);
    Route::get('/event-categories', [PublicApiController::class, 'invitationCategories']);
    Route::get('/invitation-categories', [PublicApiController::class, 'invitationCategories']);
    Route::get('/invitation-templates', [PublicApiController::class, 'invitationTemplates']);
    Route::get('/portfolio', [PublicApiController::class, 'portfolio']);
    Route::get('/testimonials', [PublicApiController::class, 'testimonials']);
    Route::get('/faqs', [PublicApiController::class, 'faqs']);
    Route::get('/contact', [PublicApiController::class, 'contact']);
    Route::get('/footer', [PublicApiController::class, 'footer']);
    Route::get('/payment-methods', [PublicApiController::class, 'paymentMethods']);

    Route::post('/orders', [PublicApiController::class, 'createOrder']);
    Route::get('/orders/{orderNumber}', [PublicApiController::class, 'showOrder']);
    Route::post('/orders/{orderNumber}/payments', [PublicApiController::class, 'createPayment']);
    Route::get('/orders/{orderNumber}/payment-status', [PublicApiController::class, 'getPaymentStatus']);
    Route::post('/orders/{orderNumber}/upload-proof', [PublicApiController::class, 'uploadProof']);
    Route::post('/orders/{orderNumber}/payment-proof', [PublicApiController::class, 'uploadProof']);
});

/*
|--------------------------------------------------------------------------
| Admin Authentication Routes
|--------------------------------------------------------------------------
*/
Route::prefix('admin')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);

        // Dashboard & Notifications
        Route::get('/dashboard', [DashboardController::class, 'index'])
            ->middleware('permission:dashboard.view');
        Route::get('/notifications', [SystemController::class, 'notifications'])
            ->middleware('permission:dashboard.view');
        Route::post('/notifications/read-all', [SystemController::class, 'markAllNotificationsRead'])
            ->middleware('permission:dashboard.view');

        // CMS Sections (homepage, about, contact_footer, website_settings)
        Route::get('/cms/{sectionKey}', [CmsController::class, 'getSection']);
        Route::put('/cms/{sectionKey}', [CmsController::class, 'updateSection']);
        Route::post('/upload/asset', [CmsController::class, 'uploadPublicAsset']);

        // Services CRUD
        Route::get('/services', [CmsController::class, 'listServices'])->middleware('permission:services.manage');
        Route::post('/services', [CmsController::class, 'storeService'])->middleware('permission:services.manage');
        Route::put('/services/{id}', [CmsController::class, 'updateService'])->middleware('permission:services.manage');
        Route::delete('/services/{id}', [CmsController::class, 'deleteService'])->middleware('permission:services.manage');

        // Packages CRUD
        Route::get('/packages', [CmsController::class, 'listPackages'])->middleware('permission:packages.manage');
        Route::post('/packages', [CmsController::class, 'storePackage'])->middleware('permission:packages.manage');
        Route::put('/packages/{id}', [CmsController::class, 'updatePackage'])->middleware('permission:packages.manage');
        Route::delete('/packages/{id}', [CmsController::class, 'deletePackage'])->middleware('permission:packages.manage');

        // Portfolios CRUD
        Route::get('/portfolios', [CmsController::class, 'listPortfolios'])->middleware('permission:portfolio.manage');
        Route::post('/portfolios', [CmsController::class, 'storePortfolio'])->middleware('permission:portfolio.manage');
        Route::put('/portfolios/{id}', [CmsController::class, 'updatePortfolio'])->middleware('permission:portfolio.manage');
        Route::delete('/portfolios/{id}', [CmsController::class, 'deletePortfolio'])->middleware('permission:portfolio.manage');

        // Testimonials CRUD
        Route::get('/testimonials', [CmsController::class, 'listTestimonials'])->middleware('permission:testimonials.manage');
        Route::post('/testimonials', [CmsController::class, 'storeTestimonial'])->middleware('permission:testimonials.manage');
        Route::put('/testimonials/{id}', [CmsController::class, 'updateTestimonial'])->middleware('permission:testimonials.manage');
        Route::delete('/testimonials/{id}', [CmsController::class, 'deleteTestimonial'])->middleware('permission:testimonials.manage');

        // FAQs CRUD
        Route::get('/faqs', [CmsController::class, 'listFaqs'])->middleware('permission:faq.manage');
        Route::post('/faqs', [CmsController::class, 'storeFaq'])->middleware('permission:faq.manage');
        Route::put('/faqs/{id}', [CmsController::class, 'updateFaq'])->middleware('permission:faq.manage');
        Route::delete('/faqs/{id}', [CmsController::class, 'deleteFaq'])->middleware('permission:faq.manage');

        // Invitation Categories, Templates & Customer Invitations
        Route::get('/invitation-categories', [InvitationAdminController::class, 'categories'])->middleware('permission:categories.manage');
        Route::post('/invitation-categories', [InvitationAdminController::class, 'storeCategory'])->middleware('permission:categories.manage');
        Route::put('/invitation-categories/{id}', [InvitationAdminController::class, 'updateCategory'])->middleware('permission:categories.manage');
        Route::delete('/invitation-categories/{id}', [InvitationAdminController::class, 'destroyCategory'])->middleware('permission:categories.manage');

        Route::get('/invitation-templates', [InvitationAdminController::class, 'templates'])->middleware('permission:templates.manage');
        Route::post('/invitation-templates', [InvitationAdminController::class, 'storeTemplate'])->middleware('permission:templates.manage');
        Route::put('/invitation-templates/{id}', [InvitationAdminController::class, 'updateTemplate'])->middleware('permission:templates.manage');
        Route::delete('/invitation-templates/{id}', [InvitationAdminController::class, 'destroyTemplate'])->middleware('permission:templates.manage');

        // Template Studio (Metadata, Playwright Screenshot Engine, Image Assets, Publish/Archive)
        Route::get('/templates/registry', [TemplateStudioController::class, 'registry'])->middleware('permission:templates.view');
        Route::get('/templates', [TemplateStudioController::class, 'index'])->middleware('permission:templates.view');
        Route::post('/templates', [TemplateStudioController::class, 'store'])->middleware('permission:templates.create');
        Route::get('/templates/{id}', [TemplateStudioController::class, 'show'])->middleware('permission:templates.view');
        Route::put('/templates/{id}', [TemplateStudioController::class, 'update'])->middleware('permission:templates.update');
        Route::delete('/templates/{id}', [TemplateStudioController::class, 'destroy'])->middleware('permission:templates.delete');
        Route::post('/templates/{id}/publish', [TemplateStudioController::class, 'publish'])->middleware('permission:templates.publish');
        Route::post('/templates/{id}/archive', [TemplateStudioController::class, 'archive'])->middleware('permission:templates.publish');
        Route::post('/templates/{id}/screenshots', [TemplateStudioController::class, 'captureScreenshot'])->middleware('permission:templates.screenshot');
        Route::get('/template-screenshot-jobs/{jobId}', [TemplateStudioController::class, 'screenshotJobStatus'])->middleware('permission:templates.view');
        Route::get('/templates/{id}/assets', [TemplateStudioController::class, 'assets'])->middleware('permission:templates.view');
        Route::get('/template-assets/{assetId}/stream', [TemplateStudioController::class, 'streamAsset'])->middleware('permission:templates.view');
        Route::post('/templates/{id}/assets/upload', [TemplateStudioController::class, 'uploadAsset'])->middleware('permission:templates.manage_assets');
        Route::post('/templates/{id}/assets/{assetId}/set-primary', [TemplateStudioController::class, 'setPrimaryAsset'])->middleware('permission:templates.manage_assets');
        Route::delete('/templates/{id}/assets/{assetId}', [TemplateStudioController::class, 'deleteAsset'])->middleware('permission:templates.manage_assets');

        Route::get('/customer-invitations', [InvitationAdminController::class, 'invitations'])->middleware('permission:invitations.view');

        // Orders
        Route::get('/orders', [TransactionController::class, 'orders'])->middleware('permission:orders.view');
        Route::get('/orders/{id}', [TransactionController::class, 'showOrder'])->middleware('permission:orders.view');
        Route::patch('/orders/{id}/status', [TransactionController::class, 'updateOrderStatus'])->middleware('permission:orders.manage');

        // Payment Methods
        Route::get('/payment-methods', [TransactionController::class, 'paymentMethods'])->middleware('permission:payments.view');
        Route::post('/payment-methods', [TransactionController::class, 'storePaymentMethod'])->middleware('permission:payments.verify');
        Route::put('/payment-methods/{id}', [TransactionController::class, 'updatePaymentMethod'])->middleware('permission:payments.verify');
        Route::delete('/payment-methods/{id}', [TransactionController::class, 'destroyPaymentMethod'])->middleware('permission:payments.verify');

        // Transactions & Manual Payment Proof Verification
        Route::get('/transactions', [TransactionController::class, 'transactions'])->middleware('permission:payments.verify');
        Route::get('/transactions/{id}/proof', [TransactionController::class, 'showProof'])->middleware('permission:payments.verify');
        Route::post('/transactions/{id}/verify', [TransactionController::class, 'verify'])->middleware('permission:payments.verify');

        // Users, Roles, Activity Logs
        Route::get('/users', [SystemController::class, 'users'])->middleware('permission:users.manage');
        Route::post('/users', [SystemController::class, 'storeUser'])->middleware('permission:users.manage');
        Route::put('/users/{id}', [SystemController::class, 'updateUser'])->middleware('permission:users.manage');
        Route::delete('/users/{id}', [SystemController::class, 'destroyUser'])->middleware('permission:users.manage');

        Route::get('/roles', [SystemController::class, 'roles'])->middleware('permission:roles.manage');
        Route::put('/roles/{roleSlug}/permissions', [SystemController::class, 'updateRolePermissions'])->middleware('permission:roles.manage');

        Route::get('/activity-logs', [SystemController::class, 'activityLogs'])->middleware('permission:activity_logs.view');
    });
});
