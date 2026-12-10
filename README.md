# SVARA BAHAGIA — Digital Invitation Studio

Frontend website company profile, katalog undangan digital, pilihan paket dinamis, multi-step checkout, dan simulasi pembayaran untuk **SVARA BAHAGIA**.

---

## Persyaratan Sistem (Wajib Terinstal)

1. **Node.js** versi **18 atau lebih baru** (disarankan v20 / v22 / v24 LTS).
   - Cek dengan perintah: `node -v`
   - Jika belum ada, download di: https://nodejs.org/
2. **npm** (otomatis terinstal bersama Node.js).
   - Cek dengan perintah: `npm -v`

---

## Cara Menjalankan Aplikasi

1. **Ekstrak folder** (jika dikirim dalam bentuk `.zip`/`.rar`).
2. **Buka folder project** di Terminal / Command Prompt / PowerShell / VS Code Terminal:
   ```bash
   cd "SVARA BAHAGIA"
   ```
3. **Install semua dependencies** (cukup dilakukan sekali saat pertama kali menjalankan):
   ```bash
   npm install
   ```
4. **Jalankan server development**:
   ```bash
   npm run dev
   ```
5. **Buka di browser**:
   Salin dan buka alamat yang muncul di terminal, biasanya:
   ```
   http://localhost:5173/
   ```

---

## Perintah Tambahan

- **Build untuk produksi (cek error TypeScript & bundle):**
  ```bash
  npm run build
  ```
- **Preview hasil build produksi:**
  ```bash
  npm run preview
  ```

---

## Catatan

- Saat ini aplikasi berjalan menggunakan **Mode Mock / Simulasi Frontend** (belum terhubung ke backend Laravel/MySQL).
- Untuk integrasi backend Laravel nanti, cukup atur environment variable `VITE_API_BASE_URL` dan `VITE_USE_MOCK_API=false` di file `.env`.
