<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SvaraAdminApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_unauthenticated_admin_request_returns_401(): void
    {
        $this->getJson('/api/admin/dashboard')->assertStatus(401);
        $this->getJson('/api/admin/orders')->assertStatus(401);
    }

    public function test_super_admin_can_login_and_inactive_user_is_blocked(): void
    {
        $res = $this->postJson('/api/admin/login', [
            'email' => 'superadmin@svarabahagia.id',
            'password' => 'svara2026',
        ]);

        $res->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.user.role', 'super_admin')
            ->assertJsonStructure(['data' => ['token', 'permissions', 'user' => ['id', 'name', 'email', 'role']]]);

        User::create([
            'name' => 'Inactive Staff',
            'email' => 'inactive@svarabahagia.id',
            'password' => Hash::make('secret123'),
            'role' => 'admin',
            'is_active' => false,
        ]);

        $this->postJson('/api/admin/login', [
            'email' => 'inactive@svarabahagia.id',
            'password' => 'secret123',
        ])->assertStatus(403);
    }

    public function test_admin_permission_enforcement_blocks_roles_and_users(): void
    {
        $login = $this->postJson('/api/admin/login', [
            'email' => 'staff@svarabahagia.id',
            'password' => 'staff2026',
        ])->assertStatus(200);

        $token = $login->json('data.token');

        $this->withToken($token)->getJson('/api/admin/dashboard')->assertStatus(200);
        $this->withToken($token)->getJson('/api/admin/orders')->assertStatus(200);
        $this->withToken($token)->getJson('/api/admin/roles')->assertStatus(403);
        $this->withToken($token)->getJson('/api/admin/users')->assertStatus(403);
        $this->withToken($token)->putJson('/api/admin/roles/admin/permissions', [
            'permissions' => ['roles.manage'],
        ])->assertStatus(403);
    }

    public function test_public_order_calculates_price_on_backend_and_ignores_tampered_total(): void
    {
        $pkg = DB::table('packages')->where('is_active', true)->first();
        $expectedSelling = $pkg->discounted_price ?? $pkg->price;

        $res = $this->postJson('/api/public/orders', [
            'package_id' => $pkg->id,
            'payment_method_code' => 'BCA',
            'template_name' => 'Timeless Romance',
            'customer_name' => 'Rina & Dimas',
            'customer_email' => 'rina@example.com',
            'customer_whatsapp' => '081234567890',
            'event_category_name' => 'Wedding',
            'event_name' => 'Pernikahan Rina & Dimas',
            'event_date' => '2026-12-20',
            'event_location' => 'Jakarta',
            // Attempt to tamper price from frontend
            'total_amount' => 1,
            'original_price' => 1,
        ]);

        $res->assertStatus(201)
            ->assertJsonPath('data.package_name_snapshot', $pkg->name)
            ->assertJsonPath('data.total_amount', (int) $expectedSelling);
    }

    public function test_payment_proof_upload_verification_and_double_verify_protection(): void
    {
        Storage::fake('local');

        $pkg = DB::table('packages')->where('is_active', true)->first();
        $orderRes = $this->postJson('/api/public/orders', [
            'package_id' => $pkg->id,
            'payment_method_code' => 'BCA',
            'customer_name' => 'Budi Santoso',
            'customer_email' => 'budi@example.com',
            'customer_whatsapp' => '081299998888',
            'event_category_name' => 'Wedding',
            'event_name' => 'Budi & Sari',
            'event_date' => '2026-12-28',
            'event_location' => 'Bandung',
        ])->assertStatus(201);

        $orderNumber = $orderRes->json('data.order_number');

        $proofRes = $this->post('/api/public/orders/' . $orderNumber . '/upload-proof', [
            'proof' => UploadedFile::fake()->image('bukti-transfer.jpg'),
            'payment_method_code' => 'BCA',
        ], ['Accept' => 'application/json'])->assertStatus(201);

        $trxId = $proofRes->json('data.id');
        $trxRow = DB::table('transactions')->where('id', $trxId)->first();
        Storage::disk('local')->assertExists($trxRow->proof_path);

        $adminToken = $this->postJson('/api/admin/login', [
            'email' => 'superadmin@svarabahagia.id',
            'password' => 'svara2026',
        ])->json('data.token');

        // Stream private proof as authenticated admin
        $this->withToken($adminToken)
            ->get('/api/admin/transactions/' . $trxId . '/proof')
            ->assertStatus(200);

        // Verify payment
        $this->withToken($adminToken)
            ->postJson('/api/admin/transactions/' . $trxId . '/verify', [
                'action' => 'verify',
            ])
            ->assertStatus(200)
            ->assertJsonPath('data.transaction.status', 'verified')
            ->assertJsonPath('data.order.payment_status', 'paid')
            ->assertJsonPath('data.order.order_status', 'processing');

        // Anti double verification
        $this->withToken($adminToken)
            ->postJson('/api/admin/transactions/' . $trxId . '/verify', [
                'action' => 'verify',
            ])
            ->assertStatus(422);
    }

    public function test_public_endpoints_only_return_active_and_published_records(): void
    {
        DB::table('packages')->insert([
            'name' => 'Draft Hidden Package',
            'slug' => 'draft-hidden-package',
            'description' => 'Should not be visible publicly',
            'price' => 500000,
            'is_active' => false,
            'sort_order' => 99,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $res = $this->getJson('/api/public/packages')->assertStatus(200);
        $slugs = collect($res->json('data'))->pluck('slug')->all();

        $this->assertNotContains('draft-hidden-package', $slugs);
    }
}
