# Praktikum Pemrograman Web I - Minggu 13
ES6, Modular JavaScript, dan Fetch API

Nama: Rayhan Mochamad Ikhbal  
NIM: 60225098  
Program Studi: Informatika, UIN K.H. Abdurrahman Wahid Pekalongan

## Menjalankan
```
git clone https://github.com/reyhanmochamadikhbal481/tugas-pemograman-web-p13.git
cd tugas-pemograman-web-p13
python3 -m http.server 8013
```
Buka http://localhost:8013. Jangan dibuka lewat file://.

## Struktur
Isi folder `demo/` pada modul diletakkan di akar repository.

- `index.html`, `css/style.css`
- `js/utils.js` (format), `js/api.js` (fetch), `js/komponen.js` (class Produk dan kartu), `js/galeri.js` (interaksi dan empat state)
- `js/form.js`, `js/newsletter.js`, `js/app.js`
- `data/produk.json`, `data/produk-kosong.json`, `img/`

## Fitur ES6
| Fitur | Alasan | Lokasi |
|---|---|---|
| const dan let | let dipakai karena nilainya berubah, const untuk referensi tetap | js/galeri.js baris 18 |
| Arrow function | Callback pendek | js/komponen.js baris 27 |
| Template literal | Menyusun teks dinamis | js/galeri.js baris 32 |
| Destructuring | Mengambil field yang diperlukan saja | js/komponen.js baris 15 |
| Spread | Memasukkan array kartu sebagai argumen | js/galeri.js baris 54 |
| Class dan getter | Data produk dan format harga menjadi satu kesatuan | js/komponen.js baris 4 |
| Module export/import | Satu berkas satu tanggung jawab | js/galeri.js baris 2 |
| async/await | Alur fetch mudah dibaca | js/galeri.js baris 45 |

## Lembar observasi
Pengujian dijalankan otomatis dengan Chromium (Playwright) pada server python3 -m http.server 8013. Pembaca layar (NVDA/VoiceOver) belum diuji.

| No | Langkah | Aksi | Output aktual | Sesuai? |
|---|---|---|---|---|
| 1 | 1.6 Refaktor | Kirim form kosong | Nama minimal 3 karakter. Pilih salah satu kategori. Pesan minimal 10 karakter. Centang persetujuan sebelum mengirim. | Ya |
| 2 | 1.6 Refaktor | Kirim form valid | Halo, saya Sari ingin menyampaikan pesan mengenai produk: Apakah kopi tersedia? | Ya |
| 3 | 1.6 Refaktor | Centang buletin | Terima kasih telah berlangganan buletin. Saat dilepas: Langganan buletin dibatalkan. | Ya |
| 4 | 2.5 success | Klik Muat ulang | 6 produk berhasil dimuat. (6 kartu) | Ya |
| 5 | 2.5 empty | Klik Uji data kosong | Belum ada produk untuk ditampilkan. (0 kartu) | Ya |
| 6 | 2.5 error | Klik Uji error 404 | Gagal memuat data: HTTP 404 File not found. Periksa koneksi lalu coba lagi. | Ya |
| 7 | 2.6 a11y | Tab + Enter pada tombol | Fokus pindah ke Uji data kosong, Enter menampilkan state empty. Kartu juga bisa dipilih dengan Enter. | Ya |
| 8 | Console | Seluruh pengujian | Tidak ada error modul. Error yang muncul hanya dari pengujian gagal yang disengaja (404 dan 500). | Ya |

Catatan: modul mencontohkan "404 Not Found", sedangkan server Python mengirim "404 File not found".

## Screenshot
### State loading (respons ditahan oleh alat uji Playwright agar sempat difoto)
![State loading (respons ditahan oleh alat uji Playwright agar sempat difoto)](docs/screenshot/01-loading.png)

### State success dan nama produk terpilih
![State success dan nama produk terpilih](docs/screenshot/02-success.png)

### State empty
![State empty](docs/screenshot/03-empty.png)

### State error HTTP 404 dengan tombol Coba lagi
![State error HTTP 404 dengan tombol Coba lagi](docs/screenshot/04-error.png)

### Fokus keyboard pada tombol
![Fokus keyboard pada tombol](docs/screenshot/05-fokus-keyboard.png)

## Cuplikan Console
```
[error] Failed to load resource: the server responded with a status of 404 (File not found)
        http://localhost:8013/data/tidak-ada.json
[error] Gagal memuat data/tidak-ada.json: HTTP 404 File not found  (js/galeri.js)
```

## Refleksi
**Kapan const tetap dapat diubah isinya?**  
Pada array atau objek, misalnya const keranjang = []; keranjang.push("kopi"). const hanya melarang variabel menunjuk ke nilai lain, bukan membekukan isinya.

**Menyalin data ke berkas JS dibanding fetch JSON**  
Data di berkas JS: kelebihannya langsung tersedia tanpa permintaan terpisah, risikonya data bercampur dengan logika sehingga setiap perubahan data berarti mengubah kode. Fetch JSON: kelebihannya data terpisah dan bisa diperbarui sendiri, risikonya permintaan bisa gagal sehingga perlu penanganan state.

**Mengapa fetch tidak melempar error untuk 404?**  
Promise fetch hanya ditolak jika permintaan gagal di tingkat jaringan. Status 404 tetap respons yang sah dari server. Penanganannya ada di js/api.js baris 6.

**Tombol Coba lagi**  
Tombol muncul pada state error dan mengulang URL terakhir. Pada URL 404 hasilnya tetap error. Pada simulasi HTTP 500 untuk produk.json, setelah simulasi dilepas tombol berhasil memuat 6 produk.

