# Amplop Lebaran Custom — zaynett_id

- `index.html` → **halaman customer** (dibagikan ke pembeli): pilih paket, ukuran, desain, tulisan, nama penerima, lalu pesan via **WhatsApp** atau **Shopee**.
- `admin.html` → **dashboard admin** (khusus kamu): pesanan masuk realtime + bunyi/notifikasi, tombol *Follow up WA*, ubah status, dan *Buka di desainer* untuk langsung cetak pola A4.
- `js/config.js` → nomor WA, link Shopee, harga paket, dan pengaturan Firebase.

## 1. Online-kan di GitHub Pages
1. Buat repo baru di GitHub (misal `amplop-zaynett`), upload semua isi folder ini.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch `main` / root → Save.
3. Tunggu ±1 menit. Halaman customer: `https://USERNAME.github.io/amplop-zaynett/`
   Admin: `https://USERNAME.github.io/amplop-zaynett/admin.html` (jangan dibagikan).

Tanpa Firebase pun halaman sudah jalan: pesanan dikirim lewat WhatsApp / kode Shopee, hanya belum masuk dashboard realtime.

## 2. Aktifkan dashboard realtime (Firebase, gratis)
1. Buka https://console.firebase.google.com → **Add project** (nama bebas, Analytics boleh dimatikan).
2. **Build → Firestore Database → Create database** → mode *production* → lokasi `asia-southeast2 (Jakarta)`.
3. **Build → Authentication → Get started → Email/Password → Enable**. Tab *Users* → **Add user** (email & password admin kamu).
4. **Firestore → Rules** → tempel isi `firestore.rules`, ganti `GANTI_DENGAN_EMAIL_ADMIN@gmail.com` dengan email admin tadi → **Publish**.
5. **Project settings (⚙️) → Your apps → Web (</>)** → daftarkan app → salin objek `firebaseConfig` ke bagian `firebase` di `js/config.js`, isi juga `adminEmail`.
6. **Authentication → Settings → Authorized domains** → tambahkan `USERNAME.github.io`.
7. Upload ulang `js/config.js` ke GitHub. Buka `admin.html`, login, klik 🔔 Notifikasi.

Keamanan: data pembeli (nama, nomor HP) **tidak bisa dibaca publik** — rules hanya mengizinkan customer membuat pesanan; membaca/mengubah hanya untuk email admin. `apiKey` Firebase memang boleh terlihat di kode web.

## 3. Ubah harga / link
Edit `js/config.js` → `packages.*.price`, `shopeeLinks`, `waNumber`.
Link langsung ke paket/desain tertentu: `index.html?paket=sultan&desain=I6`.
