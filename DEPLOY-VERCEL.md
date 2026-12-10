# Deploy ruang.asatimur.id ke Vercel

Aplikasi ini berjalan sebagai Next.js penuh (bukan static export), jadi
Server Components, Route Handlers (`/auth/callback`) dan Proxy aktif.
Domain tetap dikelola di DNS Rumah Web.

## 1. Impor repo
1. Masuk ke vercel.com dengan akun GitHub.
2. **Add New > Project**, pilih repo `mahfudm24h-web/ruang-komunitas`.
3. Framework terdeteksi otomatis sebagai Next.js. Biarkan Build Command
   dan Output Directory pada nilai bawaan.

## 2. Environment Variables (Project Settings > Environment Variables)
Isi untuk Production dan Preview. Nilainya diambil dari Supabase
(Project Settings > API). Jangan pernah menaruh nilai kunci di repo.

| Nama | Isi |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (atau isi `NEXT_PUBLIC_SUPABASE_ANON_KEY` dengan anon key) |
| `NEXT_PUBLIC_SITE_URL` | `https://ruang.asatimur.id` |

Jangan masukkan `service_role` / secret key ke variabel `NEXT_PUBLIC_*`.
Setelah variabel diubah, lakukan **Redeploy** agar ikut terpakai.

## 3. Supabase Auth (Authentication > URL Configuration)
- **Site URL**: `https://ruang.asatimur.id`
- **Redirect URLs**: `https://ruang.asatimur.id/auth/callback`
  (opsional untuk preview: alamat `*.vercel.app` project ini).

## 4. Domain
1. Vercel: Project **Settings > Domains > Add Existing**, isi `ruang.asatimur.id`.
2. Vercel menampilkan nilai CNAME khusus untuk project ini
   (bentuknya seperti `xxxxxxxx.vercel-dns-0xx.com`). Salin dari sana.
3. Rumah Web (cPanel > Zone Editor, atau panel DNS Rumah Web):
   - Hapus record **A** / **CNAME** lama untuk `ruang` yang menunjuk ke cPanel.
   - Tambah record **CNAME**, Name `ruang`, Value = nilai dari Vercel.
4. Tunggu status domain di Vercel menjadi **Valid Configuration**; SSL dibuat otomatis.

Sumber: https://vercel.com/docs/domains/working-with-domains/add-a-domain
