<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        // 1. Roles
        $superRoleId = DB::table('roles')->insertGetId([
            'name' => 'Super Admin',
            'slug' => 'super_admin',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $adminRoleId = DB::table('roles')->insertGetId([
            'name' => 'Admin',
            'slug' => 'admin',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // 2. Permissions
        $permissions = [
            ['key' => 'dashboard.view', 'label' => 'Lihat Dashboard & Analitik', 'group' => 'Overview'],
            ['key' => 'homepage.manage', 'label' => 'Kelola Beranda', 'group' => 'Website CMS'],
            ['key' => 'about.manage', 'label' => 'Kelola Tentang Kami', 'group' => 'Website CMS'],
            ['key' => 'services.manage', 'label' => 'Kelola Layanan', 'group' => 'Website CMS'],
            ['key' => 'packages.manage', 'label' => 'Kelola Paket & Harga', 'group' => 'Website CMS'],
            ['key' => 'portfolio.manage', 'label' => 'Kelola Portfolio', 'group' => 'Website CMS'],
            ['key' => 'testimonials.manage', 'label' => 'Kelola Testimoni', 'group' => 'Website CMS'],
            ['key' => 'faq.manage', 'label' => 'Kelola FAQ', 'group' => 'Website CMS'],
            ['key' => 'contact.manage', 'label' => 'Kelola Kontak & Footer', 'group' => 'Website CMS'],
            ['key' => 'categories.manage', 'label' => 'Kelola Kategori Undangan', 'group' => 'Undangan'],
            ['key' => 'templates.manage', 'label' => 'Kelola Template Undangan', 'group' => 'Undangan'],
            ['key' => 'templates.view', 'label' => 'Lihat Template Studio', 'group' => 'Undangan'],
            ['key' => 'templates.create', 'label' => 'Buat Metadata Template', 'group' => 'Undangan'],
            ['key' => 'templates.update', 'label' => 'Edit Metadata Template', 'group' => 'Undangan'],
            ['key' => 'templates.delete', 'label' => 'Hapus Template Studio', 'group' => 'Undangan'],
            ['key' => 'templates.screenshot', 'label' => 'Ambil Screenshot Template', 'group' => 'Undangan'],
            ['key' => 'templates.publish', 'label' => 'Publish / Archive Template', 'group' => 'Undangan'],
            ['key' => 'templates.manage_assets', 'label' => 'Kelola Asset & Editor Gambar', 'group' => 'Undangan'],
            ['key' => 'invitations.view', 'label' => 'Lihat Data Undangan Pelanggan', 'group' => 'Undangan'],
            ['key' => 'orders.view', 'label' => 'Lihat Daftar Pesanan', 'group' => 'Transaksi'],
            ['key' => 'orders.manage', 'label' => 'Update Status Pesanan', 'group' => 'Transaksi'],
            ['key' => 'payments.view', 'label' => 'Lihat Metode & Transaksi', 'group' => 'Transaksi'],
            ['key' => 'payments.verify', 'label' => 'Verifikasi / Tolak Pembayaran', 'group' => 'Transaksi'],
            ['key' => 'settings.view', 'label' => 'Pengaturan Website & SEO', 'group' => 'Sistem'],
            ['key' => 'users.manage', 'label' => 'Kelola Admin & Pengguna', 'group' => 'Sistem'],
            ['key' => 'roles.manage', 'label' => 'Kelola Roles & Permissions', 'group' => 'Sistem'],
            ['key' => 'activity_logs.view', 'label' => 'Lihat Activity Log', 'group' => 'Sistem'],
        ];

        $staffDefaults = [
            'dashboard.view', 'homepage.manage', 'about.manage', 'services.manage',
            'portfolio.manage', 'testimonials.manage', 'faq.manage', 'orders.view',
            'orders.manage', 'payments.view', 'payments.verify', 'invitations.view',
        ];

        foreach ($permissions as $perm) {
            $permId = DB::table('permissions')->insertGetId([
                ...$perm,
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            DB::table('role_permissions')->insert([
                'role_id' => $superRoleId,
                'permission_id' => $permId,
            ]);

            if (in_array($perm['key'], $staffDefaults, true)) {
                DB::table('role_permissions')->insert([
                    'role_id' => $adminRoleId,
                    'permission_id' => $permId,
                ]);
            }
        }

        // 3. Initial Admin Accounts (configurable via env for production provisioning)
        $superAdmin = User::create([
            'name' => 'Aulia Almara',
            'email' => env('SUPER_ADMIN_EMAIL', 'superadmin@svarabahagia.id'),
            'password' => Hash::make(env('SUPER_ADMIN_PASSWORD', 'svara2026')),
            'role' => 'super_admin',
            'is_active' => true,
            'avatar_initials' => 'AA',
            'last_login_at' => $now,
        ]);


        // 4. CMS Contents
        DB::table('cms_contents')->insert([
            [
                'section_key' => 'homepage',
                'payload' => json_encode([
                    'hero_eyebrow' => 'DIGITAL INVITATION STUDIO',
                    'hero_headline' => 'Setiap Momen Pantas Dirayakan dengan',
                    'hero_highlight' => 'Istimewa!',
                    'hero_description' => 'Kami hadir untuk mengubah momen spesialmu menjadi undangan digital yang indah, personal, dan berkesan.',
                    'hero_primary_cta_label' => 'Lihat Koleksi',
                    'hero_primary_cta_url' => '#collections',
                    'hero_secondary_cta_label' => 'Konsultasi Sekarang',
                    'hero_secondary_cta_url' => '#contact',
                    'hero_image_alt' => 'Komposisi 3D SVARA BAHAGIA',
                    'promo_active' => true,
                    'promo_title' => 'Promo Spesial Akhir Tahun',
                    'promo_description' => 'Dapatkan potongan hingga 25% untuk paket Premium & Exclusive Studio.',
                    'promo_cta_label' => 'Lihat Paket',
                    'highlights' => [
                        ['id' => 'hl-1', 'text' => '7+ Kategori Perayaan', 'is_active' => true],
                        ['id' => 'hl-2', 'text' => 'RSVP Interaktif & Peta Lokasi', 'is_active' => true],
                        ['id' => 'hl-3', 'text' => 'Bagikan Undangan via WhatsApp', 'is_active' => true],
                    ],
                ]),
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'section_key' => 'about',
                'payload' => json_encode([
                    'title' => 'Setiap Cerita Punya Momen Istimewanya.',
                    'tagline' => 'Every Celebration Deserves to Be Special.',
                    'description' => 'Di SVARA BAHAGIA, kami percaya setiap momen spesial berhak dimulai dengan cara yang indah dan personal.',
                    'story' => 'Berawal dari studio kreatif desain undangan di Indonesia, kami memadukan seni tipografi editorial, ilustrasi botani & budaya Nusantara, serta teknologi web modern.',
                    'vision' => 'Menjadi studio undangan digital paling berkarakter dan dipercaya di Indonesia.',
                    'mission' => 'Menghadirkan desain undangan personal yang mudah diakses, cepat dibagikan, dan penuh kehangatan.',
                    'cta_label' => 'Konsultasi Desain Custom',
                ]),
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'section_key' => 'contact_footer',
                'payload' => json_encode([
                    'whatsapp' => '+62 812-9000-4455',
                    'email' => 'halo@svarabahagia.id',
                    'address' => 'Jl. Kemang Raya No. 45, Jakarta Selatan',
                    'instagram' => '@svarabahagia.id',
                    'tiktok' => '@svarabahagia',
                    'facebook' => 'Svara Bahagia Studio',
                    'footer_description' => 'Creative Digital Invitation Studio yang menghadirkan undangan digital penuh kehangatan untuk setiap perayaan istimewa.',
                    'copyright_text' => '© 2026 SVARA BAHAGIA — Invitation Studio. All rights reserved.',
                ]),
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'section_key' => 'website_settings',
                'payload' => json_encode([
                    'site_title' => 'SVARA BAHAGIA — Creative Digital Invitation Studio',
                    'site_tagline' => 'Every Celebration Deserves to Be Special.',
                    'meta_description' => 'Studio undangan digital kreatif untuk Wedding, Engagement, Birthday, Khitanan, dan Aqiqah.',
                    'meta_keywords' => 'undangan digital, undangan pernikahan, svara bahagia',
                    'maintenance_mode' => false,
                ]),
                'created_at' => $now,
                'updated_at' => $now,
            ],
        ]);

        // 5. Services
        DB::table('services')->insert([
            ['name' => 'Wedding Invitation', 'slug' => 'wedding', 'description' => 'Undangan pernikahan digital interaktif dengan RSVP, galeri, amplop digital, dan musik.', 'icon_name' => 'Heart', 'features' => json_encode(['RSVP Interaktif', 'Peta Google Maps', 'Amplop Digital']), 'sort_order' => 1, 'is_featured' => true, 'status' => 'published', 'created_at' => $now, 'updated_at' => $now],
            ['name' => 'Engagement Invitation', 'slug' => 'engagement', 'description' => 'Undangan lamaran dan pertunangan bernuansa intim untuk dua keluarga.', 'icon_name' => 'Sparkles', 'features' => json_encode(['Agenda Lamaran', 'Countdown', 'Galeri Foto']), 'sort_order' => 2, 'is_featured' => true, 'status' => 'published', 'created_at' => $now, 'updated_at' => $now],
            ['name' => 'Birthday & Milestone', 'slug' => 'birthday', 'description' => 'Undangan ulang tahun anak, remaja, hingga milestone birthday yang ekspresif.', 'icon_name' => 'Cake', 'features' => json_encode(['Rundown Pesta', 'Dress Code', 'RSVP Tamu']), 'sort_order' => 3, 'is_featured' => false, 'status' => 'published', 'created_at' => $now, 'updated_at' => $now],
            ['name' => 'Khitanan & Aqiqah', 'slug' => 'khitanan-aqiqah', 'description' => 'Undangan tasyakuran khitanan dan aqiqah yang santun, hangat, dan ramah keluarga.', 'icon_name' => 'MoonStar', 'features' => json_encode(['Basmalah & Doa', 'Profil Anak/Bayi', 'Peta Lokasi']), 'sort_order' => 4, 'is_featured' => true, 'status' => 'published', 'created_at' => $now, 'updated_at' => $now],
        ]);

        // 6. Packages & Features
        $basicId = DB::table('packages')->insertGetId([
            'name' => 'Basic Celebration',
            'slug' => 'basic-celebration',
            'description' => 'Pilihan tepat untuk undangan digital yang rapi, cepat dibagikan, dan informatif.',
            'price' => 125000,
            'discounted_price' => 99000,
            'discount_percentage' => 21,
            'category' => 'Basic',
            'accent_color' => '#B8E0D2',
            'is_popular' => false,
            'is_active' => true,
            'sort_order' => 1,
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        DB::table('package_features')->insert([
            ['package_id' => $basicId, 'key' => 'digital_invitation', 'label' => 'Undangan Digital Responsif', 'sort_order' => 1, 'created_at' => $now, 'updated_at' => $now],
            ['package_id' => $basicId, 'key' => 'maps', 'label' => 'Integrasi Google Maps', 'sort_order' => 2, 'created_at' => $now, 'updated_at' => $now],
            ['package_id' => $basicId, 'key' => 'whatsapp', 'label' => 'Berbagi Cepat via WhatsApp', 'sort_order' => 3, 'created_at' => $now, 'updated_at' => $now],
        ]);

        $premiumId = DB::table('packages')->insertGetId([
            'name' => 'Premium Romance',
            'slug' => 'premium-romance',
            'description' => 'Paket terlaris dengan RSVP interaktif, musik latar, dan personalisasi nama tamu.',
            'price' => 249000,
            'discounted_price' => 199000,
            'discount_percentage' => 20,
            'category' => 'Premium',
            'accent_color' => '#F48FB1',
            'is_popular' => true,
            'is_active' => true,
            'sort_order' => 2,
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        DB::table('package_features')->insert([
            ['package_id' => $premiumId, 'key' => 'all_basic', 'label' => 'Semua Fitur Paket Basic', 'sort_order' => 1, 'created_at' => $now, 'updated_at' => $now],
            ['package_id' => $premiumId, 'key' => 'rsvp', 'label' => 'RSVP Interaktif & Buku Tamu', 'sort_order' => 2, 'created_at' => $now, 'updated_at' => $now],
            ['package_id' => $premiumId, 'key' => 'music', 'label' => 'Musik Latar Pilihan', 'sort_order' => 3, 'created_at' => $now, 'updated_at' => $now],
        ]);

        $exclusiveId = DB::table('packages')->insertGetId([
            'name' => 'Exclusive Studio',
            'slug' => 'exclusive-studio',
            'description' => 'Kustomisasi penuh dengan galeri foto tanpa batas, animasi eksklusif, dan prioritas.',
            'price' => 399000,
            'discounted_price' => 329000,
            'discount_percentage' => 18,
            'category' => 'Exclusive',
            'accent_color' => '#FFE082',
            'is_popular' => false,
            'is_active' => true,
            'sort_order' => 3,
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        DB::table('package_features')->insert([
            ['package_id' => $exclusiveId, 'key' => 'all_premium', 'label' => 'Semua Fitur Paket Premium', 'sort_order' => 1, 'created_at' => $now, 'updated_at' => $now],
            ['package_id' => $exclusiveId, 'key' => 'custom_design', 'label' => 'Kustomisasi Desain & Galeri Ekstra', 'sort_order' => 2, 'created_at' => $now, 'updated_at' => $now],
            ['package_id' => $exclusiveId, 'key' => 'priority', 'label' => 'Dukungan Prioritas Studio', 'sort_order' => 3, 'created_at' => $now, 'updated_at' => $now],
        ]);

        // 7. Portfolios, Testimonials, FAQs
        DB::table('portfolios')->insert([
            ['title' => 'Nadia & Rafi — Mulyo Garden', 'category' => 'Wedding', 'thumbnail_url' => 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', 'description' => 'Undangan pernikahan bernuansa taman klasik Indonesia.', 'preview_url' => '/invitation/mulyo?to=Nadia+%26+Rafi', 'is_featured' => true, 'sort_order' => 1, 'status' => 'published', 'created_at' => $now, 'updated_at' => $now],
            ['title' => 'Ratna & Mahendra — Rupa Bali', 'category' => 'Wedding', 'thumbnail_url' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', 'description' => 'Desain arsitektur Bali kontemporer dengan gerbang Candi Bentar.', 'preview_url' => '/invitation/rupa-bali?to=Ratna+%26+Mahendra', 'is_featured' => true, 'sort_order' => 2, 'status' => 'published', 'created_at' => $now, 'updated_at' => $now],
        ]);

        DB::table('testimonials')->insert([
            ['customer_name' => 'Nadia & Rafi', 'event_label' => 'Wedding • Jakarta', 'quote' => 'Tamu-tamu kami memuji desain Mulyo yang lembut dan sangat mudah dibuka lewat WhatsApp!', 'rating' => 5, 'date_label' => 'Oktober 2026', 'is_published' => true, 'sort_order' => 1, 'created_at' => $now, 'updated_at' => $now],
            ['customer_name' => 'Alya & Dimas', 'event_label' => 'Engagement • Menteng', 'quote' => 'Proses order dan revisinya cepat sekali, hasilnya persis seperti kartu lamaran impian kami.', 'rating' => 5, 'date_label' => 'November 2026', 'is_published' => true, 'sort_order' => 2, 'created_at' => $now, 'updated_at' => $now],
        ]);

        DB::table('faqs')->insert([
            ['question' => 'Berapa lama proses pembuatan undangan digital di SVARA BAHAGIA?', 'answer' => 'Setelah pembayaran terverifikasi dan data acara lengkap, undangan siap dalam 1–2 hari kerja.', 'category' => 'Pemesanan', 'sort_order' => 1, 'is_published' => true, 'created_at' => $now, 'updated_at' => $now],
            ['question' => 'Apakah saya bisa mengubah detail acara atau foto setelah undangan aktif?', 'answer' => 'Tentu, tersedia revisi gratis sesuai paket yang Anda pilih.', 'category' => 'Revisi', 'sort_order' => 2, 'is_published' => true, 'created_at' => $now, 'updated_at' => $now],
        ]);

        // 8. Invitation Categories & Templates
        $cats = [
            ['name' => 'Wedding', 'slug' => 'wedding', 'description' => 'Undangan pernikahan digital editorial & interaktif.', 'sort_order' => 1, 'is_active' => true],
            ['name' => 'Engagement', 'slug' => 'engagement', 'description' => 'Undangan lamaran dan pertunangan hangat.', 'sort_order' => 2, 'is_active' => true],
            ['name' => 'Birthday', 'slug' => 'birthday', 'description' => 'Undangan ulang tahun anak, remaja, dan milestone.', 'sort_order' => 3, 'is_active' => true],
            ['name' => 'Khitanan', 'slug' => 'khitanan', 'description' => 'Undangan tasyakuran khitanan Islami.', 'sort_order' => 4, 'is_active' => true],
            ['name' => 'Aqiqah', 'slug' => 'aqiqah', 'description' => 'Undangan tasyakuran kelahiran bayi & aqiqah.', 'sort_order' => 5, 'is_active' => true],
            ['name' => 'Anniversary', 'slug' => 'anniversary', 'description' => 'Undangan perayaan hari jadi pernikahan.', 'sort_order' => 6, 'is_active' => true],
            ['name' => 'Acara Spesial', 'slug' => 'special-events', 'description' => 'Undangan acara spesial dan syukuran lainnya.', 'sort_order' => 7, 'is_active' => true],
        ];
        foreach ($cats as $c) {
            DB::table('invitation_categories')->insert([...$c, 'created_at' => $now, 'updated_at' => $now]);
        }

        $templates = [
            // Wedding (14)
            ['name' => 'Mulyo', 'slug' => 'mulyo', 'category' => 'Wedding', 'registry_key' => 'mulyo', 'preview_url' => '/invitation/mulyo', 'description' => 'Traditional Romantic Floral Garden', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => true, 'sort_order' => 1, 'status' => 'published'],
            ['name' => 'Timeless Romance', 'slug' => 'timeless-romance', 'category' => 'Wedding', 'registry_key' => 'timeless_romance', 'preview_url' => '/invitation/timeless-romance', 'description' => 'Contemporary Romantic Floral Editorial', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => true, 'sort_order' => 2, 'status' => 'published'],
            ['name' => 'News', 'slug' => 'news', 'category' => 'Wedding', 'registry_key' => 'news', 'preview_url' => '/invitation/news', 'description' => 'Interactive Wedding Magazine Editorial', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 3, 'status' => 'published'],
            ['name' => 'Garden Jam', 'slug' => 'garden-jam', 'category' => 'Wedding', 'registry_key' => 'garden_jam', 'preview_url' => '/invitation/garden-jam', 'description' => 'Whimsical Enchanted Botanical Garden', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => false, 'sort_order' => 4, 'status' => 'published'],
            ['name' => 'A Garden We Knew', 'slug' => 'a-garden-we-knew', 'category' => 'Wedding', 'registry_key' => 'a_garden_we_knew', 'preview_url' => '/invitation/a-garden-we-knew', 'description' => 'Nostalgic Botanical Garden of Memories', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => false, 'sort_order' => 5, 'status' => 'published'],
            ['name' => 'Bolon 2', 'slug' => 'bolon-2', 'category' => 'Wedding', 'registry_key' => 'bolon_2', 'preview_url' => '/invitation/bolon-2', 'description' => 'Modern Batak Heritage & Rumah Bolon', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 6, 'status' => 'published'],
            ['name' => 'Roxane', 'slug' => 'roxane', 'category' => 'Wedding', 'registry_key' => 'roxane', 'preview_url' => '/invitation/roxane', 'description' => 'Contemporary Minimalist Bold Romance', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 7, 'status' => 'published'],
            ['name' => 'Tegel', 'slug' => 'tegel', 'category' => 'Wedding', 'registry_key' => 'tegel', 'preview_url' => '/invitation/tegel', 'description' => 'Vintage Geometric Floor Tile Romance', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => false, 'sort_order' => 8, 'status' => 'published'],
            ['name' => 'Mountains', 'slug' => 'mountains', 'category' => 'Wedding', 'registry_key' => 'mountains', 'preview_url' => '/invitation/mountains', 'description' => 'Romantic Alpine Mist & Pine Escape', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 9, 'status' => 'published'],
            ['name' => 'Rupa Bali', 'slug' => 'rupa-bali', 'category' => 'Wedding', 'registry_key' => 'rupa_bali', 'preview_url' => '/invitation/rupa-bali', 'description' => 'Contemporary Balinese Elegance', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => true, 'sort_order' => 10, 'status' => 'published'],
            ['name' => 'Keshiki', 'slug' => 'keshiki', 'category' => 'Wedding', 'registry_key' => 'keshiki', 'preview_url' => '/invitation/keshiki', 'description' => 'Japanese Scenic Floral Romance', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 11, 'status' => 'published'],
            ['name' => 'Letters in Bloom', 'slug' => 'letters-in-bloom', 'category' => 'Wedding', 'registry_key' => 'letters_in_bloom', 'preview_url' => '/invitation/letters-in-bloom', 'description' => 'Romantic Love Letters & Floral Editorial', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => false, 'sort_order' => 12, 'status' => 'published'],
            ['name' => 'Seomra', 'slug' => 'seomra', 'category' => 'Wedding', 'registry_key' => 'seomra', 'preview_url' => '/invitation/seomra', 'description' => 'Modern Minimalist Editorial Space', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 13, 'status' => 'published'],
            ['name' => 'Whispering Dawn', 'slug' => 'whispering-dawn', 'category' => 'Wedding', 'registry_key' => 'whispering_dawn', 'preview_url' => '/invitation/whispering-dawn', 'description' => 'Ethereal Sunrise Garden', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => true, 'sort_order' => 14, 'status' => 'published'],

            // Engagement (3)
            ['name' => 'The Promise', 'slug' => 'the-promise', 'category' => 'Engagement', 'registry_key' => 'the_promise', 'preview_url' => '/invitation/engagement/the-promise', 'description' => 'Elegant Romantic Engagement', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => true, 'sort_order' => 15, 'status' => 'published'],
            ['name' => 'Our Beginning', 'slug' => 'our-beginning', 'category' => 'Engagement', 'registry_key' => 'our_beginning', 'preview_url' => '/invitation/engagement/our-beginning', 'description' => 'Contemporary Minimalist Engagement', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 16, 'status' => 'published'],
            ['name' => 'Family Gathering', 'slug' => 'family-gathering', 'category' => 'Engagement', 'registry_key' => 'family_gathering', 'preview_url' => '/invitation/engagement/family-gathering', 'description' => 'Warm Traditional Family Engagement', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 17, 'status' => 'published'],

            // Birthday (3)
            ['name' => 'Happy Little Day', 'slug' => 'happy-little-day', 'category' => 'Birthday', 'registry_key' => 'happy_little_day', 'preview_url' => '/invitation/birthday/happy-little-day', 'description' => 'Cute Playful Kids Birthday', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => true, 'sort_order' => 18, 'status' => 'published'],
            ['name' => 'Birthday Bash', 'slug' => 'birthday-bash', 'category' => 'Birthday', 'registry_key' => 'birthday_bash', 'preview_url' => '/invitation/birthday/birthday-bash', 'description' => 'Modern Energetic Party Celebration', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => false, 'sort_order' => 19, 'status' => 'published'],
            ['name' => 'Golden Moments', 'slug' => 'golden-moments', 'category' => 'Birthday', 'registry_key' => 'golden_moments', 'preview_url' => '/invitation/birthday/golden-moments', 'description' => 'Elegant Milestone Birthday Celebration', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => false, 'sort_order' => 20, 'status' => 'published'],

            // Khitanan (3)
            ['name' => 'Little Muslim', 'slug' => 'little-muslim', 'category' => 'Khitanan', 'registry_key' => 'little_muslim', 'preview_url' => '/invitation/khitanan/little-muslim', 'description' => 'Cute Islamic Celebration', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => true, 'sort_order' => 21, 'status' => 'published'],
            ['name' => 'Barakah Moment', 'slug' => 'barakah-moment', 'category' => 'Khitanan', 'registry_key' => 'barakah_moment', 'preview_url' => '/invitation/khitanan/barakah-moment', 'description' => 'Modern Islamic Emerald Minimalist', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => false, 'sort_order' => 22, 'status' => 'published'],
            ['name' => 'Festive Family', 'slug' => 'festive-family', 'category' => 'Khitanan', 'registry_key' => 'festive_family', 'preview_url' => '/invitation/khitanan/festive-family', 'description' => 'Warm Traditional Family Khitanan', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 23, 'status' => 'published'],

            // Aqiqah (3)
            ['name' => 'Little Blessing', 'slug' => 'little-blessing', 'category' => 'Aqiqah', 'registry_key' => 'little_blessing', 'preview_url' => '/invitation/aqiqah/little-blessing', 'description' => 'Cute Soft Baby Celebration', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => true, 'sort_order' => 24, 'status' => 'published'],
            ['name' => 'Barakah of Life', 'slug' => 'barakah-of-life', 'category' => 'Aqiqah', 'registry_key' => 'barakah_of_life', 'preview_url' => '/invitation/aqiqah/barakah-of-life', 'description' => 'Elegant Islamic Sage Minimalist', 'tier' => 'premium', 'badge' => 'Premium', 'is_featured' => false, 'sort_order' => 25, 'status' => 'published'],
            ['name' => 'Warm Family Moments', 'slug' => 'warm-family-moments', 'category' => 'Aqiqah', 'registry_key' => 'warm_family_moments', 'preview_url' => '/invitation/aqiqah/warm-family-moments', 'description' => 'Heartwarming Family Aqiqah Celebration', 'tier' => 'free', 'badge' => 'Free', 'is_featured' => false, 'sort_order' => 26, 'status' => 'published'],
        ];
        foreach ($templates as $t) {
            DB::table('invitation_templates')->insert([
                ...$t,
                'template_type' => $t['tier'],
                'published_at' => $now,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        DB::table('customer_invitations')->insert([
            ['invitation_code' => 'INV-2026-001', 'owner_name' => 'Nadia & Rafi', 'category' => 'Wedding', 'template_name' => 'Mulyo', 'url' => '/invitation/mulyo?to=Nadia+%26+Rafi', 'status' => 'active', 'expires_at' => '2027-10-01', 'created_at' => $now, 'updated_at' => $now],
            ['invitation_code' => 'INV-2026-002', 'owner_name' => 'Ratna & Mahendra', 'category' => 'Wedding', 'template_name' => 'Rupa Bali', 'url' => '/invitation/rupa-bali?to=Ratna+%26+Mahendra', 'status' => 'active', 'expires_at' => '2027-11-10', 'created_at' => $now, 'updated_at' => $now],
        ]);

        // 9. Payment Methods
        DB::table('payment_methods')->insert([
            [
                'name' => 'Transfer Bank BCA',
                'code' => 'bca_transfer',
                'category' => 'bank_transfer',
                'description' => 'Transfer manual ke rekening BCA SVARA BAHAGIA.',
                'instructions' => json_encode(['Transfer sesuai nominal tagihan', 'Simpan struk atau tangkapan layar', 'Unggah bukti pembayaran']),
                'account_name' => 'SVARA BAHAGIA STUDIO',
                'account_number' => '8820 1122 33',
                'admin_fee' => 0,
                'provider' => 'manual',
                'is_active' => true,
                'sort_order' => 1,
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Transfer Bank Mandiri',
                'code' => 'mandiri_transfer',
                'category' => 'bank_transfer',
                'description' => 'Transfer manual ke rekening Bank Mandiri.',
                'instructions' => json_encode(['Transfer melalui Livin atau ATM Mandiri', 'Unggah bukti pembayaran']),
                'account_name' => 'SVARA BAHAGIA STUDIO',
                'account_number' => '1240 0099 8811',
                'admin_fee' => 0,
                'provider' => 'manual',
                'is_active' => true,
                'sort_order' => 2,
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'QRIS SVARA BAHAGIA',
                'code' => 'qris_manual',
                'category' => 'qris',
                'description' => 'Scan QRIS menggunakan GoPay, OVO, DANA, ShopeePay, atau Mobile Banking.',
                'instructions' => json_encode(['Scan kode QRIS resmi SVARA BAHAGIA', 'Unggah bukti pembayaran']),
                'account_name' => 'SVARA BAHAGIA STUDIO',
                'account_number' => 'QRIS-SVARA-01',
                'admin_fee' => 0,
                'provider' => 'manual',
                'is_active' => true,
                'sort_order' => 3,
                'created_at' => $now,
                'updated_at' => $now,
            ],
        ]);

        // 10. Sample Orders & Transactions
        $order1Id = DB::table('orders')->insertGetId([
            'order_number' => 'SB-2026-1041',
            'customer_name' => 'Ratna Kusuma',
            'customer_email' => 'ratna@example.com',
            'customer_whatsapp' => '081239408811',
            'event_category_name' => 'Wedding',
            'event_name' => 'Pernikahan Ratna & Mahendra',
            'event_date' => '2027-02-14',
            'event_location' => 'Ubud, Bali',
            'package_id' => $exclusiveId,
            'package_name_snapshot' => 'Exclusive Studio',
            'template_name' => 'Rupa Bali',
            'original_price' => 399000,
            'discount_amount' => 70000,
            'total_amount' => 329000,
            'payment_method_code' => 'bca_transfer',
            'payment_method_name' => 'Transfer Bank BCA',
            'order_status' => 'waiting_payment',
            'payment_status' => 'pending_verification',
            'internal_notes' => 'Menunggu verifikasi bukti transfer BCA.',
            'status_history' => json_encode([
                ['status' => 'pending', 'note' => 'Pesanan dibuat', 'at' => $now->toIso8601String()],
                ['status' => 'waiting_payment', 'note' => 'Bukti transfer diunggah', 'at' => $now->toIso8601String()],
            ]),
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('transactions')->insert([
            'transaction_id' => 'TRX-8821',
            'order_id' => $order1Id,
            'order_number' => 'SB-2026-1041',
            'customer_name' => 'Ratna Kusuma',
            'method_name' => 'Transfer Bank BCA',
            'method_snapshot' => 'Transfer Bank BCA • 8820 1122 33 a.n. SVARA BAHAGIA STUDIO',
            'amount' => 329000,
            'proof_path' => 'payment-proofs/sample-proof-bca.jpg',
            'uploaded_at' => $now,
            'status' => 'pending_verification',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('admin_notifications')->insert([
            ['title' => 'Bukti Pembayaran Baru', 'description' => 'Ratna Kusuma mengunggah bukti transfer untuk SB-2026-1041 (Rp329.000).', 'type' => 'payment', 'is_read' => false, 'created_at' => $now, 'updated_at' => $now],
        ]);

        DB::table('admin_activity_logs')->insert([
            ['user_id' => $superAdmin->id, 'actor_name' => $superAdmin->name, 'actor_role' => 'super_admin', 'activity' => 'Inisialisasi sistem SVARA BAHAGIA', 'module' => 'Sistem', 'record_id' => 'init', 'ip_address' => '127.0.0.1', 'created_at' => $now, 'updated_at' => $now],
        ]);
    }
}
