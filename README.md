# Panduan Kurikulum OBE 2027, Teknik Informatika Universitas YARSI

Versi web interaktif Buku Panduan Akademik Kurikulum OBE 2027. **Status: draf**, belum disahkan. Bobot penilaian masih berupa usulan rancangan.

Situs ini berupa berkas statis: tanpa server, basis data, atau proses *build*. Buka `index.html` untuk melihatnya di komputer sendiri.

## Memasang di GitHub Pages

1. Buka **Settings**, lalu **Pages** di repositori ini.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu tekan **Save**.
4. Tunggu satu sampai dua menit. Alamat situs muncul di halaman yang sama.

Hosting lain juga bisa dipakai: unggah semua berkas ini ke folder web.

## Melepas label Draf

Sunting `js/pengaturan.js`:

- `draf: false` menghapus label "Draf" di bagian atas;
- `bobotUsulan: false` menghapus catatan bobot penilaian;
- `ekuivalensiUsulan: false` menghapus catatan pada halaman Ekuivalensi;
- `unduhan: false` menghapus tautan unduh Word dan PDF.

## Menampilkan menu Saran

1. Buat formulir di [Google Form](https://forms.google.com) dan salin tautannya dari tombol **Kirim**.
2. Tempel di `js/pengaturan.js` pada `formulirSaran`, di antara tanda petik.

Menu **Saran**, formulir di dalam halaman, dan tautan "Beri masukan" di setiap mata kuliah dan bab akan muncul. Selama kosong, semuanya tersembunyi. Formulir hanya tampil langsung di halaman bila tautannya berawalan `docs.google.com/forms`; tautan pendek `forms.gle` tampil sebagai tombol.

## Isi folder

| Berkas | Isi |
|---|---|
| `index.html`, `css/gaya.css`, `js/app.js` | Tampilan dan fungsi situs |
| `js/pengaturan.js` | Label draf, catatan bobot, tautan unduh |
| `js/data.js` | Mata kuliah, CPL, CPMK, Sub-CPMK, bobot, trek (dari Excel kurikulum) |
| `js/buku.js` | Isi bab buku (dari naskah Word) |
| `unduhan/` | Buku versi Word dan PDF |

Huruf Figtree dan Marcellus memakai lisensi SIL Open Font License; teks lisensinya ada di folder `assets/`.
