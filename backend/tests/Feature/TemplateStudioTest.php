<?php

namespace Tests\Feature;

use App\Jobs\CaptureTemplateScreenshotJob;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class TemplateStudioTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    private function loginSuperAdmin(): string
    {
        return $this->postJson('/api/admin/login', [
            'email' => 'superadmin@svarabahagia.id',
            'password' => 'svara2026',
        ])->assertStatus(200)->json('data.token');
    }

    public function test_template_studio_crud_and_registry_validation(): void
    {
        $token = $this->loginSuperAdmin();

        // Reject invalid/unregistered registry_key
        $this->withToken($token)->postJson('/api/admin/templates', [
            'name' => 'Evil Component',
            'category' => 'Wedding',
            'registry_key' => '../../etc/passwd',
            'template_type' => 'free',
            'status' => 'draft',
        ])->assertStatus(422);

        // Create with valid registry_key
        $created = $this->withToken($token)->postJson('/api/admin/templates', [
            'name' => 'Mulyo Studio Edition',
            'category' => 'Wedding',
            'registry_key' => 'mulyo',
            'template_type' => 'premium',
            'price' => 99000,
            'badge' => 'Studio',
            'is_featured' => true,
            'sort_order' => 1,
            'status' => 'draft',
        ])->assertStatus(201);

        $tplId = $created->json('data.id');

        // Publish & Archive
        $this->withToken($token)
            ->postJson("/api/admin/templates/{$tplId}/publish")
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'published');

        $this->withToken($token)
            ->postJson("/api/admin/templates/{$tplId}/archive")
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'archived');

        // Delete unused template
        $this->withToken($token)
            ->deleteJson("/api/admin/templates/{$tplId}")
            ->assertStatus(200);
    }

    public function test_asset_upload_primary_protection_and_cleanup(): void
    {
        Storage::fake('public');
        $token = $this->loginSuperAdmin();

        $tplId = $this->withToken($token)->postJson('/api/admin/templates', [
            'name' => 'Asset Test Template',
            'category' => 'Wedding',
            'registry_key' => 'timeless_romance',
            'template_type' => 'free',
            'status' => 'draft',
        ])->assertStatus(201)->json('data.id');

        $primaryRes = $this->withToken($token)->post("/api/admin/templates/{$tplId}/assets/upload", [
            'file' => UploadedFile::fake()->image('catalogue.jpg', 400, 800),
            'asset_type' => 'catalogue_thumbnail',
            'is_primary' => 1,
        ], ['Accept' => 'application/json'])->assertStatus(201);

        $primaryId = $primaryRes->json('data.id');
        Storage::disk('public')->assertExists($primaryRes->json('data.file_path'));

        // Cannot delete active primary thumbnail
        $this->withToken($token)
            ->deleteJson("/api/admin/templates/{$tplId}/assets/{$primaryId}")
            ->assertStatus(422);

        // Upload non-primary edited screenshot and delete it
        $secondaryRes = $this->withToken($token)->post("/api/admin/templates/{$tplId}/assets/upload", [
            'file' => UploadedFile::fake()->image('edited.jpg', 400, 800),
            'asset_type' => 'edited_screenshot',
            'is_primary' => 0,
        ], ['Accept' => 'application/json'])->assertStatus(201);

        $this->withToken($token)
            ->deleteJson("/api/admin/templates/{$tplId}/assets/{$secondaryRes->json('data.id')}")
            ->assertStatus(200);
    }

    public function test_screenshot_job_creation_and_permission_enforcement(): void
    {
        Bus::fake();

        $staffToken = $this->postJson('/api/admin/login', [
            'email' => 'staff@svarabahagia.id',
            'password' => 'staff2026',
        ])->assertStatus(200)->json('data.token');

        $superToken = $this->loginSuperAdmin();
        $tplId = DB::table('invitation_templates')->value('id');
        DB::table('invitation_templates')->where('id', $tplId)->update(['registry_key' => 'mulyo']);

        // Staff without templates.screenshot permission is blocked (403)
        $this->app['auth']->forgetGuards();
        $this->withToken($staffToken)
            ->postJson("/api/admin/templates/{$tplId}/screenshots", [
                'viewport' => 'mobile',
                'screenshot_mode' => 'viewport',
            ])
            ->assertStatus(403);

        // Super Admin can dispatch screenshot job
        $this->app['auth']->forgetGuards();
        $jobRes = $this->withToken($superToken)
            ->postJson("/api/admin/templates/{$tplId}/screenshots", [
                'viewport' => 'mobile',
                'screenshot_mode' => 'viewport',
            ])
            ->assertStatus(202)
            ->assertJsonPath('data.status', 'pending');

        Bus::assertDispatched(CaptureTemplateScreenshotJob::class);

        $this->withToken($superToken)
            ->getJson('/api/admin/template-screenshot-jobs/' . $jobRes->json('data.id'))
            ->assertStatus(200)
            ->assertJsonPath('data.viewport', 'mobile');
    }

    public function test_public_templates_api_filters_published_only(): void
    {
        $token = $this->loginSuperAdmin();

        $this->withToken($token)->postJson('/api/admin/templates', [
            'name' => 'Draft Private Template',
            'category' => 'Wedding',
            'registry_key' => 'roxane',
            'template_type' => 'premium',
            'status' => 'draft',
        ])->assertStatus(201);

        $pub = $this->getJson('/api/public/invitation-templates?category=Wedding')->assertStatus(200);
        $names = collect($pub->json('data'))->pluck('name')->all();

        $this->assertNotContains('Draft Private Template', $names);
    }
}
