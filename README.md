# STPN · SMK to PTN (Supabase + Auth)

```
stpn/
├─ frontend/   index.html · style.css · app.js   (statis, langsung ke Supabase)
└─ backend/    schema.sql                        (tabel + user_id + RLS per-user)
```

## Setup
1. Supabase → **SQL Editor** → tempel seluruh `backend/schema.sql` → **Run**
   (aman untuk database baru maupun lama; boleh dijalankan berulang).
2. Supabase → **Project Settings → API** → salin *Project URL* dan *anon public key*,
   isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di bagian atas `frontend/app.js`.
3. Supabase → **Authentication → URL Configuration**: isi *Site URL* dengan alamat situs kamu
   (mis. `https://stpn.netlify.app`) dan tambahkan juga ke *Redirect URLs*.
4. (Opsional) **Authentication → Providers → Email → Confirm email**: matikan kalau tidak mau
   verifikasi email saat daftar. Kalau dibiarkan aktif, user harus klik link di email dulu.
5. Deploy folder `frontend` (Netlify / Vercel / Cloudflare Pages / GitHub Pages) atau buka `index.html`.

## Halaman & proteksi
Aplikasi ini statis (satu `index.html`), jadi rutenya memakai hash, jalan di hosting statis mana pun tanpa rewrite:

| URL | Isi |
|---|---|
| `#/login` | halaman masuk |
| `#/register` | halaman daftar |
| `#/dashboard` | aplikasi (hanya setelah login) |

- Belum login → URL apa pun dialihkan ke `#/login`.
- Sudah login → `#/login` / `#/register` dialihkan ke `#/dashboard`.
- Tombol **Logout** ada di bawah sidebar.

## Keamanan data
Setiap tabel punya kolom `user_id` dan satu policy RLS `to authenticated` dengan
`using (auth.uid() = user_id)` + `with check (auth.uid() = user_id)`. Akses `anon` dicabut.
Jadi walau anon key terlihat di `app.js`, tanpa login tidak ada data yang bisa dibaca,
dan user hanya bisa membaca/menulis datanya sendiri. Query di `app.js` juga selalu memfilter `user_id`.
