import { unit } from "./units.mjs";
import { RESOURCES } from "./resources.mjs";

// Jalur role Kreatif dan konten: 12 modul, satu modul per minggu.
// Sumber lama diambil apa adanya dari resources.mjs (dicari lewat potongan URL supaya tidak
// bergantung pada urutan). Sumber baru di SRC dibuka dan dicek tanggalnya pada 7 Okt 2026.
const res = (slug, urlPart) => {
  const found = (RESOURCES[slug] || []).find((s) => s.url.includes(urlPart));
  if (!found) throw new Error(`Sumber tidak ditemukan di resources.mjs: ${slug} ${urlPart}`);
  return found;
};

const SRC = {
  mktDigital: res("mkt", "marketing-communications-the-digital-age"),
  mktOpenstax: res("mkt", "openstax.org/books/principles-marketing"),
  conceptOpenstax: res("concept", "openstax.org/books/entrepreneurship"),
  conceptNsw: res("concept", "before-you-begin"),
  cmp: res("fund", "CMP-International-Standards"),
  exeterPlanning: res("proposal", "planning-event"),
  exeterPublicity: res("reg", "eventbriteeventmarketingandpublicity"),
  accessible: res("reg", "Toolkit-for-Accessible-and-Inclusive-Events"),
  hseVenue: res("venue", "venue-site-design"),
  hseCrowd: res("crowd", "crowd-management"),
  workplaceComm: res("pb-english", "effective-communication-the-workplace"),
  nswMusic: res("legal", "music-and-performers"),
  selmi: res("legal", "selmi.or.id"),
  contract: res("bizdoc", "prepare-a-contract"),
  nswDocs: res("bizdoc", "event-starter-guide/documentation"),
  nswEval: res("eval", "evaluating-your-event"),
  hseIncident: res("risk", "incidents-and-emergencies"),
  runSheet: res("prodplan", "brighton.tas.gov.au"),
  printPrep: {
    title: "File Preparation for Printing (Digital Publishing and Printing Services, UW-Madison)",
    url: "https://printing.wisc.edu/file-preparation-for-printing/",
    kind: "guide",
    description: "Panduan unit percetakan universitas tentang istilah trim size, bleed, crop marks, packaging berkas, dan soft proof, lengkap dengan langkah ekspor PDF siap cetak dari InDesign dan Canva (crop marks, bleed 0,125 inci, profil warna CMYK).",
    publisher: "University of Wisconsin-Madison, Digital Publishing and Printing Services",
    year: "2026 (metadata halaman WordPress: diubah 16 Februari 2026; terbit 12 Desember 2022)",
    accreditation: "universitas terakreditasi",
  },
  photoBasics: {
    title: "Digital Photography Basics (Research Guides, University of Delaware Library)",
    url: "https://guides.lib.udel.edu/multimedia/photography",
    kind: "guide",
    description: "Panduan perpustakaan universitas tentang dasar fotografi digital: segitiga eksposur (ISO, aperture, shutter speed), white balance, focal length, mode kamera (program, prioritas shutter, prioritas aperture, manual), dan cara mengoreksi foto yang kurang atau kelebihan cahaya.",
    publisher: "University of Delaware Library, Museums and Press",
    year: "2026 (baris Last Updated di halaman: 28 April 2026)",
    accreditation: "universitas terakreditasi",
  },
  broll: {
    title: "Remote Recording: B-Roll and Photography (Baylor University Libraries)",
    url: "https://libguides.baylor.edu/remoterecording/b-roll",
    kind: "guide",
    description: "Panduan perpustakaan universitas tentang merekam b-roll dengan ponsel: tiga jenis shot (establishing, medium, tight), mengambil subjek dari beberapa sudut, merekam detail dan pintu masuk lokasi, menahan tiap shot sekitar sepuluh detik, dan menghindari panning saat merekam.",
    publisher: "Baylor University Libraries",
    year: "2026 (baris Last Updated di halaman: 8 September 2026)",
    accreditation: "universitas terakreditasi",
  },
  videoCreation: {
    title: "Video Creation 101 (York University, University Brand and Marketing)",
    url: "https://www.library.yorku.ca/ds/wp-content/uploads/2023/03/Video-Creation-101_S.pdf",
    kind: "guide",
    description: "Materi lokakarya (PDF) dari tim brand universitas tentang A-roll dan B-roll, jenis shot dan sudut kamera, komposisi, pencahayaan, audio, gerak kamera, dan stabilisasi, dengan penekanan pada perekaman memakai ponsel.",
    publisher: "York University (University Brand and Marketing, dihosting York University Libraries)",
    year: "2023 (tertulis 2023 di halaman judul; metadata PDF 7 Maret 2023)",
    accreditation: "universitas terakreditasi",
  },
  fileNaming: {
    title: "Data Management for Research: File Naming (Carnegie Mellon University Libraries)",
    url: "https://guides.library.cmu.edu/researchdatamanagement/filenaming",
    kind: "guide",
    description: "Panduan perpustakaan universitas tentang konvensi penamaan berkas: unsur umum di depan (nama proyek, tanggal), tanggal berformat tahun-bulan-hari, garis bawah sebagai pengganti spasi, singkatan yang bermakna, nomor versi, dan kewajiban mendokumentasikan aturan nama agar dipakai konsisten oleh seluruh tim.",
    publisher: "Carnegie Mellon University Libraries",
    year: "2026 (baris Last Updated di halaman: 8 September 2026)",
    accreditation: "universitas terakreditasi",
  },
  ipoImages: {
    title: "Copyright notice: digital images, photographs and the internet (Intellectual Property Office, GOV.UK)",
    url: "https://www.gov.uk/government/publications/copyright-notice-digital-images-photographs-and-the-internet",
    kind: "guide",
    description: "Catatan resmi kantor kekayaan intelektual Inggris tentang hak cipta foto dan gambar digital di internet: siapa pemilik hak, kapan izin dibutuhkan untuk memakai gambar orang lain, dan apa akibat memakai gambar tanpa izin. Aturannya berlaku di Inggris, prinsip izin dan lisensinya berguna sebagai pembanding.",
    publisher: "Intellectual Property Office (Pemerintah Inggris)",
    year: "2021 (diperbarui 4 Januari 2021; terbit 24 Juni 2014)",
    accreditation: "badan pemerintah",
  },
};

export const ROLE = "kreatif";
export const WEEKS = 12;

export const PHASES = [
  {
    id: 1, name: "Dasar visual dan aset", week_from: 1, week_to: 4,
    rationale: "Sebelum membuat konten apa pun, kamu perlu paham posisi tim kreatif dalam event dan cara menerjemahkan brief menjadi tampilan yang konsisten. Fase ini diletakkan paling awal karena key visual, berkas cetak, dan signage adalah pekerjaan dengan tenggat paling kaku: percetakan dan vendor produksi tidak bisa menunggu.",
  },
  {
    id: 2, name: "Rencana konten dan tulisan", week_from: 5, week_to: 6,
    rationale: "Setelah identitas visual ada, isinya perlu dijadwalkan dan ditulis. Dua minggu ini melatih kalender konten dan caption supaya promosi event berjalan teratur sejak pengumuman sampai sesudah acara.",
  },
  {
    id: 3, name: "Dokumentasi dan liputan hari H", week_from: 7, week_to: 9,
    rationale: "Momen event hanya terjadi sekali, jadi kemampuan memotret, merekam, dan mengunggah di hari H dilatih setelah kamu paham pesan dan rencana kontennya. Fase ini menyatukan foto, video, dan media sosial dalam satu alur kerja lapangan.",
  },
  {
    id: 4, name: "Hak, arsip, dan evaluasi", week_from: 10, week_to: 12,
    rationale: "Pekerjaan kreatif baru selesai ketika karyanya aman dipakai, berkasnya sampai ke klien, dan hasilnya dilaporkan. Fase penutup ini membahas izin dan lisensi, pengelolaan berkas, lalu laporan konten yang menjadi bahan perbaikan event berikutnya.",
  },
];

export const TOPICS = [
  {
    slug: "kre-brief",
    title: "Peran tim kreatif dalam siklus event dan cara membaca brief kreatif",
    curriculum_ref: "Kreatif dan konten 1",
    phase_id: 1, week_from: 1, week_to: 1, sort_order: 1,
    summary: "Modul ini memetakan apa saja yang dikerjakan tim kreatif sebelum, saat, dan sesudah event, lalu melatih cara membaca brief sampai kamu tahu persis apa yang harus dibuat dan kapan harus selesai. Brief yang dibaca dengan teliti menghemat revisi dan mencegah salah cetak.",
    units: [unit("SITXMPR012"), unit("SITXMGT006")],
    university: [],
    sections: [
      {
        title: "Tempat tim kreatif dalam siklus event",
        body: [
          "Pekerjaan tim kreatif mengikuti tiga babak event. Sebelum acara, kamu membuat key visual, materi promosi, desain cetak, dan rencana konten. Pada hari H, kamu memotret, merekam, dan mengunggah liputan ke media sosial. Sesudah acara, kamu menyunting foto dan video, menyerahkan berkas ke klien, lalu menyusun laporan konten. Tiga babak ini saling bergantung. Foto hari H tahun ini, misalnya, menjadi bahan promosi untuk event tahun depan.",
          "Tim kreatif juga hampir tidak pernah bekerja sendirian. Desain backdrop harus cocok dengan ukuran rangka yang dipasang tim produksi. Jadwal unggahan promosi mengikuti tanggal buka pendaftaran dari tim registrasi. Posisi fotografer di panggung perlu disepakati dengan show director supaya tidak menghalangi tamu. Karena itu, sejak hari pertama biasakan bertanya siapa yang memakai hasil kerjamu dan siapa yang memberi bahan untukmu. Dua jawaban itu menentukan dengan siapa kamu harus rajin berkabar.",
          "Di dalam tim kreatif sendiri biasanya ada tiga jenis pekerjaan: desain grafis, dokumentasi foto dan video, serta pengelolaan media sosial. Di tim kecil, satu orang bisa memegang dua pekerjaan sekaligus, misalnya desainer yang juga menjadi admin Instagram. Apa pun pembagiannya, pastikan setiap materi punya satu penanggung jawab yang namanya tertulis. Materi tanpa pemilik cenderung dikerjakan dua orang sekaligus atau tidak dikerjakan sama sekali.",
        ],
      },
      {
        title: "Apa itu brief kreatif dan apa isinya",
        body: [
          "Brief kreatif adalah dokumen pendek yang menjelaskan apa yang diminta dari tim kreatif untuk satu event atau satu pekerjaan. Bentuknya bisa satu halaman dokumen, isian formulir, atau notulen rapat dengan klien. Brief yang lengkap biasanya memuat latar belakang event, tujuan komunikasi, sasaran audiens, pesan yang mau disampaikan, daftar materi yang harus dibuat, unsur wajib seperti logo sponsor, anggaran, tenggat, dan nama orang yang berwenang menyetujui hasil.",
          "Di lapangan, brief sering datang setengah jadi. Klien wedding mungkin hanya mengirim beberapa foto referensi dari Pinterest dan kalimat 'pokoknya elegan'. Panitia fun run kampus bisa saja mengirim daftar sponsor tanpa menyebut ukuran spanduk. Itu wajar, dan tugasmu adalah melengkapinya. Perlakukan brief sebagai daftar isian. Setiap kolom yang masih kosong menjadi pertanyaan untuk account executive atau project manager yang memegang klien tersebut.",
        ],
      },
      {
        title: "Cara membaca brief langkah demi langkah",
        body: [
          "Baca brief dua kali. Bacaan pertama untuk menangkap gambaran besar: event apa, untuk siapa, kapan. Pada bacaan kedua, tandai lima hal. Pertama tujuan, misalnya menjual 1.500 slot pelari atau mendatangkan pengunjung pameran pada hari kerja. Kedua audiens, lengkap dengan usia dan kebiasaannya. Ketiga pesan utama dalam satu kalimat. Keempat daftar materi berikut ukuran dan jumlahnya. Kelima batasan: anggaran, tenggat, dan unsur yang wajib atau dilarang muncul.",
          "Setelah itu tulis ulang brief dengan kalimatmu sendiri dalam lima sampai enam baris. Cara ini cepat memperlihatkan bagian yang belum kamu pahami. Kalau kamu belum bisa menulis pesan utama dalam satu kalimat, berarti brief belum jelas dan belum waktunya membuka aplikasi desain. Untuk event komunitas pecinta hewan, ringkasannya bisa berbunyi seperti ini: ajak pemilik anjing dan kucing di Malang datang bersama hewannya pada Minggu pagi, suasana ramah keluarga, pendaftaran gratis lewat tautan, materi berupa poster, tiga unggahan Instagram, dan spanduk gerbang.",
        ],
      },
      {
        title: "Pertanyaan balik dan konfirmasi tertulis",
        body: [
          "Bertanya di awal jauh lebih murah daripada merevisi di akhir. Kumpulkan semua pertanyaan dalam satu pesan supaya klien tidak dihubungi berkali-kali. Pertanyaan yang hampir selalu perlu diajukan antara lain: siapa satu orang yang memberi persetujuan akhir, berapa putaran revisi yang disepakati, apakah berkas logo tersedia dalam format vektor, di mana saja materi akan dipasang, dan apakah ada pedoman merek dari sponsor yang harus diikuti.",
          "Jawaban yang kamu terima lewat telepon atau obrolan di venue sebaiknya ditulis ulang di grup kerja atau email. Kalimatnya sederhana saja, misalnya 'Mengonfirmasi hasil obrolan tadi: warna utama biru tua, logo sponsor utama di kiri atas, tenggat desain Jumat pukul 15.00'. Catatan seperti ini melindungi semua pihak ketika ingatan orang berbeda dua minggu kemudian. Bila klien mengubah arahan, catatan itu juga menjadi dasar untuk membicarakan tambahan waktu atau biaya lewat project manager.",
        ],
      },
      {
        title: "Dari brief menjadi daftar kerja dan tenggat",
        body: [
          "Brief yang sudah jelas diubah menjadi daftar kerja. Tulis setiap materi sebagai satu baris berisi nama materi, ukuran, format berkas, penanggung jawab, tenggat draf, tenggat persetujuan, dan tenggat produksi. Hitung tenggat secara mundur dari tanggal materi dipakai. Kalau spanduk harus terpasang Sabtu pagi dan percetakan butuh dua hari kerja, berkas final harus masuk paling lambat Rabu. Artinya persetujuan klien perlu didapat Selasa, dan draf pertama sudah dikirim Senin atau lebih awal.",
          "Urutkan pekerjaan menurut ketergantungannya. Key visual dikerjakan paling dulu karena semua turunan (poster, feed, tiket, spanduk) menunggu key visual disetujui. Materi cetak didahulukan dari materi digital karena butuh waktu produksi dan tidak bisa ditarik setelah jadi. Sisihkan juga waktu cadangan untuk revisi. Daftar kerja ini kemudian kamu bagikan ke project manager supaya jadwal tim kreatif masuk ke jadwal besar event.",
        ],
      },
      {
        title: "Contoh kasus: brief yang terlambat dipertanyakan",
        body: [
          "Sebuah tim menerima brief fun run 5K berisi daftar materi dan lima logo sponsor. Desainer langsung mengerjakan desain jersey dan nomor dada. Tiga hari sebelum naik cetak, klien baru menyampaikan bahwa sponsor utama punya aturan sendiri: logonya harus paling besar, tidak boleh berdampingan dengan merek pesaing, dan harus memakai versi putih di atas latar gelap. Seluruh tata letak dibongkar, jadwal sablon mundur, dan jersey baru tiba sehari sebelum pengambilan race pack.",
          "Masalah seperti ini bisa dicegah dengan satu pertanyaan pada hari pertama, yaitu apakah ada tingkatan sponsor dan pedoman logo dari masing-masing sponsor. Biasakan meminta tiga hal sebelum mendesain materi bersponsor: urutan atau tingkatan sponsor, berkas logo resmi dalam format vektor, dan pedoman pemakaian logo kalau ada. Bila sampai tenggat yang kamu tetapkan bahan belum lengkap, laporkan ke project manager secara tertulis beserta dampaknya terhadap jadwal cetak.",
        ],
      },
    ],
    points: [
      "Tim kreatif bekerja di tiga babak event: materi promosi dan desain sebelum acara, liputan pada hari H, lalu penyuntingan, serah terima, dan laporan sesudahnya.",
      "Brief kreatif yang lengkap memuat tujuan, audiens, pesan utama, daftar materi, unsur wajib, anggaran, tenggat, dan nama pemberi persetujuan.",
      "Menulis ulang brief dengan kalimat sendiri dalam beberapa baris adalah cara cepat menemukan bagian yang belum jelas.",
      "Pertanyaan ke klien dikumpulkan dalam satu pesan, dan jawaban lisan selalu dikonfirmasi ulang secara tertulis.",
      "Tenggat dihitung mundur dari tanggal materi dipakai, dengan memperhitungkan waktu produksi percetakan dan waktu persetujuan klien.",
      "Key visual dikerjakan lebih dulu karena semua materi turunan menunggunya, dan materi cetak didahulukan dari materi digital.",
      "Untuk materi bersponsor, mintalah tingkatan sponsor, logo vektor resmi, dan pedoman pemakaian logo sebelum mulai mendesain.",
    ],
    evidence_brief: "Ambil brief dari satu event yang sedang atau pernah dikerjakan tim (boleh brief latihan dari koordinator). Tulis ulang dalam enam baris dengan kalimatmu sendiri, susun daftar pertanyaan balik untuk klien, lalu buat daftar kerja berisi materi, ukuran, dan tenggat yang dihitung mundur dari hari H.",
    sources: [SRC.conceptNsw, SRC.mktDigital, SRC.exeterPlanning],
    questions: [
      {
        stem: "Kamu menerima brief wedding yang hanya berisi enam foto referensi dan pesan 'pokoknya elegan'. Apa langkah pertama yang paling tepat?",
        options: [
          "Langsung membuat tiga alternatif desain undangan supaya klien bisa memilih",
          "Menunggu klien mengirim brief yang lebih lengkap tanpa menghubunginya",
          "Mencatat bagian brief yang kosong lalu menanyakannya sekaligus",
          "Meniru salah satu foto referensi semirip mungkin",
        ],
        correct_index: 2,
        explanation: "Brief yang setengah jadi dilengkapi dengan pertanyaan balik yang dikumpulkan sekaligus. Mendesain sebelum tujuan, daftar materi, dan tenggat jelas hampir pasti berujung revisi besar.",
      },
      {
        stem: "Backdrop harus terpasang Sabtu pagi. Percetakan butuh dua hari kerja dan klien biasanya butuh sehari untuk menyetujui. Kapan draf pertama paling lambat dikirim?",
        options: [
          "Senin, supaya persetujuan didapat Selasa dan berkas final masuk percetakan Rabu",
          "Kamis, karena percetakan bisa lembur",
          "Rabu, bersamaan dengan pengiriman ke percetakan",
          "Jumat, sehari sebelum pemasangan",
        ],
        correct_index: 0,
        explanation: "Tenggat dihitung mundur dari hari pemasangan: dua hari produksi berarti berkas final masuk Rabu, persetujuan Selasa, sehingga draf harus sudah di tangan klien pada Senin.",
      },
      {
        stem: "Di venue, klien berkata bahwa warna utama diganti dari hijau ke biru tua. Apa yang sebaiknya kamu lakukan setelah percakapan itu?",
        options: [
          "Mengingatnya saja karena klien sendiri yang bilang",
          "Menunggu sampai klien mengirim pesan resmi",
          "Mengganti warna di semua berkas hari itu juga tanpa memberi tahu project manager maupun rekan tim",
          "Menuliskan ulang perubahan itu di grup kerja atau email sebagai konfirmasi",
        ],
        correct_index: 3,
        explanation: "Arahan lisan dikonfirmasi tertulis supaya ada catatan yang sama untuk semua pihak, dan menjadi dasar bila perubahan itu berdampak pada waktu atau biaya.",
      },
      {
        stem: "Daftar materi sebuah pameran berisi key visual, poster, unggahan Instagram, tiket, dan spanduk gerbang. Mana yang dikerjakan paling dulu?",
        options: [
          "Unggahan Instagram karena paling cepat selesai",
          "Key visual karena materi lain diturunkan darinya",
          "Tiket karena jumlahnya paling banyak",
          "Spanduk gerbang karena ukurannya paling besar",
        ],
        correct_index: 1,
        explanation: "Poster, tiket, feed, dan spanduk memakai unsur key visual. Kalau key visual belum disetujui, semua turunan berisiko diulang.",
      },
      {
        stem: "Kamu diminta mendesain jersey fun run dengan lima logo sponsor. Informasi apa yang wajib kamu minta sebelum mulai?",
        options: [
          "Jumlah pengikut media sosial tiap sponsor",
          "Nilai kontrak tiap sponsor secara rinci berikut jadwal pembayaran dan nama penanda tangannya",
          "Tingkatan sponsor, berkas logo vektor resmi, dan pedoman pemakaian logo",
          "Daftar event lain yang pernah disponsori",
        ],
        correct_index: 2,
        explanation: "Tingkatan menentukan ukuran dan posisi logo, berkas vektor menjaga ketajaman saat dicetak, dan pedoman logo mencegah pembongkaran tata letak menjelang cetak.",
      },
    ],
  },
  {
    slug: "kre-identitas-visual",
    title: "Identitas visual event: key visual, warna, dan tipografi",
    curriculum_ref: "Kreatif dan konten 2",
    phase_id: 1, week_from: 2, week_to: 2, sort_order: 2,
    summary: "Kamu belajar menyusun identitas visual sebuah event, mulai dari key visual, palet warna, pilihan huruf, sampai panduan gaya satu halaman. Identitas yang konsisten membuat orang langsung mengenali event di poster, layar ponsel, dan venue.",
    units: [unit("SITXMPR012")],
    university: [],
    sections: [
      {
        title: "Identitas visual dan key visual",
        body: [
          "Identitas visual adalah kumpulan unsur tampilan yang dipakai berulang di semua materi event: logo atau logotype acara, warna, huruf, gaya foto atau ilustrasi, dan pola tata letak. Key visual adalah satu gambar induk yang merangkum semuanya, biasanya berupa desain poster utama. Dari gambar induk inilah feed Instagram, tiket, backdrop, lanyard, dan signage diturunkan, sehingga seluruh materi terlihat berasal dari acara yang sama.",
          "Orang jarang membaca materi promosi dengan teliti. Mereka melihat sekilas di linimasa atau dari atas motor. Pengulangan warna dan bentuk membantu mereka mengenali event tanpa harus membaca namanya lagi. Di venue, konsistensi yang sama membantu peserta membedakan mana signage resmi panitia dan mana materi tenant atau sponsor. Kru pun terbantu, karena tanda yang warnanya menyimpang langsung terlihat sebagai tanda yang salah pasang.",
          "Skala identitas menyesuaikan besar acaranya. Wedding mungkin cukup dengan monogram nama pengantin, dua warna, dan satu motif yang muncul di undangan, papan selamat datang, dan buku tamu. Festival dua hari dengan puluhan tenant membutuhkan sistem yang lebih lengkap, termasuk warna pembeda tiap zona dan templat untuk pengumuman harian. Tanyakan ke project manager daftar titik tampil identitas sebelum kamu menentukan seberapa rinci sistemnya.",
        ],
      },
      {
        title: "Dari konsep event ke arah visual",
        body: [
          "Arah visual berangkat dari konsep event dan audiensnya. Tulis dulu tiga sampai lima kata sifat yang menggambarkan suasana acara, misalnya hangat, tradisional, dan khidmat untuk akad dengan adat Jawa, atau cepat, cerah, dan ramai untuk fun run. Kumpulkan referensi dalam satu moodboard: contoh warna, huruf, foto, dan tekstur. Moodboard dibahas dengan klien sebelum kamu mendesain supaya perbedaan selera muncul di tahap yang masih murah untuk diubah.",
          "Dari moodboard, buat dua atau tiga arah key visual yang benar-benar berbeda, lalu jelaskan alasan tiap arah dengan merujuk brief. Hindari menyodorkan pilihan yang hanya berbeda warna karena klien akan kesulitan membandingkan. Setelah satu arah dipilih, rapikan menjadi key visual final dan uji di ukuran kecil. Kalau nama acara dan tanggalnya masih terbaca saat desain diperkecil seukuran layar ponsel, tata letakmu sudah cukup kuat.",
        ],
      },
      {
        title: "Menyusun palet warna",
        body: [
          "Palet event umumnya terdiri atas satu atau dua warna utama, satu warna aksen untuk tombol atau informasi yang perlu menonjol, dan warna netral untuk latar serta teks. Catat tiap warna dalam nilai untuk layar (HEX atau RGB) dan nilai untuk cetak (CMYK). Layar dan tinta menghasilkan warna dengan cara berbeda, sehingga warna yang menyala di monitor bisa tampak lebih kusam ketika dicetak. Nilai CMYK sebaiknya kamu cocokkan lewat cetak contoh di percetakan yang akan dipakai.",
          "Perhatikan kontras antara teks dan latarnya. Teks kuning muda di atas putih atau abu-abu di atas hitam sulit dibaca, terutama di luar ruangan dan bagi orang dengan penglihatan terbatas. Cara mengujinya sederhana: ubah desain menjadi hitam putih. Bila teks masih jelas terbaca, kontrasnya memadai. Jangan pula mengandalkan warna sebagai satu-satunya pembeda. Kategori lari 5K dan 10K, misalnya, lebih aman dibedakan dengan warna sekaligus tulisan angka yang besar.",
          "Pertimbangkan juga tempat warna itu akan muncul. Warna pastel yang cantik di undangan bisa tampak pucat di layar LED panggung atau hilang di bawah lampu kuning ballroom. Kalau event punya sponsor utama, periksa apakah palet acara bertabrakan dengan warna merek sponsor atau terlalu mirip dengan merek pesaingnya. Hal semacam ini lebih mudah dibereskan saat palet masih berupa usulan, sebelum ada satu pun materi yang dicetak.",
        ],
      },
      {
        title: "Memilih dan memakai huruf",
        body: [
          "Dua keluarga huruf biasanya cukup untuk satu event: satu untuk judul yang berkarakter, satu lagi untuk teks isi yang mudah dibaca. Huruf dekoratif atau huruf sambung cocok untuk nama acara dalam ukuran besar, tetapi menyulitkan bila dipakai untuk tanggal, alamat, atau nomor kontak. Tentukan hierarki sejak awal, yaitu ukuran dan ketebalan untuk judul, subjudul, isi, dan keterangan kecil, lalu pakai aturan itu di semua materi.",
          "Periksa lisensi huruf sebelum dipakai. Banyak huruf gratis hanya boleh dipakai untuk keperluan pribadi, sedangkan materi event klien termasuk pemakaian komersial. Pilih huruf yang lisensinya jelas mengizinkan pemakaian komersial dan simpan bukti lisensinya di folder proyek. Untuk berkas yang dikirim ke percetakan, ubah teks menjadi outline atau pastikan huruf ikut tertanam di PDF supaya tidak berganti menjadi huruf lain di komputer percetakan.",
        ],
      },
      {
        title: "Panduan gaya satu halaman",
        body: [
          "Identitas yang hanya tersimpan di kepala desainer akan bergeser begitu orang lain ikut mengerjakan. Buat panduan gaya ringkas, cukup satu sampai dua halaman, berisi logo acara beserta jarak aman di sekelilingnya, palet warna lengkap dengan nilainya, nama huruf dan hierarkinya, contoh tata letak yang benar, serta beberapa contoh pemakaian yang salah. Sertakan juga aturan penempatan logo sponsor menurut tingkatannya, misalnya urutan dari kiri ke kanan dan perbandingan ukurannya.",
          "Panduan ini dibagikan ke semua pihak yang membuat materi: admin media sosial, vendor dekorasi, vendor percetakan, hingga panitia dari pihak klien. Simpan di folder bersama dengan paket aset siap pakai, yaitu logo dalam format vektor dan PNG berlatar transparan, berkas huruf yang lisensinya membolehkan dibagi, dan templat unggahan. Dengan begitu orang yang butuh materi mendadak pada malam hari tidak perlu menebak warna atau mencomot logo dari tangkapan layar.",
        ],
      },
      {
        title: "Kesalahan yang sering terjadi dan cara mencegahnya",
        body: [
          "Pada sebuah pameran UMKM, poster dibuat oleh desainer, unggahan harian dibuat admin media sosial dengan templat bawaan aplikasi, dan spanduk dipesan panitia langsung ke percetakan memakai logo dari tangkapan layar. Hasilnya tiga tampilan berbeda untuk satu acara: warna merah yang tidak sama, logo pecah di spanduk, dan huruf yang berganti-ganti. Beberapa pengunjung mengira ada dua acara berbeda di lokasi yang berdekatan.",
          "Penyebabnya sederhana, yaitu tidak ada panduan dan tidak ada paket aset yang bisa diakses bersama. Pencegahannya juga sederhana. Sebelum materi pertama terbit, kirim panduan gaya dan tautan folder aset ke grup kerja, lalu sepakati bahwa setiap materi baru diperiksa satu orang dari tim kreatif sebelum dicetak atau diunggah. Pemeriksaan ini cukup beberapa menit, sedangkan mencetak ulang spanduk memakan biaya dan waktu yang jauh lebih besar.",
        ],
      },
    ],
    points: [
      "Key visual adalah gambar induk event, dan semua materi lain seperti feed, tiket, backdrop, dan signage diturunkan darinya.",
      "Arah visual disusun dari konsep dan audiens event, dituangkan dalam moodboard, dan dibahas dengan klien sebelum desain dikerjakan.",
      "Setiap warna dalam palet dicatat dalam nilai layar (HEX atau RGB) dan nilai cetak (CMYK), lalu dicocokkan lewat cetak contoh.",
      "Kontras teks terhadap latar bisa diuji dengan mengubah desain menjadi hitam putih.",
      "Dua keluarga huruf dengan hierarki yang tetap biasanya cukup, dan lisensi huruf harus mengizinkan pemakaian komersial.",
      "Panduan gaya satu sampai dua halaman dan folder aset bersama menjaga tampilan tetap seragam walau dikerjakan banyak orang.",
    ],
    evidence_brief: "Buat panduan gaya satu halaman untuk satu event (nyata atau latihan): logo acara, palet warna dengan nilai HEX dan CMYK, dua huruf dengan hierarkinya, dan satu contoh pemakaian yang salah. Uji key visual dengan memperkecilnya seukuran layar ponsel dan mengubahnya menjadi hitam putih, lalu catat apa yang perlu diperbaiki.",
    sources: [SRC.conceptOpenstax, SRC.mktOpenstax, SRC.accessible],
    questions: [
      {
        stem: "Klien fun run meminta kamu langsung mendesain poster. Kamu belum tahu selera visual mereka. Langkah apa yang paling menghemat revisi?",
        options: [
          "Menyusun moodboard dan membahasnya dengan klien sebelum mendesain",
          "Membuat sepuluh alternatif poster sekaligus",
          "Memakai ulang key visual dari event tahun lalu milik klien lain dengan mengganti nama acaranya",
          "Meminta klien menggambar sketsanya sendiri",
        ],
        correct_index: 0,
        explanation: "Moodboard memunculkan perbedaan selera pada tahap yang masih murah untuk diubah, sebelum waktu habis untuk desain jadi.",
      },
      {
        stem: "Warna oranye event tampak menyala di monitor, tetapi kusam di spanduk hasil cetak. Apa yang seharusnya dilakukan sejak menyusun palet?",
        options: [
          "Menaikkan kecerahan monitor saat mendesain",
          "Memakai warna yang sama dengan nilai HEX saja",
          "Mengganti percetakan setiap kali warna meleset sampai menemukan yang hasilnya paling mendekati layar",
          "Mencatat nilai CMYK tiap warna dan mencocokkannya lewat cetak contoh",
        ],
        correct_index: 3,
        explanation: "Layar dan tinta menghasilkan warna dengan cara berbeda. Nilai CMYK yang sudah diuji lewat cetak contoh memberi hasil yang bisa diperkirakan.",
      },
      {
        stem: "Kamu ragu apakah teks tanggal di poster cukup terbaca di atas latar bergradasi. Cara cepat mengujinya?",
        options: [
          "Memperbesar tampilan sampai 400 persen",
          "Mengubah desain menjadi hitam putih dan melihat apakah teks masih jelas",
          "Menambahkan lebih banyak warna aksen",
          "Menanyakan pendapat desainer lain lewat pesan",
        ],
        correct_index: 1,
        explanation: "Versi hitam putih memperlihatkan selisih gelap terang antara teks dan latar. Kalau teks hilang, kontrasnya kurang.",
      },
      {
        stem: "Kamu menemukan huruf sambung gratis yang cocok untuk nama acara wedding expo. Apa yang perlu diperiksa sebelum memakainya?",
        options: [
          "Jumlah unduhan huruf tersebut",
          "Apakah huruf itu sedang tren",
          "Apakah lisensinya mengizinkan pemakaian komersial",
          "Apakah huruf itu punya lebih dari sepuluh ketebalan",
        ],
        correct_index: 2,
        explanation: "Banyak huruf gratis hanya untuk keperluan pribadi. Materi event klien termasuk pemakaian komersial, jadi lisensinya harus sesuai.",
      },
      {
        stem: "Admin media sosial, vendor dekorasi, dan panitia klien sama-sama membuat materi untuk satu pameran. Apa cara paling efektif menjaga tampilannya seragam?",
        options: [
          "Melarang semua pihak selain desainer membuat materi apa pun, termasuk pengumuman mendadak pada malam hari",
          "Memeriksa semua materi setelah acara selesai",
          "Meminta tiap pihak mencontoh poster dari Instagram",
          "Membagikan panduan gaya ringkas dan folder aset siap pakai sebelum materi pertama terbit",
        ],
        correct_index: 3,
        explanation: "Panduan dan paket aset bersama membuat semua pihak memakai logo, warna, dan huruf yang sama tanpa harus menebak.",
      },
    ],
  },
  {
    slug: "kre-aset-cetak-digital",
    title: "Aset cetak dan digital: ukuran, resolusi, format, dan berkas siap cetak",
    curriculum_ref: "Kreatif dan konten 3",
    phase_id: 1, week_from: 3, week_to: 3, sort_order: 3,
    summary: "Modul ini membahas perbedaan teknis antara materi untuk layar dan materi untuk dicetak: mode warna, resolusi, bleed, format berkas, dan pemeriksaan sebelum berkas dikirim ke percetakan. Pemahaman ini mencegah spanduk pecah, warna meleset, dan teks terpotong.",
    units: [unit("SITEEVT026"), unit("SITXMPR012")],
    university: [],
    sections: [
      {
        title: "Layar dan cetak bekerja dengan cara berbeda",
        body: [
          "Layar memancarkan cahaya dan membentuk warna dari campuran merah, hijau, dan biru (RGB). Mesin cetak menumpuk tinta cyan, magenta, kuning, dan hitam (CMYK) di atas bahan yang memantulkan cahaya. Rentang warna tinta lebih sempit daripada layar, sehingga warna neon dan biru elektrik yang menyala di monitor tidak bisa ditiru sepenuhnya oleh tinta. Karena itu berkas untuk dicetak disiapkan dalam mode CMYK, sedangkan berkas untuk media sosial dan layar LED disiapkan dalam RGB.",
          "Tentukan tujuan akhir berkas sebelum membuat dokumen baru. Bila satu desain dipakai untuk keduanya, buat dua versi berkas dari awal. Mengubah mode warna pada menit terakhir sering menggeser warna, terutama hijau terang dan oranye. Untuk warna merek sponsor yang harus tepat, tanyakan apakah mereka punya nilai CMYK atau kode warna khusus dalam pedoman mereknya, lalu sampaikan kebutuhan itu ke percetakan sebelum produksi.",
        ],
      },
      {
        title: "Resolusi dan ukuran sebenarnya",
        body: [
          "Resolusi cetak dihitung pada ukuran jadi. Untuk materi yang dilihat dari dekat seperti brosur, undangan, kartu nama, dan tiket, patokan yang umum dipakai percetakan adalah 300 piksel per inci pada ukuran cetak sebenarnya. Foto dari internet atau tangkapan layar biasanya jauh di bawah kebutuhan itu. Menaikkan angka resolusi di aplikasi tidak menambah detail gambar. Hasilnya tetap buram karena aplikasi hanya mengira-ngira piksel tambahan.",
          "Materi berukuran besar yang dilihat dari jauh, seperti spanduk, baliho, dan backdrop, boleh memakai resolusi lebih rendah pada ukuran jadi karena mata tidak menangkap detail halus dari jarak beberapa meter. Angka pastinya bergantung pada mesin dan bahan, jadi tanyakan ke percetakan resolusi dan skala berkas yang mereka minta. Banyak percetakan menerima berkas berskala, misalnya dibuat seperempat ukuran dengan resolusi yang dinaikkan sebanding. Logo, ikon, dan teks sebaiknya tetap berupa vektor karena vektor bisa diperbesar tanpa pecah.",
        ],
      },
      {
        title: "Bleed, garis potong, dan area aman",
        body: [
          "Materi cetak biasanya dicetak di lembar yang lebih besar lalu dipotong. Pisau potong bisa bergeser sedikit, sehingga latar berwarna atau foto yang menempel ke tepi harus dilebihkan melewati garis potong. Kelebihan ini disebut bleed. Ukurannya kerap sekitar 3 milimeter di tiap sisi untuk cetakan kecil, dan lebih besar untuk spanduk atau kain yang dijahit dan dipasangi mata ayam. Tanpa bleed, pergeseran pisau meninggalkan garis putih tipis di tepi kertas.",
          "Kebalikannya adalah area aman, yaitu batas di sebelah dalam garis potong tempat semua teks, logo, dan kode QR harus berada. Unsur yang terlalu dekat dengan tepi berisiko terpotong atau tertutup lipatan. Pada backdrop dengan rangka, bagian tepi sering terlipat ke belakang. Pada spanduk, sudutnya dilubangi. Selalu minta ukuran jadi, ukuran bleed, dan area aman dari percetakan atau vendor rangka, lalu pasang garis bantu di dokumen sebelum menata isi.",
        ],
      },
      {
        title: "Memilih format berkas",
        body: [
          "Untuk percetakan, format yang paling umum diminta adalah PDF dengan kualitas cetak, lengkap dengan bleed dan tanda potong, serta huruf yang sudah tertanam atau diubah menjadi outline. Sebagian percetakan menerima berkas kerja asli dari aplikasi desain beserta folder gambar tautannya, sebagian lagi meminta TIFF atau JPG kualitas tertinggi untuk cetak besar. Tanyakan dulu sebelum mengekspor. Untuk logo yang dibagikan ke pihak lain, sediakan versi vektor (PDF, SVG, atau format vektor lain yang diminta) dan PNG berlatar transparan.",
          "Untuk layar, JPG cocok untuk foto, PNG cocok untuk grafis dengan teks tajam atau latar transparan, dan MP4 lazim dipakai untuk video. Ukuran piksel dan rasio aspek mengikuti tempat tayangnya. Unggahan tegak, persegi, dan mendatar punya rasio berbeda, dan angka yang dianjurkan tiap platform berubah dari waktu ke waktu. Biasakan membuka panduan resmi platform sebelum membuat templat, dan sisakan ruang kosong di tepi atas dan bawah video tegak karena area itu sering tertutup tombol aplikasi.",
        ],
      },
      {
        title: "Pemeriksaan sebelum berkas dikirim",
        body: [
          "Lakukan pemeriksaan singkat setiap kali mengirim berkas ke percetakan. Cocokkan ukuran dokumen dengan pesanan. Pastikan mode warna sudah CMYK dan semua gambar cukup tajam pada ukuran jadi. Periksa bleed dan area aman. Pastikan huruf tertanam atau sudah menjadi outline, dan gambar tautan tidak hilang. Baca ulang semua teks, terutama tanggal, jam, nama orang, gelar, nomor telepon, dan ejaan nama sponsor. Pindai kode QR dari hasil ekspor, lalu buka tautannya sampai halaman tujuan muncul.",
          "Minta proof sebelum produksi penuh. Proof bisa berupa PDF yang dikirim balik oleh percetakan untuk kamu setujui di layar, atau cetak contoh satu lembar. Untuk pesanan bernilai besar seperti jersey, banner panggung, atau ribuan lembar brosur, cetak contoh layak ditunggu walau menambah satu hari. Mintalah satu orang lain membaca proof tersebut. Orang yang membuat desain cenderung membaca apa yang ia maksudkan, sehingga salah ketik lebih mudah lolos dari matanya sendiri.",
        ],
      },
      {
        title: "Contoh kasus: backdrop yang terpotong",
        body: [
          "Untuk sebuah seminar, desainer membuat backdrop 4 x 3 meter dan menempatkan deretan logo sponsor rapat di tepi bawah. Vendor memasang backdrop di rangka yang bagian bawahnya tertutup panggung setinggi 40 sentimeter. Semua logo sponsor tertutup, dan baru ketahuan saat gladi. Di acara lain, logo instansi yang diambil dari situs web tampak kotak-kotak ketika dicetak selebar satu meter karena berkasnya hanya gambar kecil beresolusi rendah.",
          "Kedua masalah itu bisa dicegah dengan informasi yang diminta sejak awal. Tanyakan ke tim produksi bagian mana dari backdrop yang benar-benar terlihat setelah panggung, podium, dan dekorasi terpasang, lalu tandai area itu di dokumen. Untuk logo, minta berkas vektor dari pemiliknya. Kalau yang tersedia hanya gambar kecil, sampaikan risikonya secara tertulis dan minta versi yang layak sebelum tenggat cetak. Menggambar ulang logo pihak lain tanpa izin sebaiknya dihindari karena bentuk dan warnanya mudah meleset.",
        ],
      },
    ],
    points: [
      "Berkas untuk dicetak disiapkan dalam CMYK dan berkas untuk layar dalam RGB, dan sebaiknya dibuat sebagai dua versi sejak awal.",
      "Patokan umum untuk cetakan yang dilihat dari dekat adalah 300 piksel per inci pada ukuran jadi, sedangkan cetak besar mengikuti permintaan percetakan.",
      "Menaikkan angka resolusi pada gambar kecil tidak menambah detail, sehingga logo dan teks sebaiknya berupa vektor.",
      "Bleed melebihkan latar melewati garis potong, sedangkan area aman menjaga teks, logo, dan kode QR tetap di dalam.",
      "PDF kualitas cetak dengan bleed, tanda potong, dan huruf tertanam adalah format yang paling umum diminta percetakan.",
      "Ukuran dan rasio aspek untuk media sosial berubah-ubah, jadi cek panduan resmi platform sebelum membuat templat.",
      "Sebelum produksi, baca ulang semua teks, pindai kode QR, dan minta proof yang dibaca oleh orang kedua.",
    ],
    evidence_brief: "Hubungi satu percetakan yang biasa dipakai tim dan catat spesifikasi berkas yang mereka minta untuk brosur A5 dan spanduk 3 x 1 meter (mode warna, resolusi, bleed, format). Siapkan satu desain latihan dalam dua versi, cetak dan digital, lalu jalankan daftar periksa sebelum kirim dan tuliskan temuanmu.",
    sources: [SRC.printPrep, SRC.mktOpenstax],
    questions: [
      {
        stem: "Kamu mendesain brosur A5 untuk wedding expo yang akan dicetak offset. Pengaturan dokumen mana yang tepat?",
        options: [
          "RGB, resolusi layar, tanpa bleed",
          "CMYK, sekitar 300 piksel per inci pada ukuran jadi, dengan bleed sesuai permintaan percetakan",
          "RGB, 300 piksel per inci, dengan bleed",
          "CMYK, resolusi layar, tanpa bleed",
        ],
        correct_index: 1,
        explanation: "Cetakan yang dilihat dari dekat memakai CMYK dan resolusi tinggi pada ukuran jadi, dan bleed mencegah garis putih akibat pergeseran pisau potong.",
      },
      {
        stem: "Sponsor hanya mengirim logo berupa gambar kecil dari situs web, padahal logo itu akan dicetak selebar satu meter. Tindakan yang paling tepat?",
        options: [
          "Menaikkan resolusi gambar di aplikasi menjadi 300 piksel per inci",
          "Menggambar ulang logo tersebut semirip mungkin di aplikasi desain tanpa memberi tahu sponsor",
          "Memperbesar gambar dan memberi efek blur supaya tidak tampak pecah",
          "Meminta berkas vektor ke sponsor dan menyampaikan risikonya secara tertulis",
        ],
        correct_index: 3,
        explanation: "Menaikkan angka resolusi tidak menambah detail. Vektor bisa diperbesar tanpa pecah, dan permintaan tertulis menjadi catatan bila bahan terlambat.",
      },
      {
        stem: "Tiket yang sudah dipotong memperlihatkan garis putih tipis di salah satu sisi. Apa penyebab yang paling mungkin?",
        options: [
          "Latar tidak dilebihkan melewati garis potong",
          "Berkas dikirim dalam format PDF",
          "Huruf pada teks belum diubah menjadi outline sebelum berkas diekspor",
          "Resolusi gambar terlalu tinggi",
        ],
        correct_index: 0,
        explanation: "Tanpa bleed, pergeseran kecil pada pisau potong memperlihatkan warna kertas di tepi cetakan.",
      },
      {
        stem: "Kamu akan membuat templat video tegak untuk tiga platform media sosial. Dari mana ukuran dan area amannya diambil?",
        options: [
          "Dari templat tahun lalu karena ukurannya tidak pernah berubah",
          "Dari perkiraan saja, lalu dipotong otomatis oleh aplikasi",
          "Dari panduan resmi tiap platform yang dibuka saat itu",
          "Dari ukuran poster cetak yang diperkecil",
        ],
        correct_index: 2,
        explanation: "Spesifikasi platform berubah dari waktu ke waktu, sehingga panduan resmi yang terbaru menjadi acuan, termasuk area yang tertutup tombol aplikasi.",
      },
      {
        stem: "Poster 500 lembar akan naik cetak sore ini dan memuat kode QR pendaftaran. Pemeriksaan mana yang paling tidak boleh dilewatkan?",
        options: [
          "Mengganti huruf judul dengan keluaran terbaru supaya poster terlihat lebih segar dibanding tahun lalu",
          "Menambah efek bayangan pada logo",
          "Mengubah nama berkas menjadi lebih pendek",
          "Memindai kode QR dari hasil ekspor dan meminta orang kedua membaca teksnya",
        ],
        correct_index: 3,
        explanation: "Kode QR yang salah dan salah ketik tidak bisa diperbaiki setelah dicetak. Pemeriksaan oleh orang kedua menangkap kesalahan yang luput dari pembuatnya.",
      },
    ],
  },
  {
    slug: "kre-signage",
    title: "Signage dan wayfinding di venue",
    curriculum_ref: "Kreatif dan konten 4",
    phase_id: 1, week_from: 4, week_to: 4, sort_order: 4,
    summary: "Kamu belajar merancang penunjuk arah dan papan informasi yang membantu peserta menemukan jalan sendiri di venue. Signage yang jelas mengurangi antrean di meja informasi, mempercepat alur masuk, dan mendukung keselamatan.",
    units: [unit("SITEEVT028"), unit("SITEEVT034")],
    university: [],
    sections: [
      {
        title: "Fungsi signage dan jenisnya",
        body: [
          "Signage adalah semua papan, spanduk, dan tanda yang memberi tahu orang di mana mereka berada dan ke mana harus pergi. Wayfinding adalah rancangan menyeluruh supaya orang bisa bergerak dari satu titik ke titik lain tanpa bertanya. Di event, signage umumnya terbagi menjadi empat jenis. Tanda identitas memberi nama pada suatu tempat, misalnya 'Registrasi' atau 'Panggung Utama'. Tanda arah memakai panah. Tanda informasi memuat jadwal, denah, atau harga. Tanda aturan dan keselamatan memuat larangan, jalur keluar, serta lokasi pos kesehatan.",
          "Tim kreatif membuat tampilannya, tetapi isinya menyangkut operasional dan keselamatan. Karena itu daftar signage disusun bersama tim produksi dan penanggung jawab keamanan, lalu diperiksa silang dengan site plan. Tanda keselamatan milik gedung, seperti lampu penunjuk pintu darurat dan tanda alat pemadam, tidak boleh tertutup dekorasi, backdrop, atau spanduk sponsor. Kalau desainmu berpotensi menutupinya, ubah posisi desain dan beri tahu tim produksi.",
        ],
      },
      {
        title: "Menyusun rencana signage dari site plan",
        body: [
          "Mulailah dari denah venue dan ikuti perjalanan peserta dari awal sampai akhir. Untuk fun run, urutannya kira-kira begini: tiba di area parkir, berjalan ke gerbang, mengambil race pack atau menitipkan tas, menuju garis start, berlari di rute, masuk garis finis, mengambil medali dan minuman, lalu pulang. Di setiap titik tempat orang harus memilih arah, yang biasa disebut titik keputusan, harus ada tanda. Tambahkan tanda penguat di jalur yang panjang supaya orang yakin arahnya masih benar.",
          "Lakukan hal yang sama untuk kelompok lain yang jalurnya berbeda, seperti tamu VIP, tenant, vendor, media, dan pengguna kursi roda. Tuangkan hasilnya ke dalam tabel berisi nomor signage, isi teks, arah panah, ukuran, bahan, jumlah, dan titik pasang. Tandai juga nomor yang sama di denah. Tabel dan denah bernomor ini menjadi pegangan percetakan saat produksi dan pegangan kru saat memasang, sehingga tidak ada tanda yang tertukar tempatnya.",
        ],
      },
      {
        title: "Membuat tanda yang terbaca dari jauh",
        body: [
          "Orang membaca signage sambil berjalan, sering dari kejauhan dan di tengah keramaian. Batasi teks pada beberapa kata, pakai huruf tegas tanpa hiasan, dan beri kontras tinggi antara teks dan latar. Ukuran huruf mengikuti jarak baca. Patokan kasar yang sering dipakai adalah tinggi huruf sekitar 2,5 sentimeter untuk tiap 3 meter jarak baca, tetapi angka ini hanya titik awal. Uji dengan mencetak satu contoh di kertas, tempel di lokasi, lalu lihat dari jarak sebenarnya.",
          "Ikon membantu orang yang membaca cepat atau tidak fasih berbahasa Indonesia. Pakai ikon yang sudah umum untuk toilet, musala, pos kesehatan, parkir, dan akses kursi roda, lalu dampingi dengan teks. Panah ditempatkan di sisi yang sesuai arahnya: panah kiri di kiri teks, panah kanan di kanan teks. Pasang tanda di atas kepala kerumunan, karena tanda setinggi pinggang akan tertutup begitu area ramai. Pakai istilah yang sama di semua tempat. Kalau di tiket tertulis 'Gate A', di lokasi juga harus tertulis 'Gate A'.",
        ],
      },
      {
        title: "Produksi dan pemasangan",
        body: [
          "Bahan dipilih menurut lokasi dan lama pemakaian. Tanda luar ruangan harus tahan angin, hujan, dan panas, misalnya spanduk dengan pemberat atau papan dengan kaki yang stabil. Tanda dalam ruangan bisa memakai papan ringan atau standing banner. Tanyakan ke pengelola venue apa saja yang boleh ditempel dan dengan perekat apa, karena banyak gedung melarang paku dan lakban tertentu di dinding. Aturan desainnya sama dengan materi cetak lain: pakai warna dan huruf dari panduan gaya event supaya tanda resmi mudah dikenali.",
          "Pesan signage lebih awal dan siapkan cadangan. Di lapangan hampir selalu ada kebutuhan mendadak, seperti pintu yang ternyata ditutup atau antrean yang harus dipindah. Bawa beberapa lembar tanda kosong berdesain event, spidol tebal, dan panah lepasan yang bisa ditempel ke arah mana pun. Setelah semua terpasang, berjalanlah menyusuri jalur peserta dari titik kedatangan sambil berpura-pura belum pernah ke venue itu. Catat setiap titik tempat kamu ragu, lalu tambahkan tanda di sana sebelum pintu dibuka.",
        ],
      },
      {
        title: "Signage untuk keselamatan dan aksesibilitas",
        body: [
          "Sebagian tanda berhubungan langsung dengan keselamatan: jalur dan pintu keluar, titik kumpul, pos kesehatan, batas area kru, larangan merokok, serta peringatan kabel dan anak tangga. Isi dan lokasinya ditentukan penanggung jawab keselamatan dan pengelola venue. Tugasmu memastikan tanda itu tampil paling jelas, tidak kalah oleh materi sponsor, dan tetap terlihat saat malam atau ketika lampu ruangan diredupkan. Informasi kapasitas dan arah antrean juga membantu petugas mengatur kerumunan di pintu masuk.",
          "Pikirkan pula peserta dengan kebutuhan khusus. Tunjukkan jalur tanpa tangga, toilet yang bisa dipakai pengguna kursi roda, dan area duduk prioritas. Letakkan denah dan papan informasi pada ketinggian yang terbaca dari posisi duduk maupun berdiri. Pakai ukuran huruf besar dan kontras tinggi. Bila event dihadiri banyak tamu asing atau tamu dari luar kota, tambahkan bahasa Inggris pada tanda utama. Informasi yang sama sebaiknya tersedia juga di unggahan media sosial dan pesan pengingat sebelum hari H.",
        ],
      },
      {
        title: "Contoh kasus: antrean race pack yang mengular",
        body: [
          "Pada pengambilan race pack sebuah fun run, panitia membagi meja menurut rentang nomor dada, tetapi tanda rentang nomor hanya ditempel di depan taplak meja. Begitu antrean terbentuk, tanda itu tertutup badan orang. Peserta mengantre di meja yang salah, baru tahu setelah sampai di depan, lalu pindah ke antrean lain. Petugas habis waktunya menjawab pertanyaan yang sama, dan antrean memanjang sampai ke area parkir.",
          "Perbaikannya murah. Tanda rentang nomor dipasang tinggi di belakang tiap meja, satu papan besar bertuliskan 'Cek nomor dadamu di sini' ditaruh di awal antrean, dan cara mengecek nomor diumumkan lewat media sosial sehari sebelumnya. Dari kasus ini ada dua kebiasaan yang layak kamu bawa ke setiap event. Uji setiap tanda dalam keadaan area penuh orang, dan letakkan informasi di titik sebelum orang harus mengambil keputusan.",
        ],
      },
    ],
    points: [
      "Signage event terbagi menjadi tanda identitas, tanda arah, tanda informasi, serta tanda aturan dan keselamatan.",
      "Rencana signage disusun dengan mengikuti perjalanan tiap kelompok peserta di site plan dan menandai setiap titik keputusan.",
      "Tabel signage bernomor yang cocok dengan denah menjadi pegangan percetakan dan kru pemasang.",
      "Tanda yang baik berteks singkat, berkontras tinggi, dipasang di atas kepala kerumunan, dan memakai istilah yang sama dengan tiket.",
      "Tanda keselamatan milik venue tidak boleh tertutup dekorasi atau materi sponsor.",
      "Sebelum pintu dibuka, jalur peserta ditelusuri ulang dan tanda cadangan disiapkan untuk perubahan mendadak.",
    ],
    evidence_brief: "Ambil site plan satu event (atau denah venue yang sering dipakai tim), lalu susun tabel signage bernomor untuk jalur peserta umum dari parkir sampai pulang. Cetak satu tanda arah di kertas A3, tempel di lokasi atau lorong kantor, foto dari jarak 10 meter, dan nilai sendiri keterbacaannya.",
    sources: [SRC.hseVenue, SRC.hseCrowd, SRC.accessible],
    questions: [
      {
        stem: "Kamu menyusun rencana signage untuk pameran di gedung serbaguna. Dari mana sebaiknya mulai?",
        options: [
          "Dari daftar ukuran spanduk yang paling murah di percetakan, supaya jumlah tanda bisa menyesuaikan anggaran",
          "Dari desain tanda yang paling menarik secara visual",
          "Dari jumlah logo sponsor yang harus dimuat",
          "Dari denah venue, dengan mengikuti perjalanan pengunjung dan menandai titik keputusan",
        ],
        correct_index: 3,
        explanation: "Tanda dibutuhkan di tempat orang harus memilih arah. Titik itu hanya terlihat bila perjalanan pengunjung ditelusuri di denah.",
      },
      {
        stem: "Backdrop photobooth yang kamu desain ternyata menutupi lampu penunjuk pintu darurat gedung. Apa tindakanmu?",
        options: [
          "Membiarkannya karena photobooth hanya dipakai beberapa jam",
          "Mengubah posisi atau ukuran backdrop dan memberi tahu tim produksi",
          "Membuat tanda pintu darurat tiruan dengan desain event lalu menempelkannya di atas backdrop",
          "Meminta petugas keamanan berdiri di depan pintu",
        ],
        correct_index: 1,
        explanation: "Tanda keselamatan milik venue tidak boleh tertutup. Desain yang menyesuaikan, dan tim produksi perlu tahu perubahan posisinya.",
      },
      {
        stem: "Tanda 'Registrasi' ditempel setinggi meja. Saat pengunjung ramai, banyak orang bertanya di mana registrasi. Perbaikan yang paling tepat?",
        options: [
          "Memasang tanda di atas kepala kerumunan dengan huruf besar berkontras tinggi",
          "Menambah teks penjelasan yang lebih panjang di tanda yang sama",
          "Mengganti warna taplak meja",
          "Menambah petugas untuk menjawab pertanyaan",
        ],
        correct_index: 0,
        explanation: "Tanda setinggi meja tertutup badan orang saat ramai. Posisi tinggi dan kontras yang kuat membuatnya terlihat dari jauh.",
      },
      {
        stem: "Di tiket tertulis 'Gate A', tetapi tanda di lokasi bertuliskan 'Pintu Timur'. Apa akibat yang paling mungkin dan bagaimana mencegahnya?",
        options: [
          "Tidak ada akibat karena artinya sama",
          "Peserta lebih cepat masuk karena satu pintu punya dua nama, sehingga tidak ada yang perlu diubah di tiket maupun tanda",
          "Peserta bingung mencocokkan, sehingga istilah di tiket, peta, dan tanda harus diseragamkan",
          "Tanda harus dicetak dengan warna berbeda",
        ],
        correct_index: 2,
        explanation: "Peserta mencocokkan kata di tiket dengan kata di tanda. Istilah yang berbeda memaksa mereka bertanya, jadi satu tempat cukup punya satu nama.",
      },
      {
        stem: "Satu jam sebelum pintu dibuka, pengelola venue menutup salah satu lorong sehingga arah ke musala berubah. Persiapan apa yang membuatmu bisa menangani ini dengan cepat?",
        options: [
          "Nomor telepon percetakan langganan",
          "Berkas desain di laptop kantor",
          "Daftar sponsor yang lengkap",
          "Tanda kosong berdesain event, spidol tebal, dan panah lepasan yang dibawa ke lokasi",
        ],
        correct_index: 3,
        explanation: "Perubahan di lapangan butuh tanda pengganti saat itu juga. Tanda cadangan dan panah lepasan bisa langsung dipasang tanpa menunggu cetak ulang.",
      },
    ],
  },
  {
    slug: "kre-kalender-konten",
    title: "Perencanaan konten: kalender sebelum, saat, dan sesudah event",
    curriculum_ref: "Kreatif dan konten 5",
    phase_id: 2, week_from: 5, week_to: 5, sort_order: 5,
    summary: "Modul ini melatih cara menyusun kalender konten yang mengikuti tonggak event, dari pengumuman sampai ucapan terima kasih. Dengan kalender, unggahan tidak dibuat mendadak, persetujuan klien terjadwal, dan informasi yang dibutuhkan peserta muncul pada waktunya.",
    units: [unit("SITXMPR012"), unit("SITXMGT006")],
    university: [],
    sections: [
      {
        title: "Tiga babak konten event",
        body: [
          "Konten event bergerak dalam tiga babak dengan tugas berbeda. Sebelum acara, konten bertugas mengenalkan event, menjawab keraguan calon peserta, dan mendorong pendaftaran atau pembelian tiket. Saat acara berlangsung, konten memperlihatkan suasana kepada orang yang tidak hadir sekaligus memberi informasi praktis kepada yang hadir. Sesudah acara, konten berisi ucapan terima kasih, dokumentasi, pengumuman pemenang, dan cerita yang menjadi modal promosi event berikutnya.",
          "Banyak tim menghabiskan tenaga di babak pertama lalu berhenti begitu acara selesai. Padahal minggu sesudah event adalah saat peserta paling bersemangat mencari foto dirinya dan membagikannya. Sponsor juga menunggu bukti penayangan logo mereka. Karena itu kalender disusun untuk ketiga babak sekaligus sejak awal, lengkap dengan siapa yang mengerjakan konten sesudah acara ketika sebagian besar kru sudah beralih ke proyek lain.",
        ],
      },
      {
        title: "Menentukan tujuan dan pilar konten",
        body: [
          "Sebelum mengisi tanggal, tentukan apa yang mau dicapai konten. Tujuan sebaiknya terhubung dengan tujuan event di brief, misalnya 1.000 pendaftar sebelum early bird ditutup atau 200 calon pengantin mendaftar kunjungan ke wedding expo. Dari tujuan itu, pilih tiga sampai lima pilar konten, yaitu kelompok tema yang diulang secara bergantian. Untuk fun run, pilarnya bisa berupa informasi inti (tanggal, rute, harga), manfaat dan hadiah, cerita komunitas pelari, sponsor dan mitra, serta panduan teknis seperti cara daftar dan pengambilan race pack.",
          "Pilar membantu kamu menjaga keseimbangan. Akun yang isinya hanya ajakan membeli tiket cepat terasa membosankan, sedangkan akun yang hanya berisi hiburan tidak mendorong orang mendaftar. Perhatikan juga urutan kebutuhan calon peserta. Di awal mereka ingin tahu acara apa dan kapan. Mendekati keputusan, mereka bertanya soal harga, fasilitas, dan cara mendaftar. Menjelang hari H, yang dicari adalah informasi teknis: parkir, jadwal, barang yang perlu dibawa.",
        ],
      },
      {
        title: "Menyusun kalender dari tonggak event",
        body: [
          "Kalender konten paling mudah disusun mundur dari tonggak event. Tulis dulu tanggal-tanggal tetap: pengumuman acara, pembukaan pendaftaran, batas early bird, pengumuman pengisi acara, penutupan pendaftaran, pengambilan race pack atau penukaran tiket, hari H, dan pengumuman hasil. Setiap tonggak biasanya membutuhkan konten pengantar beberapa hari sebelumnya, konten pada hari itu, dan pengingat menjelang batas waktunya. Setelah tonggak terisi, barulah sela-selanya diisi konten dari pilar lain.",
          "Bentuk kalendernya cukup tabel sederhana di spreadsheet bersama. Kolom yang berguna antara lain tanggal dan jam tayang, kanal, format (foto tunggal, carousel, video pendek, story), pilar, isi singkat, penanggung jawab desain, penulis caption, status (ide, dikerjakan, menunggu persetujuan, siap tayang, tayang), dan tautan ke berkasnya. Kolom status memudahkan project manager melihat sekilas mana yang tertahan. Tinjau kalender seminggu sekali bersama tim, sebab jadwal event hampir selalu bergeser.",
          "Sebagai gambaran, fun run dengan pendaftaran enam minggu bisa dibagi begini. Minggu pertama berisi pengumuman acara dan pembukaan pendaftaran. Minggu kedua dan ketiga berisi manfaat, rute, dan cerita komunitas, ditutup pengingat batas early bird. Minggu keempat dan kelima memperkenalkan sponsor, isi race pack, dan pengisi acara. Minggu terakhir dipakai untuk informasi teknis seperti jadwal pengambilan race pack, peta parkir, dan aturan hari H.",
        ],
      },
      {
        title: "Alur produksi, persetujuan, dan bank konten",
        body: [
          "Setiap unggahan melewati beberapa tangan: penulis, desainer atau editor video, pemeriksa dari tim, lalu klien bila kontrak mengharuskan persetujuan. Hitung waktu tiap langkah dan tulis tenggatnya di kalender. Bila klien butuh dua hari untuk menjawab, materi untuk Jumat harus sudah dikirim Selasa. Mengirim konten dalam paket mingguan lebih ringan bagi klien daripada meminta persetujuan satu per satu setiap hari, dan mengurangi risiko unggahan tertahan karena pesan tidak terbaca.",
          "Siapkan pula bank konten, yaitu stok unggahan yang tidak terikat tanggal: testimoni peserta tahun lalu, profil komunitas, tips persiapan, foto venue. Stok ini dipakai ketika konten terjadwal batal tayang, misalnya karena pengisi acara belum boleh diumumkan. Untuk hari H, siapkan templat jauh sebelumnya: bingkai story, templat hitung mundur, templat pengumuman pemenang dengan kolom nama kosong. Pekerjaan pada hari H kemudian tinggal memasukkan foto dan teks.",
        ],
      },
      {
        title: "Memilih kanal, format, dan waktu tayang",
        body: [
          "Pilih kanal berdasarkan tempat audiens event itu berada. Peserta fun run komunitas mungkin aktif di Instagram dan grup WhatsApp klub lari. Pengunjung pameran bisnis lebih mudah dijangkau lewat email dan LinkedIn. Mengisi semua kanal dengan kualitas seadanya jarang lebih baik daripada mengelola dua kanal dengan sungguh-sungguh. Sesuaikan format dengan isi. Informasi yang perlu disimpan orang, seperti rute dan jadwal, cocok dibuat carousel atau gambar yang mudah ditangkap layar, sedangkan suasana lebih terasa lewat video pendek.",
          "Soal waktu tayang, jangan berpegang pada daftar 'jam terbaik' yang beredar di internet. Tiap akun punya pengikut dengan kebiasaan berbeda, dan cara platform menampilkan unggahan terus berubah. Lihat data insight akun itu sendiri untuk mengetahui kapan pengikutnya aktif, coba beberapa jam berbeda selama dua minggu, lalu bandingkan hasilnya. Spesifikasi teknis seperti durasi maksimal dan rasio aspek juga perlu dicek ulang di panduan resmi platform setiap kali memulai kampanye baru.",
        ],
      },
      {
        title: "Contoh kasus: kalender yang tidak siap berubah",
        body: [
          "Sebuah konser kecil di kafe sudah punya kalender rapi untuk tiga minggu. Seminggu sebelum acara, salah satu band batal tampil. Tim baru sadar bahwa lima unggahan terjadwal masih memuat nama band itu, dua di antaranya sudah dijadwalkan otomatis di aplikasi. Satu unggahan sempat tayang pada malam hari, pembeli tiket bertanya di kolom komentar, dan admin baru melihatnya keesokan pagi. Beberapa orang meminta uang tiket dikembalikan karena merasa informasinya menyesatkan.",
          "Kalender yang baik punya cara menangani perubahan. Tandai di kalender setiap konten yang bergantung pada pihak lain, seperti pengisi acara, sponsor, atau izin venue, supaya mudah disaring ketika ada pembatalan. Tetapkan satu orang yang memegang akses penjadwalan dan wajib memeriksa antrean unggahan begitu ada perubahan acara. Siapkan templat pengumuman perubahan yang jujur dan singkat, lengkap dengan informasi yang paling dicari pembeli tiket: apa yang berubah, apa yang tetap, dan ke mana mereka bisa bertanya.",
        ],
      },
    ],
    points: [
      "Kalender konten mencakup tiga babak sekaligus, yaitu sebelum, saat, dan sesudah event, termasuk penanggung jawab konten pasca acara.",
      "Tujuan konten diturunkan dari tujuan event di brief, lalu dijabarkan menjadi tiga sampai lima pilar yang ditayangkan bergantian.",
      "Kalender disusun mundur dari tonggak event seperti buka pendaftaran, batas early bird, dan hari H.",
      "Kolom status dan tenggat persetujuan di kalender membantu tim melihat unggahan mana yang tertahan.",
      "Bank konten dan templat hari H menyelamatkan jadwal ketika konten terjadwal batal atau waktu sempit.",
      "Waktu tayang ditentukan dari data insight akun sendiri, lalu diuji dengan mencoba beberapa jam berbeda.",
      "Konten yang bergantung pada pihak lain perlu ditandai supaya cepat ditarik saat ada perubahan acara.",
    ],
    evidence_brief: "Susun kalender konten empat minggu untuk satu event (nyata atau latihan) dalam spreadsheet: tulis tonggak event lebih dulu, tentukan empat pilar, lalu isi minimal 12 unggahan lengkap dengan format, penanggung jawab, dan tenggat persetujuan. Tandai konten mana yang bergantung pada pihak lain.",
    sources: [SRC.mktDigital, SRC.mktOpenstax, SRC.exeterPublicity],
    questions: [
      {
        stem: "Kamu mulai menyusun kalender konten untuk fun run yang digelar dua bulan lagi. Apa yang ditulis pertama kali di kalender?",
        options: [
          "Ide video yang sedang tren",
          "Tonggak event seperti buka pendaftaran, batas early bird, pengambilan race pack, dan hari H",
          "Daftar tagar yang akan dipakai",
          "Jam tayang terbaik menurut artikel di internet, lalu semua unggahan disusun mengikuti jam-jam tersebut",
        ],
        correct_index: 1,
        explanation: "Tonggak adalah tanggal tetap yang menentukan kapan informasi harus muncul. Konten lain mengisi sela-sela setelah tonggak terpasang.",
      },
      {
        stem: "Klien biasanya butuh dua hari untuk menyetujui konten. Unggahan pengumuman harus tayang Jumat pagi. Kapan materi paling lambat dikirim ke klien?",
        options: [
          "Kamis malam",
          "Jumat pagi sebelum tayang",
          "Selasa",
          "Kamis siang",
        ],
        correct_index: 2,
        explanation: "Waktu persetujuan dihitung mundur dari jadwal tayang. Dengan dua hari untuk klien, materi harus sudah di tangan mereka pada Selasa.",
      },
      {
        stem: "Pengumuman pengisi acara harus ditunda karena kontraknya belum ditandatangani, padahal slot unggahan hari ini sudah dijadwalkan. Apa yang paling tepat dilakukan?",
        options: [
          "Mengisi slot dengan stok dari bank konten, misalnya testimoni peserta tahun lalu",
          "Tetap mengunggah pengumuman dengan nama pengisi acara disamarkan sebagian supaya pengikut penasaran",
          "Mengunggah ulang poster utama untuk ketiga kalinya",
          "Membiarkan akun kosong sampai kontrak selesai",
        ],
        correct_index: 0,
        explanation: "Bank konten disiapkan untuk mengganti unggahan yang batal tayang, sehingga jadwal tetap terisi tanpa mendahului pengumuman yang belum boleh keluar.",
      },
      {
        stem: "Acara selesai Minggu malam. Senin pagi sebagian besar kru sudah pindah ke proyek lain. Apa yang seharusnya sudah diatur di kalender sejak awal?",
        options: [
          "Penghapusan semua unggahan promosi",
          "Jadwal libur admin media sosial selama seminggu",
          "Pengumuman event berikutnya pada malam yang sama",
          "Konten pasca acara berikut penanggung jawabnya, seperti ucapan terima kasih, dokumentasi, dan penayangan untuk sponsor",
        ],
        correct_index: 3,
        explanation: "Minggu sesudah event adalah saat peserta mencari fotonya dan sponsor menunggu bukti tayang, jadi konten babak ketiga direncanakan bersama dua babak lainnya.",
      },
      {
        stem: "Rekan kerja menyarankan semua unggahan ditayangkan pukul 19.00 karena 'itu jam terbaik di Instagram'. Tanggapan yang paling tepat?",
        options: [
          "Setuju, karena jam terbaik berlaku untuk semua akun dan sudah dibuktikan banyak artikel pemasaran di internet",
          "Menolak dan menayangkan semuanya tengah malam",
          "Melihat data insight akun untuk tahu kapan pengikutnya aktif, lalu menguji beberapa jam berbeda",
          "Menayangkan setiap unggahan lima kali sehari",
        ],
        correct_index: 2,
        explanation: "Kebiasaan pengikut tiap akun berbeda dan cara platform menampilkan unggahan berubah, sehingga data akun sendiri dan pengujian lebih bisa dipegang.",
      },
    ],
  },
  {
    slug: "kre-copywriting",
    title: "Copywriting dan caption untuk event",
    curriculum_ref: "Kreatif dan konten 6",
    phase_id: 2, week_from: 6, week_to: 6, sort_order: 6,
    summary: "Kamu belajar menulis teks promosi dan caption yang jelas, sesuai suara merek, dan mendorong pembaca melakukan satu tindakan. Tulisan yang rapi mengurangi pertanyaan berulang di kolom komentar dan mencegah salah informasi soal tanggal atau harga.",
    units: [unit("SITXMPR012"), unit("BSBWRT411")],
    university: [],
    sections: [
      {
        title: "Mulai dari pembaca dan satu tujuan",
        body: [
          "Sebelum menulis, jawab dua pertanyaan. Siapa yang membaca, dan apa yang kamu harapkan mereka lakukan setelah membaca. Caption untuk pelari pemula yang ragu ikut 5K berbeda dengan caption untuk komunitas lari yang tinggal menunggu tautan pendaftaran. Bayangkan satu orang nyata dari kelompok sasaran, lengkap dengan kekhawatirannya. Pelari pemula mungkin takut tidak kuat sampai finis. Calon pengantin mungkin takut anggaran membengkak. Tulisanmu menjawab kekhawatiran itu.",
          "Satu tulisan cukup membawa satu tujuan. Kalau satu caption sekaligus meminta orang mendaftar, mengikuti akun sponsor, ikut kuis, dan membagikan unggahan, kebanyakan pembaca tidak melakukan apa pun. Pilih tindakan yang paling berguna untuk tahap kampanye saat itu, lalu susun seluruh isi tulisan untuk mengantar pembaca ke tindakan tersebut. Tujuan lain bisa mendapat unggahan sendiri pada hari berbeda, sesuai kalender konten.",
        ],
      },
      {
        title: "Struktur caption yang mudah diikuti",
        body: [
          "Di sebagian besar platform, hanya satu atau dua baris pertama caption yang terlihat sebelum pembaca menekan 'selengkapnya'. Baris pembuka harus memuat hal yang paling menarik atau paling perlu diketahui pembaca, misalnya manfaat, kabar baru, atau batas waktu. Hindari membuka dengan salam panjang atau nama penyelenggara. Kalimat seperti 'Early bird fun run 5K ditutup Minggu ini' langsung memberi alasan untuk membaca lebih lanjut.",
          "Bagian tengah berisi informasi inti dengan urutan yang dibutuhkan pembaca: apa acaranya, kapan, di mana, berapa biayanya, apa yang didapat, dan bagaimana caranya. Tulis tanggal lengkap dengan hari, jam dengan zona waktu bila pesertanya lintas daerah, dan harga dengan angka pasti. Tutup dengan satu ajakan yang jelas dan menyebut langkahnya, misalnya 'Daftar lewat tautan di bio sebelum Minggu, 14 Juni, pukul 23.59'. Ajakan yang samar seperti 'yuk ikutan' tidak memberi tahu pembaca harus menekan apa.",
        ],
      },
      {
        title: "Suara merek dan nada tulisan",
        body: [
          "Setiap event dan klien punya suara sendiri. Fun run komunitas boleh santai dan akrab, gala dinner perusahaan menuntut bahasa yang lebih rapi, dan acara keagamaan perlu nada yang hormat. Sepakati suara itu dengan klien sejak awal dan tulis dalam beberapa baris panduan: sapaan yang dipakai (kamu, Anda, kakak, sobat), boleh tidaknya bahasa gaul dan emoji, serta kata yang dihindari. Panduan pendek ini membuat tulisan tetap seragam walau admin yang bertugas berganti.",
          "Nada yang ramah mengajak biasanya lebih diterima daripada nada memerintah atau menakut-nakuti. Bandingkan 'Buruan daftar, jangan sampai menyesal' dengan 'Masih ada 120 slot untuk kategori 5K, kami tunggu pendaftaranmu sampai Minggu'. Kalimat kedua memberi informasi dan tetap sopan. Hindari pula klaim yang tidak bisa dibuktikan seperti 'terbesar se-Jawa Timur' atau 'dijamin seru'. Sebutkan fakta yang bisa diperiksa: jumlah tenant, nama pengisi acara, fasilitas yang didapat peserta.",
        ],
      },
      {
        title: "Menulis untuk tempat yang berbeda",
        body: [
          "Teks yang sama jarang cocok dipakai mentah-mentah di semua tempat. Poster dibaca sekilas dari jauh, sehingga cukup memuat nama acara, tanggal, lokasi, dan cara daftar. Rincian lainnya pindah ke caption atau halaman pendaftaran. Pesan WhatsApp untuk peserta terdaftar perlu singkat, menyebut nama acara di baris pertama, dan memuat satu tautan. Teks di dalam video pendek harus terbaca dalam dua sampai tiga detik dan berada di area yang tidak tertutup tombol aplikasi.",
          "Tagar dipakai secukupnya dan yang relevan saja, misalnya tagar resmi acara dan satu atau dua tagar komunitas atau kota. Deretan puluhan tagar membuat caption sulit dibaca dan belum tentu menambah jangkauan. Untuk gambar yang memuat informasi dalam bentuk teks, seperti jadwal dan daftar harga, tulis ulang isinya di caption atau di kolom teks alternatif. Pembaca dengan pembaca layar, juga orang yang gambarnya gagal dimuat karena sinyal lemah, tetap mendapat informasinya.",
          "Balasan komentar dan pesan langsung juga termasuk tulisan yang mewakili event. Siapkan jawaban baku untuk pertanyaan yang sering muncul, lalu sesuaikan sapaannya supaya tidak terasa seperti mesin. Jawab dengan informasi lengkap dalam satu balasan supaya penanya tidak perlu bertanya dua kali. Untuk keluhan, akui masalahnya, sampaikan apa yang sedang dikerjakan, dan pindahkan pembicaraan ke pesan pribadi bila menyangkut data pembeli seperti nomor pesanan atau nomor telepon.",
        ],
      },
      {
        title: "Menyunting dan memeriksa fakta",
        body: [
          "Tulisan pertama hampir selalu terlalu panjang. Setelah selesai, baca dengan suara keras lalu pangkas kata yang tidak menambah informasi. Pecah kalimat yang butuh tarikan napas dua kali. Ganti istilah internal panitia dengan kata yang dipahami peserta, misalnya 'pengambilan perlengkapan lari' sebagai penjelasan untuk 'RPC'. Periksa ejaan nama orang, gelar, nama sponsor, dan nama venue dengan sumber resmi. Salah menulis nama sponsor bisa berujung keluhan ke klien.",
          "Lalu cocokkan setiap angka dengan dokumen acuan: tanggal dan jam dengan rundown, harga dengan halaman pendaftaran, kuota dengan data registrasi, alamat dengan titik peta. Buka setiap tautan dari ponsel untuk memastikan halamannya benar. Mintalah satu rekan membaca sebelum tayang, terutama untuk pengumuman harga, perubahan jadwal, dan pengumuman pemenang. Kalau kesalahan telanjur tayang, perbaiki secepatnya dan tulis koreksinya dengan terang di kolom komentar atau unggahan baru, tanpa menghapus diam-diam.",
        ],
      },
      {
        title: "Contoh kasus: caption yang memancing ratusan pertanyaan",
        body: [
          "Sebuah bazar kuliner mengunggah poster dengan caption 'Tiket masuk terjangkau, kuota terbatas, info lebih lanjut DM ya'. Dalam sehari admin menerima ratusan pesan yang menanyakan hal sama: harga tiket, jam buka, lokasi parkir, dan apakah anak kecil harus membeli tiket. Admin kewalahan, sebagian pesan terjawab dua hari kemudian, dan beberapa calon pengunjung menulis komentar kesal karena merasa diabaikan. Waktu admin yang seharusnya dipakai menyiapkan konten berikutnya habis untuk membalas pesan.",
          "Semua pertanyaan itu sebenarnya bisa dijawab di caption. Tulis harga dengan angka, jam buka dan tutup, alamat beserta patokan, ketentuan anak, dan tautan pembelian. Cara menemukan informasi yang kurang juga mudah. Sebelum tayang, minta satu orang di luar tim membaca caption dan tanyakan apa yang masih ingin ia ketahui. Kumpulkan pula pertanyaan yang paling sering masuk selama kampanye, lalu jadikan satu unggahan tanya jawab yang disematkan di bagian atas profil.",
        ],
      },
    ],
    points: [
      "Setiap tulisan dimulai dari satu pembaca yang jelas dan satu tindakan yang diharapkan darinya.",
      "Baris pembuka caption memuat hal yang paling perlu diketahui pembaca karena hanya bagian itu yang terlihat sebelum caption dibuka penuh.",
      "Informasi inti ditulis lengkap dan pasti: hari dan tanggal, jam, lokasi, harga dalam angka, serta cara mendaftar.",
      "Ajakan di akhir tulisan menyebut langkah dan batas waktunya, misalnya mendaftar lewat tautan tertentu sebelum tanggal tertentu.",
      "Suara merek disepakati dengan klien dan dicatat dalam panduan pendek supaya tulisan seragam walau admin berganti.",
      "Angka, nama, dan tautan dicocokkan dengan dokumen acuan dan dibaca orang kedua sebelum tayang.",
      "Kesalahan yang sudah tayang diperbaiki cepat dan koreksinya diumumkan secara terbuka.",
    ],
    evidence_brief: "Tulis tiga caption untuk satu event dengan tujuan berbeda: pengumuman acara, pengingat batas pendaftaran, dan informasi teknis menjelang hari H. Minta satu orang di luar tim membaca tiap caption dan mencatat pertanyaan yang masih muncul, lalu perbaiki caption berdasarkan catatan itu.",
    sources: [SRC.mktDigital, SRC.workplaceComm, SRC.accessible],
    questions: [
      {
        stem: "Kamu menulis caption pengingat early bird untuk fun run. Kalimat pembuka mana yang paling tepat?",
        options: [
          "Halo sobat pelari semua, apa kabar hari ini? Semoga sehat selalu ya",
          "Kami dari panitia dengan bangga mempersembahkan sebuah acara lari",
          "Early bird 5K ditutup Minggu ini, masih ada 120 slot",
          "Lari adalah olahraga yang menyehatkan jiwa dan raga",
        ],
        correct_index: 2,
        explanation: "Hanya baris pertama yang terlihat sebelum caption dibuka penuh, jadi baris itu harus memuat kabar dan batas waktu yang memberi alasan untuk membaca.",
      },
      {
        stem: "Draf caption meminta pembaca mendaftar, mengikuti tiga akun sponsor, ikut kuis, dan membagikan unggahan. Perbaikan yang paling tepat?",
        options: [
          "Memilih satu tindakan yang paling berguna saat ini dan memindahkan ajakan lain ke unggahan terpisah",
          "Menambahkan emoji di tiap ajakan supaya lebih terlihat",
          "Menulis semua ajakan dengan huruf kapital",
          "Menambah hadiah untuk tiap ajakan supaya pembaca terdorong melakukan keempatnya sekaligus dalam satu kunjungan",
        ],
        correct_index: 0,
        explanation: "Satu tulisan dengan satu tujuan lebih mudah diikuti. Terlalu banyak ajakan membuat kebanyakan pembaca tidak melakukan apa pun.",
      },
      {
        stem: "Klien meminta caption berbunyi 'Pameran wedding terbesar se-Jawa Timur'. Tidak ada data yang mendukung klaim itu. Usulan terbaik?",
        options: [
          "Menulisnya saja karena klien yang meminta dan klien pula yang menanggung akibatnya bila ada yang mempersoalkan",
          "Mengganti kata terbesar dengan termegah",
          "Menambahkan tanda bintang tanpa keterangan",
          "Mengusulkan fakta yang bisa diperiksa, misalnya jumlah vendor dan nama pengisi acara",
        ],
        correct_index: 3,
        explanation: "Klaim yang tidak bisa dibuktikan berisiko dipersoalkan. Fakta yang bisa diperiksa memberi informasi nyata dan tetap menarik.",
      },
      {
        stem: "Unggahan jadwal acara berupa gambar penuh teks. Apa yang sebaiknya ditambahkan supaya informasinya sampai ke lebih banyak orang?",
        options: [
          "Dua puluh tagar populer",
          "Isi jadwal yang ditulis ulang di caption atau teks alternatif",
          "Musik latar yang sedang tren",
          "Bingkai berwarna lebih terang",
        ],
        correct_index: 1,
        explanation: "Teks di caption atau teks alternatif tetap terbaca oleh pembaca layar dan oleh orang yang gambarnya gagal dimuat.",
      },
      {
        stem: "Sepuluh menit setelah tayang, kamu sadar harga tiket di caption tertulis Rp75.000 padahal seharusnya Rp85.000. Tindakan yang tepat?",
        options: [
          "Membiarkannya sampai ada yang protes",
          "Menghapus unggahan diam-diam, lalu mengunggah ulang besok pagi dengan harga yang benar tanpa menyebut ada perubahan",
          "Menyunting caption saat itu juga dan menuliskan koreksi dengan terang di kolom komentar",
          "Mengubah harga tiket di sistem menjadi Rp75.000",
        ],
        correct_index: 2,
        explanation: "Kesalahan diperbaiki secepatnya dan koreksinya diumumkan terbuka, supaya orang yang sempat membaca harga lama tidak merasa dibohongi.",
      },
    ],
  },
  {
    slug: "kre-foto",
    title: "Dokumentasi foto: shot list, eksposur, dan komposisi di event",
    curriculum_ref: "Kreatif dan konten 7",
    phase_id: 3, week_from: 7, week_to: 7, sort_order: 7,
    summary: "Modul ini membekali kamu untuk memotret event dengan terencana: menyusun shot list dari rundown, mengatur eksposur di kondisi cahaya yang berubah-ubah, dan menata komposisi supaya foto bercerita. Momen event tidak bisa diulang, jadi persiapan menentukan hasilnya.",
    units: [unit("SITEEVT026")],
    university: [],
    sections: [
      {
        title: "Persiapan sebelum hari H",
        body: [
          "Fotografer event bekerja untuk beberapa kebutuhan sekaligus. Klien menginginkan kenang-kenangan dan bahan laporan, sponsor menginginkan bukti kehadiran mereknya, tim media sosial butuh foto cepat untuk diunggah, dan tim penjualan butuh portofolio. Baca brief dan rundown, lalu tanyakan ke project manager foto apa yang wajib ada. Kalau memungkinkan, datangi venue sebelum acara pada jam yang sama dengan jam acara. Dari situ kamu tahu arah cahaya, sudut yang bagus, letak panggung, dan tempat kamu boleh berdiri.",
          "Siapkan peralatan sehari sebelumnya. Isi penuh semua baterai dan bawa cadangannya. Kosongkan kartu memori setelah isinya disalin, lalu format di kamera yang akan dipakai. Samakan jam di semua kamera supaya foto dari beberapa fotografer mudah diurutkan. Bawa lensa yang sesuai dengan jarak pemotretan, lampu kilat bila ruangan gelap, dan pelindung hujan untuk acara luar ruangan. Sepakati dengan koordinator siapa memotret apa, supaya dua fotografer tidak berdiri di titik yang sama sementara sudut lain kosong.",
        ],
      },
      {
        title: "Menyusun shot list",
        body: [
          "Shot list adalah daftar foto yang harus didapat, disusun mengikuti urutan rundown. Isinya biasanya terbagi dalam beberapa kelompok. Ada foto wajib dari klien, seperti sambutan, pemotongan pita, penyerahan hadiah, dan foto bersama tamu penting. Ada foto untuk sponsor, yaitu booth, spanduk, produk, dan logo yang tampil di panggung. Ada foto suasana seperti kerumunan, antrean, dan venue dari sudut lebar. Sisanya foto detail dan foto orang: dekorasi, makanan, ekspresi peserta, kru yang bekerja.",
          "Tulis jam dan lokasi di samping tiap butir, lalu beri tanda pada foto yang hanya terjadi sekali. Pelepasan pelari di garis start berlangsung beberapa detik. Pemasangan cincin di akad nikah tidak akan diulang untuk kamera. Untuk momen seperti itu, datanglah lebih awal, tentukan posisi, dan atur kamera sebelum momennya tiba. Minta daftar nama dan urutan tamu penting dari pihak klien, karena kamu perlu tahu wajah siapa yang wajib tertangkap. Simpan shot list di ponsel atau cetak kecil, lalu coret satu per satu sepanjang acara.",
        ],
      },
      {
        title: "Segitiga eksposur dalam praktik",
        body: [
          "Terang gelapnya foto ditentukan tiga pengaturan yang saling memengaruhi. Aperture adalah besar bukaan lensa. Angka f yang kecil seperti f/2.8 berarti bukaan besar, cahaya masuk banyak, dan latar belakang menjadi lebih buram. Shutter speed adalah lamanya sensor terkena cahaya. Kecepatan tinggi membekukan gerak, sedangkan kecepatan rendah membuat gerak tampak kabur. ISO adalah kepekaan sensor. Menaikkan ISO membuat foto lebih terang, dengan akibat munculnya bintik noise. Mengubah satu pengaturan berarti harus mengimbanginya dengan pengaturan lain.",
          "Tentukan dulu apa yang paling menentukan foto itu. Untuk pelari yang melintas garis finis, gerak adalah prioritas, jadi pakai shutter speed cepat, misalnya 1/500 detik atau lebih cepat, lalu sesuaikan aperture dan ISO. Untuk foto bersama tiga baris orang, semua wajah harus tajam, sehingga aperture dipersempit ke kisaran f/5.6 sampai f/8. Di ballroom yang redup, kamu mungkin perlu bukaan besar dan ISO tinggi. Sedikit noise masih bisa diterima, sedangkan foto goyang tidak bisa diperbaiki. Mode prioritas aperture atau prioritas shutter membantu saat cahaya berubah cepat.",
        ],
      },
      {
        title: "Cahaya, white balance, dan format berkas",
        body: [
          "Event sering punya cahaya yang sulit. Lampu panggung berganti warna, ballroom berlampu kuning, acara luar ruangan berpindah dari teduh ke terik. White balance mengatur supaya warna putih tampak putih di bawah sumber cahaya tertentu. Pengaturan otomatis cukup untuk banyak keadaan, tetapi di ruangan dengan lampu campuran warna kulit bisa tampak terlalu oranye atau kebiruan. Memotret dalam format RAW memberi ruang lebih lebar untuk mengoreksi warna dan terang gelap saat penyuntingan, dengan ukuran berkas yang lebih besar.",
          "Perhatikan arah cahaya. Subjek yang membelakangi jendela atau layar LED akan tampak gelap bila kamera mengukur cahaya dari latar. Pindahkan posisimu, naikkan kompensasi eksposur, atau pakai lampu kilat sebagai pengisi. Di dalam ruangan berplafon putih yang rendah, lampu kilat yang diarahkan ke plafon memberi cahaya lebih lembut daripada kilat yang ditembakkan lurus ke wajah. Periksa hasil di layar kamera dan lihat histogramnya secara berkala, terutama setelah berpindah ruangan. Pada sesi yang khidmat seperti akad atau doa, tanyakan dulu apakah lampu kilat boleh dipakai.",
        ],
      },
      {
        title: "Komposisi dan variasi sudut",
        body: [
          "Komposisi adalah cara menata isi bingkai supaya mata langsung menemukan subjeknya. Aturan sepertiga membantu pemula: bayangkan bingkai terbagi sembilan kotak, lalu letakkan subjek di salah satu garis atau titik potongnya. Periksa latar belakang sebelum menekan tombol. Tiang yang tampak tumbuh dari kepala, tempat sampah, atau kabel yang berantakan mengganggu foto yang momennya bagus. Bergeser satu langkah atau merendahkan badan sering sudah cukup untuk membersihkan latar.",
          "Untuk setiap momen, ambil lebih dari satu jenis bidikan. Bidikan lebar memperlihatkan tempat dan jumlah orang. Bidikan sedang memperlihatkan kegiatan. Bidikan dekat menangkap ekspresi dan detail seperti medali, tangan yang berjabat, atau hidangan. Rangkaian tiga jenis bidikan ini memudahkan penyusunan album, laporan, dan carousel media sosial. Pastikan pula logo sponsor dan nama acara masuk ke sebagian foto dengan wajar, misalnya pemenang yang berdiri di depan backdrop, karena foto seperti itu yang dicari sponsor untuk laporannya.",
        ],
      },
      {
        title: "Contoh kasus: foto wajib yang terlewat",
        body: [
          "Pada sebuah pameran, fotografer asyik memotret penampilan band di panggung utama. Pada saat yang sama, direktur perusahaan sponsor utama mengunjungi booth dan menyerahkan hadiah undian kepada pengunjung. Kunjungan itu berlangsung sepuluh menit dan tidak tercantum di rundown umum. Tidak ada satu pun foto yang merekamnya. Seminggu kemudian sponsor meminta foto tersebut untuk laporan internal, dan tim hanya bisa menawarkan foto booth dalam keadaan kosong.",
          "Ada beberapa lapis pencegahan. Tanyakan jadwal kegiatan tiap sponsor ke penanggung jawab sponsor dan masukkan ke shot list berikut jamnya. Minta satu kru memegang radio atau grup pesan untuk mengabari fotografer bila ada momen di luar rundown. Bila fotografer lebih dari satu, bagi wilayahnya dengan jelas, satu menjaga panggung dan satu berkeliling. Di sela acara, salin isi kartu memori ke laptop atau penyimpanan cadangan, karena kartu yang rusak atau hilang sama artinya dengan foto yang tidak pernah diambil.",
        ],
      },
    ],
    points: [
      "Shot list disusun dari rundown dan memuat foto wajib klien, foto untuk sponsor, foto suasana, foto detail, dan foto orang.",
      "Momen yang hanya terjadi sekali ditandai di shot list, dan fotografer sudah siap di posisinya sebelum momen itu tiba.",
      "Aperture, shutter speed, dan ISO saling mengimbangi, dan pengaturan dimulai dari hal yang paling menentukan foto tersebut.",
      "Gerak cepat membutuhkan shutter speed tinggi, sedangkan foto bersama membutuhkan aperture yang lebih sempit agar semua wajah tajam.",
      "Format RAW memberi ruang koreksi warna dan eksposur yang lebih lebar saat penyuntingan.",
      "Tiap momen diambil dalam bidikan lebar, sedang, dan dekat supaya mudah disusun menjadi album dan konten.",
      "Baterai cadangan, jam kamera yang disamakan, dan penyalinan kartu memori di sela acara melindungi hasil kerja sehari penuh.",
    ],
    evidence_brief: "Susun shot list untuk satu event berdasarkan rundown-nya, lengkap dengan jam, lokasi, dan tanda untuk momen sekali jadi. Lalu berlatih memotret satu kegiatan (boleh latihan rutin komunitas atau rapat kru) dan serahkan sembilan foto: masing-masing tiga bidikan lebar, sedang, dan dekat, disertai catatan pengaturan eksposurnya.",
    sources: [SRC.photoBasics, SRC.videoCreation, SRC.runSheet],
    questions: [
      {
        stem: "Kamu akan memotret pelari yang melintas garis finis pada pagi yang cerah. Pengaturan mana yang jadi prioritas?",
        options: [
          "Shutter speed cepat untuk membekukan gerak, lalu aperture dan ISO menyesuaikan",
          "ISO setinggi mungkin supaya foto terang",
          "Shutter speed lambat supaya cahaya masuk banyak",
          "Aperture paling sempit supaya latar dan penonton di belakang garis finis ikut tajam, berapa pun shutter speed yang dihasilkan",
        ],
        correct_index: 0,
        explanation: "Pada subjek yang bergerak cepat, shutter speed menentukan tajam tidaknya foto. Dua pengaturan lain dipakai untuk mengimbangi terang gelapnya.",
      },
      {
        stem: "Foto bersama 30 orang dalam tiga baris tampak tajam di baris depan saja. Apa penyebab yang paling mungkin?",
        options: [
          "White balance salah",
          "ISO terlalu rendah",
          "Aperture terlalu lebar sehingga ruang tajamnya tipis",
          "Kartu memori hampir penuh",
        ],
        correct_index: 2,
        explanation: "Bukaan besar menghasilkan ruang tajam yang tipis. Untuk kelompok berlapis, aperture dipersempit agar semua baris masuk ke dalam ruang tajam.",
      },
      {
        stem: "Di rundown tertulis pemotongan pita pukul 09.00 oleh tiga pejabat. Persiapan fotografer yang paling tepat?",
        options: [
          "Datang tepat pukul 09.00 dan mencari posisi saat itu",
          "Memotret dari belakang kerumunan dengan lensa lebar supaya seluruh suasana peresmian masuk dalam satu bingkai",
          "Meminta pejabat mengulang pemotongan bila terlewat",
          "Datang lebih awal, menentukan posisi, dan mengenali wajah ketiga pejabat",
        ],
        correct_index: 3,
        explanation: "Momen sekali jadi tidak bisa diulang. Posisi, pengaturan kamera, dan pengenalan wajah tamu penting disiapkan sebelum momennya tiba.",
      },
      {
        stem: "MC berdiri membelakangi layar LED yang sangat terang, dan wajahnya gelap di foto. Tindakan yang paling tepat?",
        options: [
          "Menurunkan ISO",
          "Berpindah posisi, menaikkan kompensasi eksposur, atau memakai lampu kilat pengisi bila diizinkan",
          "Mempercepat shutter speed",
          "Menunggu sampai layar LED dimatikan",
        ],
        correct_index: 1,
        explanation: "Kamera mengukur cahaya dari latar yang terang sehingga subjek menjadi gelap. Sudut lain, kompensasi eksposur, atau cahaya pengisi mengembalikan terang pada wajah.",
      },
      {
        stem: "Sponsor utama punya sesi demo produk di booth yang tidak tercantum di rundown umum. Bagaimana memastikan sesi itu terdokumentasi?",
        options: [
          "Berharap fotografer kebetulan lewat",
          "Memotret booth setelah acara selesai, ketika pengunjung sudah pulang dan petugasnya punya waktu luang",
          "Menanyakan jadwal sponsor sejak awal dan memasukkannya ke shot list",
          "Meminta sponsor memotret sendiri dengan ponsel",
        ],
        correct_index: 2,
        explanation: "Kegiatan sponsor sering berada di luar rundown umum. Jadwalnya perlu ditanyakan, dicatat di shot list, dan dijaga lewat jalur komunikasi di hari H.",
      },
    ],
  },
  {
    slug: "kre-video",
    title: "Dokumentasi video: coverage, audio, b-roll, dan aftermovie",
    curriculum_ref: "Kreatif dan konten 8",
    phase_id: 3, week_from: 8, week_to: 8, sort_order: 8,
    summary: "Kamu belajar merekam event dengan memikirkan hasil akhirnya lebih dulu, mengatur kamera dan audio dengan benar, mengumpulkan b-roll yang cukup, lalu merangkainya menjadi aftermovie. Rekaman yang direncanakan menghemat waktu penyuntingan dan menghindari bagian yang tidak terselamatkan.",
    units: [unit("SITEEVT026")],
    university: [],
    sections: [
      {
        title: "Mulai dari hasil akhir",
        body: [
          "Sebelum merekam, pastikan video apa yang akan dihasilkan. Aftermovie dua menit untuk YouTube, rekap tegak tiga puluh detik untuk media sosial, video testimoni peserta, dan dokumentasi penuh sambutan membutuhkan cara rekam yang berbeda. Tanyakan ke project manager daftar hasil akhir, durasinya, tempat tayangnya, dan tenggatnya. Dari jawaban itu kamu menentukan orientasi kamera, jumlah kamera, kebutuhan audio, dan momen mana yang harus direkam utuh.",
          "Rasio aspek mengikuti tempat tayang. Video mendatar lazim untuk layar lebar dan YouTube, video tegak untuk format cerita dan video pendek di ponsel. Bila kamu butuh keduanya dari satu rekaman, bingkai subjek di tengah dengan ruang longgar di kiri dan kanan supaya masih bisa dipotong tegak. Cara lain adalah merekam momen tertentu dua kali dengan orientasi berbeda. Karena ukuran dan durasi yang dianjurkan platform terus berubah, periksa panduan resminya sebelum menetapkan spesifikasi akhir.",
        ],
      },
      {
        title: "Pengaturan kamera untuk video",
        body: [
          "Frame rate adalah jumlah gambar per detik. Pilihan yang umum adalah 24, 25, atau 30 gambar per detik untuk gerak normal, dan 50 atau 60 gambar per detik bila rekaman akan diperlambat menjadi slow motion yang halus. Pilih satu frame rate dasar untuk seluruh proyek dan samakan di semua kamera, karena mencampur frame rate tanpa rencana menyulitkan penyuntingan. Patokan yang lazim dipakai untuk shutter speed adalah sekitar dua kali frame rate, misalnya 1/50 detik untuk 25 gambar per detik, supaya gerak tampak wajar.",
          "Lampu ruangan dan layar LED bisa menimbulkan kedip atau garis berjalan di rekaman bila shutter speed tidak selaras dengan frekuensi listrik. Listrik di Indonesia berfrekuensi 50 Hz, sehingga shutter 1/50 atau 1/100 detik biasanya aman. Tetap uji di venue karena tiap lampu dan layar berbeda. Kunci white balance dan eksposur secara manual saat merekam satu adegan. Pengaturan otomatis membuat warna dan terang berubah-ubah di tengah rekaman ketika lampu panggung berganti, dan itu sulit dirapikan di penyuntingan.",
        ],
      },
      {
        title: "Coverage: A-roll dan B-roll",
        body: [
          "A-roll adalah rekaman utama yang bisa berdiri sendiri membawa cerita, misalnya sambutan ketua panitia atau wawancara peserta. B-roll adalah rekaman pendukung yang ditempelkan di atasnya: suasana venue, kerumunan, detail dekorasi, tangan yang memasang medali. B-roll membuat video hidup dan sekaligus menutupi potongan pada A-roll. Editor hampir selalu kekurangan B-roll, jadi rekam lebih banyak daripada yang kamu kira perlu, terutama pada jeda acara ketika tidak ada kegiatan di panggung.",
          "Untuk setiap kegiatan, rekam minimal tiga ukuran bidikan: lebar untuk memperlihatkan tempat, sedang untuk memperlihatkan kegiatan, dan dekat untuk detail. Tahan tiap bidikan sekitar sepuluh detik dengan kamera diam sebelum berpindah. Gerakan menyapu ke kiri dan kanan tanpa henti menghasilkan rekaman yang sulit dipotong. Kalau ingin gerak, lakukan pelan dengan awal dan akhir yang jelas. Rekam juga pembuka dan penutup cerita, seperti gerbang venue saat pagi, kru menyiapkan panggung, dan area yang mulai sepi saat acara usai.",
        ],
      },
      {
        title: "Audio yang layak dipakai",
        body: [
          "Penonton masih memaklumi gambar yang kurang tajam, tetapi cepat meninggalkan video yang suaranya tidak jelas. Mikrofon bawaan kamera menangkap semua suara di sekitarnya, termasuk gema ruangan dan obrolan penonton. Untuk wawancara, pakai mikrofon klip yang dipasang di dekat mulut narasumber atau mikrofon arah yang didekatkan, lalu cari tempat yang jauh dari pengeras suara. Selalu pantau suara lewat headphone selama merekam. Indikator di layar hanya menunjukkan ada sinyal, belum tentu suaranya bersih.",
          "Untuk sambutan dan penampilan di panggung, minta sambungan audio dari mixer kepada operator sound sebelum acara dimulai, lalu rekam ke perekam terpisah atau langsung ke kamera. Tetap rekam suara dari kamera sebagai cadangan dan acuan penyelarasan. Uji sambungan itu saat gladi, karena level sinyal dari mixer bisa terlalu kuat dan pecah. Rekam pula suara suasana selama satu menit di beberapa titik, seperti sorak penonton dan riuh area tenant. Suara ini membantu editor menyambung adegan dengan halus.",
        ],
      },
      {
        title: "Merangkai aftermovie",
        body: [
          "Aftermovie adalah ringkasan suasana event, biasanya satu sampai tiga menit. Susun dengan alur sederhana: pembuka yang memperlihatkan tempat dan waktu, bagian yang membangun keramaian, puncak acara, lalu penutup berisi ucapan terima kasih dan logo penyelenggara serta sponsor. Pilih bidikan terbaik saja. Penonton tidak perlu melihat semua yang terjadi, mereka perlu merasakan suasananya. Potongan wawancara singkat atau suara MC bisa menjadi benang yang mengikat gambar.",
          "Musik menentukan irama potongan, dan musik yang dipakai harus berlisensi untuk keperluan tersebut. Soal lisensi dibahas di modul hak cipta. Sebelum mengirim ke klien, tonton hasilnya di ponsel dengan pengeras suara ponsel, karena di situlah kebanyakan orang akan menontonnya. Periksa ejaan nama dan jabatan pada teks, urutan dan ukuran logo sponsor sesuai tingkatannya, serta kejelasan suara. Sepakati jumlah putaran revisi dengan klien sejak awal, dan simpan berkas proyek beserta rekaman mentahnya sampai masa penyimpanan yang disepakati berakhir.",
        ],
      },
      {
        title: "Contoh kasus: sambutan tanpa suara yang layak",
        body: [
          "Di sebuah peresmian, videografer merekam sambutan pejabat dari belakang ruangan dengan mikrofon bawaan kamera. Gambarnya bagus. Suaranya bercampur gema, bunyi pendingin ruangan, dan obrolan tamu di dekat kamera. Klien meminta kutipan sambutan itu masuk ke video resmi, dan editor tidak bisa menyelamatkannya. Video akhirnya memakai teks kutipan di atas musik, dan klien kecewa karena suara pejabatnya tidak terdengar. Kamera kedua yang ada di ruangan pun ternyata merekam dengan cara yang sama.",
          "Kejadian ini umum dan pencegahannya jelas. Pada rapat teknis, tanyakan bagian mana yang suaranya wajib terekam bersih, lalu koordinasikan sambungan dari mixer dengan vendor sound. Bawa kabel dan adaptor yang sesuai, serta perekam kecil yang bisa diletakkan di podium sebagai cadangan. Pakai headphone saat merekam, dan bila suara bermasalah, perbaiki saat itu juga selagi acara masih berjalan. Kesalahan lain yang sering muncul adalah merekam seluruh acara mendatar padahal klien juga meminta versi tegak, jadi pastikan daftar hasil akhir sudah di tangan sebelum kamera menyala.",
        ],
      },
    ],
    points: [
      "Daftar hasil akhir video, durasi, dan tempat tayangnya menentukan orientasi kamera, kebutuhan audio, dan momen yang direkam utuh.",
      "Satu frame rate dasar dipakai di semua kamera, dan frame rate tinggi dipilih bila rekaman akan dijadikan slow motion.",
      "Shutter speed sekitar dua kali frame rate membuat gerak tampak wajar, dan di Indonesia 1/50 atau 1/100 detik membantu menghindari kedip lampu.",
      "B-roll direkam dalam bidikan lebar, sedang, dan dekat, masing-masing ditahan sekitar sepuluh detik dengan kamera diam.",
      "Suara wawancara direkam dengan mikrofon di dekat narasumber dan selalu dipantau lewat headphone.",
      "Sambutan di panggung direkam lewat sambungan mixer yang diuji saat gladi, dengan suara kamera sebagai cadangan.",
      "Aftermovie disusun dengan alur pembuka, keramaian, puncak, dan penutup, lalu diperiksa di ponsel sebelum dikirim ke klien.",
    ],
    evidence_brief: "Rekam satu kegiatan pendek (latihan komunitas, persiapan venue, atau rapat kru) dengan ponsel atau kamera: satu wawancara 30 detik dengan suara yang bersih dan minimal 12 bidikan b-roll dalam tiga ukuran. Rangkai menjadi video 45 sampai 60 detik, lalu tulis tiga hal yang akan kamu ubah pada perekaman berikutnya.",
    sources: [SRC.videoCreation, SRC.broll, SRC.nswMusic],
    questions: [
      {
        stem: "Klien meminta aftermovie mendatar untuk YouTube dan rekap tegak untuk media sosial. Kamu hanya membawa satu kamera. Cara merekam yang paling aman?",
        options: [
          "Merekam semua mendatar dengan subjek memenuhi bingkai",
          "Merekam semua secara tegak, lalu memutar dan memperbesar videonya saat penyuntingan untuk mendapat versi mendatar",
          "Membingkai subjek di tengah dengan ruang longgar, dan merekam ulang momen tertentu secara tegak",
          "Merekam mendatar dan meminta klien membatalkan versi tegak",
        ],
        correct_index: 2,
        explanation: "Ruang longgar di sekitar subjek memungkinkan pemotongan tegak dari rekaman mendatar, dan momen terpilih bisa direkam dua kali dengan orientasi berbeda.",
      },
      {
        stem: "Rekaman di ballroom memperlihatkan garis gelap berjalan di layar LED dan lampu yang berkedip. Apa yang pertama kali kamu coba?",
        options: [
          "Menaikkan ISO",
          "Menyesuaikan shutter speed ke 1/50 atau 1/100 detik lalu menguji lagi",
          "Mengganti kartu memori",
          "Mengubah white balance ke otomatis",
        ],
        correct_index: 1,
        explanation: "Kedip muncul ketika shutter speed tidak selaras dengan frekuensi listrik. Dengan listrik 50 Hz, kecepatan 1/50 atau 1/100 detik biasanya menghilangkannya, dan tetap perlu diuji di tempat.",
      },
      {
        stem: "Editor mengeluh rekaman suasana pameran sulit dipotong karena kamera terus menyapu ke kiri dan kanan. Kebiasaan apa yang perlu diubah?",
        options: [
          "Menahan tiap bidikan sekitar sepuluh detik dengan kamera diam",
          "Merekam dengan resolusi lebih tinggi",
          "Merekam lebih sedikit supaya ukuran berkas tidak terlalu besar untuk dipindahkan",
          "Menambahkan efek transisi di kamera",
        ],
        correct_index: 0,
        explanation: "Bidikan diam yang ditahan cukup lama memberi editor titik potong yang bersih, dan tiga ukuran bidikan memudahkan penyusunan adegan.",
      },
      {
        stem: "Kamu akan merekam sambutan direktur yang kutipannya dipakai di video resmi. Pengaturan audio mana yang paling bisa diandalkan?",
        options: [
          "Mikrofon bawaan kamera dari belakang ruangan",
          "Merekam dengan ponsel dari kursi penonton",
          "Menambahkan suara saat penyuntingan dari video tamu",
          "Sambungan dari mixer yang diuji saat gladi, dipantau lewat headphone, dengan suara kamera sebagai cadangan",
        ],
        correct_index: 3,
        explanation: "Sambungan mixer memberi suara langsung dari mikrofon pembicara tanpa gema ruangan. Pengujian dan pemantauan mencegah sinyal pecah, dan cadangan menjaga bila sambungan gagal.",
      },
      {
        stem: "Aftermovie sudah selesai dirangkai di komputer. Pemeriksaan apa yang paling mendekati pengalaman penonton sebenarnya?",
        options: [
          "Menonton di monitor besar ruang penyuntingan dengan headphone studio supaya setiap detail gambar dan suara terdengar jelas",
          "Memeriksa ukuran berkasnya saja",
          "Menonton di ponsel dengan pengeras suara ponsel sambil memeriksa teks nama dan urutan logo sponsor",
          "Menonton tanpa suara dengan kecepatan dua kali",
        ],
        correct_index: 2,
        explanation: "Kebanyakan penonton melihat video di ponsel. Pemeriksaan di perangkat itu memperlihatkan teks yang terlalu kecil dan suara yang kurang jelas sebelum klien menemukannya.",
      },
    ],
  },
  {
    slug: "kre-liputan-hari-h",
    title: "Liputan hari H di media sosial: konten real time dan alur persetujuan",
    curriculum_ref: "Kreatif dan konten 9",
    phase_id: 3, week_from: 9, week_to: 9, sort_order: 9,
    summary: "Modul ini membahas cara meliput event secara langsung di media sosial: pembagian peran, run sheet konten, alur persetujuan yang cepat, serta sikap saat ada keluhan atau insiden. Liputan yang tertata membuat akun tetap aktif tanpa mengorbankan ketelitian.",
    units: [unit("SITEEVT028"), unit("SITXMPR012")],
    university: [],
    sections: [
      {
        title: "Peran dan persiapan sehari sebelumnya",
        body: [
          "Liputan hari H melibatkan beberapa peran. Admin memegang akun, menulis caption, dan mengunggah. Pengambil konten memotret dan merekam khusus untuk media sosial, biasanya dengan ponsel supaya cepat. Pemberi persetujuan adalah satu orang yang berwenang memutuskan boleh tidaknya sebuah konten tayang. Di tim kecil, admin bisa merangkap pengambil konten, tetapi pemberi persetujuan sebaiknya orang lain supaya selalu ada mata kedua. Tulis nama dan nomor kontak tiap peran di lembar tugas.",
          "Sehari sebelumnya, periksa akses. Pastikan admin bisa masuk ke semua akun dari ponsel yang akan dipakai, kode verifikasi tidak terkirim ke orang yang sedang libur, dan ada admin cadangan. Siapkan templat story, bingkai foto, dan templat pengumuman. Kumpulkan daftar akun yang akan ditandai, yaitu sponsor, pengisi acara, venue, dan komunitas, lalu periksa ejaannya satu per satu. Bawa power bank, kabel, dan paket data cadangan dari operator berbeda, karena sinyal di venue yang penuh orang sering melambat.",
        ],
      },
      {
        title: "Run sheet konten",
        body: [
          "Run sheet konten adalah turunan rundown acara yang khusus memuat rencana unggahan. Buka rundown, lalu tandai momen yang layak atau wajib diliput: pembukaan gerbang, sambutan, pelepasan pelari, penampilan utama, kegiatan sponsor, pengumuman pemenang, dan penutupan. Untuk tiap momen tulis jam, format (story, video pendek, foto feed, siaran langsung), siapa yang mengambil, siapa yang mengunggah, akun yang ditandai, dan apakah perlu persetujuan sebelum tayang.",
          "Masukkan juga konten layanan untuk peserta yang sedang berada di lokasi. Contohnya informasi lokasi parkir yang masih kosong, pengingat jam mulai sesi berikutnya, perubahan jadwal karena hujan, dan pengumuman barang temuan. Konten semacam ini jarang mendapat banyak tanda suka, tetapi sangat membantu peserta dan mengurangi pertanyaan ke meja informasi. Sisakan ruang kosong di run sheet untuk momen spontan, karena bagian paling menarik dari sebuah event sering tidak tercantum di rundown.",
        ],
      },
      {
        title: "Alur persetujuan yang cepat",
        body: [
          "Persetujuan pada hari H harus selesai dalam hitungan menit. Caranya dengan menyepakati aturan main bersama klien sebelum acara. Bagi konten ke dalam dua kelompok. Kelompok pertama boleh langsung tayang oleh admin, misalnya foto suasana, story hitung mundur, dan unggahan ulang dari peserta yang sudah memberi izin. Kelompok kedua wajib disetujui lebih dulu, misalnya pengumuman pemenang, pernyataan atas nama klien, konten yang menampilkan pejabat atau tokoh, dan informasi perubahan jadwal.",
          "Tunjuk satu pemberi persetujuan dan satu penggantinya, lalu buat satu grup pesan khusus yang isinya hanya permintaan persetujuan supaya tidak tenggelam di grup operasional. Kirim konten dalam bentuk yang siap tayang, yaitu gambar atau video beserta caption lengkap, sehingga jawabannya cukup 'setuju' atau satu koreksi. Sepakati pula batas waktu menjawab. Kalau pemberi persetujuan tidak merespons untuk konten kelompok kedua, admin menghubungi penggantinya, dan konten tetap ditahan sampai ada jawaban.",
        ],
      },
      {
        title: "Dari kamera ke unggahan",
        body: [
          "Kecepatan bergantung pada alur berkas. Pengambil konten mengirim hasilnya ke admin lewat folder bersama atau fitur kirim langsung antarperangkat, karena banyak aplikasi pesan mengecilkan kualitas gambar. Foto dari fotografer utama bisa ikut dipakai bila kameranya mendukung pengiriman ke ponsel, atau bila fotografer menyerahkan beberapa pilihan pada jeda acara. Admin memilih sedikit yang terbaik. Lima foto pilihan lebih enak dilihat daripada tiga puluh foto yang mirip.",
          "Sebelum menekan tombol unggah, lakukan pemeriksaan singkat yang sama setiap kali. Apakah nama orang dan akun yang ditandai sudah benar. Apakah ada wajah anak atau orang yang jelas tidak ingin tampil. Apakah di latar terlihat hal yang tidak pantas, seperti layar berisi data peserta, kru yang sedang makan, atau merek pesaing sponsor. Apakah teksnya terbaca dan tidak tertutup tombol aplikasi. Pemeriksaan ini hanya butuh beberapa detik dan menyaring sebagian besar kesalahan yang memalukan.",
        ],
      },
      {
        title: "Komentar, keluhan, dan insiden",
        body: [
          "Pada hari H, kolom komentar dan pesan langsung berubah menjadi meja informasi kedua. Tugaskan satu orang untuk memantaunya secara berkala dan siapkan jawaban untuk pertanyaan yang bisa ditebak, seperti lokasi pintu masuk, jam mulai, dan aturan barang bawaan. Keluhan dijawab dengan tenang. Akui masalahnya, beri tahu apa yang bisa dilakukan peserta sekarang, lalu teruskan ke koordinator lapangan yang berwenang. Jangan berdebat di kolom komentar dan jangan menghapus keluhan yang disampaikan dengan sopan.",
          "Bila terjadi insiden seperti peserta cedera, cuaca buruk yang menghentikan acara, atau gangguan keamanan, hentikan dulu unggahan hiburan dan periksa konten terjadwal. Jangan mengunggah foto atau video korban, dan jangan menulis dugaan penyebab. Informasi resmi hanya keluar setelah disetujui penanggung jawab acara, lalu disampaikan singkat dan faktual: apa yang terjadi, apa yang perlu dilakukan peserta, dan ke mana mencari kabar berikutnya. Admin tidak mengarang jawaban sendiri. Kalau belum ada informasi resmi, cukup sampaikan bahwa panitia sedang menangani dan kabar akan menyusul.",
        ],
      },
      {
        title: "Contoh kasus: pengumuman pemenang yang salah nama",
        body: [
          "Di sebuah lomba, admin ingin menjadi yang tercepat mengumumkan juara. Ia menyalin nama dari yang didengarnya saat MC mengumumkan, lalu mengunggah pengumuman dengan nama yang salah eja dan menandai akun orang lain yang namanya mirip. Unggahan itu telanjur dibagikan puluhan kali. Pemenang yang sebenarnya menyampaikan keberatan, dan sponsor hadiah menanyakan mengapa nama di unggahan berbeda dengan nama di berita acara.",
          "Pengumuman hasil termasuk konten yang wajib disetujui. Sumber namanya adalah lembar hasil resmi dari juri atau tim pencatat waktu, dan kebenarannya dicek dengan satu orang dari tim lomba sebelum tayang. Selisih lima menit dari pengumuman panggung tidak merugikan siapa pun, sedangkan nama yang salah merugikan pemenang, sponsor, dan klien. Siapkan templat pengumuman dengan kolom nama kosong sejak sehari sebelumnya, sehingga pada hari H kamu hanya menyalin nama dari sumber resmi lalu meminta persetujuan.",
        ],
      },
    ],
    points: [
      "Liputan hari H dibagi ke dalam peran admin, pengambil konten, dan satu pemberi persetujuan yang punya pengganti.",
      "Akses akun, templat, daftar akun yang ditandai, daya, dan paket data cadangan diperiksa sehari sebelum acara.",
      "Run sheet konten diturunkan dari rundown dan memuat jam, format, penanggung jawab, serta kebutuhan persetujuan tiap momen.",
      "Sebelum acara, konten dibagi menjadi kelompok yang boleh langsung tayang dan kelompok yang wajib disetujui lebih dulu.",
      "Setiap unggahan melewati pemeriksaan singkat atas nama, tanda akun, wajah yang tampil, dan isi latar.",
      "Saat insiden, unggahan hiburan dihentikan dan informasi hanya keluar setelah disetujui penanggung jawab acara.",
      "Nama pemenang dan hasil lomba selalu disalin dari lembar hasil resmi juri atau pencatat waktu.",
    ],
    evidence_brief: "Ambil rundown satu event lalu buat run sheet konten untuk hari H: minimal sepuluh momen dengan jam, format, pengambil, pengunggah, dan tanda perlu persetujuan atau tidak. Tambahkan daftar konten yang boleh langsung tayang dan yang wajib disetujui, kemudian minta koordinator menilainya.",
    sources: [SRC.mktDigital, SRC.runSheet, SRC.hseIncident],
    questions: [
      {
        stem: "Sehari sebelum event, admin utama baru sadar kode verifikasi akun Instagram klien terkirim ke nomor staf klien yang sedang cuti. Mengapa ini harus dibereskan hari itu juga?",
        options: [
          "Karena kode verifikasi kedaluwarsa tiap tahun dan harus diperbarui sebelum akun dipakai untuk siaran langsung",
          "Karena jumlah pengikut akan turun",
          "Karena klien akan menagih biaya tambahan",
          "Karena tanpa akses yang pasti dan admin cadangan, liputan hari H bisa berhenti total",
        ],
        correct_index: 3,
        explanation: "Akses akun termasuk pemeriksaan sehari sebelumnya. Pada hari H tidak ada waktu mengejar kode verifikasi dari orang yang tidak bertugas.",
      },
      {
        stem: "Mana konten yang wajar masuk kelompok 'boleh langsung tayang' tanpa persetujuan per unggahan?",
        options: [
          "Pengumuman juara lomba",
          "Story suasana antrean masuk dan hitung mundur pembukaan",
          "Pernyataan permintaan maaf atas nama klien",
          "Informasi perubahan jadwal pengisi acara utama",
        ],
        correct_index: 1,
        explanation: "Konten suasana berisiko rendah dan bisa ditayangkan admin. Pengumuman hasil, pernyataan klien, dan perubahan jadwal membawa akibat lebih besar sehingga wajib disetujui.",
      },
      {
        stem: "Pemberi persetujuan tidak membalas selama 15 menit, padahal pengumuman perubahan jadwal sudah siap. Apa yang dilakukan admin?",
        options: [
          "Menghubungi pemberi persetujuan pengganti dan menahan konten sampai ada jawaban",
          "Langsung mengunggah karena informasinya mendesak, lalu meminta persetujuan menyusul setelah unggahan tayang",
          "Membatalkan pengumuman",
          "Meminta MC mengunggah dari akun pribadinya",
        ],
        correct_index: 0,
        explanation: "Konten yang wajib disetujui tetap ditahan. Pengganti ditunjuk sejak awal supaya keputusan tetap bisa diambil dengan cepat.",
      },
      {
        stem: "Seorang peserta fun run pingsan di dekat garis finis dan sedang ditangani tim medis. Pengambil konten merekamnya. Sikap admin yang tepat?",
        options: [
          "Mengunggah video itu dengan caption doa dan ucapan semoga lekas pulih supaya panitia terlihat peduli",
          "Mengunggah foto dengan wajah disamarkan",
          "Menulis dugaan penyebab pingsan di story",
          "Tidak mengunggah rekaman itu dan menunggu informasi resmi dari penanggung jawab acara",
        ],
        correct_index: 3,
        explanation: "Rekaman korban tidak diunggah dan dugaan tidak ditulis. Informasi resmi hanya keluar setelah disetujui penanggung jawab acara.",
      },
      {
        stem: "MC baru saja menyebut nama tiga juara di panggung. Dari mana admin mengambil nama untuk unggahan pengumuman?",
        options: [
          "Dari yang terdengar saat MC berbicara",
          "Dari komentar penonton di siaran langsung",
          "Dari lembar hasil resmi juri atau pencatat waktu, lalu dimintakan persetujuan",
          "Dari daftar peserta dengan menebak nama yang mirip",
        ],
        correct_index: 2,
        explanation: "Lembar hasil resmi adalah sumber yang sama dengan berita acara dan sponsor. Menyalin dari pendengaran rawan salah eja dan salah tanda akun.",
      },
    ],
  },
  {
    slug: "kre-hak-cipta-privasi",
    title: "Hak cipta, lisensi musik dan foto, izin memotret orang, dan privasi",
    curriculum_ref: "Kreatif dan konten 10",
    phase_id: 4, week_from: 10, week_to: 10, sort_order: 10,
    summary: "Kamu belajar prinsip dasar memakai karya orang lain dengan benar, membedakan jenis izin musik, mengatur izin memotret orang, dan menjaga data pribadi peserta. Pemahaman ini melindungi klien dan tim dari teguran, penurunan konten, dan tuntutan.",
    units: [unit("SITXGLC002")],
    university: [],
    sections: [
      {
        title: "Prinsip dasar hak cipta",
        body: [
          "Hak cipta melindungi karya seperti foto, video, ilustrasi, musik, tulisan, dan desain. Perlindungan itu pada dasarnya lahir dengan sendirinya begitu karya diwujudkan, tanpa harus didaftarkan lebih dulu. Pencipta punya hak ekonomi, yaitu hak mendapat manfaat dari pemakaian karyanya, dan hak moral, antara lain hak untuk disebut namanya dan hak agar karyanya tidak diubah secara merugikan. Orang lain yang ingin memakai karya itu membutuhkan izin dari pemegang haknya.",
          "Akibat praktisnya bagi tim kreatif sederhana. Gambar yang muncul di mesin pencari, foto di akun Instagram orang lain, dan lagu di layanan streaming tetap ada pemiliknya walau mudah diunduh. Menyebut sumber atau menulis 'kredit kepada pemilik' belum sama dengan mendapat izin. Sebelum memakai karya apa pun yang tidak kamu buat sendiri, cari tahu siapa pemegang haknya dan syarat pemakaiannya. Untuk hal yang rumit atau bernilai besar, minta project manager berkonsultasi dengan pihak yang paham hukum.",
        ],
      },
      {
        title: "Lisensi foto, ilustrasi, dan huruf",
        body: [
          "Lisensi adalah izin memakai karya dengan syarat tertentu. Situs stok foto, ilustrasi, ikon, dan huruf memberi lisensi yang isinya berbeda-beda. Ada yang membolehkan pemakaian komersial, ada yang hanya untuk keperluan pribadi. Sebagian mewajibkan pencantuman nama pencipta, sebagian melarang karya diubah atau dipakai pada barang yang dijual. Lisensi terbuka seperti Creative Commons juga punya beberapa jenis dengan syarat sendiri. Baca syaratnya di halaman resmi tiap kali, karena label 'gratis' tidak menjelaskan apa yang boleh dilakukan.",
          "Simpan bukti lisensi di folder proyek: tangkapan layar halaman lisensi, tautan sumber, tanggal unduh, dan bukti pembelian bila berbayar. Catatan ini berguna ketika klien bertanya atau ketika ada klaim dari pihak lain berbulan-bulan kemudian. Kalau kamu ingin memakai foto peserta atau komunitas dari media sosial, minta izin langsung kepada pemilik akun lewat pesan dan simpan jawabannya. Unggahan ulang lewat fitur resmi platform lebih aman daripada mengunduh lalu mengunggah sebagai konten baru.",
        ],
      },
      {
        title: "Musik: diputar di acara dan dipakai di video",
        body: [
          "Ada dua pemakaian musik yang sering tertukar. Pertama, musik yang diputar atau dibawakan di acara, misalnya lagu latar saat pameran atau band yang membawakan lagu orang lain. Ini termasuk pertunjukan di depan umum. Penyelenggara umumnya perlu mengurus lisensi dan membayar royalti lewat lembaga manajemen kolektif. Urusan ini biasanya ditangani project manager atau klien, tetapi kamu perlu tahu statusnya karena sering ditanyakan ketika menyusun materi acara.",
          "Kedua, musik yang ditempelkan ke video, seperti aftermovie atau video promosi. Lisensi pertunjukan di acara tidak mencakup pemakaian ini. Untuk video, kamu membutuhkan izin dari pemegang hak lagu dan rekamannya, atau memakai musik dari pustaka berlisensi yang syaratnya membolehkan pemakaian komersial di platform tujuan. Pustaka musik bawaan aplikasi media sosial punya aturan sendiri dan sering berbeda antara akun pribadi dan akun bisnis. Periksa ketentuan resminya, karena video dengan musik tanpa izin bisa dibisukan atau diturunkan.",
        ],
      },
      {
        title: "Siapa pemilik foto dan video event",
        body: [
          "Kepemilikan hasil dokumentasi sebaiknya tidak dibiarkan menjadi asumsi. Fotografer atau videografer lepas pada dasarnya adalah pencipta karyanya, sedangkan klien merasa membayar untuk memilikinya. Supaya tidak timbul sengketa, kontrak dengan pekerja lepas dan kontrak dengan klien perlu menyebut siapa pemegang hak, untuk apa saja hasilnya boleh dipakai, berapa lama, dan apakah tim boleh memakainya sebagai portofolio. Sebagai crew, tanyakan ketentuan ini ke project manager sebelum mengunggah karya event ke akun pribadimu.",
          "Hal yang sama berlaku untuk bahan dari pihak lain. Logo sponsor dipakai sesuai pedoman dan hanya untuk keperluan event tersebut. Foto pengisi acara yang dikirim manajemennya dipakai untuk promosi acara itu dan tidak untuk keperluan lain tanpa izin baru. Desain yang kamu buat untuk klien bisa jadi sepenuhnya milik klien menurut kontrak, sehingga memakainya ulang untuk klien lain tidak dibenarkan. Bila ragu, anggap belum ada izin sampai ada jawaban tertulis.",
        ],
      },
      {
        title: "Izin memotret dan menayangkan orang",
        body: [
          "Memotret keramaian di acara publik untuk dokumentasi adalah hal lazim, tetapi peserta berhak tahu bahwa mereka mungkin terekam. Cara yang umum adalah mencantumkan pemberitahuan dokumentasi di formulir pendaftaran atau syarat tiket, lalu memasang tanda di pintu masuk. Di formulir pendaftaran, pemberitahuan ini sebaiknya ditulis jelas dan terpisah dari syarat lain supaya benar-benar terbaca. Hormati orang yang meminta tidak difoto atau meminta fotonya dihapus, dan sediakan jalur yang mudah untuk permintaan itu.",
          "Syaratnya lebih ketat ketika wajah seseorang dipakai untuk kepentingan komersial, misalnya menjadi wajah utama iklan, poster, atau materi sponsor. Untuk pemakaian seperti itu, minta persetujuan tertulis dari orangnya, cukup formulir singkat yang menyebut foto mana dan dipakai untuk apa. Untuk anak-anak, persetujuan datang dari orang tua atau wali. Berhati-hatilah di acara yang sifatnya pribadi atau sensitif, seperti kegiatan keagamaan, layanan kesehatan, dan acara internal perusahaan, karena tidak semua orang ingin kehadirannya diketahui umum.",
        ],
      },
      {
        title: "Data pribadi dan contoh kasus",
        body: [
          "Tim kreatif sering memegang data pribadi tanpa menyadarinya: daftar nama untuk sertifikat, foto dengan nomor dada yang terhubung ke nama, layar registrasi yang ikut terekam, sampai nomor telepon di grup peserta. Indonesia punya undang-undang pelindungan data pribadi, dan prinsip kerjanya bisa kamu pegang sehari-hari. Kumpulkan data seperlunya, pakai hanya untuk tujuan yang sudah diberitahukan, batasi siapa yang bisa mengakses, dan hapus ketika sudah tidak dibutuhkan. Jangan menayangkan nomor telepon, alamat, nomor identitas, atau kode tiket.",
          "Contoh yang kerap terjadi: admin mengunggah foto meja registrasi yang ramai, dan di latar terlihat layar laptop berisi daftar nama dan nomor telepon peserta. Unggahan lain memperlihatkan tiket dengan kode QR yang masih berlaku, lalu kode itu dipakai orang lain untuk masuk. Kedua kejadian tersebut bisa dicegah dengan memeriksa latar foto sebelum mengunggah, menutup atau memburamkan layar dan kode, serta membagikan daftar peserta lewat tautan berakses terbatas.",
        ],
      },
    ],
    points: [
      "Hak cipta lahir begitu karya diwujudkan, sehingga gambar dan lagu yang mudah diunduh tetap membutuhkan izin pemegang haknya.",
      "Menyebut sumber tidak menggantikan izin, dan syarat tiap lisensi harus dibaca di halaman resminya.",
      "Bukti lisensi dan izin tertulis disimpan di folder proyek untuk menjawab pertanyaan klien atau klaim di kemudian hari.",
      "Lisensi musik yang diputar di acara berbeda dari izin memakai musik di dalam video.",
      "Kepemilikan dan hak pakai foto, video, dan desain event diatur lewat kontrak dengan pekerja lepas dan klien.",
      "Peserta diberi tahu soal dokumentasi sejak pendaftaran, dan pemakaian wajah untuk iklan memerlukan persetujuan tertulis.",
      "Data pribadi peserta dikumpulkan seperlunya, dibatasi aksesnya, dan tidak boleh tampak di konten yang ditayangkan.",
    ],
    evidence_brief: "Periksa satu proyek event yang sedang berjalan atau baru selesai: buat daftar semua karya pihak lain yang dipakai (foto stok, huruf, musik, logo) beserta sumber dan bukti lisensinya. Lalu tulis draf pemberitahuan dokumentasi dua sampai tiga kalimat untuk formulir pendaftaran dan formulir persetujuan singkat untuk pemakaian foto sebagai materi promosi.",
    sources: [SRC.ipoImages, SRC.selmi, SRC.nswMusic, SRC.contract],
    questions: [
      {
        stem: "Kamu menemukan foto pemandangan Malang yang bagus di mesin pencari untuk latar poster. Di halaman asalnya tidak ada keterangan lisensi. Apa yang tepat?",
        options: [
          "Memakainya dengan menulis 'kredit kepada pemilik' di caption dan menandai akun yang pertama kali mengunggahnya",
          "Memakainya karena tidak ada larangan tertulis",
          "Mencari pemegang haknya untuk meminta izin, atau mengganti dengan foto yang lisensinya jelas",
          "Memotong bagian tanda air lalu memakainya",
        ],
        correct_index: 2,
        explanation: "Karya tetap dilindungi walau tanpa keterangan. Menyebut sumber tidak sama dengan izin, sehingga pilihannya meminta izin atau memakai karya berlisensi jelas.",
      },
      {
        stem: "Klien berkata lisensi musik untuk acara sudah diurus, lalu meminta lagu populer yang diputar di panggung dipakai sebagai musik aftermovie. Tanggapanmu?",
        options: [
          "Menjelaskan bahwa pemakaian di video butuh izin tersendiri atau musik dari pustaka berlisensi",
          "Langsung memakainya karena lisensinya sudah ada",
          "Memakai lagu itu tetapi dipercepat supaya tidak terdeteksi",
          "Menolak membuat aftermovie",
        ],
        correct_index: 0,
        explanation: "Lisensi pertunjukan di acara tidak mencakup penempelan musik ke video. Video memerlukan izin sendiri atau musik yang lisensinya membolehkan pemakaian itu.",
      },
      {
        stem: "Sponsor ingin memakai foto close-up seorang pelari sebagai wajah iklan produknya. Pelari itu peserta umum. Apa yang harus ada lebih dulu?",
        options: [
          "Persetujuan dari fotografer saja",
          "Tanda di pintu masuk bahwa seluruh rangkaian acara didokumentasikan panitia",
          "Jumlah tanda suka yang tinggi pada foto itu",
          "Persetujuan tertulis dari pelari tersebut untuk pemakaian iklan",
        ],
        correct_index: 3,
        explanation: "Pemberitahuan dokumentasi umum tidak cukup untuk pemakaian komersial yang menonjolkan wajah seseorang. Persetujuan tertulis dari orangnya diperlukan.",
      },
      {
        stem: "Kamu fotografer lepas di sebuah wedding dan ingin mengunggah foto terbaik ke portofolio pribadimu. Apa yang kamu periksa dulu?",
        options: [
          "Apakah foto itu sudah disunting",
          "Ketentuan hak pakai di kontrak, dengan bertanya ke project manager",
          "Apakah akunmu berstatus publik",
          "Apakah pengantin mengikuti akunmu",
        ],
        correct_index: 1,
        explanation: "Boleh tidaknya hasil dokumentasi dipakai sebagai portofolio diatur di kontrak. Tanpa kepastian itu, anggap izinnya belum ada.",
      },
      {
        stem: "Foto suasana meja registrasi siap diunggah. Di latar tampak layar laptop berisi nama dan nomor telepon peserta. Tindakan yang tepat?",
        options: [
          "Mengunggahnya karena layarnya kecil",
          "Mengunggahnya dulu, lalu menghapus unggahan itu bila ada peserta yang menyampaikan protes",
          "Memilih foto lain atau memburamkan layar itu sebelum mengunggah",
          "Menandai peserta yang namanya terlihat",
        ],
        correct_index: 2,
        explanation: "Nomor telepon dan daftar nama adalah data pribadi yang tidak boleh tampak di konten. Latar foto diperiksa sebelum tayang.",
      },
    ],
  },
  {
    slug: "kre-manajemen-berkas",
    title: "Manajemen berkas: penamaan, backup, dan serah terima ke klien",
    curriculum_ref: "Kreatif dan konten 11",
    phase_id: 4, week_from: 11, week_to: 11, sort_order: 11,
    summary: "Modul ini melatih cara menyusun folder proyek, menamai berkas secara konsisten, membuat cadangan yang aman, dan menyerahkan hasil ke klien dengan rapi. Berkas yang tertata membuat pekerjaan bisa dilanjutkan orang lain dan mencegah kehilangan dokumentasi yang tidak bisa diulang.",
    units: [unit("SITXMGT006"), unit("SITXCCS015")],
    university: [],
    sections: [
      {
        title: "Struktur folder proyek",
        body: [
          "Setiap event mendapat satu folder induk dengan susunan yang sama dari proyek ke proyek. Susunan yang lazim memisahkan brief dan dokumen acuan, aset masuk dari klien dan sponsor, berkas kerja desain, berkas final siap pakai, foto mentah, foto pilihan, rekaman video mentah, proyek penyuntingan, hasil ekspor, serta laporan. Beri nomor di depan nama folder supaya urutannya tetap. Susunan yang seragam membuat siapa pun di tim tahu harus mencari di mana tanpa bertanya kepada pembuatnya.",
          "Pisahkan dengan tegas berkas kerja dari berkas final. Berkas kerja adalah dokumen aplikasi desain yang masih bisa diubah. Berkas final adalah hasil ekspor yang sudah disetujui dan boleh dipakai. Kesalahan klasik terjadi ketika vendor percetakan mengambil berkas dari folder yang salah dan mencetak versi sebelum revisi. Simpan hanya satu versi yang berlaku di folder final, dan pindahkan versi lama ke subfolder arsip. Folder aset masuk dibiarkan seperti aslinya supaya kamu selalu bisa kembali ke bahan dari klien.",
        ],
      },
      {
        title: "Aturan penamaan berkas",
        body: [
          "Nama berkas yang baik menjelaskan isinya tanpa perlu dibuka. Susun dari unsur yang umum ke yang khusus: tanggal, nama event, jenis materi, keterangan, lalu versi. Tulis tanggal dengan urutan tahun, bulan, hari, misalnya 2026-03-14, supaya berkas otomatis terurut menurut waktu. Ganti spasi dengan garis bawah atau tanda hubung dan hindari karakter khusus, karena sebagian sistem dan layanan unggah bermasalah dengan karakter tersebut. Pakai singkatan yang disepakati tim dan catat artinya.",
          "Untuk versi, pakai nomor berurutan dengan angka nol di depan, seperti v01, v02, v03. Hindari kata 'final', 'fix', atau 'revisi baru' karena hampir selalu disusul 'final2' dan 'final_beneran'. Contoh nama yang jelas: 2026-03-14_funrun-malang_spanduk-gerbang_3x1m_v03.pdf. Untuk foto dan video, ganti nama bawaan kamera secara massal dengan pola serupa, lalu tambahkan nomor urut dan inisial fotografer. Tulis aturan penamaan ini di satu dokumen pendek di folder induk supaya seluruh tim memakainya dengan cara yang sama.",
        ],
      },
      {
        title: "Cadangan yang benar-benar aman",
        body: [
          "Foto dan video event tidak bisa diambil ulang, jadi satu salinan tidak pernah cukup. Patokan yang banyak dipakai adalah menyimpan tiga salinan di dua jenis media berbeda, dengan satu salinan berada di lokasi lain. Dalam praktik, itu bisa berarti komputer kerja, hard disk eksternal, dan penyimpanan awan atau penyimpanan jaringan kantor. Tanyakan ke koordinator tempat penyimpanan resmi yang dipakai tim, karena cadangan di perangkat pribadi yang tidak diketahui orang lain sulit dilacak saat dibutuhkan.",
          "Urutan kerja setelah acara juga menentukan. Salin isi kartu memori ke dua tempat, buka beberapa berkas dari tiap salinan untuk memastikan bisa dibaca, baru kemudian kartu boleh diformat. Pada event panjang, penyalinan dilakukan di sela acara. Jangan memindahkan berkas dengan perintah potong, pakai salin lalu periksa. Simpan hard disk cadangan terpisah dari tas kamera. Tas yang hilang atau basah seharusnya tidak menghabiskan kamera sekaligus seluruh salinan hasil kerjamu.",
        ],
      },
      {
        title: "Seleksi, penyuntingan, dan ekspor",
        body: [
          "Rekaman mentah jarang diserahkan seluruhnya. Lakukan seleksi lebih dulu: buang foto goyang, mata terpejam, dan bidikan ganda, lalu tandai pilihan terbaik. Kelompokkan hasilnya menurut sesi atau lokasi, misalnya registrasi, pembukaan, lomba, penyerahan hadiah, dan booth sponsor. Pengelompokan ini memudahkan klien mencari foto tertentu dan memudahkan kamu menyiapkan bukti tayang untuk tiap sponsor. Berkas mentah tetap disimpan utuh di foldernya sendiri dan tidak ditimpa hasil suntingan.",
          "Ekspor dibuat sesuai pemakaian. Versi resolusi penuh dipakai untuk cetak dan arsip. Versi yang lebih kecil dipakai untuk media sosial, situs web, dan dikirim lewat pesan. Menyediakan dua versi sejak awal mencegah klien mengunggah berkas raksasa atau mencetak dari berkas kecil. Untuk video, simpan hasil ekspor utama, versi tegak bila ada, berkas teks terjemahan atau subtitle, serta daftar musik berikut lisensinya. Catat pengaturan ekspor yang dipakai supaya revisi berikutnya menghasilkan berkas yang seragam.",
        ],
      },
      {
        title: "Serah terima ke klien",
        body: [
          "Serah terima adalah bagian dari layanan, dan cara melakukannya memengaruhi kesan klien terhadap seluruh pekerjaan. Kirim satu tautan ke folder yang sudah tertata, disertai daftar isi singkat: jumlah foto, daftar video dan durasinya, berkas desain yang termasuk dalam kesepakatan, dan catatan hak pakai seperti lisensi musik atau huruf. Sebutkan sampai kapan tautan aktif dan berapa lama tim menyimpan arsipnya, sesuai yang disepakati di kontrak. Minta klien membalas untuk mengonfirmasi bahwa berkas sudah diterima dan bisa dibuka.",
          "Atur hak akses tautan dengan sadar. Tautan yang bisa dibuka siapa saja praktis untuk galeri foto umum, tetapi tidak cocok untuk folder berisi daftar peserta, foto anak, atau dokumen internal. Bagikan folder semacam itu hanya kepada alamat email tertentu. Serah terima di dalam tim sama perlunya. Ketika proyek selesai atau kamu berpindah tugas, tulis catatan pendek tentang letak berkas, hal yang belum selesai, dan akun atau kata sandi yang dipakai, lalu serahkan kepada koordinator.",
        ],
      },
      {
        title: "Contoh kasus: satu hard disk untuk semuanya",
        body: [
          "Seorang videografer menyimpan seluruh rekaman wedding di satu hard disk eksternal dan langsung memformat kartu memori untuk pekerjaan esok harinya. Dua minggu kemudian hard disk itu jatuh dari meja dan tidak terbaca. Sebagian rekaman bisa dipulihkan jasa pemulihan data dengan biaya besar, tetapi rekaman akad hilang. Momen itu tidak bisa diulang, dan klien menerima video yang tidak lengkap disertai permintaan maaf dan pengembalian sebagian biaya.",
          "Kejadian tersebut menunjukkan mengapa urutan salin, periksa, lalu format perlu dipegang tanpa pengecualian, termasuk saat lelah sepulang acara. Sediakan kartu memori yang cukup supaya kamu tidak terpaksa memformat sebelum cadangan kedua selesai. Tandai kartu yang sudah terisi, misalnya dengan membalik posisinya di dompet kartu. Masukkan pembuatan cadangan ke daftar tugas penutupan acara lengkap dengan nama penanggung jawabnya, sehingga ada orang yang memastikan langkah itu selesai sebelum semua pulang.",
        ],
      },
    ],
    points: [
      "Setiap event memakai susunan folder yang sama, dengan pemisahan tegas antara aset masuk, berkas kerja, dan berkas final.",
      "Nama berkas disusun dari tanggal berformat tahun, bulan, hari, lalu nama event, jenis materi, dan nomor versi.",
      "Nomor versi berurutan seperti v01 dan v02 menggantikan kata 'final' yang membingungkan.",
      "Dokumentasi disimpan dalam tiga salinan di dua jenis media, dengan satu salinan di lokasi lain.",
      "Kartu memori baru diformat setelah isinya disalin ke dua tempat dan salinannya diperiksa bisa dibuka.",
      "Serah terima ke klien berupa satu tautan tertata dengan daftar isi, masa aktif, catatan hak pakai, dan konfirmasi penerimaan.",
      "Folder yang memuat data pribadi dibagikan hanya kepada alamat email tertentu.",
    ],
    evidence_brief: "Rapikan folder satu proyek event (boleh proyek latihan) mengikuti susunan baku tim dan ganti nama minimal 20 berkas sesuai aturan penamaan. Tulis dokumen aturan penamaan setengah halaman, lalu buat draf pesan serah terima ke klien berisi tautan, daftar isi, dan masa aktif tautan.",
    sources: [SRC.fileNaming, SRC.nswDocs, SRC.contract],
    questions: [
      {
        stem: "Mana nama berkas yang paling memudahkan tim dan percetakan?",
        options: [
          "spanduk final fix banget.pdf",
          "2026-03-14_funrun-malang_spanduk-gerbang_3x1m_v03.pdf",
          "Untitled-3 (revisi klien).pdf",
          "SPANDUK!!! BARU.pdf",
        ],
        correct_index: 1,
        explanation: "Nama itu memuat tanggal yang terurut otomatis, nama event, jenis materi, ukuran, dan nomor versi, tanpa spasi atau karakter khusus.",
      },
      {
        stem: "Pukul 23.00 sepulang event, kamu butuh kartu memori kosong untuk pemotretan besok pagi. Urutan yang benar?",
        options: [
          "Memformat kartu sekarang dan menyalin besok dari kamera",
          "Menyalin ke satu hard disk eksternal yang masih baru, lalu langsung memformat kartu supaya besok tinggal berangkat",
          "Memotong berkas dari kartu ke laptop supaya cepat",
          "Menyalin ke dua tempat, membuka beberapa berkas dari tiap salinan, lalu memformat kartu",
        ],
        correct_index: 3,
        explanation: "Kartu baru aman diformat setelah ada dua salinan yang terbukti bisa dibaca. Satu salinan saja masih bisa hilang bersama rusaknya satu perangkat.",
      },
      {
        stem: "Percetakan mencetak versi backdrop sebelum revisi karena mengambil berkas dari folder bersama. Pengaturan apa yang mencegah hal ini?",
        options: [
          "Folder final hanya berisi satu versi yang berlaku, dan versi lama dipindah ke arsip",
          "Semua versi disimpan berdampingan supaya lengkap",
          "Berkas dikirim lewat pesan singkat tanpa nama",
          "Percetakan diberi akses ke folder berkas kerja supaya bisa mengambil sendiri versi yang menurut mereka paling baru",
        ],
        correct_index: 0,
        explanation: "Bila folder final hanya memuat versi yang berlaku, pihak luar tidak punya kesempatan mengambil versi yang salah.",
      },
      {
        stem: "Kamu menyerahkan dokumentasi fun run ke klien, termasuk folder berisi daftar nama peserta dan nomor teleponnya. Pengaturan tautan yang tepat?",
        options: [
          "Satu tautan terbuka untuk semua folder supaya praktis",
          "Mengunggah semuanya ke grup pesan panitia",
          "Galeri foto boleh bertautan terbuka, sedangkan folder data peserta dibagikan hanya ke alamat email tertentu",
          "Mengirim daftar peserta sebagai lampiran ke semua sponsor",
        ],
        correct_index: 2,
        explanation: "Data pribadi peserta dibatasi aksesnya. Tautan terbuka hanya cocok untuk isi yang memang boleh dilihat umum.",
      },
      {
        stem: "Pesan serah terima ke klien sudah memuat tautan folder. Apa lagi yang perlu ada supaya serah terima tuntas?",
        options: [
          "Daftar semua kamera yang dipakai",
          "Cerita panjang tentang kendala di lapangan",
          "Permintaan agar klien menghapus semua berkas dari perangkatnya setelah seminggu demi menghemat ruang penyimpanan",
          "Daftar isi, masa aktif tautan, catatan hak pakai, dan permintaan konfirmasi penerimaan",
        ],
        correct_index: 3,
        explanation: "Daftar isi dan catatan hak pakai menjelaskan apa yang diterima klien, dan konfirmasi tertulis menjadi bukti bahwa berkas sudah sampai dan bisa dibuka.",
      },
    ],
  },
  {
    slug: "kre-laporan-konten",
    title: "Laporan konten dan evaluasi: metrik dan pembelajaran",
    curriculum_ref: "Kreatif dan konten 12",
    phase_id: 4, week_from: 12, week_to: 12, sort_order: 12,
    summary: "Kamu belajar mengumpulkan data kinerja konten, membacanya dengan jujur terhadap tujuan event, dan menuliskannya dalam laporan yang berguna bagi klien, sponsor, dan tim. Evaluasi yang tertulis membuat event berikutnya berangkat dari pengalaman yang tercatat.",
    units: [unit("SITXMPR012"), unit("BSBWRT411")],
    university: [],
    sections: [
      {
        title: "Untuk apa laporan konten dibuat",
        body: [
          "Laporan konten menjawab pertanyaan sederhana: apakah pekerjaan kreatif membantu event mencapai tujuannya. Pembacanya ada beberapa. Klien ingin tahu hasil dari biaya promosi. Sponsor ingin bukti bahwa mereknya tampil dan dilihat orang. Tim sendiri membutuhkan catatan tentang apa yang berhasil supaya bisa diulang. Karena pembacanya berbeda, isi laporan perlu disusun supaya tiap pihak cepat menemukan bagiannya, misalnya dengan ringkasan di depan dan bagian khusus untuk sponsor.",
          "Laporan yang berguna berangkat dari tujuan yang ditulis di brief dan kalender konten. Kalau tujuannya 1.000 pendaftar sebelum early bird ditutup, angka pertama yang dilaporkan adalah jumlah pendaftar pada tanggal itu, baru kemudian angka media sosial yang menjelaskan jalannya. Tanpa tujuan, laporan hanya menjadi kumpulan angka yang sulit dinilai baik buruknya. Itu sebabnya tujuan dan cara mengukurnya disepakati sebelum kampanye dimulai.",
        ],
      },
      {
        title: "Mengenal metrik yang umum",
        body: [
          "Beberapa istilah muncul di hampir semua platform. Jangkauan adalah perkiraan jumlah akun berbeda yang melihat konten. Impresi atau tayangan adalah jumlah kali konten ditampilkan, sehingga satu orang bisa terhitung beberapa kali. Interaksi mencakup tanda suka, komentar, simpan, dan bagikan. Klik tautan menunjukkan orang yang berpindah ke halaman pendaftaran. Untuk video ada jumlah tayangan dan lama orang menonton. Pertumbuhan pengikut memperlihatkan bertambahnya audiens selama kampanye.",
          "Cara tiap platform mendefinisikan dan menghitung metrik berbeda dan bisa berubah. Tayangan video di satu aplikasi belum tentu setara dengan di aplikasi lain. Baca penjelasan resmi di halaman bantuan platform sebelum membandingkan angka, dan tulis definisi yang kamu pakai di catatan kaki laporan. Angka mentah juga perlu diberi pembanding. Rasio interaksi terhadap jangkauan, misalnya, lebih adil untuk membandingkan dua unggahan daripada jumlah tanda suka saja, karena unggahan yang dilihat lebih banyak orang wajar mendapat lebih banyak tanda suka.",
        ],
      },
      {
        title: "Mengumpulkan data dengan rapi",
        body: [
          "Data dikumpulkan sepanjang kampanye. Sebagian platform hanya menyimpan data insight untuk jangka waktu tertentu, dan story hilang dari tampilan setelah sehari. Tetapkan jadwal pencatatan, misalnya tiap Senin pagi, dan catat angka tiap unggahan dalam spreadsheet yang sama dengan kalender konten. Ambil angka pada jarak waktu yang seragam setelah tayang supaya perbandingan antarunggahan adil. Simpan tangkapan layar insight sebagai bukti, terutama untuk unggahan yang menampilkan sponsor.",
          "Media sosial hanya sebagian dari cerita. Mintalah data pendaftaran harian dari tim registrasi untuk melihat apakah lonjakan pendaftar bertepatan dengan unggahan tertentu. Pakai tautan terlacak, yaitu tautan dengan penanda sumber yang berbeda untuk tiap kanal, supaya halaman pendaftaran bisa memperlihatkan pengunjung datang dari mana. Tambahkan satu pertanyaan 'tahu acara ini dari mana' di formulir pendaftaran. Kumpulkan juga data kualitatif: pertanyaan yang paling sering masuk, komentar yang menggambarkan kesan peserta, dan konten buatan peserta.",
        ],
      },
      {
        title: "Membaca angka dengan jujur",
        body: [
          "Angka baru bermakna setelah dibandingkan. Bandingkan hasil dengan tujuan, dengan event serupa sebelumnya, dan antarunggahan dalam kampanye yang sama. Cari polanya. Mungkin video pendek berisi rute menghasilkan klik pendaftaran paling banyak, sedangkan poster sponsor hampir tidak disentuh. Mungkin unggahan pengingat batas waktu selalu diikuti kenaikan pendaftar. Pola seperti ini lebih berguna daripada satu angka total, karena langsung memberi arah untuk kampanye berikutnya.",
          "Berhati-hatilah menarik kesimpulan sebab akibat. Kenaikan pendaftar pada hari tertentu bisa berasal dari unggahanmu, dari pesan berantai komunitas, atau dari tanggal gajian. Tulis apa yang terlihat di data dan sebutkan kemungkinan penjelasan lain. Laporkan juga yang kurang berhasil. Klien lebih percaya pada laporan yang mengakui bahwa satu seri konten sepi lalu menjelaskan dugaannya, dibanding laporan yang hanya memajang angka terbesar. Jangan mengganti metrik di akhir supaya hasil tampak bagus.",
        ],
      },
      {
        title: "Menyusun laporan dan rekomendasi",
        body: [
          "Buka laporan dengan ringkasan satu halaman: tujuan, hasil terhadap tujuan, tiga sampai lima temuan, dan rekomendasi. Banyak pembaca berhenti di halaman itu. Halaman berikutnya memuat rinciannya, yaitu kinerja tiap kanal, unggahan dengan hasil terbaik dan terlemah berikut dugaan penyebabnya, grafik pendaftaran harian yang ditandai tanggal unggahan penting, dan contoh komentar peserta. Untuk sponsor, siapkan bagian tersendiri berisi daftar konten yang menampilkan mereknya, angka tiap konten, dan foto kehadiran merek di venue.",
          "Rekomendasi ditulis sebagai tindakan yang bisa dijalankan. Kalimat 'tingkatkan interaksi' tidak membantu siapa pun. Bandingkan dengan 'mulai kampanye dua minggu lebih awal karena separuh pendaftar masuk pada minggu terakhir' atau 'buat video rute sejak awal karena menjadi sumber klik terbanyak'. Lampirkan tautan ke folder dokumentasi dan arsip konten. Sepakati dengan project manager tenggat laporan, yang lazimnya satu sampai dua minggu setelah acara ketika data sudah stabil dan ingatan tim masih segar.",
        ],
      },
      {
        title: "Debrief tim dan contoh kasus",
        body: [
          "Selain laporan untuk klien, tim kreatif perlu debrief internal. Bahas apa yang berjalan baik, apa yang tersendat, dan apa yang akan diubah, dari sisi proses dan dari sisi hasil. Contoh pertanyaannya: apakah brief cukup jelas, apakah persetujuan klien tepat waktu, apakah shot list terpenuhi, apakah ada kesalahan tayang. Catat hasilnya sebagai daftar perbaikan dengan nama penanggung jawab, lalu simpan di folder proyek dan buka lagi saat memulai event serupa.",
          "Sebuah tim pernah melaporkan kampanye pameran dengan bangga karena jangkauannya ratusan ribu akun. Klien bertanya balik mengapa pengunjung hari kerja tetap sepi, padahal itu tujuan utama di brief. Setelah ditelusuri, hampir semua konten menonjolkan acara akhir pekan dan sebagian besar jangkauan datang dari luar kota. Sejak itu tim tersebut menulis tujuan event di baris pertama kalender konten dan memeriksa tiap minggu apakah kontennya masih mengarah ke sana. Pemeriksaan mingguan itu hanya memakan beberapa menit dalam rapat tim.",
        ],
      },
    ],
    points: [
      "Laporan konten dimulai dari tujuan event di brief, lalu memperlihatkan hasil terhadap tujuan itu sebelum angka lainnya.",
      "Jangkauan menghitung akun berbeda yang melihat konten, sedangkan impresi menghitung jumlah kali konten ditampilkan.",
      "Definisi metrik berbeda antarplatform dan bisa berubah, sehingga definisi yang dipakai perlu dicek dan dicatat di laporan.",
      "Data dicatat berkala sepanjang kampanye dan dilengkapi data pendaftaran, tautan terlacak, serta catatan kualitatif.",
      "Kesimpulan sebab akibat ditulis hati-hati, dan konten yang kurang berhasil ikut dilaporkan beserta dugaan penyebabnya.",
      "Rekomendasi ditulis sebagai tindakan yang bisa dijalankan pada event berikutnya.",
      "Debrief internal menghasilkan daftar perbaikan dengan penanggung jawab yang disimpan di folder proyek.",
    ],
    evidence_brief: "Susun laporan konten dua halaman untuk satu event atau kampanye yang datanya bisa kamu akses: halaman pertama berisi tujuan, hasil terhadap tujuan, tiga temuan, dan tiga rekomendasi yang bisa dijalankan, halaman kedua berisi tabel kinerja minimal delapan unggahan. Sertakan definisi tiap metrik yang kamu pakai.",
    sources: [SRC.nswEval, SRC.mktOpenstax, SRC.mktDigital],
    questions: [
      {
        stem: "Brief wedding expo menyebut tujuan 200 calon pengantin mendaftar kunjungan. Angka apa yang ditaruh paling depan di laporan konten?",
        options: [
          "Jumlah tanda suka seluruh unggahan",
          "Jumlah pengikut baru akun penyelenggara selama kampanye berlangsung",
          "Jumlah tayangan video terpopuler",
          "Jumlah pendaftar kunjungan dibandingkan dengan target 200",
        ],
        correct_index: 3,
        explanation: "Laporan berangkat dari tujuan di brief. Angka media sosial lain dipakai untuk menjelaskan bagaimana hasil itu tercapai atau tidak tercapai.",
      },
      {
        stem: "Unggahan A mendapat 400 tanda suka dari jangkauan 20.000 akun. Unggahan B mendapat 250 tanda suka dari jangkauan 5.000 akun. Kesimpulan yang lebih tepat?",
        options: [
          "Unggahan B lebih menarik bagi orang yang melihatnya karena rasio interaksinya lebih tinggi",
          "Unggahan A pasti lebih baik karena jumlah tanda sukanya lebih banyak, berapa pun jumlah akun yang melihatnya",
          "Keduanya sama saja",
          "Unggahan B gagal karena jangkauannya kecil",
        ],
        correct_index: 0,
        explanation: "Rasio interaksi terhadap jangkauan membandingkan unggahan secara adil. B mendapat 5 persen, sedangkan A hanya 2 persen.",
      },
      {
        stem: "Kamu ingin tahu kanal mana yang paling banyak mengantar orang ke halaman pendaftaran fun run. Cara yang paling bisa diandalkan?",
        options: [
          "Menebak dari jumlah komentar",
          "Memakai tautan terlacak yang berbeda untuk tiap kanal dan menambah pertanyaan sumber informasi di formulir",
          "Menghitung jumlah pengikut tiap kanal",
          "Bertanya kepada beberapa teman",
        ],
        correct_index: 1,
        explanation: "Tautan dengan penanda sumber memperlihatkan asal pengunjung halaman pendaftaran, dan pertanyaan di formulir melengkapinya dari sisi peserta.",
      },
      {
        stem: "Pendaftar naik tajam pada tanggal 25, sehari setelah video rute diunggah. Bagaimana menuliskannya di laporan?",
        options: [
          "Video rute terbukti menjadi satu-satunya penyebab kenaikan",
          "Kenaikan itu tidak perlu disebut sama sekali karena penyebabnya tidak pasti dan bisa menimbulkan pertanyaan dari klien, sponsor, maupun tim",
          "Kenaikan bertepatan dengan video rute, dengan catatan kemungkinan lain seperti tanggal gajian atau pesan berantai komunitas",
          "Kenaikan disebabkan algoritma platform",
        ],
        correct_index: 2,
        explanation: "Data memperlihatkan kejadian yang berdekatan, belum tentu sebab akibat. Laporan yang jujur menulis apa yang terlihat dan menyebut penjelasan lain.",
      },
      {
        stem: "Mana rekomendasi yang paling berguna untuk event berikutnya?",
        options: [
          "Tingkatkan interaksi di semua kanal",
          "Buat konten yang lebih kreatif",
          "Mulai kampanye dua minggu lebih awal karena separuh pendaftar masuk pada minggu terakhir",
          "Perbanyak unggahan setiap hari",
        ],
        correct_index: 2,
        explanation: "Rekomendasi yang baik menyebut tindakan konkret beserta alasannya dari data, sehingga tim tahu apa yang harus dilakukan.",
      },
    ],
  },
];
