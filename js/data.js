// Dibuat otomatis dari Excel kurikulum dan naskah buku. Jangan disunting tangan.
const DATA = {
"pl": [
{
"k": "PL01",
"u": "Sikap",
"d": "Lulusan menjadi profesional Muslim yang Smart, Compassionate, dan Reliable, beretika, adaptif, serta belajar sepanjang hayat."
},
{
"k": "PL02",
"u": "Pengetahuan",
"d": "Lulusan mampu menganalisis persoalan komputasi dan menerapkan prinsip, standar, serta disiplin ilmu lain yang relevan untuk merumuskan solusi bagi pengguna di dalam atau luar negeri."
},
{
"k": "PL03",
"u": "Keterampilan umum",
"d": "Lulusan mampu berpikir logis, kritis, dan sistematis, berkomunikasi dan memimpin dalam tim lintas disiplin dan lintas budaya, serta menghasilkan inovasi untuk masalah nyata."
},
{
"k": "PL04",
"u": "Keterampilan khusus",
"d": "Lulusan mampu mendesain, mengimplementasikan, dan mengevaluasi solusi cerdas yang aman di bidang rekayasa perangkat lunak, kecerdasan buatan dan data, atau sistem terdistribusi, khususnya untuk kesehatan dan masyarakat."
}
],
"cpl": [
{
"k": "CPL01",
"r": "Sikap",
"d": "Mampu menunjukkan akhlak Smart, Compassionate, dan Reliable (fathonah, tabligh, shiddiq, amanah) serta menerapkan etika Islam, hukum, dan etika profesi dalam mengembangkan dan menggunakan teknologi.",
"pl": [
"PL01"
],
"sks": 19.3
},
{
"k": "CPL02",
"r": "Pengetahuan",
"d": "Mampu menerapkan matematika, algoritma, prinsip, dan standar komputasi untuk menganalisis dan memecahkan permasalahan pengguna di dalam atau luar negeri.",
"pl": [
"PL02",
"PL04"
],
"sks": 21.65
},
{
"k": "CPL03",
"r": "Pengetahuan",
"d": "Mampu menganalisis permasalahan nyata dan merancang solusi teknologi informasi bersama disiplin ilmu lain serta mengelola pengerjaannya.",
"pl": [
"PL02",
"PL03"
],
"sks": 7.4
},
{
"k": "CPL04",
"r": "Pengetahuan",
"d": "Menguasai konsep teoretis informatika dan sistem komputer serta mampu mentransfer pengetahuannya ke domain permasalahan yang berbeda.",
"pl": [
"PL02"
],
"sks": 15.2
},
{
"k": "CPL05",
"r": "Keterampilan umum",
"d": "Mampu berkomunikasi, bekerja sama, dan memimpin tim serta membangun jejaring profesional dengan menjunjung akhlak seorang Muslim.",
"pl": [
"PL01",
"PL03"
],
"sks": 15.5
},
{
"k": "CPL06",
"r": "Keterampilan umum",
"d": "Mampu menunjukkan kinerja terukur dan terdokumentasi dalam menghasilkan solusi, riset, atau inovasi dengan prinsip saintifik berasaskan ruhul Islam.",
"pl": [
"PL03",
"PL04"
],
"sks": 18.1
},
{
"k": "CPL07",
"r": "Keterampilan umum",
"d": "Mampu berkomunikasi dalam bahasa Inggris, berkolaborasi antarbudaya, beradaptasi terhadap perubahan, dan belajar sepanjang hayat sebagai Muslim yang menjadi bagian dari warga global.",
"pl": [
"PL01",
"PL03"
],
"sks": 4.7
},
{
"k": "CPL08",
"r": "Keterampilan khusus",
"d": "Mampu mengolah data dan mengimplementasikan kebutuhan komputasi dengan metode, algoritma, dan kecerdasan artifisial yang sesuai, serta memverifikasi hasilnya secara bertanggung jawab.",
"pl": [
"PL02",
"PL04"
],
"sks": 24.25
},
{
"k": "CPL09",
"r": "Keterampilan khusus",
"d": "Mampu merancang, menganalisis, dan mengevaluasi antarmuka dan aplikasi interaktif dengan mempertimbangkan kebutuhan pengguna serta disiplin ilmu terkait.",
"pl": [
"PL04"
],
"sks": 4.6
},
{
"k": "CPL10",
"r": "Keterampilan khusus",
"d": "Mampu mendesain dan mengevaluasi solusi komputasi multiplatform dan terdistribusi yang aman, andal, dan memenuhi kebutuhan pengguna di dalam atau luar negeri.",
"pl": [
"PL04"
],
"sks": 13.3
}
],
"cpmk": [
{
"k": "CPMK011",
"cpl": "CPL01",
"d": "Mampu menjelaskan dan menginternalisasi nilai ketakwaan serta ajaran Islam"
},
{
"k": "CPMK012",
"cpl": "CPL01",
"d": "Mampu menunjukkan perilaku jujur, disiplin, peduli, dan bertanggung jawab dalam belajar dan bekerja"
},
{
"k": "CPMK013",
"cpl": "CPL01",
"d": "Mampu menerapkan nilai Pancasila, kewarganegaraan, dan hukum yang berlaku"
},
{
"k": "CPMK014",
"cpl": "CPL01",
"d": "Mampu menerapkan etika Islam dan etika profesi dalam keputusan tentang data, AI, dan perangkat lunak"
},
{
"k": "CPMK015",
"cpl": "CPL01",
"d": "Mampu membaca, menghafal, dan mengkaji Al-Qur'an serta mempraktikkan ibadah"
},
{
"k": "CPMK021",
"cpl": "CPL02",
"d": "Mampu menerapkan logika, matematika diskrit, aljabar linear, dan kalkulus"
},
{
"k": "CPMK022",
"cpl": "CPL02",
"d": "Mampu menerapkan statistika dan probabilitas untuk menganalisis data"
},
{
"k": "CPMK023",
"cpl": "CPL02",
"d": "Mampu merancang program terstruktur dan berorientasi objek"
},
{
"k": "CPMK024",
"cpl": "CPL02",
"d": "Mampu menganalisis kompleksitas serta memilih struktur data dan algoritma"
},
{
"k": "CPMK031",
"cpl": "CPL03",
"d": "Mampu menganalisis kebutuhan pengguna dan masalah lintas bidang"
},
{
"k": "CPMK032",
"cpl": "CPL03",
"d": "Mampu merancang solusi teknologi informasi yang memadukan sudut pandang disiplin lain"
},
{
"k": "CPMK033",
"cpl": "CPL03",
"d": "Mampu merencanakan, mengelola, dan mengevaluasi proyek teknologi informasi"
},
{
"k": "CPMK041",
"cpl": "CPL04",
"d": "Mampu menjelaskan konsep sistem komputer, sistem operasi, jaringan, basis data, dan sistem terdistribusi"
},
{
"k": "CPMK042",
"cpl": "CPL04",
"d": "Mampu mentransfer konsep informatika ke domain permasalahan yang berbeda"
},
{
"k": "CPMK043",
"cpl": "CPL04",
"d": "Mampu menjelaskan konsep kecerdasan buatan, keamanan, dan rekayasa perangkat lunak"
},
{
"k": "CPMK051",
"cpl": "CPL05",
"d": "Mampu berkomunikasi lisan dan tertulis secara efektif dalam konteks ilmiah dan profesional"
},
{
"k": "CPMK052",
"cpl": "CPL05",
"d": "Mampu bekerja sama dan memimpin tim"
},
{
"k": "CPMK053",
"cpl": "CPL05",
"d": "Mampu membangun dan memelihara jejaring profesional"
},
{
"k": "CPMK061",
"cpl": "CPL06",
"d": "Mampu menerapkan metode ilmiah: merancang eksperimen, menganalisis data, dan menafsirkan hasil"
},
{
"k": "CPMK062",
"cpl": "CPL06",
"d": "Mampu mendokumentasikan proses dan hasil pemecahan masalah secara terukur"
},
{
"k": "CPMK063",
"cpl": "CPL06",
"d": "Mampu menghasilkan inovasi berupa produk, karya ilmiah, atau usaha"
},
{
"k": "CPMK071",
"cpl": "CPL07",
"d": "Mampu memakai bahasa Inggris umum dan akademik"
},
{
"k": "CPMK072",
"cpl": "CPL07",
"d": "Mampu berkomunikasi teknis dan profesional dalam bahasa Inggris"
},
{
"k": "CPMK073",
"cpl": "CPL07",
"d": "Mampu berkolaborasi antarbudaya, beradaptasi dengan teknologi atau situasi baru, dan belajar mandiri sepanjang hayat"
},
{
"k": "CPMK081",
"cpl": "CPL08",
"d": "Mampu mengimplementasikan algoritma dan metode menjadi solusi yang teruji"
},
{
"k": "CPMK082",
"cpl": "CPL08",
"d": "Mampu mengimplementasikan dan mengevaluasi model dan agen kecerdasan artifisial secara bertanggung jawab"
},
{
"k": "CPMK083",
"cpl": "CPL08",
"d": "Mampu mengelola dan mengolah data"
},
{
"k": "CPMK084",
"cpl": "CPL08",
"d": "Mampu menerapkan praktik rekayasa modern: version control, pengujian, CI/CD, dan AI-assisted development beserta verifikasi hasilnya"
},
{
"k": "CPMK091",
"cpl": "CPL09",
"d": "Mampu merancang antarmuka dan aplikasi interaktif sesuai kebutuhan pengguna"
},
{
"k": "CPMK092",
"cpl": "CPL09",
"d": "Mampu menganalisis dan mengevaluasi kegunaan antarmuka"
},
{
"k": "CPMK101",
"cpl": "CPL10",
"d": "Mampu merancang arsitektur solusi multiplatform dan terdistribusi"
},
{
"k": "CPMK102",
"cpl": "CPL10",
"d": "Mampu menerapkan dan mengevaluasi keamanan solusi"
},
{
"k": "CPMK103",
"cpl": "CPL10",
"d": "Mampu menerapkan (deploy), mengoptimalkan, dan mengevaluasi kinerja solusi"
}
],
"bk": {
"BK01": "Social Issues and Professional Practice",
"BK02": "Security Policy and Management",
"BK03": "Project Management",
"BK04": "User Experience Design",
"BK05": "Security Issues and Principles",
"BK06": "Data and Information Management",
"BK07": "Parallel and Distributed Computing",
"BK08": "Computer Networks",
"BK09": "Security Technology and Implementation",
"BK10": "Software Design",
"BK11": "Operating Systems",
"BK12": "Data Structures, Algorithms and Complexity",
"BK13": "Programming Languages",
"BK14": "Programming Fundamentals",
"BK15": "Computing Systems Fundamentals",
"BK16": "Architecture and Organization",
"BK17": "Graphics and Visualization",
"BK18": "Intelligent Systems",
"BK19": "Platform-based Development",
"BK20": "Computational Science",
"BK21": "Discrete Structures",
"BK22": "Human-Computer Interaction",
"BK23": "Information Assurance and Security",
"BK24": "Software Development Fundamentals",
"BK25": "Software Process",
"BK26": "Systems Analysis & Design",
"BK27": "Virtual Systems and Services",
"BK28": "Software Quality, Verification and Validation",
"BK29": "Software Modeling and Analysis",
"BK30": "Pengembangan Diri",
"BK31": "Metodologi Penelitian",
"BK32": "Ruhul Islam dan Etika Komputasi Islami",
"BK33": "Informatika Interdisiplin (Kesehatan, Bisnis, Hukum, Sosial)"
},
"area": {
"AI": "Artificial Intelligence",
"AL": "Algorithmic Foundations",
"AR": "Architecture and Organization",
"DM": "Data Management",
"FPL": "Foundations of Programming Languages",
"GIT": "Graphics and Interactive Techniques",
"HCI": "Human-Computer Interaction",
"MSF": "Mathematical and Statistical Foundations",
"NC": "Networking and Communication",
"OS": "Operating Systems",
"PDC": "Parallel and Distributed Computing",
"SDF": "Software Development Fundamentals",
"SE": "Software Engineering",
"SEC": "Security",
"SEP": "Society, Ethics, and the Profession",
"SF": "Systems Fundamentals",
"SPD": "Specialized Platform Development"
},
"kel": {
"A": "Ruhul Islam dan wajib nasional",
"B": "Fondasi matematika dan algoritma",
"C": "Keilmuan inti",
"D": "Capstone, magang, blok pilihan, dan Tugas Akhir",
"E": "Global dan digital/AI",
"F": "Interdisiplin dan KKN"
},
"tek": [
"Observasi",
"Tugas/praktikum",
"Proyek/produk",
"Presentasi/uji lisan",
"UTS",
"UAS",
"Penilaian mitra"
],
"mk": [
{
"k": "MK01",
"n": "Agama 1",
"en": "Islamic Studies 1: Foundations",
"sks": 2,
"t": 2,
"p": 0,
"smt": 1,
"kat": "MKWU",
"kel": "A",
"pra": "",
"pr": [],
"d": "Dasar akidah, sumber syariat, dan kedudukan ilmu dalam Islam sebagai landasan karakter Smart, Compassionate, Reliable.",
"bk": [
"BK30",
"BK32"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK011",
"b": 50,
"t": [
0,
0,
0,
0,
25,
25,
0
],
"s": [
"Menjelaskan sumber dan prinsip dasar syariat Islam",
"Mengaitkan niat dan tujuan menuntut ilmu dengan peran sebagai calon profesional informatika"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK015",
"b": 40,
"t": [
0,
20,
0,
20,
0,
0,
0
],
"s": [
"Membaca Al-Qur'an dengan tajwid dasar sesuai hasil tes penempatan"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 10,
"t": [
10,
0,
0,
0,
0,
0,
0
],
"s": [
"Menunjukkan kejujuran akademik dan tanggung jawab pada tugas, dinilai dengan rubrik perilaku"
]
}
]
},
{
"k": "MK02",
"n": "Pancasila",
"en": "Pancasila",
"sks": 2,
"t": 2,
"p": 0,
"smt": 1,
"kat": "MKWU",
"kel": "A",
"pra": "",
"pr": [],
"d": "Pancasila sebagai dasar negara dan sumber etika dalam kehidupan digital, sosial, dan profesional.",
"bk": [
"BK01",
"BK30"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK013",
"b": 60,
"t": [
0,
0,
0,
0,
30,
30,
0
],
"s": [
"Menjelaskan nilai Pancasila sebagai dasar negara dan sistem etika",
"Menganalisis kasus sosial-digital dengan nilai Pancasila"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 15,
"t": [
15,
0,
0,
0,
0,
0,
0
],
"s": [
"Menunjukkan sikap menghargai perbedaan dalam diskusi kelompok"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 25,
"t": [
0,
10,
0,
15,
0,
0,
0
],
"s": [
"Menyajikan analisis kasus secara lisan dan tertulis"
]
}
]
},
{
"k": "MK03",
"n": "Bahasa Indonesia",
"en": "Indonesian Language",
"sks": 2,
"t": 2,
"p": 0,
"smt": 1,
"kat": "MKWU",
"kel": "A",
"pra": "",
"pr": [],
"d": "Bahasa Indonesia ragam ilmiah untuk laporan teknis, artikel, dan presentasi.",
"bk": [
"BK30",
"BK31"
],
"ka": [
"SEP"
],
"c": [
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 75,
"t": [
0,
20,
0,
0,
25,
30,
0
],
"s": [
"Menulis teks ilmiah yang runtut dan taat kaidah",
"Menyajikan laporan teknis secara lisan"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK062",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menyusun laporan pendek dengan sitasi dan daftar pustaka yang benar"
]
}
]
},
{
"k": "MK04",
"n": "Bahasa Inggris",
"en": "English",
"sks": 2,
"t": 2,
"p": 0,
"smt": 1,
"kat": "MK Wajib Program Studi",
"kel": "E",
"pra": "",
"pr": [],
"d": "Penguatan empat keterampilan bahasa Inggris dengan teks akademik; hasil tes awal dipakai untuk pemetaan kelas.",
"bk": [
"BK30"
],
"ka": [],
"c": [
{
"cpl": "CPL07",
"cpmk": "CPMK071",
"b": 70,
"t": [
0,
15,
0,
0,
25,
30,
0
],
"s": [
"Memahami gagasan utama teks akademik",
"Menulis paragraf akademik yang runtut"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 30,
"t": [
0,
0,
0,
30,
0,
0,
0
],
"s": [
"Berpartisipasi dalam percakapan lintas budaya dengan sopan dan percaya diri"
]
}
]
},
{
"k": "MK05",
"n": "Literasi Digital dan Kecerdasan Artifisial",
"en": "Digital and AI Literacy",
"sks": 2,
"t": 1,
"p": 1,
"smt": 1,
"kat": "MK Wajib Program Studi",
"kel": "E",
"pra": "",
"pr": [],
"d": "Literasi digital dan data, cara kerja AI generatif, pemakaian AI untuk belajar secara bertanggung jawab, etika dan regulasi AI (bias, hak cipta, dan etika Islam), serta keamanan dan privasi pribadi.",
"bk": [
"BK01",
"BK06",
"BK18"
],
"ka": [
"AI",
"DM",
"SEP"
],
"c": [
{
"cpl": "CPL04",
"cpmk": "CPMK042",
"b": 40,
"t": [
0,
0,
0,
0,
20,
20,
0
],
"s": [
"Menjelaskan cara kerja, manfaat, dan keterbatasan sistem digital dan AI",
"Memilih alat digital yang tepat untuk satu masalah bidang lain"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK083",
"b": 25,
"t": [
0,
25,
0,
0,
0,
0,
0
],
"s": [
"Mengumpulkan, membersihkan, dan menyajikan data sederhana secara benar"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 35,
"t": [
0,
10,
25,
0,
0,
0,
0
],
"s": [
"Menyusun panduan pribadi pemakaian AI yang jujur, aman, dan sesuai etika Islam",
"Mengidentifikasi bias, halusinasi, dan risiko privasi pada keluaran AI"
]
}
]
},
{
"k": "MK06",
"n": "Algoritma dan Pemrograman 1",
"en": "Algorithms and Programming 1",
"sks": 4,
"t": 2,
"p": 2,
"smt": 1,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "",
"pr": [],
"d": "Dasar algoritma dan pemrograman terstruktur: tipe data, percabangan, pengulangan, fungsi, larik, pengujian, dan debugging.",
"bk": [
"BK13",
"BK14"
],
"ka": [
"SDF"
],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK023",
"b": 65,
"t": [
0,
15,
0,
0,
25,
25,
0
],
"s": [
"Merancang algoritma dengan percabangan, pengulangan, dan fungsi sesuai spesifikasi",
"Memodularkan solusi dengan fungsi dan larik"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 20,
"t": [
0,
20,
0,
0,
0,
0,
0
],
"s": [
"Menulis, menguji, dan memperbaiki galat program secara mandiri"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 15,
"t": [
5,
0,
0,
10,
0,
0,
0
],
"s": [
"Mempertahankan kode buatan sendiri dalam uji lisan singkat, termasuk mengungkap bantuan AI"
]
}
]
},
{
"k": "MK07",
"n": "Matematika Diskrit",
"en": "Discrete Mathematics",
"sks": 3,
"t": 3,
"p": 0,
"smt": 1,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "",
"pr": [],
"d": "Logika, himpunan, relasi, fungsi, induksi, rekursi, kombinatorika, graf, dan pohon.",
"bk": [
"BK21"
],
"ka": [
"MSF"
],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK021",
"b": 85,
"t": [
0,
15,
0,
0,
35,
35,
0
],
"s": [
"Menyusun argumen logis dan pembuktian sederhana",
"Menyelesaikan masalah kombinatorika, graf, dan pohon"
]
},
{
"cpl": "CPL04",
"cpmk": "CPMK042",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Memodelkan satu persoalan informatika dengan struktur diskrit"
]
}
]
},
{
"k": "MK08",
"n": "Kalkulus",
"en": "Calculus",
"sks": 3,
"t": 3,
"p": 0,
"smt": 1,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "",
"pr": [],
"d": "Fungsi, limit, turunan, integral, deret, turunan parsial, dan gradien sebagai dasar optimasi dan pembelajaran mesin.",
"bk": [
"BK20"
],
"ka": [],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK021",
"b": 90,
"t": [
0,
10,
0,
0,
40,
40,
0
],
"s": [
"Menerapkan limit, turunan, dan integral pada masalah komputasi",
"Menghitung gradien untuk masalah optimasi sederhana"
]
},
{
"cpl": "CPL04",
"cpmk": "CPMK042",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Memodelkan satu masalah optimasi informatika dengan kalkulus"
]
}
]
},
{
"k": "MK09",
"n": "Agama 2",
"en": "Islamic Studies 2: Fiqh of Worship",
"sks": 1,
"t": 1,
"p": 0,
"smt": 2,
"kat": "MKWU",
"kel": "A",
"pra": "MK01",
"pr": [
"MK01"
],
"d": "Fikih ibadah dan praktiknya, termasuk perawatan jenazah.",
"bk": [
"BK30",
"BK32"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK011",
"b": 45,
"t": [
0,
0,
0,
0,
20,
25,
0
],
"s": [
"Menjelaskan ketentuan ibadah wajib dan sunah"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK015",
"b": 55,
"t": [
15,
0,
0,
40,
0,
0,
0
],
"s": [
"Mempraktikkan ibadah dan perawatan jenazah sesuai tuntunan"
]
}
]
},
{
"k": "MK10",
"n": "Kewarganegaraan",
"en": "Civic Education",
"sks": 2,
"t": 2,
"p": 0,
"smt": 2,
"kat": "MKWU",
"kel": "A",
"pra": "",
"pr": [],
"d": "Identitas nasional, konstitusi, hak dan kewajiban warga negara, serta kewargaan digital.",
"bk": [
"BK01",
"BK30"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK013",
"b": 60,
"t": [
0,
0,
0,
0,
30,
30,
0
],
"s": [
"Menganalisis hak dan kewajiban warga negara, termasuk di ruang digital"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 15,
"t": [
15,
0,
0,
0,
0,
0,
0
],
"s": [
"Menunjukkan tanggung jawab dalam kerja kelompok"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 25,
"t": [
0,
10,
0,
15,
0,
0,
0
],
"s": [
"Menyampaikan gagasan kebangsaan secara santun dan berbasis fakta"
]
}
]
},
{
"k": "MK11",
"n": "Pengembangan Karakter dan Kecakapan Interpersonal",
"en": "Character Building and Interpersonal Skills",
"sks": 3,
"t": 2,
"p": 1,
"smt": 2,
"kat": "MK Wajib Program Studi",
"kel": "E",
"pra": "",
"pr": [],
"d": "Akhlak dan karakter Islami (amanah, disiplin, tanggung jawab), komunikasi lisan dan tertulis, presentasi, mendengarkan aktif dan umpan balik, kerja tim dan pengelolaan konflik, etiket dan jejaring profesional, serta rencana pengembangan diri, dengan pembelajaran berbasis pengalaman dan proyek tim.",
"bk": [
"BK01",
"BK30",
"BK32"
],
"ka": [
"SEP"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 20,
"t": [
20,
0,
0,
0,
0,
0,
0
],
"s": [
"Menunjukkan kejujuran, disiplin, amanah, dan tanggung jawab dalam tugas pribadi dan kelompok"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 25,
"t": [
0,
10,
0,
15,
0,
0,
0
],
"s": [
"Menyampaikan gagasan secara lisan dan tertulis dengan jelas, runtut, dan santun",
"Mendengarkan secara aktif serta memberi dan menerima umpan balik secara konstruktif"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Bekerja sama dalam tim, berbagi peran, dan mengelola konflik secara konstruktif"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK053",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Membangun citra diri dan jejaring profesional, termasuk profil daring yang beretika"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 20,
"t": [
0,
20,
0,
0,
0,
0,
0
],
"s": [
"Menyusun rencana pengembangan diri dan berkolaborasi dengan rekan yang berbeda latar belakang"
]
}
]
},
{
"k": "MK12",
"n": "Aljabar Linear",
"en": "Linear Algebra",
"sks": 3,
"t": 3,
"p": 0,
"smt": 2,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "",
"pr": [],
"d": "Sistem persamaan linear, matriks, determinan, ruang vektor, transformasi linear, nilai eigen, dan dekomposisi matriks untuk AI dan grafika.",
"bk": [
"BK20",
"BK21"
],
"ka": [
"MSF"
],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK021",
"b": 80,
"t": [
0,
0,
0,
0,
40,
40,
0
],
"s": [
"Menerapkan operasi matriks, ruang vektor, dan transformasi linear",
"Menghitung dan menafsirkan nilai eigen serta dekomposisi matriks"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 20,
"t": [
0,
20,
0,
0,
0,
0,
0
],
"s": [
"Mengimplementasikan komputasi matriks dengan pustaka pemrograman"
]
}
]
},
{
"k": "MK13",
"n": "Algoritma dan Pemrograman 2",
"en": "Algorithms and Programming 2",
"sks": 4,
"t": 2,
"p": 2,
"smt": 2,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "MK06",
"pr": [
"MK06"
],
"d": "Rekursi, pencarian, pengurutan, dan analisis kompleksitas dasar, dilanjutkan dengan kelas, enkapsulasi, pewarisan, polimorfisme, penanganan eksepsi, berkas, pemrograman fungsional dengan fungsi orde tinggi, dan pengujian unit.",
"bk": [
"BK12",
"BK13",
"BK14",
"BK24"
],
"ka": [
"AL",
"FPL",
"SDF",
"SE"
],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK023",
"b": 30,
"t": [
0,
10,
0,
0,
20,
0,
0
],
"s": [
"Merancang kelas dan hubungan antar kelas sesuai prinsip berorientasi objek",
"Merancang solusi rekursif dan modular, termasuk gaya fungsional dengan fungsi orde tinggi"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 30,
"t": [
0,
0,
30,
0,
0,
0,
0
],
"s": [
"Mengembangkan aplikasi kecil berorientasi objek yang lolos uji fungsional"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK084",
"b": 20,
"t": [
0,
20,
0,
0,
0,
0,
0
],
"s": [
"Memakai version control dan pengujian unit dalam pengembangan"
]
},
{
"cpl": "CPL02",
"cpmk": "CPMK024",
"b": 20,
"t": [
0,
0,
0,
0,
0,
20,
0
],
"s": [
"Menganalisis kebenaran dan kompleksitas dasar suatu algoritma",
"Memilih algoritma pencarian dan pengurutan yang tepat"
]
}
]
},
{
"k": "MK14",
"n": "Basis Data",
"en": "Database Systems",
"sks": 3,
"t": 2,
"p": 1,
"smt": 2,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK06",
"pr": [
"MK06"
],
"d": "Pemodelan data, normalisasi, SQL, transaksi, serta pengantar NoSQL dan tata kelola data.",
"bk": [
"BK06"
],
"ka": [
"DM",
"SEP"
],
"c": [
{
"cpl": "CPL04",
"cpmk": "CPMK041",
"b": 45,
"t": [
0,
0,
0,
0,
25,
20,
0
],
"s": [
"Menjelaskan model relasional, normalisasi, dan transaksi"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK083",
"b": 45,
"t": [
0,
25,
20,
0,
0,
0,
0
],
"s": [
"Merancang skema basis data dari kebutuhan pengguna",
"Menulis kueri SQL untuk kebutuhan operasional dan analitik"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menerapkan prinsip amanah dan pelindungan data pribadi pada rancangan basis data"
]
}
]
},
{
"k": "MK15",
"n": "Statistika dan Probabilitas",
"en": "Statistics and Probability",
"sks": 4,
"t": 2,
"p": 2,
"smt": 2,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "",
"pr": [],
"d": "Statistika deskriptif, peluang, distribusi, estimasi, uji hipotesis, dan regresi, serta praktikum analitik data dengan data nyata.",
"bk": [
"BK20"
],
"ka": [
"AI",
"MSF"
],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK022",
"b": 65,
"t": [
0,
0,
0,
0,
30,
35,
0
],
"s": [
"Menerapkan konsep peluang dan distribusi",
"Melakukan estimasi, uji hipotesis, dan regresi"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 35,
"t": [
0,
15,
20,
0,
0,
0,
0
],
"s": [
"Menafsirkan hasil analisis data secara jujur dan mengomunikasikan ketidakpastiannya"
]
}
]
},
{
"k": "MK17",
"n": "Agama 3",
"en": "Islamic Studies 3: Fiqh of Muamalah and Munakahah",
"sks": 1,
"t": 1,
"p": 0,
"smt": 3,
"kat": "MKWU",
"kel": "A",
"pra": "MK09",
"pr": [
"MK09"
],
"d": "Fikih muamalah dan munakahah, termasuk transaksi dan akad digital.",
"bk": [
"BK30",
"BK32"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK011",
"b": 45,
"t": [
0,
0,
0,
0,
20,
25,
0
],
"s": [
"Menjelaskan prinsip muamalah dan munakahah"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 25,
"t": [
0,
25,
0,
0,
0,
0,
0
],
"s": [
"Menilai satu praktik transaksi digital dengan kaidah muamalah"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK015",
"b": 30,
"t": [
0,
0,
0,
30,
0,
0,
0
],
"s": [
"Mempraktikkan imam salat atau tilawah sesuai rubrik"
]
}
]
},
{
"k": "MK18",
"n": "Kecerdasan Buatan",
"en": "Artificial Intelligence",
"sks": 3,
"t": 2,
"p": 1,
"smt": 3,
"kat": "MK Wajib Program Studi",
"kel": "E",
"pra": "MK08, MK12, MK15",
"pr": [
"MK08",
"MK12",
"MK15"
],
"d": "Pencarian, representasi pengetahuan, pembelajaran mesin dasar, jaringan saraf, serta AI yang bertanggung jawab (keadilan, transparansi, dan tata kelola model). Diselenggarakan sebagai kelas global dengan materi berbahasa Inggris.",
"bk": [
"BK18"
],
"ka": [
"AI"
],
"c": [
{
"cpl": "CPL04",
"cpmk": "CPMK043",
"b": 45,
"t": [
0,
0,
0,
0,
25,
20,
0
],
"s": [
"Menjelaskan pendekatan pencarian, penalaran, dan pembelajaran mesin"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK082",
"b": 45,
"t": [
0,
20,
25,
0,
0,
0,
0
],
"s": [
"Melatih dan mengevaluasi model dengan metrik yang sesuai",
"Menjelaskan keputusan model dan potensi biasnya"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK072",
"b": 10,
"t": [
0,
0,
0,
10,
0,
0,
0
],
"s": [
"Mempresentasikan hasil proyek dalam bahasa Inggris"
]
}
]
},
{
"k": "MK19",
"n": "Organisasi Komputer dan Sistem Operasi",
"en": "Computer Organization and Operating Systems",
"sks": 4,
"t": 3,
"p": 1,
"smt": 3,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "",
"pr": [],
"d": "Representasi data, organisasi dan arsitektur komputer, proses, memori, sistem berkas, dan virtualisasi dasar.",
"bk": [
"BK11",
"BK15",
"BK16"
],
"ka": [
"AR",
"FPL",
"OS",
"SF"
],
"c": [
{
"cpl": "CPL04",
"cpmk": "CPMK041",
"b": 70,
"t": [
0,
0,
0,
0,
35,
35,
0
],
"s": [
"Menjelaskan alur eksekusi instruksi dan organisasi memori",
"Menjelaskan manajemen proses, memori, dan berkas pada sistem operasi"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 30,
"t": [
0,
30,
0,
0,
0,
0,
0
],
"s": [
"Mengoperasikan sistem Linux dan menulis skrip otomasi sederhana"
]
}
]
},
{
"k": "MK20",
"n": "Struktur Data dan Desain Pola",
"en": "Data Structures and Design Patterns",
"sks": 4,
"t": 2,
"p": 2,
"smt": 3,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "MK07, MK13",
"pr": [
"MK07",
"MK13"
],
"d": "Larik dinamis, senarai, tumpukan, antrean, pohon, graf, hashing, dan pengantar pola desain.",
"bk": [
"BK10",
"BK12",
"BK14"
],
"ka": [
"AL",
"SDF",
"SE"
],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK024",
"b": 60,
"t": [
0,
0,
0,
0,
30,
30,
0
],
"s": [
"Memilih struktur data yang tepat dengan alasan kompleksitas",
"Menganalisis operasi pada pohon, graf, dan tabel hash"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 25,
"t": [
0,
25,
0,
0,
0,
0,
0
],
"s": [
"Mengimplementasikan struktur data dan pola desain dalam kode teruji"
]
},
{
"cpl": "CPL02",
"cpmk": "CPMK023",
"b": 15,
"t": [
0,
0,
15,
0,
0,
0,
0
],
"s": [
"Menerapkan pola desain untuk memperbaiki struktur program"
]
}
]
},
{
"k": "MK21",
"n": "Desain dan Pemrograman Web",
"en": "Web Design and Programming",
"sks": 3,
"t": 1,
"p": 2,
"smt": 3,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK13, MK14",
"pr": [
"MK13",
"MK14"
],
"d": "Pengembangan web full-stack: antarmuka responsif, API, akses basis data, autentikasi, dan penerapan.",
"bk": [
"BK19",
"BK24"
],
"ka": [
"FPL",
"HCI",
"SDF",
"SE",
"SEC",
"SEP",
"SPD"
],
"c": [
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 40,
"t": [
0,
20,
0,
0,
20,
0,
0
],
"s": [
"Membangun aplikasi web dinamis yang terhubung ke basis data"
]
},
{
"cpl": "CPL09",
"cpmk": "CPMK091",
"b": 20,
"t": [
0,
0,
20,
0,
0,
0,
0
],
"s": [
"Mengimplementasikan antarmuka responsif dan aksesibel"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK084",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menerapkan version control, code review, dan bantuan AI yang terdokumentasi"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK102",
"b": 15,
"t": [
0,
0,
0,
0,
0,
15,
0
],
"s": [
"Mencegah kerentanan web yang umum pada aplikasi buatan sendiri"
]
}
]
},
{
"k": "MK22",
"n": "Interaksi Manusia Komputer",
"en": "Human-Computer Interaction",
"sks": 3,
"t": 2,
"p": 1,
"smt": 3,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK05",
"pr": [
"MK05"
],
"d": "Riset pengguna, desain berpusat pada manusia, prototipe, evaluasi usability, dan aksesibilitas.",
"bk": [
"BK04",
"BK17",
"BK22"
],
"ka": [
"HCI",
"SEP"
],
"c": [
{
"cpl": "CPL03",
"cpmk": "CPMK031",
"b": 20,
"t": [
0,
20,
0,
0,
0,
0,
0
],
"s": [
"Menggali kebutuhan pengguna dengan metode riset yang sesuai"
]
},
{
"cpl": "CPL09",
"cpmk": "CPMK091",
"b": 40,
"t": [
0,
0,
25,
0,
15,
0,
0
],
"s": [
"Merancang prototipe interaktif berdasarkan temuan pengguna"
]
},
{
"cpl": "CPL09",
"cpmk": "CPMK092",
"b": 40,
"t": [
0,
0,
15,
0,
0,
25,
0
],
"s": [
"Mengevaluasi usability dan aksesibilitas dengan metrik terukur"
]
}
]
},
{
"k": "MK23",
"n": "Rekayasa Perangkat Lunak",
"en": "Software Engineering",
"sks": 3,
"t": 2,
"p": 1,
"smt": 3,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK13",
"pr": [
"MK13"
],
"d": "Siklus hidup dan proses perangkat lunak, pengantar kebutuhan, arsitektur, pengujian, manajemen proyek agile, CI/CD, dan pengantar DevSecOps.",
"bk": [
"BK03",
"BK10",
"BK24",
"BK25",
"BK26",
"BK28",
"BK29"
],
"ka": [
"SDF",
"SE"
],
"c": [
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 20,
"t": [
0,
0,
0,
0,
20,
0,
0
],
"s": [
"Merancang arsitektur perangkat lunak dengan pola desain yang tepat serta menurunkan rancangan dari spesifikasi kebutuhan yang sudah ada"
]
},
{
"cpl": "CPL03",
"cpmk": "CPMK033",
"b": 30,
"t": [
0,
15,
15,
0,
0,
0,
0
],
"s": [
"Merencanakan dan memantau proyek dengan kerangka agile"
]
},
{
"cpl": "CPL04",
"cpmk": "CPMK043",
"b": 25,
"t": [
0,
0,
0,
0,
0,
25,
0
],
"s": [
"Menjelaskan proses, arsitektur, dan penjaminan mutu perangkat lunak"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK084",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menjalankan pengujian otomatis dan integrasi berkelanjutan pada proyek tim"
]
}
]
},
{
"k": "MK24",
"n": "Agama 4",
"en": "Islamic Studies 4: History and Islamic Thought",
"sks": 1,
"t": 1,
"p": 0,
"smt": 4,
"kat": "MKWU",
"kel": "A",
"pra": "MK17",
"pr": [
"MK17"
],
"d": "Sejarah peradaban dan pemikiran Islam serta sumbangannya bagi ilmu pengetahuan.",
"bk": [
"BK30",
"BK32"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK011",
"b": 55,
"t": [
0,
0,
0,
0,
25,
30,
0
],
"s": [
"Menjelaskan perkembangan ilmu dan peradaban Islam"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK015",
"b": 20,
"t": [
0,
20,
0,
0,
0,
0,
0
],
"s": [
"Mengkaji ayat Al-Qur'an yang relevan dengan ilmu pengetahuan dan teknologi"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 25,
"t": [
0,
0,
0,
25,
0,
0,
0
],
"s": [
"Menyampaikan kajian singkat atau khutbah secara runtut"
]
}
]
},
{
"k": "MK25",
"n": "Kewirausahaan Teknologi",
"en": "Technology Entrepreneurship",
"sks": 3,
"t": 1,
"p": 2,
"smt": 4,
"kat": "MK Wajib Program Studi",
"kel": "F",
"pra": "MK05",
"pr": [
"MK05"
],
"d": "Pola pikir wirausaha, validasi masalah dan pasar, model bisnis, keuangan usaha rintisan, dan pitching dengan prinsip muamalah. Tim lintas prodi mengembangkan prototipe dan mengujinya ke calon pengguna.",
"bk": [
"BK01",
"BK03",
"BK33"
],
"ka": [],
"c": [
{
"cpl": "CPL03",
"cpmk": "CPMK032",
"b": 20,
"t": [
0,
0,
20,
0,
0,
0,
0
],
"s": [
"Mengembangkan solusi yang memadukan aspek teknologi, bisnis, dan hukum"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 35,
"t": [
0,
15,
20,
0,
0,
0,
0
],
"s": [
"Menghasilkan prototipe tervalidasi pengguna dan model bisnisnya"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 25,
"t": [
10,
0,
0,
15,
0,
0,
0
],
"s": [
"Memimpin salah satu tahap pengembangan usaha dan melakukan pitching"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK053",
"b": 20,
"t": [
0,
0,
0,
0,
0,
0,
20
],
"s": [
"Memperoleh umpan balik dari mitra, mentor, atau calon pengguna"
]
}
]
},
{
"k": "MK26",
"n": "Grafika Komputer",
"en": "Computer Graphics",
"sks": 2,
"t": 1,
"p": 1,
"smt": 4,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK12, MK13",
"pr": [
"MK12",
"MK13"
],
"d": "Model warna, citra raster dan vektor, sistem koordinat, transformasi 2D dan 3D dengan matriks, proyeksi dan kamera, pipeline rendering, pencahayaan dan tekstur, animasi dan interaksi dasar, serta visualisasi data yang jujur dan mudah dibaca, dengan WebGL/OpenGL dan kasus visualisasi medis serta media edukasi.",
"bk": [
"BK17",
"BK20"
],
"ka": [
"GIT",
"MSF"
],
"c": [
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 40,
"t": [
0,
25,
15,
0,
0,
0,
0
],
"s": [
"Mengimplementasikan transformasi, proyeksi, dan pipeline rendering 2D/3D dengan API grafis (WebGL/OpenGL)",
"Membangun visualisasi data dan aplikasi grafis interaktif dengan pencahayaan, tekstur, dan animasi dasar"
]
},
{
"cpl": "CPL02",
"cpmk": "CPMK021",
"b": 20,
"t": [
0,
0,
0,
0,
20,
0,
0
],
"s": [
"Menerapkan aljabar linear (vektor, matriks, koordinat homogen) pada transformasi geometri dan kamera"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 20,
"t": [
0,
0,
20,
0,
0,
0,
0
],
"s": [
"Mengevaluasi hasil render dan visualisasi secara terukur (kinerja, akurasi, keterbacaan)"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 10,
"t": [
0,
0,
0,
10,
0,
0,
0
],
"s": [
"Menyajikan hasil visualisasi dan karya grafis kepada pengguna nonteknis"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menjaga privasi data medis dan menghindari visualisasi yang menyesatkan"
]
}
]
},
{
"k": "MK27",
"n": "Jaringan Komputer",
"en": "Computer Networks",
"sks": 3,
"t": 2,
"p": 1,
"smt": 4,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK19",
"pr": [
"MK19"
],
"d": "Model berlapis, pengalamatan, switching, routing, layanan jaringan, dan pemantauan dasar; memakai Cisco Networking Academy.",
"bk": [
"BK08"
],
"ka": [
"NC"
],
"c": [
{
"cpl": "CPL04",
"cpmk": "CPMK041",
"b": 50,
"t": [
0,
0,
0,
0,
25,
25,
0
],
"s": [
"Menjelaskan protokol dan pengalamatan jaringan"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Merancang topologi dan pengalamatan jaringan skala menengah"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 25,
"t": [
0,
25,
0,
0,
0,
0,
0
],
"s": [
"Mengonfigurasi switch dan router pada simulator atau perangkat"
]
}
]
},
{
"k": "MK28",
"n": "Desain dan Analisis Algoritma",
"en": "Design and Analysis of Algorithms",
"sks": 3,
"t": 3,
"p": 0,
"smt": 4,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "MK07, MK20",
"pr": [
"MK07",
"MK20"
],
"d": "Analisis kompleksitas, divide and conquer, greedy, pemrograman dinamis, algoritma graf, dan kelas NP.",
"bk": [
"BK12",
"BK20"
],
"ka": [
"AL",
"SF"
],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK024",
"b": 70,
"t": [
0,
0,
0,
0,
35,
35,
0
],
"s": [
"Menganalisis kompleksitas waktu dan ruang",
"Merancang algoritma dengan paradigma yang sesuai"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Membandingkan kinerja algoritma lewat eksperimen terukur"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mengimplementasikan algoritma yang efisien dan benar"
]
}
]
},
{
"k": "MK29",
"n": "Pemrograman Berbasis Platform",
"en": "Platform-Based Programming",
"sks": 3,
"t": 1,
"p": 2,
"smt": 4,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK13, MK21",
"pr": [
"MK13",
"MK21"
],
"d": "Pengembangan aplikasi mobile yang memakai API, basis data lokal, dan sensor perangkat.",
"bk": [
"BK13",
"BK19"
],
"ka": [
"FPL",
"SPD"
],
"c": [
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 35,
"t": [
0,
15,
0,
0,
20,
0,
0
],
"s": [
"Mengembangkan aplikasi mobile yang memakai API dan penyimpanan lokal"
]
},
{
"cpl": "CPL09",
"cpmk": "CPMK091",
"b": 20,
"t": [
0,
0,
20,
0,
0,
0,
0
],
"s": [
"Merancang antarmuka mobile sesuai pedoman platform"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Merancang arsitektur aplikasi yang mudah dipelihara"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 20,
"t": [
0,
0,
0,
0,
0,
20,
0
],
"s": [
"Mengukur dan memperbaiki kinerja aplikasi"
]
}
]
},
{
"k": "MK30",
"n": "Analisis Kebutuhan dan Perancangan Sistem",
"en": "Requirements Analysis and System Design",
"sks": 4,
"t": 2,
"p": 2,
"smt": 4,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK14, MK23",
"pr": [
"MK14",
"MK23"
],
"d": "Elisitasi kebutuhan, pemodelan proses dan data, UML, perancangan arsitektur, basis data, dan antarmuka, serta penyusunan dokumen spesifikasi dari kasus klien nyata.",
"bk": [
"BK04",
"BK10",
"BK26",
"BK29"
],
"ka": [
"DM",
"HCI",
"SE",
"SEP",
"SF"
],
"c": [
{
"cpl": "CPL03",
"cpmk": "CPMK031",
"b": 30,
"t": [
0,
15,
0,
0,
15,
0,
0
],
"s": [
"Menggali dan menganalisis kebutuhan sistem dari klien nyata"
]
},
{
"cpl": "CPL09",
"cpmk": "CPMK091",
"b": 15,
"t": [
0,
0,
15,
0,
0,
0,
0
],
"s": [
"Merancang antarmuka dan alur pengguna berdasarkan kebutuhan"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 30,
"t": [
0,
0,
10,
0,
0,
20,
0
],
"s": [
"Memodelkan proses, data, dan arsitektur sistem dengan notasi baku"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK062",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menyusun dokumen spesifikasi kebutuhan dan rancangan sistem"
]
}
]
},
{
"k": "MK31",
"n": "Teori Komputasi",
"en": "Theory of Computation",
"sks": 2,
"t": 2,
"p": 0,
"smt": 4,
"kat": "MK Wajib Program Studi",
"kel": "B",
"pra": "MK07, MK13, MK20",
"pr": [
"MK07",
"MK13",
"MK20"
],
"d": "Automata, ekspresi reguler, grammar, mesin Turing, keterputusan, dan batas komputasi, dengan proyek kecil membangun pengurai (parser) sederhana. Sistem tipe, model memori, serta cara kerja kompilator dan interpreter dikenalkan secara ringkas.",
"bk": [
"BK12",
"BK13",
"BK21"
],
"ka": [
"AL",
"FPL",
"SF"
],
"c": [
{
"cpl": "CPL02",
"cpmk": "CPMK021",
"b": 45,
"t": [
0,
10,
0,
0,
25,
10,
0
],
"s": [
"Memodelkan bahasa dengan automata, ekspresi reguler, dan grammar",
"Menerapkan ekspresi reguler dan automata untuk validasi input dan pemrosesan teks"
]
},
{
"cpl": "CPL02",
"cpmk": "CPMK024",
"b": 20,
"t": [
0,
0,
0,
0,
0,
20,
0
],
"s": [
"Menjelaskan masalah yang tidak dapat diputuskan dan batas kemampuan komputasi"
]
},
{
"cpl": "CPL04",
"cpmk": "CPMK042",
"b": 10,
"t": [
0,
0,
0,
0,
0,
10,
0
],
"s": [
"Menjelaskan secara ringkas sistem tipe, model memori, serta perbedaan cara kerja kompilator dan interpreter"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Membangun pengurai (parser) sederhana untuk bahasa kecil berdasarkan grammar"
]
}
]
},
{
"k": "MK32",
"n": "Agama 5: Literasi Al-Qur’an dan Etika Komputasi Islami",
"en": "Qur'anic Literacy and Islamic Computing Ethics",
"sks": 1,
"t": 1,
"p": 0,
"smt": 5,
"kat": "MKWU",
"kel": "A",
"pra": "MK24",
"pr": [
"MK24"
],
"d": "Standar baca dan hafalan Al-Qur’an sebelum Tugas Akhir, serta kajian etika komputasi Islami.",
"bk": [
"BK30",
"BK32"
],
"ka": [
"SEP"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK015",
"b": 50,
"t": [
0,
0,
0,
50,
0,
0,
0
],
"s": [
"Membaca Al-Qur'an sesuai standar kelulusan",
"Menghafal surah juz 30 sesuai ketentuan prodi (kurikulum 2022: minimal 17 surah)"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 50,
"t": [
0,
25,
0,
0,
0,
25,
0
],
"s": [
"Menganalisis kasus AI, data, atau perangkat lunak dengan maqashid syariah"
]
}
]
},
{
"k": "MK33",
"n": "Kuliah Kerja Nyata Tematik",
"en": "Thematic Community Service",
"sks": 3,
"t": 0,
"p": 3,
"smt": 5,
"kat": "MKWU",
"kel": "F",
"pra": "Minimal 70 SKS lulus",
"pr": [],
"d": "KKN 4–6 minggu dalam kelompok lintas prodi dengan tema SDGs dan nilai Islam; hasil inovasi mahasiswa dipadukan dengan pengabdian masyarakat dosen.",
"bk": [
"BK01",
"BK32",
"BK33"
],
"ka": [
"SEP"
],
"c": [
{
"cpl": "CPL03",
"cpmk": "CPMK031",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Memetakan masalah masyarakat bersama warga"
]
},
{
"cpl": "CPL03",
"cpmk": "CPMK032",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menerapkan solusi tepat guna yang berkelanjutan"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 25,
"t": [
10,
0,
0,
0,
0,
0,
15
],
"s": [
"Memimpin dan bekerja dalam kelompok lintas prodi"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 15,
"t": [
0,
0,
0,
0,
0,
0,
15
],
"s": [
"Menunjukkan kepedulian, amanah, dan santun menurut penilaian mitra"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 20,
"t": [
0,
0,
0,
20,
0,
0,
0
],
"s": [
"Mengomunikasikan program dan dampaknya kepada warga"
]
}
]
},
{
"k": "MK34",
"n": "Keamanan Siber dan Kriptografi",
"en": "Cybersecurity and Cryptography",
"sks": 3,
"t": 2,
"p": 1,
"smt": 5,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK19, MK27",
"pr": [
"MK19",
"MK27"
],
"d": "Prinsip keamanan, kriptografi, keamanan jaringan dan aplikasi, manajemen risiko, serta pelindungan data pribadi.",
"bk": [
"BK02",
"BK05",
"BK09",
"BK23"
],
"ka": [
"DM",
"OS",
"SEC",
"SEP",
"SF"
],
"c": [
{
"cpl": "CPL04",
"cpmk": "CPMK043",
"b": 40,
"t": [
0,
0,
0,
0,
20,
20,
0
],
"s": [
"Menjelaskan prinsip keamanan dan cara kerja kriptografi"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK102",
"b": 45,
"t": [
0,
25,
20,
0,
0,
0,
0
],
"s": [
"Menilai risiko dan kerentanan sistem di lingkungan lab berizin",
"Menerapkan kontrol keamanan dan memverifikasi hasilnya"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Memutuskan tindakan etis dan legal pada temuan kerentanan"
]
}
]
},
{
"k": "MK35",
"n": "Metodologi Penelitian dan Penulisan Ilmiah",
"en": "Research Methodology and Scientific Writing",
"sks": 3,
"t": 2,
"p": 1,
"smt": 5,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK03, MK15",
"pr": [
"MK03",
"MK15"
],
"d": "Perumusan masalah, telaah pustaka, desain penelitian, dan etika riset, dipadukan dengan penulisan ilmiah: struktur IMRaD, parafrasa, sitasi dengan manajer referensi, dan penulisan artikel.",
"bk": [
"BK31"
],
"ka": [
"SEP"
],
"c": [
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 35,
"t": [
0,
0,
0,
0,
20,
15,
0
],
"s": [
"Memilih desain penelitian dan metode analisis yang sesuai"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK062",
"b": 45,
"t": [
0,
20,
25,
0,
0,
0,
0
],
"s": [
"Menulis telaah pustaka dan draf artikel berstruktur IMRaD",
"Menerapkan sitasi, parafrasa, dan gaya selingkung dengan benar"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menjaga integritas akademik: bebas plagiarisme dan terbuka tentang pemakaian AI"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 10,
"t": [
0,
0,
0,
10,
0,
0,
0
],
"s": [
"Mempresentasikan rancangan penelitian dan menanggapi telaah sejawat"
]
}
]
},
{
"k": "MK36",
"n": "Komputasi Awan dan Sistem Terdistribusi",
"en": "Cloud Computing and Distributed Systems",
"sks": 3,
"t": 2,
"p": 1,
"smt": 5,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK19, MK27",
"pr": [
"MK19",
"MK27"
],
"d": "Komputasi paralel dan terdistribusi, kontainer, layanan awan, skalabilitas, dan keandalan; memakai AWS Academy.",
"bk": [
"BK07",
"BK27"
],
"ka": [
"FPL",
"PDC",
"SF"
],
"c": [
{
"cpl": "CPL04",
"cpmk": "CPMK041",
"b": 40,
"t": [
0,
0,
0,
0,
20,
20,
0
],
"s": [
"Menjelaskan model komputasi paralel, terdistribusi, dan awan"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Merancang arsitektur cloud native yang skalabel"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
20,
15,
0,
0,
0,
0
],
"s": [
"Menerapkan layanan ke awan dan mengevaluasi kinerja serta biayanya"
]
}
]
},
{
"k": "MK37",
"n": "Capstone Project",
"en": "Capstone Project",
"sks": 8,
"t": 0,
"p": 8,
"smt": 5,
"kat": "MK Wajib Program Studi",
"kel": "D",
"pra": "MK30",
"pr": [
"MK30"
],
"d": "Tim mengembangkan produk untuk klien nyata pada salah satu dari empat trek, dari pengembangan, pengoptimalan dan pengamanan, sampai serah terima, dan menghasilkan portofolio serta bekal magang.",
"bk": [
"BK03",
"BK09",
"BK19",
"BK23",
"BK24",
"BK28",
"BK30"
],
"ka": [
"SE",
"SEP"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 10,
"t": [
0,
0,
0,
0,
0,
0,
10
],
"s": [
"Menjaga amanah atas data, waktu, dan komitmen kepada klien"
]
},
{
"cpl": "CPL03",
"cpmk": "CPMK032",
"b": 10,
"t": [
0,
0,
10,
0,
0,
0,
0
],
"s": [
"Memadukan masukan ahli bidang atau pengguna dari disiplin lain"
]
},
{
"cpl": "CPL03",
"cpmk": "CPMK033",
"b": 10,
"t": [
0,
0,
10,
0,
0,
0,
0
],
"s": [
"Mengelola proyek dari kesepakatan ruang lingkup sampai serah terima"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 5,
"t": [
0,
0,
0,
5,
0,
0,
0
],
"s": [
"Mendemonstrasikan produk dan portofolio kepada klien"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 5,
"t": [
5,
0,
0,
0,
0,
0,
0
],
"s": [
"Bekerja dalam sprint dengan peran yang jelas dan bergilir memimpin"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 10,
"t": [
0,
0,
10,
0,
0,
0,
0
],
"s": [
"Menghasilkan produk yang layak HKI, lomba, atau dipakai mitra"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 15,
"t": [
0,
0,
15,
0,
0,
0,
0
],
"s": [
"Mengembangkan fitur produk sesuai rancangan"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK084",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menerapkan version control, code review, pengujian, dan CI/CD"
]
},
{
"cpl": "CPL09",
"cpmk": "CPMK092",
"b": 5,
"t": [
0,
0,
5,
0,
0,
0,
0
],
"s": [
"Mengevaluasi kegunaan produk bersama pengguna"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK102",
"b": 10,
"t": [
0,
0,
10,
0,
0,
0,
0
],
"s": [
"Menguji dan memperbaiki keamanan produk"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 10,
"t": [
0,
0,
10,
0,
0,
0,
0
],
"s": [
"Merilis, mengukur, dan mengoptimalkan kinerja produk"
]
}
]
},
{
"k": "MK38",
"n": "Magang I",
"en": "Internship I",
"sks": 18,
"t": 0,
"p": 18,
"smt": 6,
"kat": "MK Wajib Program Studi",
"kel": "D",
"pra": "Minimal 94 SKS lulus, termasuk Capstone Project",
"pr": [],
"d": "Magang 6 bulan pada mitra eksternal yang relevan, dibimbing dosen dan pembimbing industri, dalam paket 12, 15, 18, atau 20 SKS. Paket acuannya 18 SKS (810 jam).",
"bk": [
"BK01",
"BK03",
"BK24"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 15,
"t": [
0,
0,
0,
0,
0,
0,
15
],
"s": [
"Menunjukkan disiplin, amanah, dan integritas di tempat kerja"
]
},
{
"cpl": "CPL04",
"cpmk": "CPMK042",
"b": 15,
"t": [
0,
5,
0,
10,
0,
0,
0
],
"s": [
"Menerapkan konsep informatika pada masalah mitra"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 10,
"t": [
0,
0,
0,
0,
0,
0,
10
],
"s": [
"Bekerja efektif dalam tim dan mengambil inisiatif"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK053",
"b": 5,
"t": [
0,
0,
0,
0,
0,
0,
5
],
"s": [
"Membangun jejaring profesional di tempat magang"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK062",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mendokumentasikan proses dan hasil kerja dalam logbook dan laporan"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK081",
"b": 20,
"t": [
0,
0,
10,
0,
0,
0,
10
],
"s": [
"Menghasilkan artefak komputasi yang dipakai mitra"
]
},
{
"cpl": "CPL08",
"cpmk": "CPMK084",
"b": 20,
"t": [
0,
0,
10,
0,
0,
0,
10
],
"s": [
"Mengikuti praktik rekayasa dan standar kerja mitra"
]
}
]
},
{
"k": "MK39",
"n": "Blok Pilihan 1: Mata Kuliah Pilihan atau Magang II",
"en": "Elective Block 1: Electives or Internship II",
"sks": 9,
"t": 6,
"p": 3,
"smt": 7,
"kat": "MK Pilihan Wajib Program Studi",
"kel": "D",
"pra": "MK38",
"pr": [
"MK38"
],
"d": "Tiga mata kuliah pilihan (3 + 3 + 3 SKS) dari katalog, atau Magang II penuh (12 SKS) yang sekaligus memenuhi Blok Pilihan 2.",
"bk": [
"BK01",
"BK03",
"BK24"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 10,
"t": [
0,
0,
0,
0,
0,
0,
10
],
"s": [
"Menunjukkan tanggung jawab dan etika dalam pekerjaan atau proyek"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
0,
0,
0,
15
],
"s": [
"Bekerja dalam tim dan memimpin satu paket pekerjaan"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan luaran yang terukur dan bermanfaat"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Belajar mandiri dan membuktikannya lewat sertifikat, luaran, atau refleksi"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
0,
20,
0,
0,
0,
15
],
"s": [
"Menerapkan dan mengevaluasi kinerja solusi"
]
}
]
},
{
"k": "MK40",
"n": "Seminar Proposal Tugas Akhir",
"en": "Final Project Proposal Seminar",
"sks": 2,
"t": 0,
"p": 2,
"smt": 7,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK35",
"pr": [
"MK35"
],
"d": "Penyusunan dan ujian proposal Tugas Akhir dari masalah nyata di tempat magang.",
"bk": [
"BK31"
],
"ka": [],
"c": [
{
"cpl": "CPL03",
"cpmk": "CPMK031",
"b": 20,
"t": [
0,
20,
0,
0,
0,
0,
0
],
"s": [
"Merumuskan masalah nyata dari tempat magang menjadi pertanyaan atau kebutuhan"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 35,
"t": [
0,
0,
35,
0,
0,
0,
0
],
"s": [
"Menyusun metode dan rencana evaluasi yang layak"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK062",
"b": 20,
"t": [
0,
0,
20,
0,
0,
0,
0
],
"s": [
"Menulis proposal sesuai kaidah ilmiah"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 25,
"t": [
0,
0,
0,
25,
0,
0,
0
],
"s": [
"Mempertahankan proposal di depan penguji"
]
}
]
},
{
"k": "MK41",
"n": "Kepemimpinan dan Etika Profesi Informatika",
"en": "Leadership and Professional Ethics in Informatics",
"sks": 3,
"t": 3,
"p": 0,
"smt": 7,
"kat": "MK Wajib Program Studi",
"kel": "C",
"pra": "MK34",
"pr": [
"MK34"
],
"d": "Kepemimpinan tim teknologi, keterampilan interpersonal, etika profesi, hukum dan kebijakan TI, serta keterampilan profesional Muslim; pembelajaran bauran berbasis kasus.",
"bk": [
"BK01",
"BK02",
"BK32"
],
"ka": [
"SE",
"SEC",
"SEP"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 40,
"t": [
0,
0,
0,
0,
20,
20,
0
],
"s": [
"Memutuskan dilema etis dengan kode etik profesi, hukum, dan nilai Islam"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 30,
"t": [
10,
0,
0,
20,
0,
0,
0
],
"s": [
"Menerapkan teknik kepemimpinan, delegasi, dan umpan balik",
"Berkomunikasi, bernegosiasi, dan menyelesaikan konflik dalam simulasi tim"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK053",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Menyusun rencana karier dan jejaring profesional"
]
},
{
"cpl": "CPL01",
"cpmk": "CPMK013",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Menjelaskan kewajiban hukum terkait data pribadi, transaksi elektronik, dan kekayaan intelektual"
]
}
]
},
{
"k": "MK42",
"n": "Blok Pilihan 2: Mata Kuliah Pilihan atau Magang II",
"en": "Elective Block 2: Electives or Internship II",
"sks": 3,
"t": 2,
"p": 1,
"smt": 8,
"kat": "MK Pilihan Wajib Program Studi",
"kel": "D",
"pra": "MK38",
"pr": [
"MK38"
],
"d": "Satu mata kuliah pilihan (3 SKS) dari katalog. Bagi mahasiswa yang mengambil Magang II penuh, blok ini sudah terpenuhi.",
"bk": [
"BK01",
"BK03",
"BK24"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK012",
"b": 10,
"t": [
0,
0,
0,
0,
0,
0,
10
],
"s": [
"Menunjukkan tanggung jawab dan etika dalam pekerjaan atau proyek"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
0,
0,
0,
15
],
"s": [
"Bekerja dalam tim dan memimpin satu paket pekerjaan"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan luaran yang terukur dan bermanfaat"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Belajar mandiri dan membuktikannya lewat sertifikat, luaran, atau refleksi"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
0,
20,
0,
0,
0,
15
],
"s": [
"Menerapkan dan mengevaluasi kinerja solusi"
]
}
]
},
{
"k": "MK43",
"n": "Tugas Akhir",
"en": "Final Project",
"sks": 6,
"t": 0,
"p": 6,
"smt": 8,
"kat": "MK Wajib Program Studi",
"kel": "D",
"pra": "MK40",
"pr": [
"MK40"
],
"d": "Karya akhir melalui jalur Skripsi, Proyek Akhir, atau Publikasi Ilmiah, dibimbing dosen bidang ilmu dan dosen agama.",
"bk": [
"BK30",
"BK31"
],
"ka": [],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
5,
0,
5,
0,
0,
0
],
"s": [
"Menjelaskan tinjauan Islam dan etika atas topik tugas akhir"
]
},
{
"cpl": "CPL03",
"cpmk": "CPMK032",
"b": 15,
"t": [
0,
0,
15,
0,
0,
0,
0
],
"s": [
"Merancang solusi yang relevan bagi masalah nyata"
]
},
{
"cpl": "CPL04",
"cpmk": "CPMK042",
"b": 10,
"t": [
0,
0,
0,
10,
0,
0,
0
],
"s": [
"Mempertahankan landasan teori karya"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 10,
"t": [
0,
0,
0,
10,
0,
0,
0
],
"s": [
"Menyajikan dan mempertahankan karya secara jelas"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menerapkan metode ilmiah atau rekayasa dengan benar"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK062",
"b": 15,
"t": [
0,
0,
15,
0,
0,
0,
0
],
"s": [
"Menulis laporan atau artikel yang memenuhi kaidah ilmiah"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 15,
"t": [
0,
0,
15,
0,
0,
0,
0
],
"s": [
"Menghasilkan luaran sesuai jalur: skripsi, produk, atau artikel"
]
}
]
}
],
"pil": [
{
"k": "PIL04",
"n": "Pemrosesan Bahasa Alami",
"en": "Natural Language Processing",
"sks": 3,
"t": 2,
"p": 1,
"smt": 7,
"bid": "Kecerdasan artifisial dan data",
"kat": "Pilihan",
"pra": "MK18",
"pr": [
"MK18"
],
"d": "Representasi teks, transformer, model bahasa besar, retrieval-augmented generation, dan evaluasi untuk bahasa Indonesia dan Arab.",
"prof": "NLP Engineer, AI Engineer",
"bk": [
"BK18",
"BK20"
],
"ka": [
"AI"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menangani bias, hak cipta, dan adab dalam mengolah teks keagamaan dan medis"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengerjakan anotasi dan pengembangan model dalam tim"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Membandingkan model bahasa dengan rancangan eksperimen yang benar"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mereplikasi satu makalah atau memakai model terbuka terkini"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Menerapkan dan mengevaluasi aplikasi bahasa berbasis RAG"
]
}
]
},
{
"k": "PIL05",
"n": "Visi Komputer untuk Citra Medis",
"en": "Computer Vision for Medical Imaging",
"sks": 3,
"t": 2,
"p": 1,
"smt": 7,
"bid": "Kecerdasan artifisial dan data",
"kat": "Pilihan",
"pra": "MK12, MK18",
"pr": [
"MK12",
"MK18"
],
"d": "Pengolahan citra, CNN dan vision transformer, segmentasi, deteksi, keterjelasan model, dan validasi pada citra medis.",
"prof": "Computer Vision Engineer, Medical AI Engineer",
"bk": [
"BK17",
"BK18",
"BK33"
],
"ka": [
"AI",
"GIT"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menjaga privasi pasien dan menyatakan batas pemakaian model"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Bekerja bersama ahli kesehatan dalam merumuskan masalah dan label"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Mengevaluasi model dengan metrik klinis yang sesuai"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mengkaji satu publikasi internasional tentang citra medis"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Menerapkan model citra pada purwarupa yang dapat diuji pengguna"
]
}
]
},
{
"k": "PIL07",
"n": "Rekayasa dan Analitik Big Data",
"en": "Big Data Engineering and Analytics",
"sks": 3,
"t": 2,
"p": 1,
"smt": 8,
"bid": "Kecerdasan artifisial dan data",
"kat": "Pilihan",
"pra": "MK15, MK36",
"pr": [
"MK15",
"MK36"
],
"d": "Pipeline data, data lakehouse, pemrosesan batch dan stream, kualitas data, serta visualisasi untuk keputusan.",
"prof": "Data Engineer, Data Analyst",
"bk": [
"BK06",
"BK07",
"BK20"
],
"ka": [
"DM",
"PDC"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menerapkan tata kelola dan pelindungan data pribadi"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengomunikasikan temuan data kepada pengambil keputusan"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menguji kualitas data dan kesahihan analisis"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Memakai layanan data industri melalui pembelajaran mandiri"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Menerapkan dan mengoptimalkan pipeline data berskala besar"
]
}
]
},
{
"k": "PIL22",
"n": "Deep Learning dan AI Generatif",
"en": "Deep Learning and Generative AI",
"sks": 3,
"t": 2,
"p": 1,
"smt": 7,
"bid": "Kecerdasan artifisial dan data",
"kat": "Pilihan",
"pra": "MK18",
"pr": [
"MK18"
],
"d": "Jaringan saraf dalam, arsitektur transformer dan difusi, fine-tuning model fondasi, rekayasa prompt, evaluasi, dan keamanan keluaran model generatif.",
"prof": "Deep Learning Engineer, Generative AI Engineer",
"bk": [
"BK18",
"BK20"
],
"ka": [
"AI"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menyatakan risiko bias, halusinasi, dan hak cipta pada model generatif"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengembangkan aplikasi AI generatif dalam tim"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan model generatif yang disesuaikan untuk kasus nyata"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari arsitektur dan model fondasi terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Mengevaluasi model deep learning dengan metrik yang tepat"
]
}
]
},
{
"k": "PIL23",
"n": "MLOps dan Rekayasa Sistem AI",
"en": "MLOps and AI Systems Engineering",
"sks": 3,
"t": 2,
"p": 1,
"smt": 8,
"bid": "Kecerdasan artifisial dan data",
"kat": "Pilihan",
"pra": "MK18, MK36",
"pr": [
"MK18",
"MK36"
],
"d": "Siklus hidup model, pelacakan eksperimen, pipeline pelatihan dan penerapan, pemantauan drift, serta tata kelola model dalam produksi.",
"prof": "MLOps Engineer, Machine Learning Engineer",
"bk": [
"BK18",
"BK27",
"BK28"
],
"ka": [
"AI",
"SE"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menerapkan tata kelola dan jejak audit model AI"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Bekerja dalam tim lintas peran data, pengembang, dan operasi"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan pipeline pelatihan dan penerapan model otomatis"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu platform MLOps terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang pemantauan drift dan pelatihan ulang model"
]
}
]
},
{
"k": "PIL09",
"n": "Pengujian dan Penjaminan Kualitas Perangkat Lunak",
"en": "Software Testing and Quality Assurance",
"sks": 3,
"t": 2,
"p": 1,
"smt": 7,
"bid": "Rekayasa perangkat lunak",
"kat": "Pilihan",
"pra": "MK23",
"pr": [
"MK23"
],
"d": "Strategi uji, otomasi pengujian web, mobile, dan API, uji kinerja, uji berbantuan AI, dan metrik mutu.",
"prof": "QA Engineer, Software Development Engineer in Test",
"bk": [
"BK28",
"BK29"
],
"ka": [
"SE"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Melaporkan cacat dan risiko secara jujur"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Berkolaborasi dengan pengembang dan pemilik produk"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Merancang pengujian yang terukur dan dapat diulang"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempersiapkan sertifikasi pengujian internasional"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Mengotomasi pengujian fungsi dan kinerja dalam pipeline"
]
}
]
},
{
"k": "PIL10",
"n": "Rekayasa Teknologi Pendidikan",
"en": "Educational Technology Engineering",
"sks": 3,
"t": 2,
"p": 1,
"smt": 7,
"bid": "Rekayasa perangkat lunak",
"kat": "Pilihan",
"pra": "MK22, MK29",
"pr": [
"MK22",
"MK29"
],
"d": "Teori belajar dan multimedia, desain instruksional, rekayasa media dan platform belajar interaktif, tutor berbasis AI, analitik pembelajaran, dan evaluasi hasil belajar.",
"prof": "EdTech Developer, Learning Experience Designer",
"bk": [
"BK04",
"BK17",
"BK22"
],
"ka": [
"HCI",
"SPD"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Merancang media belajar yang inklusif, jujur, dan sesuai nilai Islam"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Bekerja bersama guru, dosen, atau ahli materi sebagai mitra"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Mengevaluasi efektivitas media dengan prates–pascates atau uji pengguna"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mengkaji satu teknologi pembelajaran terkini dari sumber internasional"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang dan membangun aplikasi pembelajaran interaktif multi-platform"
]
}
]
},
{
"k": "PIL01",
"n": "Sistem Informasi Kesehatan dan Interoperabilitas",
"en": "Health Information Systems and Interoperability",
"sks": 3,
"t": 2,
"p": 1,
"smt": 7,
"bid": "Rekayasa perangkat lunak",
"kat": "Pilihan",
"pra": "MK14, MK21",
"pr": [
"MK14",
"MK21"
],
"d": "Proses bisnis fasilitas kesehatan, rekam medis elektronik, standar HL7 FHIR, integrasi SATUSEHAT, dan keamanan data medis.",
"prof": "Health IT Developer, Integration Engineer",
"bk": [
"BK06",
"BK10",
"BK33"
],
"ka": [
"DM",
"SEC"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menjaga kerahasiaan rekam medis sesuai hukum dan etika"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Bekerja bersama tenaga kesehatan untuk memetakan alur layanan"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan modul rekam medis yang saling terhubung"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari spesifikasi HL7 FHIR dalam bahasa Inggris"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang integrasi data kesehatan berbasis API"
]
}
]
},
{
"k": "PIL24",
"n": "Arsitektur Perangkat Lunak dan Microservice",
"en": "Software Architecture and Microservices",
"sks": 3,
"t": 2,
"p": 1,
"smt": 8,
"bid": "Rekayasa perangkat lunak",
"kat": "Pilihan",
"pra": "MK23, MK36",
"pr": [
"MK23",
"MK36"
],
"d": "Gaya dan pola arsitektur, desain berbasis domain, microservice, API gateway, komunikasi berbasis peristiwa, dan pencatatan keputusan arsitektur.",
"prof": "Software Architect, Backend Engineer",
"bk": [
"BK07",
"BK10",
"BK29"
],
"ka": [
"PDC",
"SE"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Mempertimbangkan dampak keputusan arsitektur bagi pengguna dan organisasi"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mendokumentasikan dan mempresentasikan keputusan arsitektur dalam tim"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan sistem berbasis microservice yang terintegrasi"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu pola atau platform arsitektur terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang arsitektur perangkat lunak yang memenuhi atribut mutu"
]
}
]
},
{
"k": "PIL25",
"n": "Pengembangan Aplikasi Lintas Platform Lanjut",
"en": "Advanced Cross-platform Application Development",
"sks": 3,
"t": 2,
"p": 1,
"smt": 8,
"bid": "Rekayasa perangkat lunak",
"kat": "Pilihan",
"pra": "MK29",
"pr": [
"MK29"
],
"d": "Flutter dan React Native, manajemen state, arsitektur offline-first dan sinkronisasi data, kinerja, aksesibilitas, dan rilis ke toko aplikasi.",
"prof": "Mobile Developer, Cross-platform Engineer",
"bk": [
"BK19",
"BK22"
],
"ka": [
"SPD"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menerapkan aksesibilitas dan privasi pada aplikasi bergerak"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengembangkan aplikasi lintas platform dalam tim"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan aplikasi offline-first yang siap dirilis"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu kerangka kerja lintas platform terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang sinkronisasi data dan manajemen state yang andal"
]
}
]
},
{
"k": "PIL13",
"n": "Administrasi Sistem",
"en": "System Administration",
"sks": 3,
"t": 1,
"p": 2,
"smt": 7,
"bid": "Cloud, IoT, administrasi sistem, dan jaringan",
"kat": "Pilihan",
"pra": "MK19, MK27",
"pr": [
"MK19",
"MK27"
],
"d": "Administrasi Linux dan Windows Server, manajemen pengguna dan layanan, pencadangan, pemantauan, dan penguatan keamanan.",
"prof": "System Administrator, IT Infrastructure Engineer",
"bk": [
"BK11",
"BK23",
"BK27"
],
"ka": [
"OS",
"SEC"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Memegang amanah atas hak akses istimewa"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK051",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Menulis dan menjelaskan prosedur operasi serta laporan insiden"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK062",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Mendokumentasikan konfigurasi dan hasil uji pemulihan"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempersiapkan sertifikasi administrasi sistem"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK102",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Mengamankan server dan memverifikasi hasilnya"
]
}
]
},
{
"k": "PIL15",
"n": "Otomasi Infrastruktur dan Site Reliability Engineering",
"en": "Infrastructure Automation and SRE",
"sks": 3,
"t": 1,
"p": 2,
"smt": 7,
"bid": "Cloud, IoT, administrasi sistem, dan jaringan",
"kat": "Pilihan",
"pra": "MK36",
"pr": [
"MK36"
],
"d": "Infrastructure as code, orkestrasi kontainer, observabilitas, target tingkat layanan, dan respons insiden.",
"prof": "Site Reliability Engineer, DevOps Engineer",
"bk": [
"BK07",
"BK27",
"BK28"
],
"ka": [
"PDC",
"SE"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Melakukan telaah insiden secara jujur tanpa menyalahkan individu"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengoordinasikan respons insiden dalam simulasi"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK062",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menyusun laporan pascainsiden dan rencana perbaikan"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempersiapkan sertifikasi cloud atau Kubernetes"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Mengotomasi dan mengevaluasi keandalan infrastruktur"
]
}
]
},
{
"k": "PIL26",
"n": "Sistem Tertanam dan Edge AI",
"en": "Embedded Systems and Edge AI",
"sks": 3,
"t": 1,
"p": 2,
"smt": 7,
"bid": "Cloud, IoT, administrasi sistem, dan jaringan",
"kat": "Pilihan",
"pra": "MK19, MK27",
"pr": [
"MK19",
"MK27"
],
"d": "Mikrokontroler, sistem operasi waktu nyata (RTOS), antarmuka sensor, optimasi dan kuantisasi model, serta inferensi di perangkat.",
"prof": "Embedded Engineer, Edge AI Engineer",
"bk": [
"BK15",
"BK16",
"BK18"
],
"ka": [
"AR",
"OS"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menjaga keselamatan dan privasi pada perangkat yang dipakai manusia"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Merakit dan menguji perangkat dalam tim"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan purwarupa perangkat tertanam dengan inferensi di perangkat"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu platform mikrokontroler atau edge AI terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Mengoptimasi model AI agar berjalan pada perangkat terbatas"
]
}
]
},
{
"k": "PIL16",
"n": "IoT untuk Kesehatan dan Lingkungan Cerdas",
"en": "IoT for Health and Smart Environments",
"sks": 3,
"t": 1,
"p": 2,
"smt": 8,
"bid": "Cloud, IoT, administrasi sistem, dan jaringan",
"kat": "Pilihan",
"pra": "MK27, MK36",
"pr": [
"MK27",
"MK36"
],
"d": "Sensor dan perangkat sandang, protokol IoT, edge computing, dasbor, dan keamanan perangkat.",
"prof": "IoT Engineer, Embedded Engineer",
"bk": [
"BK08",
"BK19",
"BK33"
],
"ka": [
"NC",
"SPD"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Meminta persetujuan dan melindungi data yang direkam sensor"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengintegrasikan perangkat keras dan lunak dalam tim"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan purwarupa yang diuji di lingkungan nyata"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu platform IoT industri secara mandiri"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang sistem IoT edge–cloud yang aman"
]
}
]
},
{
"k": "PIL27",
"n": "Keamanan Cloud dan Jaringan",
"en": "Cloud and Network Security",
"sks": 3,
"t": 1,
"p": 2,
"smt": 8,
"bid": "Cloud, IoT, administrasi sistem, dan jaringan",
"kat": "Pilihan",
"pra": "MK34, MK36",
"pr": [
"MK34",
"MK36"
],
"d": "Model tanggung jawab bersama, manajemen identitas dan akses, segmentasi jaringan, zero trust, pemantauan ancaman, dan kepatuhan perlindungan data.",
"prof": "Cloud Security Engineer, Network Security Engineer",
"bk": [
"BK08",
"BK09",
"BK23"
],
"ka": [
"NC",
"SEC"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menerapkan kepatuhan perlindungan data pribadi dan data kesehatan"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Menangani simulasi insiden keamanan dalam tim"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan konfigurasi keamanan cloud dan jaringan yang teruji"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu ancaman atau kontrol keamanan terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang arsitektur zero trust untuk layanan cloud"
]
}
]
},
{
"k": "PIL18",
"n": "Pemodelan 3D dan Aset Digital",
"en": "3D Modeling and Digital Assets",
"sks": 3,
"t": 1,
"p": 2,
"smt": 7,
"bid": "Realitas tertambah, virtual, campuran, dan game",
"kat": "Pilihan",
"pra": "MK22",
"pr": [
"MK22"
],
"d": "Pemodelan, tekstur, pencahayaan, animasi dasar, optimasi aset, dan aset berbantuan AI.",
"prof": "3D Artist, Technical Artist",
"bk": [
"BK17"
],
"ka": [
"GIT"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menghormati hak cipta dan kesantunan visual"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengelola alur kerja aset dalam tim kreatif"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan paket aset 3D siap pakai"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Menguasai satu perangkat 3D melalui pembelajaran mandiri"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK103",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Mengoptimalkan aset untuk web, mobile, dan perangkat imersif"
]
}
]
},
{
"k": "PIL19",
"n": "Pengembangan Aplikasi Permainan",
"en": "Game Application Development",
"sks": 3,
"t": 1,
"p": 2,
"smt": 7,
"bid": "Realitas tertambah, virtual, campuran, dan game",
"kat": "Pilihan",
"pra": "MK22, MK29",
"pr": [
"MK22",
"MK29"
],
"d": "Desain dan mekanika permainan, mesin game, grafika dan fisika 2D/3D, kecerdasan dalam game, game edukasi dan serius, serta uji pemain.",
"prof": "Game Developer, Game Designer",
"bk": [
"BK17",
"BK19",
"BK22"
],
"ka": [
"GIT",
"SPD"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menjaga keselamatan, privasi, dan adab konten permainan"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Bekerja dalam tim pengembang dan bersama ahli materi dari bidang lain"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK061",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Mengevaluasi pengalaman bermain secara terukur melalui uji pemain"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu mesin game dari dokumentasi internasional"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang dan membangun permainan yang berjalan di beberapa platform"
]
}
]
},
{
"k": "PIL21",
"n": "Mixed Reality dan Komputasi Spasial",
"en": "Mixed Reality and Spatial Computing",
"sks": 3,
"t": 1,
"p": 2,
"smt": 8,
"bid": "Realitas tertambah, virtual, campuran, dan game",
"kat": "Pilihan",
"pra": "MK18, MK26, MK29",
"pr": [
"MK18",
"MK26",
"MK29"
],
"d": "Pemetaan ruang, interaksi tangan dan suara, kolaborasi jarak jauh, digital twin, dan integrasi AI.",
"prof": "Spatial Computing Developer, XR Engineer",
"bk": [
"BK17",
"BK18",
"BK19"
],
"ka": [
"GIT",
"SPD"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Mengelola data ruang dan biometrik secara bertanggung jawab"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengembangkan pengalaman kolaboratif lintas peran"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan purwarupa mixed reality untuk masalah nyata"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu platform komputasi spasial terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang integrasi MR, AI, dan digital twin"
]
}
]
},
{
"k": "PIL28",
"n": "Pengembangan Game Multipemain dan Daring",
"en": "Multiplayer and Online Game Development",
"sks": 3,
"t": 1,
"p": 2,
"smt": 8,
"bid": "Realitas tertambah, virtual, campuran, dan game",
"kat": "Pilihan",
"pra": "MK27, MK29",
"pr": [
"MK27",
"MK29"
],
"d": "Arsitektur klien-server, sinkronisasi status, netcode, layanan backend game, analitik pemain, dan model monetisasi yang beretika.",
"prof": "Multiplayer Game Developer, Game Backend Engineer",
"bk": [
"BK07",
"BK08",
"BK17"
],
"ka": [
"GIT",
"NC"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Merancang monetisasi dan interaksi pemain yang beretika"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Mengembangkan game multipemain dalam tim"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan game daring yang dapat dimainkan bersama"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu layanan backend game terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Merancang arsitektur klien-server dan sinkronisasi status permainan"
]
}
]
},
{
"k": "PIL29",
"n": "Serious Game dan Gamifikasi untuk Kesehatan",
"en": "Serious Games and Gamification for Health",
"sks": 3,
"t": 1,
"p": 2,
"smt": 7,
"bid": "Realitas tertambah, virtual, campuran, dan game",
"kat": "Pilihan",
"pra": "MK22, MK29",
"pr": [
"MK22",
"MK29"
],
"d": "Desain serious game, teori motivasi dan perubahan perilaku, gamifikasi aplikasi, uji coba bersama pengguna, dan evaluasi dampak.",
"prof": "Serious Game Designer, Gamification Specialist",
"bk": [
"BK17",
"BK22",
"BK33"
],
"ka": [
"GIT",
"HCI"
],
"c": [
{
"cpl": "CPL01",
"cpmk": "CPMK014",
"b": 10,
"t": [
0,
10,
0,
0,
0,
0,
0
],
"s": [
"Menjaga keselamatan dan privasi pengguna game kesehatan"
]
},
{
"cpl": "CPL05",
"cpmk": "CPMK052",
"b": 15,
"t": [
0,
0,
0,
15,
0,
0,
0
],
"s": [
"Bekerja bersama tenaga kesehatan dalam merancang game"
]
},
{
"cpl": "CPL06",
"cpmk": "CPMK063",
"b": 25,
"t": [
0,
0,
25,
0,
0,
0,
0
],
"s": [
"Menghasilkan purwarupa serious game untuk masalah kesehatan"
]
},
{
"cpl": "CPL07",
"cpmk": "CPMK073",
"b": 15,
"t": [
0,
15,
0,
0,
0,
0,
0
],
"s": [
"Mempelajari satu riset gamifikasi kesehatan terbaru"
]
},
{
"cpl": "CPL10",
"cpmk": "CPMK101",
"b": 35,
"t": [
0,
0,
0,
0,
15,
20,
0
],
"s": [
"Mengevaluasi dampak game terhadap pengetahuan atau perilaku pengguna"
]
}
]
}
],
"trek": [
{
"id": "AI",
"n": "Kecerdasan Artifisial",
"tahap": [
"Pengembangan Aplikasi AI dan AI Generatif",
"MLOps, Explainable AI, dan Keamanan AI",
"Proyek Klien AI"
],
"tema": "AI: Informatika Kesehatan",
"prof": "AI Engineer, Data Scientist, MLOps Engineer",
"ind": "IBM SkillsBuild, AWS Academy",
"p7": [
"PIL04",
"PIL05",
"PIL22"
],
"p8": [
"PIL07",
"PIL23"
],
"awal": [
"TIK.DSC0502 Analis Data Muda (5)",
"TIK.DSC0501 Ilmuwan Data Muda (5)",
"TIK.DSC0602 Analis Data (6)"
],
"lanjut": [
"TIK.DSC0703 Insinyur Pembelajaran Mesin (7)",
"TIK.DSC0704 Insinyur Kecerdasan Artifisial (7)",
"TIK.DSC0701 Ilmuwan Data (7)"
],
"sub": [
{
"cpmk": "CPMK081",
"tahap": "Pengembangan Aplikasi AI dan AI Generatif",
"s": "Melatih dan mengintegrasikan model pembelajaran mesin, deep learning, atau NLP"
},
{
"cpmk": "CPMK084",
"tahap": "Pengembangan Aplikasi AI dan AI Generatif",
"s": "Menerapkan pelacakan eksperimen, pengujian, dan CI pada proyek AI"
},
{
"cpmk": "CPMK052",
"tahap": "Pengembangan Aplikasi AI dan AI Generatif",
"s": "Bekerja dalam sprint dengan peran yang jelas"
},
{
"cpmk": "CPMK102",
"tahap": "MLOps, Explainable AI, dan Keamanan AI",
"s": "Menguji dan memitigasi ancaman terhadap model dan prompt"
},
{
"cpmk": "CPMK103",
"tahap": "MLOps, Explainable AI, dan Keamanan AI",
"s": "Menerapkan MLOps/LLMOps untuk rilis dan pemantauan model"
},
{
"cpmk": "CPMK033",
"tahap": "Proyek Klien AI",
"s": "Mengelola proyek AI dari kesepakatan ruang lingkup sampai serah terima"
},
{
"cpmk": "CPMK092",
"tahap": "Proyek Klien AI",
"s": "Mengevaluasi kegunaan dan penerimaan solusi bersama pengguna klien"
},
{
"cpmk": "CPMK063",
"tahap": "Proyek Klien AI",
"s": "Menghasilkan produk atau riset terapan yang layak HKI atau publikasi"
},
{
"cpmk": "CPMK051",
"tahap": "Proyek Klien AI",
"s": "Mendemonstrasikan solusi dan portofolio"
},
{
"cpmk": "CPMK012",
"tahap": "Proyek Klien AI",
"s": "Menjaga amanah atas data dan komitmen kepada klien"
}
]
},
{
"id": "RPL",
"n": "Rekayasa Perangkat Lunak dan Aplikasi Multiplatform",
"tahap": [
"Pengembangan Aplikasi Multiplatform",
"DevSecOps dan Pengoptimalan Aplikasi",
"Proyek Klien Aplikasi Multiplatform"
],
"tema": "Rekayasa Perangkat Lunak",
"prof": "Software Engineer, Full-Stack Developer, Mobile Developer",
"ind": "Sertifikasi BNSP atau vendor",
"p7": [
"PIL09",
"PIL10",
"PIL01"
],
"p8": [
"PIL24",
"PIL25"
],
"awal": [
"TIK.DEV0502 Pemrogram Muda (5)",
"TIK.DEV0505 Pemrogram Mobile Muda (5)",
"TIK.DEV0604 Pengembang Web (6)",
"TIK.DEV0609 Pengembang Backend (6)",
"TIK.DEV0610 Pengembang Frontend (6)",
"TIK.DEV0613 Analis Sistem (6)"
],
"lanjut": [
"TIK.DEV0708 Insinyur Perangkat Lunak (7)",
"TIK.DEV0707 Pengembang Full Stack (7)",
"TIK.DEV0714 Pemrogram Mobile (7)"
],
"sub": [
{
"cpmk": "CPMK081",
"tahap": "Pengembangan Aplikasi Multiplatform",
"s": "Membangun fitur aplikasi lintas platform yang terhubung API"
},
{
"cpmk": "CPMK084",
"tahap": "Pengembangan Aplikasi Multiplatform",
"s": "Menerapkan code review, CI, dan pemrograman berbantuan AI"
},
{
"cpmk": "CPMK052",
"tahap": "Pengembangan Aplikasi Multiplatform",
"s": "Bekerja dalam tim Scrum dengan peran yang jelas"
},
{
"cpmk": "CPMK102",
"tahap": "DevSecOps dan Pengoptimalan Aplikasi",
"s": "Menguji dan memperbaiki keamanan aplikasi dalam pipeline"
},
{
"cpmk": "CPMK103",
"tahap": "DevSecOps dan Pengoptimalan Aplikasi",
"s": "Mengotomasi rilis dan mengoptimalkan kinerja aplikasi"
},
{
"cpmk": "CPMK033",
"tahap": "Proyek Klien Aplikasi Multiplatform",
"s": "Mengelola proyek aplikasi dari kesepakatan ruang lingkup sampai serah terima"
},
{
"cpmk": "CPMK092",
"tahap": "Proyek Klien Aplikasi Multiplatform",
"s": "Mengevaluasi kegunaan dan penerimaan solusi bersama pengguna klien"
},
{
"cpmk": "CPMK063",
"tahap": "Proyek Klien Aplikasi Multiplatform",
"s": "Menghasilkan produk yang layak HKI atau dipakai mitra"
},
{
"cpmk": "CPMK051",
"tahap": "Proyek Klien Aplikasi Multiplatform",
"s": "Mendemonstrasikan produk dan portofolio"
},
{
"cpmk": "CPMK012",
"tahap": "Proyek Klien Aplikasi Multiplatform",
"s": "Memenuhi komitmen kepada klien secara jujur dan tepat waktu"
}
]
},
{
"id": "IOT",
"n": "Internet of Things dan Komputasi Awan",
"tahap": [
"Pengembangan Sistem IoT dan Layanan Cloud Native",
"Edge–Cloud, DevSecOps, dan Keamanan Sistem",
"Proyek Klien IoT dan Cloud"
],
"tema": "AIoT dan Edge–Cloud",
"prof": "IoT Engineer, Cloud Engineer, DevOps Engineer, Network Engineer",
"ind": "Cisco Networking Academy, AWS Academy",
"p7": [
"PIL13",
"PIL15",
"PIL26"
],
"p8": [
"PIL16",
"PIL27"
],
"awal": [
"TIK.INF0506 Insinyur Jaringan Muda (5)",
"TIK.INF0507 Insinyur Platform Muda (5)",
"TIK.INF0602 Administrator Jaringan (6)",
"TIK.INF0603 Administrator Sistem (6)",
"TIK.INF0606 Pengembang Cloud Computing (6)"
],
"lanjut": [
"TIK.INF0706 Insinyur Cloud Computing (7)",
"TIK.INF0704 Insinyur Sistem (7)",
"TIK.INF0612 Arsitek Keamanan IoT (6)"
],
"sub": [
{
"cpmk": "CPMK081",
"tahap": "Pengembangan Sistem IoT dan Layanan Cloud Native",
"s": "Membangun perangkat dan firmware IoT atau layanan berbasis kontainer sesuai desain"
},
{
"cpmk": "CPMK084",
"tahap": "Pengembangan Sistem IoT dan Layanan Cloud Native",
"s": "Menerapkan version control, infrastructure as code, dan CI/CD"
},
{
"cpmk": "CPMK052",
"tahap": "Pengembangan Sistem IoT dan Layanan Cloud Native",
"s": "Bekerja dalam tim dengan pembagian peran yang jelas"
},
{
"cpmk": "CPMK102",
"tahap": "Edge–Cloud, DevSecOps, dan Keamanan Sistem",
"s": "Menerapkan identitas, enkripsi, dan pemantauan keamanan pada perangkat dan layanan awan"
},
{
"cpmk": "CPMK103",
"tahap": "Edge–Cloud, DevSecOps, dan Keamanan Sistem",
"s": "Mengoptimalkan latensi, daya, ketersediaan, dan biaya sistem"
},
{
"cpmk": "CPMK033",
"tahap": "Proyek Klien IoT dan Cloud",
"s": "Mengelola proyek IoT atau cloud dari kesepakatan ruang lingkup sampai serah terima"
},
{
"cpmk": "CPMK092",
"tahap": "Proyek Klien IoT dan Cloud",
"s": "Mengevaluasi kegunaan dan penerimaan solusi bersama pengguna klien"
},
{
"cpmk": "CPMK063",
"tahap": "Proyek Klien IoT dan Cloud",
"s": "Menghasilkan purwarupa atau infrastruktur yang layak HKI, PKM, atau dipakai mitra"
},
{
"cpmk": "CPMK051",
"tahap": "Proyek Klien IoT dan Cloud",
"s": "Mendemonstrasikan sistem dan portofolio"
},
{
"cpmk": "CPMK012",
"tahap": "Proyek Klien IoT dan Cloud",
"s": "Menjaga amanah atas perangkat, akses, dan data klien"
}
]
},
{
"id": "GAME",
"n": "Game dan Teknologi Imersif",
"tahap": [
"Pemrograman Game",
"Pengujian, Pengoptimalan, dan Keamanan Game",
"Proyek Klien Game"
],
"tema": "AR/VR/XR",
"prof": "Game Developer, Game Designer, XR Developer",
"ind": "Sertifikasi Unity atau Meta",
"p7": [
"PIL18",
"PIL19",
"PIL29"
],
"p8": [
"PIL21",
"PIL28"
],
"awal": [
"TIK.DEV0510 Insinyur Interaktif Muda (5)",
"TIK.DEV0504 Pemrogram Aplikasi Muda (5)"
],
"lanjut": [
"TIK.DEV0617 Supervisor Teknik Multimedia (6)",
"TIK.DEV0708 Insinyur Perangkat Lunak (7)"
],
"sub": [
{
"cpmk": "CPMK081",
"tahap": "Pemrograman Game",
"s": "Mengimplementasikan fitur game dengan game engine"
},
{
"cpmk": "CPMK084",
"tahap": "Pemrograman Game",
"s": "Menerapkan version control aset dan pengujian build"
},
{
"cpmk": "CPMK052",
"tahap": "Pemrograman Game",
"s": "Bekerja dalam sprint lintas peran (programmer, artist, designer)"
},
{
"cpmk": "CPMK102",
"tahap": "Pengujian, Pengoptimalan, dan Keamanan Game",
"s": "Mengamankan data pemain dan layanan game"
},
{
"cpmk": "CPMK103",
"tahap": "Pengujian, Pengoptimalan, dan Keamanan Game",
"s": "Mengoptimalkan kinerja game pada perangkat sasaran"
},
{
"cpmk": "CPMK033",
"tahap": "Proyek Klien Game",
"s": "Mengelola proyek game dari kesepakatan ruang lingkup sampai serah terima"
},
{
"cpmk": "CPMK092",
"tahap": "Proyek Klien Game",
"s": "Mengevaluasi kegunaan dan penerimaan solusi bersama pengguna klien"
},
{
"cpmk": "CPMK063",
"tahap": "Proyek Klien Game",
"s": "Menghasilkan game yang layak HKI atau lomba"
},
{
"cpmk": "CPMK051",
"tahap": "Proyek Klien Game",
"s": "Mendemonstrasikan game dan portofolio"
},
{
"cpmk": "CPMK012",
"tahap": "Proyek Klien Game",
"s": "Menjaga komitmen dan muatan yang sesuai nilai Islam"
}
]
}
],
"ekv": [
[
"Agama 1",
"2",
"MK01 Agama 1",
"2",
"Setara"
],
[
"Agama 2",
"1",
"MK09 Agama 2",
"1",
"Setara"
],
[
"Agama 3",
"1",
"MK17 Agama 3",
"1",
"Setara"
],
[
"Agama 4",
"1",
"MK24 Agama 4",
"1",
"Setara"
],
[
"Agama Prodi 1, 2, dan 3",
"1+1+1",
"MK32 Agama 5",
"1",
"Lulus ketiganya; kelebihan 2 SKS dicatat; bila belum lengkap, diakui setelah tugas atau ujian untuk materi yang kurang"
],
[
"Pancasila",
"2",
"MK02 Pancasila",
"2",
"Setara"
],
[
"Kewarganegaraan",
"2",
"MK10 Kewarganegaraan",
"2",
"Setara"
],
[
"Bahasa Indonesia",
"2",
"MK03 Bahasa Indonesia",
"2",
"Setara"
],
[
"Bahasa Inggris",
"2",
"MK04 Bahasa Inggris",
"2",
"Setara"
],
[
"Literasi Digital",
"4",
"MK05 Literasi Digital dan Kecerdasan Artifisial",
"2",
"Kelebihan 2 SKS dicatat"
],
[
"Dasar-Dasar Pemrograman + Pemrograman Berorientasi Objek",
"4+5",
"MK06 Algoritma dan Pemrograman 1 (4) + MK13 Algoritma dan Pemrograman 2 (4)",
"8",
"Setara bila lulus keduanya; kelebihan 1 SKS dicatat; bila baru lulus satu, diakui setelah tugas atau ujian untuk materi yang kurang"
],
[
"Matematika Diskrit + Matematika Komputer",
"4+4",
"MK07 Matematika Diskrit (3) + MK12 Aljabar Linear (3) + MK08 Kalkulus (3)",
"9",
"Lulus keduanya; kekurangan 1 SKS dipenuhi lewat tugas tambahan; bila baru lulus satu, diakui setelah tugas atau ujian untuk materi yang kurang"
],
[
"Basis Data",
"4",
"MK14 Basis Data",
"3",
"Kelebihan 1 SKS dicatat"
],
[
"Organisasi dan Arsitektur Komputer + Sistem Operasi",
"4+3",
"MK19 Organisasi Komputer dan Sistem Operasi",
"4",
"Setara bila lulus keduanya; kelebihan 3 SKS dicatat; bila baru lulus satu, diakui setelah tugas atau ujian untuk materi yang kurang"
],
[
"Statistika dan Probabilitas",
"3",
"MK15 Statistika dan Probabilitas",
"4",
"Diakui; kekurangan 1 SKS dipenuhi lewat tugas praktikum analitik data"
],
[
"Desain dan Pemrograman Web",
"4",
"MK21 Desain dan Pemrograman Web",
"3",
"Kelebihan 1 SKS dicatat"
],
[
"Interaksi Manusia Komputer",
"3",
"MK22 Interaksi Manusia Komputer",
"3",
"Setara"
],
[
"Struktur Data dan Desain Pola",
"4",
"MK20 Struktur Data dan Desain Pola",
"4",
"Setara"
],
[
"Desain dan Analisis Algoritma",
"3",
"MK28 Desain dan Analisis Algoritma",
"3",
"Setara"
],
[
"Riset dan Pengembangan",
"4",
"MK23 Rekayasa Perangkat Lunak (3) + MK35 Metodologi Penelitian dan Penulisan Ilmiah (3)",
"6",
"Setara; kekurangan 2 SKS dipenuhi lewat tugas tambahan"
],
[
"Kewirausahaan Teknologi Informasi",
"2",
"MK25 Kewirausahaan Teknologi",
"3",
"Setara; kekurangan 1 SKS dipenuhi lewat tugas prototipe"
],
[
"Pemrograman Berbasis Platform",
"3",
"MK29 Pemrograman Berbasis Platform",
"3",
"Setara"
],
[
"Kecerdasan Buatan",
"3 atau 4",
"MK18 Kecerdasan Buatan",
"3",
"Setara; bila 4 SKS, kelebihan 1 SKS dicatat"
],
[
"Dasar-Dasar Jaringan",
"4",
"MK27 Jaringan Komputer",
"3",
"Kelebihan 1 SKS dicatat"
],
[
"Pemrosesan Data Terdistribusi",
"3",
"MK36 Komputasi Awan dan Sistem Terdistribusi",
"3",
"Setara"
],
[
"Keterampilan Profesional Muslim",
"2 atau 3",
"MK41 Kepemimpinan dan Etika Profesi Informatika",
"3",
"Setara; bila 2 SKS, kekurangan 1 SKS dipenuhi lewat tugas tambahan"
],
[
"Mata kuliah lintas prodi",
"2–3",
"MK39 atau MK42 Blok Pilihan",
"3 atau 9",
"Diakui sebagai MK pilihan sesuai jumlah SKS"
],
[
"Kuliah Kerja Nyata",
"3 atau 4",
"MK33 KKN Tematik",
"3",
"Setara; bila 4 SKS, kelebihan 1 SKS dicatat"
],
[
"Blok trek peminatan",
"18–20",
"MK30 Analisis Kebutuhan dan Perancangan Sistem (4) + MK37 Capstone Project (8)",
"12",
"Diakui setelah program studi meninjau portofolio; kelebihan SKS dicatat"
],
[
"Magang reguler",
"2",
"Bagian dari MK38 Magang I",
"18",
"Diakui 2 SKS; sisanya ditempuh"
],
[
"Magang MBKM",
"10–20",
"MK38 Magang I",
"18",
"Diakui sesuai SKS yang ditempuh, maksimal 18"
],
[
"Tugas Akhir",
"6",
"MK43 Tugas Akhir",
"6",
"Setara"
],
[
"Belum ada padanan",
"–",
"MK11, MK26, MK31, MK34, MK39, MK40, MK42",
"24",
"Mata kuliah baru; wajib hanya bagi mahasiswa yang pindah ke Kurikulum 2027"
]
],
"baru": [
"MK11",
"MK26",
"MK31",
"MK34",
"MK39",
"MK40",
"MK42"
],
"ek": [
{
"a": [
{
"n": "Agama 1",
"s": 1,
"k": [
2
],
"r": null
}
],
"t": [
"MK01"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Agama 2",
"s": 2,
"k": [
1
],
"r": null
}
],
"t": [
"MK09"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Agama 3",
"s": 3,
"k": [
1
],
"r": null
}
],
"t": [
"MK17"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Agama 4",
"s": 4,
"k": [
1
],
"r": null
}
],
"t": [
"MK24"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Agama Prodi 1",
"s": 5,
"k": [
1
],
"r": null
},
{
"n": "Agama Prodi 2",
"s": 6,
"k": [
1
],
"r": null
},
{
"n": "Agama Prodi 3",
"s": 7,
"k": [
1
],
"r": null
}
],
"t": [
"MK32"
],
"j": "tetap",
"at": "Lulus ketiganya; kelebihan 2 SKS dicatat; bila belum lengkap, diakui setelah tugas atau ujian untuk materi yang kurang"
},
{
"a": [
{
"n": "Pancasila",
"s": 1,
"k": [
2
],
"r": null
}
],
"t": [
"MK02"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Kewarganegaraan",
"s": 2,
"k": [
2
],
"r": null
}
],
"t": [
"MK10"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Bahasa Indonesia",
"s": 1,
"k": [
2
],
"r": null
}
],
"t": [
"MK03"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Bahasa Inggris",
"s": 1,
"k": [
2
],
"r": null
}
],
"t": [
"MK04"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Literasi Digital",
"s": 1,
"k": [
4
],
"r": null
}
],
"t": [
"MK05"
],
"j": "tetap",
"at": "Kelebihan 2 SKS dicatat"
},
{
"a": [
{
"n": "Dasar-Dasar Pemrograman",
"s": 1,
"k": [
4
],
"r": null
},
{
"n": "Pemrograman Berorientasi Objek",
"s": 2,
"k": [
5
],
"r": null
}
],
"t": [
"MK06",
"MK13"
],
"j": "tetap",
"at": "Setara bila lulus keduanya; kelebihan 1 SKS dicatat; bila baru lulus satu, diakui setelah tugas atau ujian untuk materi yang kurang"
},
{
"a": [
{
"n": "Matematika Diskrit",
"s": 1,
"k": [
4
],
"r": null
},
{
"n": "Matematika Komputer",
"s": 2,
"k": [
4
],
"r": null
}
],
"t": [
"MK07",
"MK12",
"MK08"
],
"j": "tetap",
"at": "Lulus keduanya; kekurangan 1 SKS dipenuhi lewat tugas tambahan; bila baru lulus satu, diakui setelah tugas atau ujian untuk materi yang kurang"
},
{
"a": [
{
"n": "Basis Data",
"s": 2,
"k": [
4
],
"r": null
}
],
"t": [
"MK14"
],
"j": "tetap",
"at": "Kelebihan 1 SKS dicatat"
},
{
"a": [
{
"n": "Organisasi dan Arsitektur Komputer",
"s": 2,
"k": [
4
],
"r": null
},
{
"n": "Sistem Operasi",
"s": 3,
"k": [
3
],
"r": null
}
],
"t": [
"MK19"
],
"j": "tetap",
"at": "Setara bila lulus keduanya; kelebihan 3 SKS dicatat; bila baru lulus satu, diakui setelah tugas atau ujian untuk materi yang kurang"
},
{
"a": [
{
"n": "Statistika dan Probabilitas",
"s": 3,
"k": [
3
],
"r": null
}
],
"t": [
"MK15"
],
"j": "tetap",
"at": "Diakui; kekurangan 1 SKS dipenuhi lewat tugas praktikum analitik data"
},
{
"a": [
{
"n": "Desain dan Pemrograman Web",
"s": 3,
"k": [
4
],
"r": null
}
],
"t": [
"MK21"
],
"j": "tetap",
"at": "Kelebihan 1 SKS dicatat"
},
{
"a": [
{
"n": "Interaksi Manusia Komputer",
"s": 3,
"k": [
3
],
"r": null
}
],
"t": [
"MK22"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Struktur Data dan Desain Pola",
"s": 3,
"k": [
4
],
"r": null
}
],
"t": [
"MK20"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Desain dan Analisis Algoritma",
"s": 3,
"k": [
3
],
"r": null
}
],
"t": [
"MK28"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Riset dan Pengembangan",
"s": 4,
"k": [
4
],
"r": null
}
],
"t": [
"MK23",
"MK35"
],
"j": "tetap",
"at": "Setara; kekurangan 2 SKS dipenuhi lewat tugas tambahan"
},
{
"a": [
{
"n": "Kewirausahaan Teknologi Informasi",
"s": 4,
"k": [
2
],
"r": null
}
],
"t": [
"MK25"
],
"j": "tetap",
"at": "Setara; kekurangan 1 SKS dipenuhi lewat tugas prototipe"
},
{
"a": [
{
"n": "Pemrograman Berbasis Platform",
"s": 4,
"k": [
3
],
"r": null
}
],
"t": [
"MK29"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Kecerdasan Buatan",
"s": 4,
"k": [
3,
4
],
"r": null
}
],
"t": [
"MK18"
],
"j": "tetap",
"at": "Setara; bila 4 SKS, kelebihan 1 SKS dicatat"
},
{
"a": [
{
"n": "Dasar-Dasar Jaringan",
"s": 4,
"k": [
4
],
"r": null
}
],
"t": [
"MK27"
],
"j": "tetap",
"at": "Kelebihan 1 SKS dicatat"
},
{
"a": [
{
"n": "Pemrosesan Data Terdistribusi",
"s": 4,
"k": [
3
],
"r": null
}
],
"t": [
"MK36"
],
"j": "tetap",
"at": "Setara"
},
{
"a": [
{
"n": "Keterampilan Profesional Muslim",
"s": 5,
"k": [
2,
3
],
"r": null
}
],
"t": [
"MK41"
],
"j": "tetap",
"at": "Setara; bila 2 SKS, kekurangan 1 SKS dipenuhi lewat tugas tambahan"
},
{
"a": [
{
"n": "Mata kuliah lintas prodi",
"s": 5,
"k": null,
"r": [
2,
12
]
}
],
"t": [
"MK39",
"MK42"
],
"j": "pilihan",
"at": "Diakui sebagai MK pilihan sesuai jumlah SKS"
},
{
"a": [
{
"n": "Kuliah Kerja Nyata",
"s": 7,
"k": [
3,
4
],
"r": null
}
],
"t": [
"MK33"
],
"j": "tetap",
"at": "Setara; bila 4 SKS, kelebihan 1 SKS dicatat"
},
{
"a": [
{
"n": "Blok trek peminatan",
"s": 5,
"k": null,
"r": [
18,
20
]
}
],
"t": [
"MK30",
"MK37"
],
"j": "tinjau",
"at": "Diakui setelah program studi meninjau portofolio; kelebihan SKS dicatat"
},
{
"a": [
{
"n": "Magang reguler",
"s": 6,
"k": [
2
],
"r": null
}
],
"t": [
"MK38"
],
"j": "magang",
"at": "Diakui 2 SKS; sisanya ditempuh"
},
{
"a": [
{
"n": "Magang MBKM",
"s": 6,
"k": null,
"r": [
10,
20
]
}
],
"t": [
"MK38"
],
"j": "magang",
"at": "Diakui sesuai SKS yang ditempuh, maksimal 18"
},
{
"a": [
{
"n": "Tugas Akhir",
"s": 8,
"k": [
6
],
"r": null
}
],
"t": [
"MK43"
],
"j": "tetap",
"at": "Setara"
}
],
"paket": [
{
"sks": 12,
"jam": 540,
"minggu": 21,
"mk": 2,
"total": 144
},
{
"sks": 15,
"jam": 675,
"minggu": 26,
"mk": 1,
"total": 144
},
{
"sks": 18,
"jam": 810,
"minggu": 31,
"mk": 0,
"total": 144
},
{
"sks": 20,
"jam": 900,
"minggu": 35,
"mk": 0,
"total": 146
}
],
"ist": [
[
"OBE",
"Outcome-Based Education, pendidikan yang dirancang dari capaian yang ingin diraih"
],
[
"PL",
"Profil lulusan, peran yang dapat dijalankan lulusan"
],
[
"CPL",
"Capaian pembelajaran lulusan, kemampuan yang dimiliki setiap lulusan"
],
[
"BK",
"Bahan kajian, pokok ilmu yang dipelajari untuk mencapai CPL"
],
[
"MK",
"Mata kuliah. Kode MK pada buku ini adalah kode kurikulum, dan kode administrasi mengikuti sistem akademik"
],
[
"PIL",
"Mata kuliah pilihan dalam katalog"
],
[
"CPMK",
"Capaian pembelajaran mata kuliah, turunan CPL yang dinilai di mata kuliah"
],
[
"Sub-CPMK",
"Kemampuan akhir pada tiap tahap belajar, turunan CPMK"
],
[
"SKS",
"Satuan kredit semester. 1 SKS setara 45 jam kegiatan belajar per semester"
],
[
"RPS",
"Rencana pembelajaran semester"
],
[
"MKWU",
"Mata kuliah wajib umum nasional dan mata kuliah wajib universitas"
],
[
"KKNI",
"Kerangka Kualifikasi Nasional Indonesia. Sarjana berada pada jenjang 6"
],
[
"CS2023",
"Computer Science Curricula 2023, rekomendasi kurikulum ACM, IEEE-CS, dan AAAI"
],
[
"KA dan CS Core",
"Knowledge area (area pengetahuan) dan topik inti yang dianjurkan bagi semua lulusan pada CS2023"
],
[
"PPEPP",
"Penetapan, Pelaksanaan, Evaluasi, Pengendalian, dan Peningkatan"
],
[
"DUDIKA",
"Dunia usaha, dunia industri, dan dunia kerja"
]
]
};
