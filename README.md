# Express.js Base Project

Ini adalah *base project* (boilerplate) Express.js dengan arsitektur berlapis (layered/MVC architecture) yang mengutamakan pemisahan tanggung jawab (*Separation of Concerns*).

## Struktur Direktori

Semua kode logika aplikasi ditaruh di dalam folder `src/` agar terpusat dan rapi.

### Penjelasan Masing-Masing Folder & File

- **`config/`**
  Tempat menyimpan file konfigurasi aplikasi. Misalnya, pengaturan koneksi ke database (MongoDB/MySQL), setup logger, atau konfigurasi layanan pihak ketiga.

- **`routes/`**
  Bertugas mengatur jalur API (contoh: `/api/users`, `/api/products`). Di sini lu cuma menghubungkan endpoint URL dengan controller dan middleware yang tepat.

- **`controllers/`**
  Tugas controller itu simpel: menerima request (`req`) dari client, memanggil services untuk diproses, lalu mengembalikan response (`res`) dalam bentuk JSON. Jangan taruh logika bisnis yang rumit di sini.

- **`services/`**
  Ini kunci dari *best practice*. Semua logika bisnis yang berat dan interaksi data ditaruh di sini. Controller cuma tinggal memanggil fungsi dari service. Ini bikin kode lu lebih bersih, gampang diuji (*unit testing*), dan bisa dipakai ulang di tempat lain.

- **`models/`**
  Tempat menulis skema atau representasi struktur database. Kalau lu pakai MongoDB (Mongoose) atau SQL (Sequelize/Prisma), definisikan tabel dan relasinya di sini.

- **`middlewares/`**
  Tempat menaruh fungsi "penjaga gerbang". Contohnya untuk mengecek apakah user sudah login (otentikasi token JWT), validasi input data, atau menangani error secara global (*error handling*).

- **`utils/` (atau `helpers/`)**
  Berisi fungsi-fungsi kecil yang sering dipakai di berbagai file, seperti format tanggal, generator hash password (Bcrypt), atau pembuat *random string*.

### File Entry Point

- **`app.js`**
  Tempat merakit aplikasi Express lu. Di sini lu memasang middleware global (seperti `cors`, `helmet`, `body-parser`) dan mendaftarkan routes utama.

- **`server.js`**
  Ini adalah ujung tombak aplikasinya. Tugas file ini cuma satu: mengimpor `app.js` dan menjalankannya (`listen`) di port tertentu, serta mengeksekusi koneksi ke database.

---

> *Dengan memecah kode berdasarkan fungsinya (Separation of Concerns), lu bakal jauh lebih gampang nyari bug dan nggak pusing saat harus nambah fitur baru nanti.*
