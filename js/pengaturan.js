// Pengaturan situs. Ubah nilai true menjadi false, lalu simpan.
const PENGATURAN = {
  // Label "Draf" di bagian atas situs. Ubah ke false setelah buku disahkan.
  draf: true,
  // Catatan "Bobot penilaian masih berstatus usulan". Ubah ke false setelah bobot ditetapkan.
  bobotUsulan: true,
  // Catatan bahwa aturan ekuivalensi Kurikulum 2022 masih usulan. Ubah ke false setelah ditetapkan.
  ekuivalensiUsulan: true,
  // Tautan unduh buku Word dan PDF di bagian bawah situs.
  unduhan: true,
  // Tautan Google Form untuk saran dan masukan, disalin dari tombol Kirim di Google Form.
  // Selama masih kosong (''), menu Saran tidak ditampilkan.
  formulirSaran: 'https://docs.google.com/forms/d/e/1FAIpQLSfhmyd8MnWkzYUv5acAEhoU1RsE789SNC6ymXGDdbH7FJVSXQ/viewform',
  // Opsional: kode isian "Topik" di formulir, misalnya 'entry.123456789', supaya topik terisi otomatis.
  isianTopik: 'entry.420823581'
};
