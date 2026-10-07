import { unit } from "./units.mjs";

export const ROLE = "marketing";
export const WEEKS = 12;

// Sumber: disalin dari resources.mjs (kind "university" diganti "guide"), ditambah enam sumber baru
// yang dibuka dan dicek tanggalnya pada 7 Okt 2026 (business.gov.au dan OpenStax Accounting Vol. 1).
const S = {
  "cmp": {
    "title": "Events Industry Council: CMP International Standards (Updated February 2025)",
    "url": "https://news.eventscouncil.org/wp-content/uploads/2025/01/CMP-International-Standards-2025.pdf",
    "kind": "framework",
    "description": "Body of knowledge resmi sertifikasi Certified Meeting Professional (PDF 13 halaman, gratis). Memetakan kompetensi manajer event ke domain A sampai L: perencanaan strategis, keberlanjutan dan dampak sosial, manajemen keuangan, manajemen pemangku kepentingan, desain event, manajemen lokasi, pemasaran dan komunikasi, integrasi teknologi, sampai proses evaluasi.",
    "publisher": "Events Industry Council (EIC)",
    "year": "2025 (edisi Februari 2025)",
    "accreditation": "asosiasi industri"
  },
  "pm2": {
    "title": "PM² Project Management Methodology Guide 3.1 (European Commission)",
    "url": "https://op.europa.eu/en/publication-detail/-/publication/97cc2f12-c648-11ee-95d9-01aa75ed71a1",
    "kind": "guide",
    "description": "Panduan metodologi manajemen proyek resmi Komisi Eropa (PDF gratis, CC BY 4.0, tersedia dalam beberapa bahasa): siklus hidup proyek dari initiating sampai closing, tata kelola dan peran, artefak seperti business case, project charter dan project work plan, serta pemantauan dan pengendalian.",
    "publisher": "European Commission, Directorate-General for Digital Services (Publications Office of the European Union)",
    "year": "2023 (edisi 3.1; dimuat di Publications Office Februari 2024)",
    "accreditation": "badan pemerintah"
  },
  "selling": {
    "title": "OpenStax Principles of Marketing, 15.1 Personal Selling and Its Role in the Promotion Mix",
    "url": "https://openstax.org/books/principles-marketing/pages/15-1-personal-selling-and-its-role-in-the-promotion-mix",
    "kind": "textbook",
    "description": "Bab buku teks gratis tentang personal selling dan relationship selling; bagian 15.3 di bab yang sama menguraikan tahap proses penjualan dari prospecting, pendekatan, presentasi, menangani keberatan, closing, sampai follow-up.",
    "publisher": "OpenStax (Rice University)",
    "year": "2026 (revisi web 18 Agustus 2026 per metadata buku OpenStax; terbit 2023)",
    "accreditation": "universitas terakreditasi"
  },
  "customers": {
    "title": "Understanding your customers (OpenLearn, The Open University)",
    "url": "https://www.open.edu/openlearn/money-business/understanding-your-customers/content-section-0",
    "kind": "course",
    "description": "Kursus gratis 8 jam (Level 2) tentang perbedaan pemasaran konsumen dan B2B serta proses keputusan pembelian organisasi, berguna untuk memahami klien korporat.",
    "publisher": "The Open University (OpenLearn)",
    "year": "2020 (terbit dan diperbarui 06/11/2020)",
    "accreditation": "universitas terakreditasi"
  },
  "mktbook": {
    "title": "OpenStax Principles of Marketing",
    "url": "https://openstax.org/books/principles-marketing/pages/1-1-marketing-and-the-marketing-process",
    "kind": "textbook",
    "description": "Buku teks pemasaran gratis yang bisa dibaca per bab, termasuk bab 13 komunikasi pemasaran terpadu, bab 14 iklan dan PR, dan bab 16 direct, online, social media, dan mobile marketing.",
    "publisher": "OpenStax (Rice University)",
    "year": "2026 (revisi web 18 Agustus 2026 per metadata buku OpenStax; terbit 2023)",
    "accreditation": "universitas terakreditasi"
  },
  "nswBegin": {
    "title": "NSW Government Event Starter Guide: Before you begin organising public and outdoor events",
    "url": "https://www.nsw.gov.au/departments-and-agencies/premiers-department/community-engagement/event-starter-guide/before-you-begin",
    "kind": "guide",
    "description": "Daftar pertanyaan kunci sebelum konsep event diputuskan: tujuan dan sasaran event, lokasi dan biaya sewanya, target audiens, komunikasi, izin dan lisensi, rencana yang dibutuhkan, sumber daya, total biaya, kompetisi dengan event lain, serta return on investment dan dampak ekonomi. Membantu menguji apakah ide event layak dijalankan.",
    "publisher": "NSW Government, Premier's Department (Australia)",
    "year": "2024 (metadata halaman dateModified 29/01/2024)",
    "accreditation": "badan pemerintah"
  },
  "exeterPlan": {
    "title": "University of Exeter Event Toolkit: Planning an event",
    "url": "https://www.exeter.ac.uk/departments/communication/communications/events/toolkit/planning-event/",
    "kind": "guide",
    "description": "Toolkit universitas berisi tahapan perencanaan event dari tujuan, anggaran, timeline sampai checklist, template agenda dan formulir pembicara, serta panduan aksesibilitas.",
    "publisher": "University of Exeter, Marketing, Student Recruitment and Communications",
    "year": "2026 (header HTTP Last-Modified 22 Jul 2026)",
    "accreditation": "universitas terakreditasi"
  },
  "exeterBudget": {
    "title": "University of Exeter Event Toolkit: Budget and costing events",
    "url": "https://www.exeter.ac.uk/departments/communication/communications/events/toolkit/budget-costing/",
    "kind": "guide",
    "description": "Cara menyusun anggaran dan menghitung biaya event, termasuk template anggaran untuk konferensi dan workshop, pengajuan dana, dan pengendalian pengeluaran lewat purchase order.",
    "publisher": "University of Exeter, Marketing, Student Recruitment and Communications",
    "year": "2024 (header HTTP Last-Modified 15 Jul 2024)",
    "accreditation": "universitas terakreditasi"
  },
  "budgets": {
    "title": "OpenStax Principles of Accounting Vol. 2, 7.1 Describe How and Why Managers Use Budgets",
    "url": "https://openstax.org/books/principles-managerial-accounting/pages/7-1-describe-how-and-why-managers-use-budgets",
    "kind": "textbook",
    "description": "Awal bab budgeting buku teks gratis: fungsi anggaran, pendekatan top-down, bottom-up dan zero-based, anggaran statis dan fleksibel, serta master budget.",
    "publisher": "OpenStax (Rice University)",
    "year": "2024 (revisi web 29 Juli 2024 per metadata buku OpenStax; terbit 2019)",
    "accreditation": "universitas terakreditasi"
  },
  "brightonBudget": {
    "title": "Brighton Council (Tasmania): Event Management Kit, bagian Budget dan checklist Budget & Funding",
    "url": "https://www.brighton.tas.gov.au/wp-content/uploads/2025/07/FINAL-Event-Management-Kit-8-July-25.pdf",
    "kind": "guide",
    "description": "Bagian Budget kit pemerintah daerah Australia ini menekankan menyusun anggaran sejak awal, memasukkan semua pos biaya, akurasi estimasi, dan target tetap 'in the black' saat event selesai; checklist Budget & Funding di akhir kit mencakup menyiapkan anggaran, memantau pengeluaran, dan memfinalkan anggaran.",
    "publisher": "Brighton Council (pemerintah daerah, Tasmania, Australia)",
    "year": "2025 (edisi 8 Juli 2025; metadata PDF 15 Jul 2025)",
    "accreditation": "badan pemerintah"
  },
  "contractLaw": {
    "title": "OpenStax Business Law I Essentials, bab 7: Contract Law",
    "url": "https://openstax.org/books/business-law-i-essentials/pages/7-introduction",
    "kind": "textbook",
    "description": "Unsur kontrak yang sah (kesepakatan, consideration, kapasitas, legalitas), pelanggaran dan pemulihannya, dasar untuk memahami kontrak klien dan vendor.",
    "publisher": "OpenStax (Rice University)",
    "year": "2026 (revisi web 21 Mei 2026 per metadata buku OpenStax; terbit 2019)",
    "accreditation": "universitas terakreditasi"
  },
  "prepContract": {
    "title": "business.gov.au: Prepare a contract",
    "url": "https://business.gov.au/people/contractors/prepare-a-contract",
    "kind": "guide",
    "description": "Panduan Pemerintah Australia tentang 14 unsur yang perlu ada dalam kontrak kerja sama: pihak, lingkup pekerjaan, pembayaran, kekayaan intelektual, kerahasiaan, asuransi, subkontrak, penyelesaian sengketa, variasi, dan pengakhiran, dengan contoh dan saran bahasa sederhana. URL lama /legal/contracts-and-tenders/prepare-a-contract kini dialihkan ke halaman ini.",
    "publisher": "Pemerintah Australia (business.gov.au)",
    "year": "2025 (metadata halaman dcterms.date 01 August 2025)",
    "accreditation": "badan pemerintah"
  },
  "sydneyHire": {
    "title": "City of Sydney: Venue Hire Agreement (community venues, not staffed)",
    "url": "https://www.cityofsydney.nsw.gov.au/-/media/corporate/files/places-and-spaces/community-centres/conditions-of-hire/booking-confirmation-and-special-conditions-venues-unstaffed.pdf?download=true",
    "kind": "guide",
    "description": "Contoh nyata kontrak sewa venue dari pemerintah kota: syarat pemesanan, deposit, kewajiban penyewa, hak inspeksi, dan kondisi khusus.",
    "publisher": "City of Sydney (pemerintah kota, Australia)",
    "year": "2021 (metadata PDF Maret 2021)",
    "accreditation": "badan pemerintah"
  },
  "nswSponsor": {
    "title": "NSW Government Event Starter Guide: Finding sponsors for your event",
    "url": "https://www.nsw.gov.au/departments-and-agencies/premiers-department/community-engagement/event-starter-guide/sponsorship",
    "kind": "guide",
    "description": "Panduan pemerintah negara bagian NSW tentang mencari sponsor event: riset calon sponsor yang selaras dengan nilai event, bertemu langsung, menyusun proposal yang disesuaikan dengan tujuan bisnis sponsor, paket sponsor bertingkat, perjanjian tertulis, dan menjaga hubungan sponsor.",
    "publisher": "NSW Government, Premier's Department (Australia)",
    "year": "2024 (metadata halaman dateModified 29/01/2024)",
    "accreditation": "badan pemerintah"
  },
  "nswEval": {
    "title": "NSW Government Event Starter Guide: Evaluating your event",
    "url": "https://www.nsw.gov.au/departments-and-agencies/premiers-department/community-engagement/event-starter-guide/evaluating-your-event",
    "kind": "guide",
    "description": "Cara mengevaluasi event terhadap tujuan dan anggaran: survei peserta selama atau sesudah event (termasuk pertanyaan demografi dan ingatan terhadap sponsor), rapat debrief dengan staf, relawan, otoritas dan layanan darurat, serta memakai hasilnya untuk laporan ke manajemen, komite dan sponsor dan untuk perencanaan event berikutnya.",
    "publisher": "NSW Government, Premier's Department (Australia)",
    "year": "2024 (metadata halaman dateModified 29/01/2024)",
    "accreditation": "badan pemerintah"
  },
  "howInvoice": {
    "title": "business.gov.au: How to invoice",
    "url": "https://business.gov.au/finance/payments-and-invoicing/how-to-invoice",
    "kind": "guide",
    "description": "Panduan Pemerintah Australia berisi delapan langkah menagih: jenis invoice, kapan menerbitkannya, isi yang wajib ada, cara mengirim, penyimpanan catatan, menangani invoice yang belum dibayar, dan memperbaiki invoice yang salah. Ketentuan pajaknya berlaku untuk Australia, jadi yang dipakai di sini adalah prinsip umumnya.",
    "publisher": "Pemerintah Australia (business.gov.au)",
    "year": "2025 (metadata halaman dcterms.date 17 December 2025)",
    "accreditation": "badan pemerintah"
  },
  "paymentTerms": {
    "title": "business.gov.au: Payment terms",
    "url": "https://business.gov.au/finance/payments-and-invoicing/payment-terms",
    "kind": "guide",
    "description": "Penjelasan Pemerintah Australia tentang apa itu syarat pembayaran dan mengapa perlu ditetapkan, syarat kredit untuk pelanggan, serta penanganan pembayaran terlambat dan utang pelanggan.",
    "publisher": "Pemerintah Australia (business.gov.au)",
    "year": "2025 (metadata halaman dcterms.date 18 December 2025)",
    "accreditation": "badan pemerintah"
  },
  "unpaid": {
    "title": "business.gov.au: What to do when you haven't been paid",
    "url": "https://business.gov.au/finance/financial-trouble/what-to-do-when-you-havent-been-paid",
    "kind": "guide",
    "description": "Langkah bertahap menagih pembayaran yang belum diterima: meninjau isi kontrak, mengirim pengingat, surat teguran, penyelesaian sengketa, sampai cara melindungi usaha dari piutang macet berikutnya. Jalur hukumnya khusus Australia.",
    "publisher": "Pemerintah Australia (business.gov.au)",
    "year": "2026 (metadata halaman dcterms.date 21 January 2026)",
    "accreditation": "badan pemerintah"
  },
  "recordKeeping": {
    "title": "business.gov.au: Record keeping",
    "url": "https://business.gov.au/finance/payments-and-invoicing/record-keeping",
    "kind": "guide",
    "description": "Panduan Pemerintah Australia tentang manfaat pencatatan, catatan usaha yang perlu disimpan, cara menyimpannya, dan memilih sistem pembukuan. Jangka waktu simpan yang disebut berlaku untuk Australia.",
    "publisher": "Pemerintah Australia (business.gov.au)",
    "year": "2024 (metadata halaman dcterms.date 07 November 2024)",
    "accreditation": "badan pemerintah"
  },
  "pettyCash": {
    "title": "OpenStax Principles of Accounting Vol. 1, 8.4 Define the Purpose and Use of a Petty Cash Fund, and Prepare Petty Cash Journal Entries",
    "url": "https://openstax.org/books/principles-financial-accounting/pages/8-4-define-the-purpose-and-use-of-a-petty-cash-fund-and-prepare-petty-cash-journal-entries",
    "kind": "textbook",
    "description": "Bagian buku teks gratis tentang tujuan dana kas kecil, cara membentuknya, pencatatan pengeluaran dengan bukti, pengisian kembali, dan perlakuan selisih kas.",
    "publisher": "OpenStax (Rice University)",
    "year": "2026 (revisi web 14 September 2026 per metadata buku OpenStax; terbit 2019)",
    "accreditation": "universitas terakreditasi"
  },
  "bankRec": {
    "title": "OpenStax Principles of Accounting Vol. 1, 8.6 Define the Purpose of a Bank Reconciliation, and Prepare a Bank Reconciliation and Its Associated Journal Entries",
    "url": "https://openstax.org/books/principles-financial-accounting/pages/8-6-define-the-purpose-of-a-bank-reconciliation-and-prepare-a-bank-reconciliation-and-its-associated-journal-entries",
    "kind": "textbook",
    "description": "Bagian buku teks gratis tentang tujuan rekonsiliasi bank dan langkah mencocokkan catatan kas dengan rekening koran, termasuk contoh penyesuaian di sisi buku dan sisi bank.",
    "publisher": "OpenStax (Rice University)",
    "year": "2026 (revisi web 14 September 2026 per metadata buku OpenStax; terbit 2019)",
    "accreditation": "universitas terakreditasi"
  }
};

export const PHASES = [
  {
    id: 1, name: "Mengenal pekerjaan dan klien", week_from: 1, week_to: 3,
    rationale: "Sebelum menjual apa pun, kamu perlu tahu posisi marketing dan admin di dalam satu proyek event, siapa calon klien yang layak didekati, dan cara menggali kebutuhan mereka. Tiga minggu pertama dipakai untuk itu karena semua dokumen di minggu berikutnya (penawaran, kontrak, anggaran) bersumber dari brief yang kamu kumpulkan di sini.",
  },
  {
    id: 2, name: "Menjual dan mengikat kesepakatan", week_from: 4, week_to: 6,
    rationale: "Setelah kebutuhan klien jelas, pekerjaan berikutnya adalah mengubahnya menjadi penawaran berharga, kesepakatan tertulis, dan dukungan sponsor. Fase ini diletakkan sebelum materi keuangan karena angka di kontrak dan paket sponsor menjadi sisi pendapatan dari anggaran yang kamu susun di fase tiga.",
  },
  {
    id: 3, name: "Mengelola uang event", week_from: 7, week_to: 10,
    rationale: "Begitu kontrak ditandatangani, uang mulai masuk dan keluar. Empat minggu ini mengikuti jalannya uang itu secara berurutan: anggaran disusun, tagihan dikirim, kas dicatat, lalu vendor dipesan dan dibayar. Urutannya sama dengan yang kamu alami di proyek nyata.",
  },
  {
    id: 4, name: "Menjaga hubungan dan menutup proyek", week_from: 11, week_to: 12,
    rationale: "Proyek yang rapi di atas kertas masih bisa meninggalkan kesan buruk kalau klien merasa tidak diurus, dan pekerjaan belum selesai sebelum laporan akhirnya diserahkan. Fase penutup membahas layanan selama proyek, pencatatan hubungan, dan laporan akhir yang memakai semua catatan dari fase sebelumnya.",
  },
];

export const TOPICS = [
  {
    slug: "mkt-peran",
    title: "Peran marketing dan admin dalam siklus event",
    curriculum_ref: "Marketing dan admin 1",
    phase_id: 1, week_from: 1, week_to: 1, sort_order: 1,
    summary: "Modul ini memetakan pekerjaan marketing dan admin dari calon klien pertama kali dihubungi sampai laporan akhir diserahkan. Dengan peta ini kamu tahu dokumen apa yang harus ada di tiap tahap dan kepada siapa pekerjaan diserahterimakan.",
    units: [unit("SITXMPR011"), unit("SITXMGT006")],
    university: [],
    sections: [
      {
        title: "Dua pekerjaan dalam satu meja",
        body: [
          "Di EO berukuran kecil sampai menengah, marketing dan admin sering dipegang orang yang sama atau dua orang yang duduk bersebelahan. Sisi marketing mencari klien dan sponsor, menggali kebutuhan mereka, lalu menawarkan jasa. Sisi admin memastikan semua yang sudah dijanjikan tercatat: kontrak, invoice, bukti bayar, pesanan ke vendor, dan laporan. Keduanya saling bergantung. Penawaran yang kamu kirim menentukan angka di invoice, dan catatan biaya proyek lama menentukan harga di penawaran berikutnya.",
          "Tim produksi dan tim acara bekerja berdasarkan apa yang kamu sepakati dengan klien. Kalau kamu menjanjikan panggung 6 x 8 meter tetapi yang tertulis di dokumen 4 x 6 meter, orang produksi akan membangun yang tertulis. Karena itu kebiasaan pertama yang perlu kamu bangun adalah menuliskan setiap kesepakatan, sekecil apa pun, lalu membagikannya ke orang yang akan mengerjakan.",
          "Dalam satu minggu biasa, pekerjaanmu berpindah-pindah di antara dua sisi itu. Senin kamu menindaklanjuti tiga prospek dan mengirim satu penawaran. Selasa kamu menerbitkan invoice termin untuk proyek yang acaranya dua minggu lagi. Rabu kamu mencocokkan nota belanja crew dengan buku kas, dan Kamis kamu menemani klien survei venue. Karena pekerjaannya beragam, daftar tugas harian yang dikelompokkan per proyek membantu kamu melihat apa yang tertunda sebelum klien atau vendor yang mengingatkan.",
        ],
      },
      {
        title: "Alur dari prospek sampai kontrak",
        body: [
          "Sebuah proyek biasanya dimulai dari prospek, yaitu orang atau lembaga yang mungkin butuh jasa EO. Prospek bisa datang sendiri lewat pesan WhatsApp dan Instagram, bisa juga hasil kamu cari. Langkah berikutnya adalah pertemuan untuk menggali kebutuhan, yang hasilnya kamu tuangkan menjadi brief. Dari brief, tim menyusun konsep dan hitungan biaya, lalu kamu mengirim penawaran atau proposal.",
          "Klien jarang langsung setuju. Biasanya ada satu sampai tiga putaran revisi soal harga, lingkup pekerjaan, atau tanggal. Setelah kedua pihak sepakat, kesepakatan itu dituangkan ke kontrak atau surat perjanjian kerja sama dan ditandatangani. Di titik ini pekerjaan menjual selesai dan pekerjaan mengelola dimulai. Kamu menerbitkan invoice uang muka, dan proyek baru dianggap berjalan setelah uang muka itu masuk ke rekening perusahaan.",
          "Urutan ini perlu dijaga. EO yang mulai memesan vendor sebelum ada kontrak dan uang muka menanggung sendiri risikonya kalau klien berubah pikiran.",
        ],
      },
      {
        title: "Alur dari persiapan sampai laporan",
        body: [
          "Selama persiapan, admin menyusun anggaran proyek (RAB), menerbitkan purchase order ke vendor, mencatat setiap pengeluaran, dan menagih termin sesuai jadwal di kontrak. Marketing tetap menjadi penghubung dengan klien: mengirim kabar kemajuan, menampung permintaan tambahan, dan memastikan setiap perubahan disetujui secara tertulis berikut biayanya.",
          "Pada hari acara, kamu biasanya memegang kas kecil, mendampingi klien dan sponsor, serta mengumpulkan nota dari crew. Setelah acara, masih ada pekerjaan yang sering diremehkan: menagih pelunasan, melunasi vendor, mencocokkan catatan kas dengan mutasi rekening, lalu menyusun laporan akhir. Laporan itu berisi realisasi anggaran, laporan untuk sponsor, dan catatan evaluasi. Proyek baru boleh disebut selesai kalau semua tagihan sudah lunas di kedua arah dan arsipnya tersimpan.",
        ],
      },
      {
        title: "Dokumen yang menandai tiap tahap",
        body: [
          "Cara mudah mengingat alur kerja adalah lewat dokumennya. Tahap prospek menghasilkan daftar prospek. Pertemuan pertama menghasilkan brief. Tahap menawarkan menghasilkan proposal atau surat penawaran. Kesepakatan menghasilkan kontrak. Tahap persiapan menghasilkan RAB, invoice, dan purchase order. Hari acara menghasilkan nota dan buku kas kecil. Penutupan menghasilkan laporan realisasi, laporan sponsor, dan notulen evaluasi.",
          "Simpan semua dokumen satu proyek dalam satu folder dengan nama berkas yang seragam, misalnya tanggal, nama klien, jenis dokumen, dan nomor versi. Kedengarannya sepele, tetapi enam bulan kemudian ketika klien yang sama memesan lagi atau bagian keuangan menanyakan satu nota, kamu bisa menemukannya dalam satu menit. Folder yang rapi juga membuat pekerjaanmu bisa dilanjutkan rekan lain kalau kamu sakit pada minggu acara.",
        ],
      },
      {
        title: "Serah terima ke tim lain",
        body: [
          "Titik rawan dalam alur ini ada di perpindahan pekerjaan dari satu orang ke orang lain. Setelah kontrak ditandatangani, adakan rapat serah terima singkat dengan pemimpin proyek dan tim produksi. Bacakan lingkup kerja butir demi butir, sebutkan hal yang kamu janjikan secara lisan, dan sampaikan watak klien: siapa yang memutuskan, apa yang paling mereka khawatirkan, dan batas anggaran mereka.",
          "Sebaliknya, tim produksi wajib memberi tahu kamu kalau ada perubahan di lapangan yang berdampak pada biaya atau pada janji ke klien. Kamu yang akan menjelaskannya ke klien dan memasukkannya ke tagihan. Tanpa arus informasi dua arah ini, marketing menjanjikan hal yang tidak bisa dipenuhi dan produksi mengerjakan hal yang tidak bisa ditagih.",
          "Supaya rapat serah terima tidak bergantung pada ingatan, pakai lembar satu halaman yang isinya selalu sama: nilai kontrak dan termin, daftar pekerjaan yang termasuk dan tidak termasuk, tenggat dari pihak klien, nama penghubung klien, janji khusus di luar kontrak, serta anggaran tiap pos. Pemimpin proyek menandatangani lembar itu sebagai tanda sudah membaca. Kalau lingkup kemudian berubah, lembar yang sama diperbarui dan dibagikan ulang, sehingga tim lapangan selalu memegang versi terakhir.",
        ],
      },
      {
        title: "Contoh kasus: permintaan tambahan yang tidak tercatat",
        body: [
          "Sebuah EO mengerjakan fun run 1.000 peserta untuk sebuah bank daerah. Dua minggu sebelum acara, panitia dari pihak bank menelepon dan meminta tambahan photobooth serta 200 goodie bag untuk tamu undangan. Marketing menjawab bisa, lalu meneruskan pesan itu ke tim produksi lewat obrolan grup. Tidak ada penawaran tambahan dan tidak ada persetujuan tertulis.",
          "Setelah acara, EO menagih tambahan Rp12 juta. Bagian keuangan bank menolak karena angka itu tidak ada di kontrak, dan panitia yang menelepon sudah dipindahtugaskan. EO akhirnya hanya menerima separuhnya setelah negosiasi panjang. Pencegahannya sederhana: setiap permintaan di luar kontrak dijawab dengan pesan tertulis yang memuat rincian dan harga, lalu dikerjakan setelah klien membalas setuju. Balasan itu disimpan di folder proyek dan menjadi dasar invoice tambahan.",
        ],
      },
    ],
    points: [
      "Marketing mencari dan meyakinkan klien, sedangkan admin memastikan setiap janji tercatat dalam kontrak, invoice, pesanan vendor, dan laporan.",
      "Alur kerja satu proyek berjalan dari prospek, brief, penawaran, kontrak, uang muka, persiapan, hari acara, pelunasan, sampai laporan akhir.",
      "Pesanan ke vendor sebaiknya baru dibuat setelah kontrak ditandatangani dan uang muka klien masuk.",
      "Tiap tahap punya dokumen penanda, dan semuanya disimpan dalam satu folder proyek dengan penamaan yang seragam.",
      "Rapat serah terima setelah kontrak mencegah selisih antara yang dijanjikan marketing dan yang dikerjakan produksi.",
      "Permintaan tambahan dari klien dijawab tertulis dengan rincian dan harga, lalu dikerjakan setelah ada balasan setuju.",
    ],
    evidence_brief: "Ambil satu proyek yang sudah selesai di kantor, lalu gambar alurnya di satu halaman dari prospek sampai laporan. Di tiap tahap tulis nama dokumen yang ada di folder proyek itu dan tandai dokumen yang tidak kamu temukan.",
    sources: [S.cmp, S.pm2, S.selling],
    questions: [
      {
        stem: "Klien sudah setuju secara lisan dan meminta kamu segera memesan tenda karena acaranya tiga minggu lagi. Kontrak belum ditandatangani. Apa langkah yang paling aman?",
        options: [
          "Memesan tenda dulu supaya tidak kehabisan, kontrak menyusul setelah acara",
          "Mengirim kontrak dan invoice uang muka hari itu juga, lalu memesan vendor setelah keduanya beres",
          "Meminta vendor tenda menagih langsung ke klien",
          "Menunggu klien menghubungi lagi minggu depan",
        ],
        correct_index: 1,
        explanation: "Memesan vendor sebelum ada kontrak dan uang muka membuat EO menanggung biaya kalau klien batal. Mempercepat kontrak dan invoice uang muka menjaga jadwal tanpa mengambil risiko itu.",
      },
      {
        stem: "Dokumen mana yang dihasilkan dari pertemuan pertama dengan klien dan menjadi dasar penyusunan penawaran?",
        options: ["Purchase order", "Laporan realisasi", "Brief", "Invoice termin"],
        correct_index: 2,
        explanation: "Brief merangkum kebutuhan, anggaran, dan batasan klien. Konsep dan hitungan biaya di penawaran disusun dari isi brief.",
      },
      {
        stem: "Panitia klien menelepon meminta tambahan 200 goodie bag di luar kontrak. Tanggapan mana yang benar?",
        options: [
          "Mengirim pesan tertulis berisi rincian dan harga tambahan, lalu mengerjakannya setelah klien membalas setuju",
          "Langsung mengerjakan karena klien yang meminta",
          "Menolak karena kontrak tidak boleh berubah",
          "Mengerjakan dulu lalu memasukkan biayanya diam-diam ke invoice pelunasan",
        ],
        correct_index: 0,
        explanation: "Persetujuan tertulis atas rincian dan harga menjadi dasar invoice tambahan. Tanpa itu tagihan mudah ditolak bagian keuangan klien.",
      },
      {
        stem: "Kapan sebuah proyek event layak disebut selesai dari sisi marketing dan admin?",
        options: [
          "Ketika acara berakhir dan panggung sudah dibongkar",
          "Ketika klien mengucapkan terima kasih di grup",
          "Ketika invoice pelunasan sudah dikirim",
          "Ketika tagihan klien dan vendor sudah lunas, kas sudah dicocokkan, dan laporan akhir diserahkan",
        ],
        correct_index: 3,
        explanation: "Setelah acara masih ada pelunasan, pembayaran vendor, pencocokan kas, dan laporan. Proyek selesai setelah semua itu beres dan arsipnya tersimpan.",
      },
      {
        stem: "Apa tujuan utama rapat serah terima antara marketing dan tim produksi setelah kontrak ditandatangani?",
        options: [
          "Menentukan bonus untuk marketing",
          "Menyamakan pemahaman tentang lingkup kerja dan janji yang sudah diberikan ke klien",
          "Memilih vendor termurah",
          "Menyusun laporan sponsor",
        ],
        correct_index: 1,
        explanation: "Tim produksi mengerjakan apa yang tertulis dan disampaikan. Serah terima memastikan janji lisan dan tertulis ke klien diketahui orang yang akan mengerjakan.",
      },
    ],
  },
  {
    slug: "mkt-pasar",
    title: "Mengenal pasar dan calon klien: segmentasi dan daftar prospek",
    curriculum_ref: "Marketing dan admin 2",
    phase_id: 1, week_from: 2, week_to: 2, sort_order: 2,
    summary: "Kamu belajar membagi pasar jasa event ke dalam beberapa kelompok klien, memilih kelompok yang cocok dengan kemampuan tim, dan menyusun daftar prospek yang bisa dikerjakan tiap minggu. Daftar yang tertata membuat waktu menjualmu terpakai untuk calon klien yang paling mungkin jadi.",
    units: [unit("SITXMPR011"), unit("SITXMPR012")],
    university: [],
    sections: [
      {
        title: "Siapa saja yang membeli jasa EO",
        body: [
          "Pembeli jasa event di kota seperti Malang bisa dibagi ke beberapa kelompok. Ada perusahaan dan bank yang mengadakan gathering, peluncuran produk, atau fun run untuk nasabah. Ada instansi pemerintah dan kampus dengan acara seremonial, pameran, dan wisuda. Ada komunitas dan organisasi keagamaan yang mengadakan acara sosial dengan dana terbatas. Ada pasangan yang menyiapkan pernikahan. Ada pula brand yang butuh aktivasi di mal atau car free day.",
          "Tiap kelompok membeli dengan cara berbeda. Perusahaan dan instansi biasanya meminta beberapa penawaran pembanding, punya prosedur pengadaan, dan membayar lewat bagian keuangan dengan tenggat tertentu. Pasangan pengantin memutuskan bersama keluarga, lebih peka pada kesan dan kepercayaan, dan membayar dari uang pribadi. Komunitas sering memutuskan lewat rapat pengurus dan mengandalkan sponsor. Memahami cara mereka memutuskan membantu kamu menyiapkan bahan yang tepat sejak awal.",
        ],
      },
      {
        title: "Segmentasi: memilih kelompok yang mau dilayani",
        body: [
          "Segmentasi berarti membagi pasar ke kelompok yang kebutuhannya mirip, lalu memilih kelompok yang paling masuk akal untuk dikejar. Dasar pembagiannya bisa jenis lembaga, jenis acara, ukuran anggaran, atau wilayah. EO yang mencoba melayani semua orang dengan pesan yang sama biasanya kalah dari pesaing yang lebih fokus, karena portofolio dan bahasanya tidak terasa pas bagi siapa pun.",
          "Untuk memilih segmen, timbang tiga hal. Pertama, apakah tim sudah punya pengalaman dan portofolio di sana. Kedua, apakah anggaran rata-rata segmen itu cukup untuk menutup biaya dan memberi margin. Ketiga, seberapa mudah kamu menjangkau pengambil keputusannya. Fun run untuk bank dan acara komunitas hewan, misalnya, cocok bagi tim yang sudah terbiasa mengurus pendaftaran peserta dalam jumlah besar. Pernikahan menuntut jaringan vendor dekorasi dan katering yang berbeda.",
        ],
      },
      {
        title: "Profil klien ideal",
        body: [
          "Setelah memilih segmen, tulis profil klien ideal dalam setengah halaman. Isinya: jenis lembaga, ukuran, jabatan orang yang biasanya menghubungi EO, jabatan orang yang menyetujui anggaran, bulan mereka biasanya mengadakan acara, kisaran anggaran, dan hal yang paling mereka khawatirkan. Untuk bank daerah, misalnya, yang menghubungi adalah staf pemasaran cabang, yang menyetujui adalah kepala cabang atau kantor wilayah, dan kekhawatiran terbesarnya adalah nama baik lembaga di depan nasabah.",
          "Profil ini kamu susun dari proyek lama, obrolan dengan klien, dan pengamatan terhadap acara pesaing. Perbarui setiap selesai satu proyek. Gunanya terasa ketika menyaring prospek baru: calon klien yang jauh dari profil boleh tetap dilayani, tetapi kamu tahu sejak awal bahwa peluangnya lebih kecil atau usahanya lebih besar.",
          "Profil yang sama membantu kamu memilih kata saat menghubungi mereka. Kepada staf pemasaran bank, kamu membuka dengan pengalaman mengelola pendaftaran dan keselamatan peserta, karena itu yang menjaga nama lembaga mereka. Kepada calon pengantin, kamu membuka dengan foto resepsi di gedung yang mereka incar dan cerita singkat tentang cara tim menangani hujan pada acara luar ruang.",
        ],
      },
      {
        title: "Menyusun daftar prospek",
        body: [
          "Daftar prospek cukup dibuat di spreadsheet. Kolom yang berguna: nama lembaga, nama dan jabatan kontak, nomor telepon atau email, sumber prospek (rekomendasi, media sosial, pameran, klien lama), jenis acara yang mungkin dibutuhkan, perkiraan bulan acara, perkiraan nilai, status, tanggal kontak terakhir, dan langkah berikutnya beserta tanggalnya. Kolom terakhir itulah yang membuat daftar ini hidup, karena setiap baris selalu punya tindakan yang harus dilakukan.",
          "Sumber prospek paling murah adalah klien lama dan rekomendasi mereka. Sumber lain: kalender acara tahunan kota, pengumuman ulang tahun perusahaan, komunitas lari dan hobi, serta acara pesaing yang sponsornya bisa kamu catat. Saat mengumpulkan kontak, pakai jalur yang wajar seperti nomor kantor, email resmi, atau perkenalan lewat kenalan. Jangan menyebarkan pesan massal ke nomor pribadi yang kamu dapat tanpa izin, karena itu merusak nama EO dan bisa melanggar aturan perlindungan data pribadi.",
        ],
      },
      {
        title: "Menyaring prospek sebelum menghabiskan waktu",
        body: [
          "Tidak semua prospek layak dibuatkan proposal lengkap. Sebelum tim kreatif diminta menyusun konsep, pastikan empat hal lewat obrolan singkat: ada kebutuhan nyata dengan tanggal acara, ada anggaran atau kisarannya, kontakmu punya wewenang atau akses ke pemberi keputusan, dan waktunya masih cukup untuk dikerjakan dengan baik. Prospek yang memenuhi empat hal ini naik status menjadi peluang.",
          "Hitungan sederhana membantu kamu menetapkan target mingguan. Misalkan dari 40 prospek yang kamu hubungi, 10 membalas, 4 bersedia bertemu, dan 1 menjadi kontrak. Artinya rasio kontrak terhadap prospek adalah 1 banding 40, atau 2,5 persen. Kalau target kantor 2 kontrak baru per bulan, kamu perlu menghubungi sekitar 80 prospek sebulan, atau 20 per minggu. Catat angkamu sendiri selama tiga bulan supaya rasionya berdasar data, lalu cari tahap mana yang paling banyak bocor.",
          "Selain jumlah, hitung juga nilainya. Kalau saat ini ada lima peluang dengan nilai perkiraan Rp40 juta, Rp60 juta, Rp80 juta, Rp100 juta, dan Rp120 juta, total peluangmu Rp400 juta. Dengan pengalaman bahwa satu dari empat peluang menjadi kontrak, perkiraan kasar pendapatan yang akan masuk adalah seperempat dari Rp400 juta, yaitu Rp100 juta. Angka ini membantu pimpinan memutuskan apakah bulan depan tim perlu mencari prospek lebih giat atau menyiapkan tenaga untuk produksi.",
        ],
      },
      {
        title: "Kesalahan umum: daftar panjang tanpa tindak lanjut",
        body: [
          "Kesalahan yang sering terjadi pada marketing baru adalah rajin mengumpulkan nama lalu berhenti di pesan pertama. Seorang staf menghubungi 60 perusahaan dalam sebulan dengan pesan perkenalan yang sama, mendapat lima balasan sopan, dan tidak pernah menghubungi lagi. Tiga bulan kemudian salah satu perusahaan itu mengadakan gathering dengan EO lain, padahal balasan mereka dulu berbunyi akan mengabari kalau sudah ada jadwal.",
          "Cegah dengan dua kebiasaan. Setiap kontak diakhiri dengan langkah berikutnya yang bertanggal, lalu tanggal itu dicatat di daftar. Sisihkan juga waktu tetap, misalnya Senin pagi, untuk membuka daftar dan mengerjakan semua baris yang tanggalnya sudah tiba. Pesan follow up sebaiknya membawa sesuatu yang berguna bagi mereka, seperti dokumentasi acara sejenis atau pengingat bahwa tanggal favorit di venue tertentu mulai penuh.",
        ],
      },
    ],
    points: [
      "Pembeli jasa EO terbagi ke beberapa kelompok seperti perusahaan, instansi dan kampus, komunitas, pasangan pengantin, dan brand, dengan cara memutuskan yang berbeda.",
      "Segmen dipilih dengan menimbang pengalaman tim, kecukupan anggaran rata-rata, dan kemudahan menjangkau pengambil keputusan.",
      "Profil klien ideal memuat jabatan kontak, pemberi persetujuan, musim acara, kisaran anggaran, dan kekhawatiran utama mereka.",
      "Daftar prospek yang berguna selalu punya kolom langkah berikutnya beserta tanggalnya.",
      "Prospek naik menjadi peluang setelah kebutuhan, anggaran, wewenang kontak, dan kecukupan waktunya terkonfirmasi.",
      "Rasio dari prospek ke kontrak dipakai untuk menghitung jumlah prospek yang perlu dihubungi tiap minggu.",
    ],
    evidence_brief: "Buat daftar 20 prospek untuk satu segmen pilihanmu dengan kolom lengkap seperti di modul ini. Hubungi minimal lima di antaranya minggu ini dan isi kolom status serta langkah berikutnya.",
    sources: [S.customers, S.mktbook, S.selling],
    questions: [
      {
        stem: "Dari 50 prospek yang dihubungi, 2 menjadi kontrak. Kalau target bulan depan 3 kontrak dan rasionya dianggap tetap, berapa prospek yang perlu dihubungi?",
        options: ["50", "60", "75", "150"],
        correct_index: 2,
        explanation: "Rasio 2 dari 50 berarti 1 kontrak per 25 prospek. Untuk 3 kontrak dibutuhkan 3 x 25 = 75 prospek.",
      },
      {
        stem: "Staf pemasaran sebuah perusahaan tertarik, tetapi belum tahu tanggal acara dan belum ada anggaran. Apa tindakan yang tepat?",
        options: [
          "Mencatatnya sebagai prospek, menyepakati kapan boleh menghubungi lagi, dan belum meminta tim menyusun proposal lengkap",
          "Langsung meminta tim kreatif membuat konsep dan desain panggung",
          "Menghapusnya dari daftar",
          "Mengirim kontrak supaya mereka terikat",
        ],
        correct_index: 0,
        explanation: "Kebutuhan dan anggaran belum terkonfirmasi, jadi belum layak menyita waktu tim. Prospek tetap dijaga dengan langkah berikutnya yang bertanggal.",
      },
      {
        stem: "Kolom mana di daftar prospek yang membuat daftar itu terus dikerjakan?",
        options: ["Alamat kantor", "Sumber prospek", "Nama lembaga", "Langkah berikutnya beserta tanggalnya"],
        correct_index: 3,
        explanation: "Tanpa langkah berikutnya yang bertanggal, daftar hanya menjadi kumpulan nama. Kolom itu memberi tugas konkret untuk tiap baris.",
      },
      {
        stem: "Mengapa EO sebaiknya memilih segmen tertentu daripada menyasar semua jenis klien dengan pesan yang sama?",
        options: [
          "Karena segmen lain dilarang dilayani",
          "Karena portofolio dan pesan yang fokus lebih meyakinkan bagi kelompok yang dituju",
          "Karena klien di luar segmen selalu menawar terlalu rendah",
          "Karena biaya iklan menjadi nol",
        ],
        correct_index: 1,
        explanation: "Pesan yang umum terasa tidak pas bagi siapa pun. Fokus membuat portofolio, bahasa, dan jaringan vendor sesuai dengan kebutuhan segmen itu.",
      },
      {
        stem: "Kamu mendapat daftar 500 nomor pribadi dari seorang kenalan dan ingin mengirim promosi massal. Apa pertimbangan yang benar?",
        options: [
          "Kirim saja karena makin banyak makin baik",
          "Kirim pada malam hari supaya dibaca",
          "Tidak dikirim, karena menghubungi nomor pribadi tanpa izin merusak nama EO dan bisa melanggar aturan data pribadi",
          "Kirim dengan nomor lain supaya nomor kantor aman",
        ],
        correct_index: 2,
        explanation: "Kontak sebaiknya didapat lewat jalur yang wajar seperti nomor kantor, email resmi, atau perkenalan. Pesan massal tanpa izin berisiko bagi nama baik dan kepatuhan.",
      },
    ],
  },
  {
    slug: "mkt-brief",
    title: "Menggali kebutuhan klien: pertemuan pertama dan brief",
    curriculum_ref: "Marketing dan admin 3",
    phase_id: 1, week_from: 3, week_to: 3, sort_order: 3,
    summary: "Modul ini membahas cara menyiapkan dan menjalankan pertemuan pertama dengan calon klien, pertanyaan yang perlu diajukan, dan cara menuliskan hasilnya menjadi brief. Brief yang lengkap menghemat putaran revisi dan mencegah salah paham soal lingkup serta anggaran.",
    units: [unit("SITXMPR016"), unit("SITXCCS015")],
    university: [],
    sections: [
      {
        title: "Persiapan sebelum bertemu",
        body: [
          "Luangkan 30 menit sebelum pertemuan untuk mencari tahu tentang calon klien. Buka situs dan media sosial mereka, lihat acara yang pernah mereka adakan, siapa yang hadir, dan seperti apa gaya visualnya. Kalau mereka pernah memakai EO lain, cari dokumentasinya. Dari situ kamu bisa menebak skala yang biasa mereka pakai dan menyiapkan dua atau tiga contoh portofolio yang mirip.",
          "Siapkan juga daftar pertanyaan tertulis dan tentukan tujuan pertemuan. Tujuan pertemuan pertama jarang berupa tanda tangan kontrak. Tujuan yang realistis adalah memahami kebutuhan, mengetahui kisaran anggaran dan proses keputusan, lalu menyepakati kapan penawaran dikirim. Datang berdua kalau bisa, satu orang memimpin obrolan dan satu orang mencatat.",
          "Bawa bahan yang ringkas: profil perusahaan dua halaman, portofolio pilihan di tablet atau laptop, dan kartu nama. Tiba 10 menit lebih awal supaya sempat memperhatikan suasana kantor klien, karena cara mereka berpakaian dan menata ruang memberi petunjuk seberapa formal acara yang mereka harapkan. Kalau pertemuan dilakukan lewat panggilan video, uji sambungan dan berkas presentasi sebelumnya, dan minta izin lebih dulu kalau ingin merekam.",
        ],
      },
      {
        title: "Pertanyaan yang perlu terjawab",
        body: [
          "Mulai dari tujuan acara. Tanyakan apa yang ingin dicapai dan bagaimana mereka akan menilai acara itu berhasil. Gathering karyawan yang bertujuan mempererat tim butuh rancangan berbeda dari gathering yang bertujuan mengumumkan target penjualan. Lanjutkan ke hal dasar: tanggal dan jam, perkiraan jumlah tamu dan siapa mereka, lokasi yang diinginkan atau sudah dipesan, serta susunan acara yang dibayangkan.",
          "Setelah itu masuk ke batasan. Tanyakan anggaran, hal yang wajib ada, hal yang harus dihindari, vendor yang sudah mereka tunjuk sendiri, dan aturan internal seperti pedoman merek atau larangan sponsor tertentu. Tanyakan juga pengalaman acara sebelumnya: apa yang mereka sukai dan apa yang mengecewakan. Jawaban atas pertanyaan terakhir ini sering paling berguna, karena menunjukkan hal yang benar-benar mereka pedulikan.",
          "Terakhir, pahami proses keputusannya. Siapa saja yang ikut menilai penawaran, siapa yang menandatangani, apakah ada EO lain yang diminta menawarkan, dan kapan keputusan diambil.",
        ],
      },
      {
        title: "Membicarakan anggaran tanpa canggung",
        body: [
          "Banyak marketing baru segan bertanya soal uang, lalu menyusun penawaran Rp250 juta untuk klien yang hanya punya Rp100 juta. Tanyakan langsung dengan alasan yang jelas, misalnya dengan mengatakan bahwa kisaran anggaran membantu tim menyusun konsep yang bisa dijalankan. Kalau klien belum punya angka, tawarkan rentang dari proyek sejenis dan perhatikan reaksinya.",
          "Kalau klien tetap enggan menyebut angka, kamu masih bisa menggali lewat pertanyaan tidak langsung: berapa biaya acara tahun lalu, berapa tamu yang diundang, hotel atau gedung kelas apa yang mereka bayangkan. Catat jawabannya apa adanya. Dalam penawaran nanti kamu bisa menyiapkan dua pilihan paket supaya klien memilih sendiri tingkat yang sesuai kantongnya.",
          "Angka per orang sering lebih mudah dibicarakan daripada angka total. Klien yang ragu menyebut Rp90 juta biasanya bisa menjawab ketika ditanya apakah Rp300.000 per tamu untuk 300 tamu masih masuk akal bagi mereka. Dari jawaban itu kamu menghitung sendiri totalnya, yaitu 300 x Rp300.000 sama dengan Rp90 juta, lalu mencatat apakah angka tersebut sudah termasuk venue dan konsumsi atau hanya jasa EO.",
        ],
      },
      {
        title: "Mendengar dan mengulang",
        body: [
          "Dalam pertemuan pertama, klien sebaiknya berbicara lebih banyak daripada kamu. Ajukan pertanyaan terbuka, biarkan mereka menyelesaikan kalimat, dan tahan keinginan untuk langsung menawarkan solusi. Ketika klien menyebut sesuatu yang samar seperti acara yang meriah atau panggung yang megah, minta contoh: acara mana yang menurut mereka meriah, dan apa yang membuatnya begitu.",
          "Sebelum pertemuan ditutup, ulangi poin utamanya dengan kata-katamu sendiri: tujuan, tanggal, jumlah tamu, kisaran anggaran, hal wajib, dan tenggat penawaran. Klien akan mengoreksi kalau ada yang keliru. Lima menit ini lebih murah daripada merevisi proposal yang salah arah. Tutup dengan menyepakati langkah berikutnya, misalnya penawaran dikirim Jumat dan dibahas lewat panggilan video Senin.",
        ],
      },
      {
        title: "Menulis brief dan mengirim konfirmasi",
        body: [
          "Tulis brief pada hari yang sama selagi ingatan masih segar. Panjangnya cukup satu sampai dua halaman dengan susunan tetap: data klien dan kontak, latar belakang dan tujuan acara, tanggal dan lokasi, profil dan jumlah tamu, gambaran susunan acara, lingkup jasa yang diminta, anggaran, hal wajib dan larangan, proses dan tenggat keputusan, serta catatan lain. Tandai dengan jelas mana yang sudah pasti dan mana yang masih asumsi.",
          "Kirim ringkasan brief ke klien lewat email atau pesan tertulis dan minta mereka mengoreksi. Balasan mereka menjadi pegangan kalau di kemudian hari muncul beda ingatan. Versi lengkap brief kamu bagikan ke tim kreatif dan produksi sebagai bahan menyusun konsep dan hitungan biaya. Tim internal tidak ikut pertemuan, jadi apa pun yang tidak tertulis di brief dianggap tidak ada.",
          "Contoh penulisan yang membedakan fakta dari asumsi: tanggal acara 14 November (pasti, sudah diumumkan ke karyawan); jumlah tamu 300 orang (perkiraan, data final dari HRD paling lambat 30 Oktober); lokasi di dalam kota Malang (pasti), gedung belum dipilih (EO diminta mengusulkan dua pilihan). Dengan cara ini tim kreatif tahu bagian mana yang boleh mereka usulkan dan bagian mana yang tidak bisa diubah.",
        ],
      },
      {
        title: "Contoh kasus: salah orang dan salah angka",
        body: [
          "Sebuah EO bertemu staf HRD perusahaan distribusi untuk gathering 300 karyawan. Pertemuan berjalan hangat, staf itu menyebut ingin acara di luar kota dengan hiburan artis lokal. Marketing tidak bertanya soal anggaran dan tidak bertanya siapa yang menyetujui. Tim menyusun penawaran Rp240 juta, atau Rp800.000 per orang. Seminggu kemudian jawabannya datang: direktur hanya menyetujui Rp150 juta, atau Rp500.000 per orang, dan meminta acara di dalam kota.",
          "Tim harus mengulang konsep dari awal dengan waktu yang tinggal sedikit, sementara pesaing yang sejak awal tahu angkanya sudah mengirim penawaran yang pas. Dua pertanyaan akan mencegah ini: berapa kisaran anggaran yang sudah disetujui, dan siapa yang mengambil keputusan akhir. Kalau jawabannya direktur, minta kesempatan mempresentasikan langsung atau paling tidak titipkan ringkasan satu halaman yang mudah dibaca atasan.",
        ],
      },
    ],
    points: [
      "Tujuan pertemuan pertama adalah memahami kebutuhan, kisaran anggaran, dan proses keputusan klien, lalu menyepakati kapan penawaran dikirim.",
      "Pertanyaan dimulai dari tujuan dan ukuran keberhasilan acara, baru kemudian tanggal, tamu, lokasi, dan batasan.",
      "Kisaran anggaran ditanyakan langsung dengan alasan yang jelas, atau digali lewat biaya acara sebelumnya dan kelas venue yang dibayangkan.",
      "Mengulang poin utama di akhir pertemuan memberi klien kesempatan mengoreksi sebelum tim bekerja.",
      "Brief ditulis pada hari yang sama, memisahkan hal yang pasti dari asumsi, dan ringkasannya dikonfirmasi tertulis ke klien.",
      "Mengetahui siapa pengambil keputusan akhir mencegah penawaran disusun untuk orang yang tidak berwenang menyetujui.",
    ],
    evidence_brief: "Ikuti atau simulasikan satu pertemuan klien bersama rekan senior, lalu tulis brief dua halaman dengan susunan dari modul ini. Kirim ringkasannya ke rekan yang berperan sebagai klien dan catat koreksi yang ia berikan.",
    sources: [S.nswBegin, S.customers, S.exeterPlan],
    questions: [
      {
        stem: "Klien berkata ingin acara yang meriah. Tanggapan mana yang paling membantu penyusunan brief?",
        options: [
          "Langsung menawarkan paket dengan artis dan kembang api",
          "Mencatat kata meriah di brief apa adanya",
          "Menjelaskan panjang lebar definisi meriah menurut EO",
          "Meminta contoh acara yang menurut mereka meriah dan apa yang membuatnya begitu",
        ],
        correct_index: 3,
        explanation: "Kata yang samar perlu diubah menjadi contoh konkret supaya tim internal menyusun konsep yang sesuai bayangan klien.",
      },
      {
        stem: "Anggaran klien Rp150 juta untuk 300 tamu. Berapa anggaran per tamu?",
        options: ["Rp450.000", "Rp500.000", "Rp550.000", "Rp600.000"],
        correct_index: 1,
        explanation: "Rp150.000.000 dibagi 300 tamu sama dengan Rp500.000 per tamu.",
      },
      {
        stem: "Kapan waktu terbaik menulis brief setelah pertemuan?",
        options: [
          "Pada hari yang sama",
          "Setelah klien menanyakan penawaran",
          "Seminggu kemudian supaya ada waktu berpikir",
          "Setelah kontrak ditandatangani",
        ],
        correct_index: 0,
        explanation: "Detail pertemuan cepat hilang dari ingatan. Menulis pada hari yang sama menjaga isi brief tetap akurat.",
      },
      {
        stem: "Kontakmu adalah staf yang tidak berwenang menyetujui anggaran. Apa langkah yang tepat?",
        options: [
          "Menghentikan komunikasi dengan staf itu",
          "Mengirim penawaran tanpa mencari tahu siapa yang memutuskan",
          "Menanyakan siapa pengambil keputusan dan meminta kesempatan presentasi atau menitipkan ringkasan satu halaman",
          "Menghubungi direktur diam-diam tanpa sepengetahuan staf",
        ],
        correct_index: 2,
        explanation: "Staf tetap menjadi pintu masuk, tetapi penawaran perlu sampai ke pengambil keputusan dalam bentuk yang mudah dibaca.",
      },
      {
        stem: "Mengapa ringkasan brief dikirim tertulis ke klien setelah pertemuan?",
        options: [
          "Supaya klien terikat kontrak",
          "Supaya ada kesempatan koreksi dan ada pegangan kalau muncul beda ingatan",
          "Supaya terlihat sibuk",
          "Karena brief adalah pengganti invoice",
        ],
        correct_index: 1,
        explanation: "Konfirmasi tertulis memastikan kedua pihak memegang pemahaman yang sama sebelum tim menyusun konsep dan harga.",
      },
    ],
  },
  {
    slug: "mkt-penawaran",
    title: "Penawaran dan proposal: struktur dan cara memberi harga",
    curriculum_ref: "Marketing dan admin 4",
    phase_id: 2, week_from: 4, week_to: 4, sort_order: 4,
    summary: "Kamu belajar menyusun proposal yang menjawab brief, menghitung harga dari biaya dan margin, serta menyajikan pilihan paket. Hitungan yang benar di tahap ini menentukan apakah proyek memberi untung atau sekadar balik modal.",
    units: [unit("SITXMPR016"), unit("BSBWRT411")],
    university: [],
    sections: [
      {
        title: "Beda surat penawaran dan proposal",
        body: [
          "Surat penawaran (quotation) adalah dokumen pendek berisi daftar jasa, harga, dan syarat. Cocok untuk pekerjaan yang lingkupnya sudah jelas, misalnya sewa sound system dan panggung untuk acara kampus. Proposal lebih panjang karena memuat pemahaman atas kebutuhan klien, konsep acara, dan rencana kerja sebelum sampai ke harga. Proposal dipakai ketika klien masih memilih EO atau ketika konsepnya menjadi bagian dari yang dijual.",
          "Apa pun bentuknya, dokumen ini akan dibaca orang yang tidak hadir di pertemuan, seperti atasan kontakmu atau bagian keuangan. Mereka harus bisa memahami isinya tanpa penjelasan lisan darimu. Pakai kalimat pendek, angka yang konsisten, dan hindari istilah teknis produksi yang tidak dikenal orang awam.",
          "Sebelum menulis, tanyakan ke kontakmu bentuk apa yang mereka butuhkan dan siapa saja yang akan membacanya. Instansi dan perusahaan besar kadang punya format sendiri atau meminta dokumen pendukung seperti profil perusahaan dan salinan legalitas usaha. Menyiapkan berkas itu sejak awal lebih ringan daripada mengejarnya pada hari terakhir pemasukan penawaran.",
        ],
      },
      {
        title: "Struktur proposal yang mudah dibaca",
        body: [
          "Urutan yang lazim dipakai: ringkasan satu halaman, pemahaman kebutuhan, konsep dan susunan acara, lingkup pekerjaan, jadwal kerja, tim yang menangani, portofolio yang relevan, biaya, lalu syarat dan ketentuan. Ringkasan di depan ditulis paling akhir, isinya tujuan klien, garis besar konsep, total biaya, dan langkah yang kamu minta dari klien.",
          "Bagian pemahaman kebutuhan mengulang isi brief dengan bahasamu sendiri. Bagian ini menunjukkan bahwa kamu mendengarkan dan memberi klien kesempatan terakhir untuk mengoreksi. Bagian lingkup pekerjaan sebaiknya memuat dua daftar: apa yang termasuk dan apa yang tidak termasuk. Daftar kedua sering dilupakan, padahal di situlah sengketa biasanya bermula, misalnya soal izin keramaian, konsumsi panitia, atau biaya listrik venue.",
        ],
      },
      {
        title: "Menghitung biaya sebelum memberi harga",
        body: [
          "Harga berangkat dari biaya. Minta tim produksi menghitung semua biaya langsung proyek: sewa venue, panggung dan sound, dekorasi, pengisi acara, konsumsi, cetakan, transportasi, honor crew harian, perizinan, dan dokumentasi. Mintalah harga terbaru dari vendor, karena harga dari proyek tahun lalu sering sudah naik. Tambahkan pos tak terduga supaya kenaikan kecil tidak langsung memakan margin.",
          "Selain biaya langsung, kantor punya biaya tetap yang harus ikut tertutup oleh margin: gaji staf tetap, sewa kantor, listrik, dan peralatan. Itulah sebabnya margin kotor proyek tidak sama dengan laba bersih perusahaan. Target margin tiap jenis acara ditetapkan pimpinan, dan tugasmu adalah menerapkannya dengan hitungan yang benar.",
          "Contoh rincian biaya langsung untuk gathering 200 orang: sewa gedung Rp20 juta, panggung, sound, dan lampu Rp18 juta, dekorasi Rp10 juta, pengisi acara dan MC Rp12 juta, dokumentasi Rp6 juta, crew harian dan transportasi Rp8 juta, cetakan dan perlengkapan Rp4 juta, serta pos tak terduga Rp2 juta. Jumlahnya Rp80 juta. Konsumsi dibayar klien langsung ke katering, sehingga tidak masuk hitungan dan harus tertulis di daftar yang tidak termasuk.",
        ],
      },
      {
        title: "Margin dan markup: dua angka yang sering tertukar",
        body: [
          "Margin dihitung dari harga jual, sedangkan markup dihitung dari biaya. Misalkan biaya langsung sebuah acara Rp80 juta dan pimpinan meminta margin 20 persen. Harga jual dihitung dengan membagi biaya dengan 1 dikurangi margin: Rp80 juta dibagi 0,8 sama dengan Rp100 juta. Selisihnya Rp20 juta, dan Rp20 juta dibagi Rp100 juta memang 20 persen.",
          "Kesalahan yang sering terjadi adalah menambahkan 20 persen ke biaya. Rp80 juta ditambah 20 persennya menjadi Rp96 juta. Untungnya Rp16 juta, dan dibagi harga jual Rp96 juta hasilnya sekitar 16,7 persen. Target meleset Rp4 juta tanpa ada yang sadar. Kalau kamu ingin memakai markup untuk mencapai margin 20 persen, markup yang benar adalah 25 persen dari biaya, karena Rp80 juta ditambah Rp20 juta sama dengan Rp100 juta.",
          "Soal pajak, tanyakan ke bagian keuangan apakah harga yang ditawarkan sudah termasuk pajak atau belum, lalu tulis dengan jelas di dokumen. Jangan menebak tarif atau perlakuannya sendiri.",
        ],
      },
      {
        title: "Menyajikan harga dan pilihan paket",
        body: [
          "Sajikan harga dalam kelompok yang dipahami klien, misalnya venue dan dekorasi, tata suara dan cahaya, acara dan pengisi, konsumsi, dokumentasi, serta jasa pengelolaan. Seberapa rinci angka dibuka adalah keputusan pimpinan. Ada klien korporat dan instansi yang mensyaratkan rincian per pos, ada klien yang cukup dengan harga paket.",
          "Kalau anggaran klien belum pasti, tawarkan dua atau tiga pilihan dengan perbedaan yang jelas, misalnya paket dasar Rp100 juta dan paket lengkap Rp130 juta yang menambah artis lokal dan video dokumentasi. Klien jadi membandingkan pilihan di dalam penawaranmu sendiri. Cantumkan juga masa berlaku penawaran, misalnya 14 hari, karena harga vendor dan ketersediaan venue bisa berubah. Sertakan pula termin pembayaran yang diusulkan.",
          "Periksa margin tiap pilihan, termasuk paket yang lebih mahal. Kalau tambahan artis lokal dan video menelan biaya Rp24 juta dan kamu menjualnya Rp30 juta, paket lengkap berbiaya Rp104 juta dengan harga Rp130 juta. Marginnya Rp26 juta, dan Rp26 juta dibagi Rp130 juta tetap 20 persen. Tambahan yang dijual sama dengan biayanya akan menurunkan margin keseluruhan walau nilai kontraknya naik.",
        ],
      },
      {
        title: "Kesalahan umum sebelum dokumen dikirim",
        body: [
          "Sebuah penawaran dekorasi dan panggung untuk pameran dikirim dengan total Rp65 juta, padahal jumlah rinciannya Rp68 juta karena satu baris tidak ikut terjumlah di spreadsheet. Klien menyetujui Rp65 juta dan EO kehilangan Rp3 juta sebelum mulai bekerja. Kesalahan lain yang sering muncul: nama klien lama masih tertinggal di halaman dalam, tanggal acara berbeda antara halaman depan dan jadwal, serta foto portofolio yang tidak relevan dengan jenis acara.",
          "Biasakan pemeriksaan oleh orang kedua sebelum dokumen keluar. Orang itu menjumlah ulang angka, mencocokkan lingkup dengan brief, dan membaca dokumen seolah ia klien. Simpan versi yang dikirim dalam bentuk PDF bernomor versi, lalu catat di daftar prospek kapan dikirim dan kapan akan kamu tanyakan kabarnya.",
          "Dua atau tiga hari setelah mengirim, tanyakan apakah dokumennya sudah dibaca dan tawarkan waktu untuk menjelaskan bagian biaya. Banyak penawaran kalah karena klien punya satu pertanyaan kecil yang tidak sempat mereka ajukan.",
        ],
      },
    ],
    points: [
      "Surat penawaran cocok untuk pekerjaan yang lingkupnya sudah jelas, sedangkan proposal dipakai ketika konsep ikut dijual.",
      "Lingkup pekerjaan memuat daftar yang termasuk dan daftar yang tidak termasuk dalam harga.",
      "Harga disusun dari biaya langsung dengan harga vendor terbaru ditambah pos tak terduga.",
      "Margin dihitung dari harga jual, sehingga biaya Rp80 juta dengan margin 20 persen menghasilkan harga Rp100 juta.",
      "Menambahkan 20 persen ke biaya hanya menghasilkan margin sekitar 16,7 persen.",
      "Penawaran mencantumkan masa berlaku, usulan termin, dan keterangan pajak yang sudah dikonfirmasi ke bagian keuangan.",
      "Setiap dokumen diperiksa orang kedua yang menjumlah ulang angka dan mencocokkan isinya dengan brief.",
    ],
    evidence_brief: "Dari brief yang kamu tulis minggu lalu, susun surat penawaran dua halaman dengan daftar termasuk dan tidak termasuk. Hitung harga jual dari biaya yang diberikan rekan produksi dengan target margin yang ditentukan atasan, lalu minta satu rekan memeriksa penjumlahannya.",
    sources: [S.selling, S.exeterBudget, S.exeterPlan],
    questions: [
      {
        stem: "Biaya langsung sebuah acara Rp60 juta dan target margin 25 persen dari harga jual. Berapa harga jual yang benar?",
        options: ["Rp75 juta", "Rp72 juta", "Rp80 juta", "Rp85 juta"],
        correct_index: 2,
        explanation: "Harga jual sama dengan biaya dibagi (1 dikurangi margin), yaitu Rp60 juta dibagi 0,75 sama dengan Rp80 juta. Untung Rp20 juta adalah 25 persen dari Rp80 juta.",
      },
      {
        stem: "Seorang rekan menghitung harga dengan menambah 20 persen ke biaya Rp80 juta sehingga menjadi Rp96 juta. Berapa margin yang sebenarnya ia dapat?",
        options: ["Sekitar 16,7 persen", "20 persen", "25 persen", "Sekitar 18 persen"],
        correct_index: 0,
        explanation: "Untung Rp16 juta dibagi harga jual Rp96 juta sama dengan sekitar 16,7 persen. Markup 20 persen dari biaya tidak sama dengan margin 20 persen.",
      },
      {
        stem: "Bagian mana dari lingkup pekerjaan yang paling sering dilupakan dan memicu sengketa?",
        options: [
          "Daftar portofolio",
          "Profil tim",
          "Ringkasan satu halaman",
          "Daftar hal yang tidak termasuk dalam harga",
        ],
        correct_index: 3,
        explanation: "Tanpa daftar pengecualian, klien bisa menganggap hal seperti izin keramaian atau biaya listrik venue sudah masuk harga.",
      },
      {
        stem: "Mengapa penawaran diberi masa berlaku, misalnya 14 hari?",
        options: [
          "Supaya klien merasa ditekan",
          "Karena harga vendor dan ketersediaan venue bisa berubah",
          "Karena aturan pajak mewajibkannya",
          "Supaya dokumen terlihat resmi",
        ],
        correct_index: 1,
        explanation: "Harga dihitung dari kondisi saat ini. Masa berlaku melindungi EO kalau klien baru menjawab setelah harga vendor naik atau venue terisi.",
      },
      {
        stem: "Kamu ragu apakah harga dalam penawaran sudah termasuk pajak. Apa yang sebaiknya dilakukan?",
        options: [
          "Menulis harga tanpa keterangan apa pun",
          "Menambahkan persentase yang kamu ingat dari proyek lain",
          "Menanyakan ke bagian keuangan lalu menuliskan keterangannya dengan jelas di dokumen",
          "Membiarkan klien yang menghitung",
        ],
        correct_index: 2,
        explanation: "Perlakuan pajak perlu dipastikan oleh orang yang berwenang. Keterangan yang jelas di penawaran mencegah selisih saat invoice diterbitkan.",
      },
    ],
  },
  {
    slug: "mkt-kontrak",
    title: "Negosiasi dan dasar kontrak: termin, lingkup kerja, pembatalan",
    curriculum_ref: "Marketing dan admin 5",
    phase_id: 2, week_from: 5, week_to: 5, sort_order: 5,
    summary: "Modul ini membahas cara bernegosiasi tanpa mengorbankan margin dan isi pokok kontrak jasa event: lingkup kerja, termin pembayaran, perubahan, dan pembatalan. Kamu tidak sedang dilatih menjadi ahli hukum, tetapi perlu mengerti apa yang kamu sodorkan untuk ditandatangani klien.",
    units: [unit("SITXMGT005"), unit("SITXGLC002")],
    university: [],
    sections: [
      {
        title: "Persiapan sebelum negosiasi",
        body: [
          "Negosiasi dimulai jauh sebelum klien berkata harganya kemahalan. Sebelum masuk ruangan, kamu perlu tahu tiga angka dari pimpinan: harga yang ditawarkan, harga yang diharapkan, dan batas terendah yang masih boleh kamu setujui sendiri. Di bawah batas itu, keputusan ada di atasan. Dengan pegangan ini kamu tidak menjawab asal karena terdesak.",
          "Siapkan juga daftar hal yang bisa ditukar selain harga: jumlah kamera dokumentasi, ukuran panggung, jumlah crew, durasi sewa, termin pembayaran, atau tanggal acara di hari kerja yang sewanya lebih murah. Cari tahu pula posisi klien. Kalau acara mereka tinggal tiga minggu dan belum ada EO lain yang siap, ruang tawar mereka lebih sempit daripada klien yang masih punya tiga bulan.",
        ],
      },
      {
        title: "Menurunkan harga dengan menukar lingkup",
        body: [
          "Ketika klien meminta potongan, tanyakan dulu bagian mana yang menurut mereka terlalu mahal dan berapa angka yang mereka tuju. Lalu tawarkan penyesuaian lingkup. Misalkan penawaranmu Rp100 juta dengan biaya Rp80 juta, dan klien meminta Rp90 juta. Kalau kamu langsung setuju tanpa mengubah apa pun, margin turun dari Rp20 juta menjadi Rp10 juta, atau dari 20 persen menjadi sekitar 11 persen dari harga baru.",
          "Pilihan yang lebih sehat adalah mengurangi pekerjaan. Layar LED diganti backdrop cetak dan dokumentasi video dihapus, sehingga biaya turun Rp8 juta menjadi Rp72 juta. Dengan harga Rp90 juta, margin menjadi Rp18 juta atau 20 persen. Klien mendapat harga yang diminta dan kamu menjaga margin. Kalau potongan tanpa pengurangan lingkup tetap diberikan, mintalah sesuatu sebagai gantinya, misalnya uang muka lebih besar atau izin memasang logo EO di materi acara.",
        ],
      },
      {
        title: "Lingkup kerja di dalam kontrak",
        body: [
          "Kontrak adalah kesepakatan yang mengikat kedua pihak, dan bentuk tertulis membuatnya mudah dibuktikan. Bagian yang paling sering kamu rujuk selama proyek adalah lingkup kerja. Tulis serinci mungkin: jenis dan jumlah barang, ukuran, durasi, jumlah personel, jumlah revisi desain yang termasuk, serta hasil akhir yang diserahkan seperti foto dan video. Lampirkan penawaran final sebagai bagian dari kontrak supaya rinciannya ikut mengikat.",
          "Tulis juga kewajiban klien: menyediakan data tamu paling lambat tanggal tertentu, menyetujui desain dalam sekian hari kerja, mengurus hal yang tidak termasuk lingkup EO, dan menunjuk satu orang yang berwenang memberi persetujuan. Keterlambatan dari pihak klien sering menjadi sumber keterlambatan proyek, dan tanpa pasal ini seluruh akibatnya jatuh ke EO.",
        ],
      },
      {
        title: "Termin pembayaran",
        body: [
          "Termin mengatur kapan klien membayar dan berapa. EO mengeluarkan uang jauh sebelum acara, untuk uang muka venue, vendor, dan cetakan, sehingga termin sebaiknya mengikuti arus pengeluaran itu. Pola yang umum adalah tiga tahap. Untuk kontrak Rp100 juta dengan termin 50, 30, dan 20 persen, klien membayar Rp50 juta saat tanda tangan, Rp30 juta dua minggu sebelum acara, dan Rp20 juta setelah acara selesai.",
          "Cantumkan tanggal jatuh tempo atau peristiwa pemicunya, rekening tujuan atas nama perusahaan, dan apa yang terjadi kalau pembayaran terlambat, misalnya pekerjaan boleh ditunda. Klien korporat dan instansi sering punya prosedur pembayaran sendiri dengan tenggat sekian hari setelah invoice diterima. Tanyakan prosedur itu saat negosiasi supaya termin di kontrak realistis dan kas proyek tidak kosong di tengah jalan.",
          "Uji termin dengan jadwal pengeluaran. Kalau sebelum acara kamu harus membayar uang muka venue Rp15 juta, uang muka vendor Rp25 juta, dan cetakan Rp10 juta, kebutuhan kasnya Rp50 juta. Termin pertama Rp50 juta pas menutupnya, tetapi termin pertama 30 persen atau Rp30 juta akan membuat kantor menalangi Rp20 juta sampai termin berikutnya masuk. Sampaikan hitungan seperti ini ke pimpinan sebelum menyetujui termin yang diminta klien.",
        ],
      },
      {
        title: "Perubahan, pembatalan, dan keadaan memaksa",
        body: [
          "Hampir setiap acara berubah di tengah jalan. Kontrak perlu memuat cara menangani perubahan: permintaan disampaikan tertulis, EO membalas dengan dampak biaya dan waktu, lalu perubahan berlaku setelah disetujui tertulis dalam bentuk adendum atau konfirmasi yang disepakati. Dengan aturan ini, kamu punya dasar untuk menagih pekerjaan tambahan.",
          "Contohnya, seminggu sebelum acara klien meminta durasi sewa sound system ditambah dua jam. Kamu membalas tertulis bahwa tambahan itu berbiaya Rp1,5 juta dan jadwal bongkar mundur ke pukul 23.00, lalu klien membalas setuju. Balasan itu dilampirkan ke kontrak sebagai adendum pertama, dan nilai kontrak Rp100 juta menjadi Rp101,5 juta.",
          "Pasal pembatalan mengatur akibat kalau acara batal atau diundur. Contoh rumusan yang sering dipakai adalah biaya pembatalan bertingkat menurut jarak waktu ke hari acara, karena makin dekat harinya makin banyak biaya yang sudah keluar dan tidak bisa ditarik. Pasal keadaan memaksa (force majeure) mengatur peristiwa di luar kendali kedua pihak seperti bencana alam atau larangan pemerintah, termasuk cara pemberitahuan dan nasib uang yang sudah dibayar.",
          "Rumusan pasal seperti ini punya akibat hukum. Pakai templat kontrak yang sudah disetujui pimpinan, dan kalau klien meminta perubahan redaksi pada pasal pembatalan, ganti rugi, atau penyelesaian sengketa, teruskan ke pimpinan atau konsultan hukum sebelum kamu menyetujuinya.",
        ],
      },
      {
        title: "Contoh kasus: acara diundur tanpa pasal yang jelas",
        body: [
          "Sebuah EO mengerjakan konser kecil untuk ulang tahun sebuah kafe dengan kontrak satu halaman yang hanya memuat harga Rp60 juta dan tanggal. Uang muka Rp30 juta sudah dibayar, dan EO sudah menyetor Rp18 juta ke band serta vendor sound. Sepuluh hari sebelum acara, pemilik kafe mengundur acara dua bulan karena renovasi belum selesai. Band tidak bisa di tanggal baru dan uang mukanya hangus menurut perjanjian dengan band.",
          "Pemilik kafe menganggap uang mukanya tetap utuh untuk tanggal baru, sedangkan EO menganggap Rp18 juta sudah terpakai. Karena kontrak tidak menyebut apa pun soal pengunduran, keduanya merasa benar dan hubungan memburuk. Kontrak yang memuat pasal perubahan jadwal, misalnya biaya vendor yang sudah keluar dan tidak bisa dialihkan menjadi tanggungan pihak yang mengundur, akan membuat pembicaraan itu selesai dalam satu panggilan telepon.",
        ],
      },
    ],
    points: [
      "Sebelum negosiasi, kamu memegang harga penawaran, harga harapan, dan batas terendah yang ditetapkan pimpinan.",
      "Permintaan potongan harga dijawab dengan penyesuaian lingkup supaya margin tidak tergerus.",
      "Potongan Rp10 juta dari harga Rp100 juta dengan biaya Rp80 juta memangkas margin dari 20 persen menjadi sekitar 11 persen.",
      "Lingkup kerja ditulis rinci dan disertai kewajiban klien seperti tenggat data dan persetujuan desain.",
      "Termin pembayaran disusun mengikuti arus pengeluaran proyek dan prosedur pembayaran klien.",
      "Kontrak memuat cara menangani perubahan, pembatalan, dan keadaan memaksa.",
      "Perubahan redaksi pada pasal yang berakibat hukum diteruskan ke pimpinan atau konsultan hukum.",
    ],
    evidence_brief: "Baca templat kontrak yang dipakai kantor, lalu tandai pasal lingkup kerja, termin, perubahan, pembatalan, dan keadaan memaksa. Tulis dengan bahasamu sendiri isi tiap pasal dalam satu atau dua kalimat, dan catat pertanyaan yang ingin kamu ajukan ke atasan.",
    sources: [S.contractLaw, S.prepContract, S.sydneyHire],
    questions: [
      {
        stem: "Kontrak bernilai Rp120 juta dengan termin 50, 30, dan 20 persen. Berapa nilai termin kedua?",
        options: ["Rp24 juta", "Rp30 juta", "Rp60 juta", "Rp36 juta"],
        correct_index: 3,
        explanation: "Termin kedua adalah 30 persen dari Rp120 juta, yaitu Rp36 juta. Termin pertama Rp60 juta dan termin ketiga Rp24 juta.",
      },
      {
        stem: "Klien meminta harga turun dari Rp100 juta ke Rp90 juta. Biaya proyek Rp80 juta. Tanggapan mana yang menjaga margin 20 persen?",
        options: [
          "Menyetujui Rp90 juta tanpa perubahan apa pun",
          "Mengurangi lingkup sehingga biaya turun menjadi Rp72 juta, lalu menyetujui Rp90 juta",
          "Menolak dan mengakhiri pembicaraan",
          "Menyetujui Rp90 juta lalu mengurangi kualitas tanpa memberi tahu klien",
        ],
        correct_index: 1,
        explanation: "Dengan biaya Rp72 juta dan harga Rp90 juta, margin Rp18 juta sama dengan 20 persen. Pengurangan lingkup disepakati terbuka dengan klien.",
      },
      {
        stem: "Klien korporat meminta redaksi pasal ganti rugi diubah sesuai versi mereka. Apa yang kamu lakukan?",
        options: [
          "Meneruskannya ke pimpinan atau konsultan hukum sebelum memberi jawaban",
          "Langsung menyetujui supaya kontrak cepat ditandatangani",
          "Menghapus pasal itu dari kontrak",
          "Menolak tanpa membaca usulannya",
        ],
        correct_index: 0,
        explanation: "Pasal ganti rugi punya akibat hukum dan keuangan. Keputusan mengubahnya berada di tangan pimpinan dengan masukan ahli hukum.",
      },
      {
        stem: "Mengapa termin pertama biasanya ditagih saat kontrak ditandatangani?",
        options: [
          "Supaya klien tidak bisa menawar lagi",
          "Karena pajak harus dibayar di muka",
          "Karena EO sudah harus mengeluarkan uang muka venue dan vendor jauh sebelum acara",
          "Supaya laporan akhir lebih cepat selesai",
        ],
        correct_index: 2,
        explanation: "Pengeluaran proyek dimulai sejak awal persiapan. Termin yang mengikuti arus pengeluaran menjaga kas proyek tetap tersedia.",
      },
      {
        stem: "Apa manfaat mencantumkan kewajiban klien, seperti tenggat penyerahan data tamu, di dalam kontrak?",
        options: [
          "Supaya kontrak terlihat lebih tebal",
          "Supaya EO punya dasar ketika keterlambatan proyek bersumber dari pihak klien",
          "Supaya klien bisa dikenai denda pajak",
          "Supaya tim produksi tidak perlu ikut rapat",
        ],
        correct_index: 1,
        explanation: "Keterlambatan data atau persetujuan dari klien sering menunda pekerjaan. Kewajiban yang tertulis membuat tanggung jawabnya jelas.",
      },
    ],
  },
  {
    slug: "mkt-sponsor",
    title: "Sponsorship: paket, pendekatan, dan aktivasi",
    curriculum_ref: "Marketing dan admin 6",
    phase_id: 2, week_from: 6, week_to: 6, sort_order: 6,
    summary: "Kamu belajar menyusun paket sponsor dari hal yang benar-benar bisa diberikan acara, mendekati calon sponsor dengan menanyakan kebutuhan mereka lebih dulu, dan mengawal pemenuhan janji selama acara. Sponsor yang puas biasanya kembali di acara berikutnya.",
    units: [unit("SITXMPR015")],
    university: [],
    sections: [
      {
        title: "Sponsor membeli akses ke peserta",
        body: [
          "Sponsor memberi uang, barang, atau jasa kepada sebuah acara dan sebagai gantinya mendapat manfaat pemasaran. Ini berbeda dari donasi, yang tidak menuntut imbalan. Perusahaan mau menjadi sponsor karena acara itu mempertemukan mereka dengan orang yang ingin mereka jangkau: pelari berusia 20 sampai 40 tahun untuk merek minuman isotonik, pemilik hewan untuk merek pakan, calon pengantin untuk toko perhiasan.",
          "Jadi bahan jualanmu adalah data tentang peserta dan cara sponsor bisa berinteraksi dengan mereka. Sebelum menyusun paket, kumpulkan angka yang bisa dipertanggungjawabkan: jumlah peserta tahun lalu atau target tahun ini, profil usia dan domisili dari data pendaftaran, jumlah pengikut dan jangkauan akun acara, serta liputan media yang pernah didapat. Jangan membesar-besarkan angka, karena sponsor akan menagih buktinya di laporan akhir.",
        ],
      },
      {
        title: "Menyusun daftar manfaat dan paket bertingkat",
        body: [
          "Mulailah dengan menginventarisasi semua yang bisa ditawarkan acara: logo di jersey, BIB, gapura start dan finis, backdrop panggung, dan materi promosi; penyebutan oleh MC; unggahan di media sosial; ruang booth; kesempatan membagikan sampel; hak penamaan acara atau kategori lomba; slot sambutan di panggung; serta kuota tiket untuk karyawan sponsor. Untuk tiap manfaat, catat jumlah yang tersedia dan tenggat produksinya.",
          "Dari daftar itu, susun paket bertingkat. Contoh untuk fun run: paket utama Rp50 juta untuk satu sponsor dengan hak penamaan dan logo terbesar, paket madya Rp25 juta untuk dua sponsor, dan paket pendukung Rp10 juta untuk empat sponsor. Kalau semua terjual, pendapatannya Rp50 juta ditambah Rp50 juta ditambah Rp40 juta, yaitu Rp140 juta. Pastikan perbedaan antartingkat terasa dan sponsor utama tidak mendapat manfaat yang sama dengan sponsor yang membayar seperlimanya.",
          "Sponsor barang atau jasa (in kind) dinilai menurut harga wajar barangnya dan hanya berguna kalau menggantikan pos yang memang ada di anggaran. Air mineral senilai Rp8 juta mengurangi biaya. Voucher yang tidak dibutuhkan peserta tidak mengurangi apa pun.",
          "Harga paket perlu diuji dari sudut pandang sponsor. Paket madya Rp25 juta untuk acara 1.000 peserta berarti sponsor membayar Rp25.000 per peserta yang hadir, belum menghitung jangkauan media sosial. Kalau sponsor biasa membandingkan dengan biaya iklan atau biaya membuka booth di mal, siapkan penjelasan mengapa bertemu langsung dengan peserta acaramu sepadan dengan angka itu.",
        ],
      },
      {
        title: "Pendekatan: bertanya dulu, proposal kemudian",
        body: [
          "Pendekatan yang paling sering gagal adalah mengirim proposal PDF yang sama ke lima puluh perusahaan. Cara yang lebih berhasil dimulai dari riset: merek apa yang cocok dengan peserta acara, siapa yang memegang anggaran pemasaran di cabang setempat, dan acara apa yang mereka dukung tahun lalu. Setelah itu minta waktu bertemu atau menelepon.",
          "Dalam obrolan pertama, tanyakan apa yang sedang mereka kejar tahun ini. Ada yang ingin menambah nasabah baru, ada yang ingin produknya dicoba langsung, ada yang butuh data kontak calon pembeli. Tanyakan juga manfaat apa yang menurut mereka berguna dan berapa kisaran dukungan yang biasa mereka berikan. Baru setelah itu kamu menyusun usulan yang disesuaikan, yang bisa saja berbeda dari paket baku. Bank yang ingin pembukaan rekening mungkin lebih tertarik pada booth di area pengambilan race pack daripada logo besar di gapura.",
          "Catat hasil tiap obrolan di daftar prospek sponsor dengan kolom yang sama seperti daftar prospek klien, ditambah kolom kategori produk dan manfaat yang mereka minati. Calon sponsor yang menolak tahun ini sering memberi alasan yang berguna, misalnya anggaran pemasaran mereka sudah dikunci sejak Januari. Dari situ kamu tahu bahwa untuk acara tahun depan mereka harus dihubungi pada akhir tahun ini.",
        ],
      },
      {
        title: "Perjanjian sponsor",
        body: [
          "Kesepakatan dengan sponsor dituangkan tertulis, sama seperti dengan klien. Isinya: nilai dan bentuk dukungan, jadwal pembayaran atau pengiriman barang, daftar manfaat beserta ukuran dan jumlahnya, tenggat penyerahan logo dan materi, aturan pemakaian merek, eksklusivitas kategori kalau ada, serta bentuk laporan yang akan diterima sponsor setelah acara.",
          "Eksklusivitas perlu perhatian khusus. Kalau kamu menjanjikan satu bank sebagai satu-satunya sponsor perbankan, kamu tidak boleh menerima bank lain walau tawarannya datang belakangan dan nilainya lebih besar. Simpan daftar kategori yang sudah terkunci dan periksa sebelum mendekati calon sponsor baru. Periksa juga kontrak dengan klien pemilik acara, karena sebagian klien melarang kategori sponsor tertentu.",
        ],
      },
      {
        title: "Aktivasi dan pengawalan janji",
        body: [
          "Aktivasi adalah kegiatan sponsor yang membuat peserta berinteraksi langsung dengan mereknya: booth permainan, pembagian sampel di garis finis, sudut foto, atau undian. Bantu sponsor merancangnya supaya sesuai alur peserta. Booth di sudut yang tidak dilewati orang membuat sponsor kecewa walau logonya terpasang di mana-mana.",
          "Tanyakan juga kebutuhan teknis booth sponsor sejak awal, seperti daya listrik, ukuran tenda, jam bongkar muat, dan jumlah petugas yang butuh tanda pengenal, lalu teruskan ke tim produksi supaya masuk denah dan jadwal.",
          "Buat tabel pemenuhan manfaat untuk tiap sponsor. Tiap baris berisi satu janji, penanggung jawab, tenggat, status, dan bukti. Tabel ini kamu periksa tiap minggu selama persiapan dan dibawa pada hari acara. Tugaskan satu orang mendampingi sponsor di lokasi, dan minta tim dokumentasi memotret setiap titik logo, booth yang ramai, dan saat MC menyebut nama sponsor. Foto itu menjadi isi laporan sponsor di modul terakhir.",
        ],
      },
      {
        title: "Contoh kasus: logo yang terlambat masuk jersey",
        body: [
          "Sebuah fun run menjanjikan logo di jersey kepada sponsor madya. Kesepakatan baru tercapai tiga minggu sebelum acara, sedangkan berkas desain jersey sudah dikirim ke konveksi seminggu sebelumnya. Marketing tidak memeriksa jadwal produksi dan tetap menandatangani perjanjian. Hasilnya 1.000 jersey tercetak tanpa logo sponsor itu, dan sponsor meminta separuh uangnya kembali.",
          "Pencegahannya ada di daftar manfaat tadi. Setiap manfaat yang bergantung pada produksi punya tanggal tutup, dan tanggal itu dicantumkan di paket. Sponsor yang masuk setelah tanggal tutup jersey ditawari pengganti yang masih bisa dipenuhi, seperti spanduk di jalur lari atau tambahan unggahan media sosial, dengan harga yang disesuaikan. Lebih baik menolak satu janji di awal daripada mengembalikan uang setelah acara.",
        ],
      },
    ],
    points: [
      "Sponsor menukar uang, barang, atau jasa dengan manfaat pemasaran, sehingga data peserta menjadi bahan jualan utama.",
      "Paket disusun dari inventaris manfaat yang jumlah dan tenggat produksinya sudah diketahui.",
      "Paket bertingkat harus menunjukkan perbedaan manfaat yang jelas antara sponsor utama dan sponsor pendukung.",
      "Pendekatan dimulai dengan menanyakan tujuan dan kebutuhan calon sponsor, lalu usulan disesuaikan.",
      "Perjanjian sponsor memuat nilai dukungan, daftar manfaat, tenggat materi, eksklusivitas, dan bentuk laporan.",
      "Tabel pemenuhan manfaat dipakai untuk mengawal tiap janji sampai ada buktinya.",
      "Manfaat yang bergantung pada produksi punya tanggal tutup, dan sponsor yang datang sesudahnya ditawari pengganti.",
    ],
    evidence_brief: "Untuk satu acara yang sedang atau pernah dikerjakan kantor, buat inventaris manfaat sponsor lengkap dengan jumlah dan tanggal tutup produksinya. Susun tiga tingkat paket dari inventaris itu dan hitung total pendapatan kalau semua slot terjual.",
    sources: [S.nswSponsor, S.nswEval, S.mktbook],
    questions: [
      {
        stem: "Paket sponsor: 1 slot utama Rp40 juta, 2 slot madya masing-masing Rp20 juta, dan 5 slot pendukung masing-masing Rp5 juta. Berapa pendapatan kalau semua terjual?",
        options: ["Rp105 juta", "Rp85 juta", "Rp65 juta", "Rp125 juta"],
        correct_index: 0,
        explanation: "Rp40 juta ditambah 2 x Rp20 juta ditambah 5 x Rp5 juta sama dengan Rp40 juta + Rp40 juta + Rp25 juta, yaitu Rp105 juta.",
      },
      {
        stem: "Dalam obrolan pertama dengan calon sponsor, apa yang sebaiknya kamu lakukan lebih dulu?",
        options: [
          "Mengirim proposal baku lewat pesan lalu menunggu",
          "Menawarkan potongan harga paket",
          "Menanyakan tujuan pemasaran mereka dan manfaat apa yang berguna bagi mereka",
          "Menjelaskan seluruh rundown acara",
        ],
        correct_index: 2,
        explanation: "Usulan yang disusun dari tujuan sponsor lebih mungkin diterima daripada paket baku yang dikirim tanpa mengenal kebutuhan mereka.",
      },
      {
        stem: "Sebuah bank sudah dijanjikan eksklusivitas kategori perbankan. Bank lain menawarkan dukungan yang lebih besar. Apa tindakan yang benar?",
        options: [
          "Menerima bank kedua karena nilainya lebih besar",
          "Menerima bank kedua dengan nama paket berbeda",
          "Membatalkan sepihak perjanjian dengan bank pertama",
          "Menolak bank kedua untuk acara ini dan mencatatnya sebagai prospek acara lain",
        ],
        correct_index: 3,
        explanation: "Eksklusivitas adalah janji tertulis yang harus dipegang. Bank kedua tetap bisa didekati untuk acara lain yang kategorinya belum terkunci.",
      },
      {
        stem: "Sponsor ingin logonya di jersey, tetapi berkas jersey sudah masuk konveksi. Apa yang kamu tawarkan?",
        options: [
          "Menjanjikan logo di jersey dan berharap konveksi bisa mengubah",
          "Manfaat pengganti yang masih bisa dipenuhi dengan harga yang disesuaikan",
          "Menolak sponsor itu sama sekali",
          "Menempel stiker logo di jersey tanpa memberi tahu sponsor",
        ],
        correct_index: 1,
        explanation: "Janji yang tidak bisa dipenuhi berujung pada pengembalian uang. Pengganti yang realistis menjaga hubungan dan pendapatan.",
      },
      {
        stem: "Sponsor menawarkan dukungan berupa 2.000 botol air mineral senilai Rp8 juta. Kapan dukungan ini benar-benar bernilai bagi anggaran acara?",
        options: [
          "Kalau air mineral memang pos yang ada di anggaran sehingga biayanya berkurang",
          "Selalu, berapa pun kebutuhan acara",
          "Kalau botolnya bisa dijual kembali ke peserta",
          "Kalau sponsor juga meminta booth",
        ],
        correct_index: 0,
        explanation: "Sponsor barang bernilai sebesar pos anggaran yang digantikannya. Barang yang tidak dibutuhkan acara tidak mengurangi biaya.",
      },
    ],
  },
  {
    slug: "mkt-anggaran",
    title: "Anggaran event: RAB, biaya tetap dan variabel, margin, dana cadangan",
    curriculum_ref: "Marketing dan admin 7",
    phase_id: 3, week_from: 7, week_to: 7, sort_order: 7,
    summary: "Modul ini mengajarkan cara menyusun rencana anggaran biaya (RAB) sebuah acara, membedakan biaya tetap dari biaya variabel, menghitung titik impas dan margin, serta menetapkan dana cadangan. RAB menjadi alat kendali selama proyek berjalan.",
    units: [unit("SITXFIN010")],
    university: [],
    sections: [
      {
        title: "Fungsi RAB dalam proyek",
        body: [
          "RAB adalah daftar semua pendapatan dan biaya yang direncanakan untuk satu acara. Dokumen ini punya dua fungsi. Sebelum proyek berjalan, RAB menjawab pertanyaan apakah acara ini layak dikerjakan dengan harga dan jumlah peserta yang direncanakan. Selama proyek berjalan, RAB menjadi batas belanja tiap pos, sehingga orang yang memegang dekorasi tahu ia punya Rp12 juta dan tidak lebih.",
          "Ada dua jenis proyek dari sisi pendapatan. Pada acara pesanan klien, pendapatan EO adalah nilai kontrak dan risikonya ada di pengendalian biaya. Pada acara yang digelar sendiri seperti fun run bertiket, pendapatan bergantung pada jumlah peserta dan sponsor, sehingga risikonya lebih besar. Jenis kedua menuntut hitungan yang lebih hati-hati, dan contoh di modul ini memakai jenis itu.",
          "RAB disusun bersama. Tim produksi memberi angka biaya teknis, kamu mengumpulkan penawaran vendor dan angka pendapatan, lalu pemimpin proyek dan pimpinan mengesahkan. Setelah disahkan, versi itu menjadi acuan, dan setiap perubahan yang menambah biaya harus melewati orang yang mengesahkannya. Tanpa aturan ini, RAB hanya menjadi catatan yang diubah setiap kali ada belanja baru.",
        ],
      },
      {
        title: "Biaya tetap dan biaya variabel",
        body: [
          "Biaya tetap adalah biaya yang jumlahnya sama berapa pun pesertanya: izin dan pengamanan rute, panggung dan sound system, sistem pencatat waktu, honor crew, promosi, dan dokumentasi. Biaya variabel naik turun mengikuti jumlah peserta: jersey, medali, BIB, air minum, dan isi race pack. Pemisahan ini berguna karena keduanya dikendalikan dengan cara berbeda. Biaya tetap ditekan lewat negosiasi vendor dan pilihan spesifikasi, sedangkan biaya variabel dijaga lewat harga satuan dan ketepatan jumlah pesanan.",
          "Ada juga biaya yang naik bertingkat. Satu pos air minum cukup untuk 500 pelari, tetapi peserta ke-501 memaksa kamu membuka pos kedua. Catat tingkatan seperti ini di RAB supaya lonjakannya tidak mengejutkan ketika pendaftaran melampaui perkiraan.",
        ],
      },
      {
        title: "Menyusun RAB langkah demi langkah",
        body: [
          "Ambil contoh fun run dengan target 1.000 peserta dan tiket Rp150.000. Pendapatan tiket yang direncanakan adalah 1.000 x Rp150.000, yaitu Rp150 juta. Sponsor yang sudah menandatangani perjanjian bernilai Rp50 juta. Total pendapatan rencana Rp200 juta. Masukkan hanya sponsor yang sudah pasti. Sponsor yang masih dijajaki dicatat terpisah sebagai peluang.",
          "Di sisi biaya, kumpulkan penawaran vendor untuk tiap pos. Misalkan biaya tetap berjumlah Rp90 juta dan biaya variabel Rp60.000 per peserta, sehingga untuk 1.000 peserta menjadi Rp60 juta. Total biaya Rp150 juta. Susun RAB dalam tabel dengan kolom pos, keterangan, jumlah, harga satuan, total, dan sumber angka (nama vendor serta tanggal penawaran). Kolom sumber angka memudahkan siapa pun memeriksa dari mana sebuah angka berasal.",
          "Rincian biaya tetap Rp90 juta dalam contoh ini: izin dan pengamanan rute Rp15 juta, panggung dan sound system Rp20 juta, sistem pencatat waktu Rp15 juta, honor crew dan relawan Rp15 juta, promosi Rp10 juta, dokumentasi Rp5 juta, dan hadiah serta lain-lain Rp10 juta. Biaya variabel Rp60.000 per peserta terdiri dari jersey Rp35.000, medali Rp15.000, BIB Rp5.000, dan air minum serta buah Rp5.000. Jumlahkan ulang setiap kali ada angka yang berubah.",
        ],
      },
      {
        title: "Dana cadangan",
        body: [
          "Selalu ada biaya yang tidak terpikirkan saat menyusun RAB: genset tambahan karena listrik venue tidak cukup, cetak ulang spanduk yang salah ukuran, atau tambahan petugas keamanan atas permintaan aparat. Dana cadangan disediakan untuk hal seperti ini. Besarnya ditetapkan pimpinan menurut tingkat ketidakpastian acara. Dalam contoh ini dipakai 10 persen dari total biaya, yaitu 10 persen dari Rp150 juta sama dengan Rp15 juta.",
          "Dana cadangan ditulis sebagai baris tersendiri dan pemakaiannya butuh persetujuan pemimpin proyek. Jangan menyembunyikannya dengan menggelembungkan tiap pos, karena pemegang pos akan menganggap angka itu jatah yang boleh dihabiskan. Kalau sampai akhir acara cadangan tidak terpakai, sisanya menambah laba.",
        ],
      },
      {
        title: "Margin dan titik impas",
        body: [
          "Dengan angka tadi, total biaya ditambah cadangan adalah Rp150 juta ditambah Rp15 juta, yaitu Rp165 juta. Laba rencana sama dengan Rp200 juta dikurangi Rp165 juta, yaitu Rp35 juta. Margin rencana adalah Rp35 juta dibagi Rp200 juta, sama dengan 17,5 persen. Bandingkan angka ini dengan target yang ditetapkan pimpinan sebelum pendaftaran dibuka.",
          "Titik impas menjawab pertanyaan berapa peserta minimal supaya acara tidak rugi. Tiap peserta menyumbang Rp150.000 dikurangi Rp60.000, yaitu Rp90.000, untuk menutup biaya tetap. Biaya yang harus ditutup adalah biaya tetap Rp90 juta ditambah cadangan Rp15 juta dikurangi sponsor Rp50 juta, yaitu Rp55 juta. Rp55 juta dibagi Rp90.000 sama dengan 611,1, sehingga titik impasnya 612 peserta. Kalau dua minggu sebelum penutupan pendaftaran angka baru 400, kamu punya dasar untuk menambah promosi atau memangkas biaya tetap.",
          "Hitungan yang sama menunjukkan akibat kalau target meleset. Dengan 800 peserta, pendapatan tiket menjadi Rp120 juta dan total pendapatan Rp170 juta. Biaya variabel turun menjadi Rp48 juta, sehingga biaya ditambah cadangan menjadi Rp90 juta ditambah Rp48 juta ditambah Rp15 juta, yaitu Rp153 juta. Laba rencana tinggal Rp17 juta, kurang dari separuh rencana awal Rp35 juta, padahal peserta hanya berkurang seperlima.",
        ],
      },
      {
        title: "Kesalahan umum dalam RAB",
        body: [
          "Pos yang paling sering terlupa adalah yang kecil dan tidak terlihat di panggung: biaya admin payment gateway per transaksi, ongkos kirim race pack, konsumsi crew dan relawan, sewa toilet portabel, kebersihan setelah acara, materai, dan transportasi survei. Pada sebuah pameran komunitas, pos kecil seperti ini berjumlah Rp9 juta dan menghapus hampir separuh laba yang direncanakan. Pakai RAB acara sejenis sebagai daftar periksa supaya tidak ada yang tertinggal.",
          "Kesalahan kedua adalah menghitung pendapatan terlalu optimistis, misalnya menganggap semua slot sponsor terjual dan semua tiket habis. Susun tiga skenario: rendah, sedang, dan tinggi. Keputusan belanja biaya tetap diambil dari skenario rendah. RAB juga perlu diberi nomor versi dan tanggal, karena angka akan berubah beberapa kali dan semua orang harus merujuk versi yang sama.",
        ],
      },
    ],
    points: [
      "RAB menilai kelayakan acara sebelum dimulai dan menjadi batas belanja tiap pos selama proyek berjalan.",
      "Biaya tetap tidak berubah mengikuti jumlah peserta, sedangkan biaya variabel dihitung per peserta.",
      "Pendapatan di RAB hanya memuat sponsor yang sudah pasti, dan peluang dicatat terpisah.",
      "Dana cadangan ditulis sebagai baris tersendiri dan dipakai dengan persetujuan pemimpin proyek.",
      "Margin rencana adalah laba dibagi pendapatan, misalnya Rp35 juta dari Rp200 juta sama dengan 17,5 persen.",
      "Titik impas dihitung dengan membagi biaya yang harus ditutup dengan kontribusi tiap peserta.",
      "Keputusan belanja biaya tetap diambil dari skenario pendapatan rendah.",
    ],
    evidence_brief: "Susun RAB sederhana untuk acara komunitas 300 peserta bertiket dengan memisahkan biaya tetap dan variabel. Hitung dana cadangan, margin rencana, dan titik impas pesertanya, lalu minta atasan memeriksa pos yang terlewat.",
    sources: [S.budgets, S.brightonBudget, S.exeterBudget],
    questions: [
      {
        stem: "Sebuah acara bertiket Rp100.000 punya biaya variabel Rp40.000 per peserta dan biaya tetap Rp30 juta tanpa sponsor. Berapa peserta minimal supaya impas?",
        options: ["300", "400", "500", "750"],
        correct_index: 2,
        explanation: "Kontribusi tiap peserta Rp100.000 dikurangi Rp40.000 sama dengan Rp60.000. Rp30 juta dibagi Rp60.000 sama dengan 500 peserta.",
      },
      {
        stem: "Pendapatan rencana Rp200 juta, total biaya Rp150 juta, dan dana cadangan Rp10 juta. Berapa margin rencananya?",
        options: ["25 persen", "20 persen", "15 persen", "30 persen"],
        correct_index: 1,
        explanation: "Laba rencana Rp200 juta dikurangi Rp160 juta sama dengan Rp40 juta. Rp40 juta dibagi Rp200 juta sama dengan 20 persen.",
      },
      {
        stem: "Manakah yang termasuk biaya variabel pada fun run?",
        options: ["Sewa panggung", "Izin dan pengamanan rute", "Honor MC", "Medali finisher"],
        correct_index: 3,
        explanation: "Jumlah medali mengikuti jumlah peserta, sehingga biayanya variabel. Tiga pilihan lain jumlahnya sama berapa pun pesertanya.",
      },
      {
        stem: "Seorang rekan mengusulkan dana cadangan disebar dengan menaikkan sedikit tiap pos supaya tidak terlihat. Mengapa ini kurang baik?",
        options: [
          "Pemegang pos akan menganggap angka itu jatah yang boleh dihabiskan",
          "Karena dana cadangan dilarang dalam akuntansi",
          "Karena sponsor harus menyetujui tiap pos",
          "Karena margin menjadi terlalu besar",
        ],
        correct_index: 0,
        explanation: "Cadangan yang tersembunyi di tiap pos cenderung ikut terpakai. Baris tersendiri dengan persetujuan pemakaian menjaga dana itu untuk hal tak terduga.",
      },
      {
        stem: "Dua sponsor sudah tanda tangan senilai Rp30 juta, dan satu calon sponsor Rp20 juta masih dijajaki. Berapa pendapatan sponsor yang dimasukkan ke RAB?",
        options: ["Rp50 juta", "Rp40 juta", "Rp30 juta", "Rp20 juta"],
        correct_index: 2,
        explanation: "RAB hanya memuat pendapatan yang sudah pasti. Calon sponsor Rp20 juta dicatat terpisah sebagai peluang.",
      },
    ],
  },
  {
    slug: "mkt-invoice",
    title: "Invoice, termin pembayaran, dan penagihan",
    curriculum_ref: "Marketing dan admin 8",
    phase_id: 3, week_from: 8, week_to: 8, sort_order: 8,
    summary: "Kamu belajar menerbitkan invoice yang lengkap, menagih sesuai termin di kontrak, dan menindaklanjuti pembayaran yang terlambat dengan sopan dan teratur. Uang yang masuk tepat waktu membuat proyek bisa membayar vendor tanpa menalangi dari kas kantor.",
    units: [unit("SITXFIN009")],
    university: [],
    sections: [
      {
        title: "Invoice dan dokumen sejenis",
        body: [
          "Invoice adalah dokumen permintaan pembayaran atas jasa atau barang yang sudah disepakati. Jangan tertukar dengan dokumen lain di sekitarnya. Penawaran berisi harga yang diusulkan sebelum ada kesepakatan. Kuitansi atau bukti terima adalah pengakuan bahwa uang sudah diterima. Faktur pajak adalah dokumen perpajakan yang diterbitkan pihak yang berkewajiban menurut aturan pajak, dan urusannya ditangani bagian keuangan.",
          "Invoice yang lengkap memuat: nama dan alamat EO, nama dan alamat klien sesuai kontrak, nomor invoice yang berurutan, tanggal terbit, tanggal jatuh tempo, rujukan nomor kontrak atau purchase order klien, uraian tagihan (misalnya termin kedua 30 persen), jumlah, keterangan pajak sesuai arahan keuangan, rekening tujuan atas nama perusahaan, dan nama kontak untuk pertanyaan. Nomor berurutan tanpa lompatan memudahkan pelacakan dan pemeriksaan.",
          "Format nomor yang memuat tahun, kode proyek, dan urutan memudahkan pencarian, misalnya INV/2026/FR01/002 untuk invoice kedua proyek fun run pertama tahun itu. Kalau sebuah invoice salah, jangan menghapus atau menimpa berkasnya. Batalkan dengan catatan, lalu terbitkan invoice pengganti dengan nomor baru dan beri tahu klien nomor mana yang berlaku. Ikuti format dan tata cara pembatalan yang sudah dipakai bagian keuangan.",
        ],
      },
      {
        title: "Menerbitkan invoice sesuai termin",
        body: [
          "Jadwal invoice mengikuti termin di kontrak. Misalkan kontrak Rp120 juta dengan termin 50 persen saat tanda tangan, 40 persen dua minggu sebelum acara, dan 10 persen setelah laporan diserahkan. Invoice pertama Rp60 juta, kedua Rp48 juta, dan ketiga Rp12 juta. Jumlah ketiganya harus kembali ke Rp120 juta. Kalau ada pekerjaan tambahan yang disetujui tertulis, buat invoice tersendiri atau baris terpisah yang merujuk persetujuan itu.",
          "Begitu kontrak ditandatangani, masukkan semua tanggal termin ke kalender dengan pengingat beberapa hari sebelumnya. Kirim invoice ke alamat yang benar. Pada klien korporat, orang yang kamu ajak rapat jarang menjadi orang yang memproses pembayaran. Tanyakan sejak awal ke siapa invoice dikirim, dokumen pendamping apa yang diminta (salinan kontrak, berita acara, nomor purchase order), dan pada tanggal berapa mereka biasa memproses pembayaran.",
        ],
      },
      {
        title: "Mencatat piutang dan pembayaran masuk",
        body: [
          "Setiap invoice yang belum dibayar adalah piutang. Catat semuanya di satu tabel: nomor invoice, klien, proyek, tanggal terbit, jatuh tempo, jumlah, tanggal bayar, jumlah yang diterima, dan sisa. Buka tabel ini tiap minggu dan urutkan menurut umur tagihan. Tagihan yang lewat 30 hari perlu perhatian lebih daripada yang baru lewat 3 hari.",
          "Contoh ringkasan mingguan: ada empat invoice terbuka, yaitu Rp48 juta yang belum jatuh tempo, Rp12 juta yang lewat 5 hari, Rp20 juta yang lewat 20 hari, dan Rp10 juta yang lewat 45 hari. Total piutang Rp90 juta, dan Rp42 juta di antaranya sudah lewat jatuh tempo. Ringkasan seperti ini kamu kirim ke pimpinan tiap Senin beserta langkah yang sudah diambil untuk tiap tagihan yang terlambat.",
          "Ketika pembayaran masuk, cocokkan dengan mutasi rekening, jangan hanya mengandalkan tangkapan layar bukti transfer dari klien. Kalau jumlah yang masuk lebih kecil dari tagihan, jangan langsung menuduh klien kurang bayar. Klien perusahaan kadang memotong pajak atas jasa sesuai kewajiban mereka dan memberikan bukti potongnya. Laporkan selisih seperti ini ke bagian keuangan, minta bukti potong dari klien, dan biarkan keuangan yang memastikan perlakuannya.",
        ],
      },
      {
        title: "Menagih dengan teratur",
        body: [
          "Penagihan yang baik terasa seperti layanan. Kirim pengingat ramah tiga sampai lima hari sebelum jatuh tempo, sertakan lagi berkas invoicenya, dan tanyakan apakah ada dokumen yang kurang. Pada hari jatuh tempo, periksa rekening. Kalau belum masuk, hubungi kontak keuangan keesokan harinya dengan nada datar dan pertanyaan yang jelas: kapan pembayaran dijadwalkan dan apa yang menghambat.",
          "Pesan pengingat cukup tiga kalimat: nomor dan jumlah invoice, tanggal jatuh tempo, dan tawaran bantuan kalau ada dokumen yang kurang. Hindari kalimat yang menyalahkan. Sering kali penyebab keterlambatan ada di meja lain, misalnya berita acara belum ditandatangani atasan kontakmu, dan nada yang baik membuat kontakmu mau membantu mendorongnya.",
          "Kalau seminggu berlalu tanpa kepastian, naikkan ke pemimpin proyek atau pimpinan di pihakmu dan ke atasan kontak di pihak klien. Catat tiap komunikasi di tabel piutang: tanggal, lewat apa, dengan siapa, dan janji yang diberikan. Langkah yang lebih keras, seperti menunda pekerjaan sesuai pasal kontrak atau mengirim surat teguran resmi, diputuskan pimpinan. Tugasmu memastikan pimpinan menerima data yang lengkap dan tepat waktu untuk memutuskan.",
        ],
      },
      {
        title: "Pelunasan setelah acara",
        body: [
          "Termin terakhir paling sering molor karena semangat kedua pihak sudah turun setelah acara selesai. Percepat dengan menyiapkan dokumen penutup sejak sebelum hari acara: berita acara serah terima pekerjaan yang ditandatangani wakil klien pada hari acara atau sehari sesudahnya, dokumentasi, dan laporan singkat. Kirim invoice pelunasan bersama dokumen itu paling lambat dalam beberapa hari kerja setelah acara.",
          "Kalau klien menahan pelunasan karena ada keluhan, pisahkan dua hal. Keluhannya ditangani lewat jalur layanan klien dengan data dan itikad baik. Jumlah yang tidak disengketakan tetap diminta dibayar sesuai kontrak. Laporkan segera ke pimpinan, karena keputusan memberi potongan sebagai penyelesaian keluhan ada di tangan mereka.",
        ],
      },
      {
        title: "Contoh kasus: invoice benar, alamat salah",
        body: [
          "Sebuah EO menyelesaikan pameran untuk perusahaan properti dan mengirim invoice pelunasan Rp45 juta lewat WhatsApp ke manajer pemasaran yang selama ini menjadi kontak. Manajer itu membalas dengan jempol. Enam minggu kemudian uang belum masuk. Setelah ditelusuri, bagian keuangan klien tidak pernah menerima invoice itu. Prosedur mereka mensyaratkan invoice asli bermaterai dikirim ke kantor pusat dengan nomor purchase order dan berita acara, dan pembayaran hanya diproses dua kali sebulan.",
          "EO kehilangan enam minggu dan harus menalangi pembayaran vendor dari kas kantor. Semua itu bisa dihindari dengan satu pertanyaan saat kontrak disusun: bagaimana prosedur penagihan di perusahaan Anda. Jawabannya dicatat di folder proyek, mencakup nama dan kontak petugas keuangan, dokumen yang wajib dilampirkan, bentuk kiriman, dan jadwal pembayaran mereka.",
        ],
      },
    ],
    points: [
      "Invoice adalah permintaan pembayaran, sedangkan kuitansi adalah pengakuan bahwa uang sudah diterima.",
      "Invoice memuat nomor berurutan, tanggal jatuh tempo, rujukan kontrak atau purchase order, uraian termin, dan rekening atas nama perusahaan.",
      "Jumlah seluruh invoice termin harus sama dengan nilai kontrak, dan pekerjaan tambahan ditagih dengan merujuk persetujuan tertulisnya.",
      "Prosedur penagihan klien ditanyakan sejak kontrak disusun dan dicatat di folder proyek.",
      "Pembayaran masuk dicocokkan dengan mutasi rekening, dan selisih karena potongan pajak dilaporkan ke bagian keuangan.",
      "Pengingat dikirim sebelum jatuh tempo, dan tiap komunikasi penagihan dicatat di tabel piutang.",
      "Berita acara serah terima yang disiapkan sebelum hari acara mempercepat pelunasan.",
    ],
    evidence_brief: "Buat tabel piutang untuk semua invoice yang masih terbuka di kantor (atau tiga invoice contoh dari atasan) lengkap dengan umur tagihan. Tulis draf pesan pengingat sebelum jatuh tempo dan pesan tindak lanjut sehari setelah jatuh tempo.",
    sources: [S.howInvoice, S.paymentTerms, S.unpaid],
    questions: [
      {
        stem: "Kontrak Rp120 juta dengan termin 50, 40, dan 10 persen. Dua termin pertama sudah dibayar penuh. Berapa sisa piutang?",
        options: ["Rp12 juta", "Rp48 juta", "Rp60 juta", "Rp24 juta"],
        correct_index: 0,
        explanation: "Termin pertama Rp60 juta dan kedua Rp48 juta berjumlah Rp108 juta. Sisa piutang Rp120 juta dikurangi Rp108 juta sama dengan Rp12 juta.",
      },
      {
        stem: "Klien korporat mentransfer sedikit lebih kecil dari nilai invoice dan menyebut ada potongan pajak. Apa langkahmu?",
        options: [
          "Menagih selisihnya saat itu juga dengan nada keras",
          "Mengabaikan selisihnya",
          "Menerbitkan invoice baru sebesar selisihnya",
          "Meminta bukti potong dari klien dan melaporkannya ke bagian keuangan",
        ],
        correct_index: 3,
        explanation: "Klien perusahaan bisa punya kewajiban memotong pajak atas jasa. Bukti potong dan pemeriksaan bagian keuangan memastikan selisih itu memang potongan yang sah.",
      },
      {
        stem: "Kapan pengingat pertama atas sebuah invoice sebaiknya dikirim?",
        options: [
          "Sebulan setelah jatuh tempo",
          "Beberapa hari sebelum jatuh tempo",
          "Setelah pimpinan menegur",
          "Bersamaan dengan surat teguran resmi",
        ],
        correct_index: 1,
        explanation: "Pengingat sebelum jatuh tempo memberi klien waktu melengkapi dokumen yang kurang dan membuat penagihan terasa sebagai layanan.",
      },
      {
        stem: "Klien menahan pelunasan Rp20 juta karena kecewa pada kualitas video dokumentasi senilai Rp5 juta. Pendekatan mana yang tepat?",
        options: [
          "Menghapus seluruh tagihan supaya klien senang",
          "Menghentikan komunikasi sampai klien membayar",
          "Menangani keluhan video secara terpisah, meminta bagian yang tidak disengketakan dibayar, dan melapor ke pimpinan",
          "Mengancam membawa ke pengadilan pada hari yang sama",
        ],
        correct_index: 2,
        explanation: "Keluhan dan tagihan dipisahkan. Jumlah yang tidak disengketakan tetap ditagih, sedangkan penyelesaian keluhan diputuskan pimpinan.",
      },
      {
        stem: "Informasi apa yang perlu kamu tanyakan ke klien korporat saat kontrak disusun supaya pembayaran lancar?",
        options: [
          "Gaji manajer pemasarannya",
          "Prosedur penagihan mereka: ke siapa invoice dikirim, dokumen pendamping, dan jadwal pembayaran",
          "Daftar EO lain yang pernah mereka pakai",
          "Jumlah karyawan bagian keuangan",
        ],
        correct_index: 1,
        explanation: "Invoice yang benar tetapi salah alamat atau kurang dokumen tidak akan diproses. Prosedur penagihan klien perlu diketahui sejak awal.",
      },
    ],
  },
  {
    slug: "mkt-kas",
    title: "Pencatatan kas event: bukti transaksi, kas kecil, rekonsiliasi",
    curriculum_ref: "Marketing dan admin 9",
    phase_id: 3, week_from: 9, week_to: 9, sort_order: 9,
    summary: "Modul ini membahas cara mencatat uang masuk dan keluar selama proyek: bukti apa yang harus ada, cara mengelola kas kecil dan uang muka kerja crew, serta cara mencocokkan catatan dengan rekening bank. Catatan yang tertib membuat laporan akhir bisa disusun cepat dan dipercaya.",
    units: [unit("SITXFIN009"), unit("BSBFIN401")],
    university: [],
    sections: [
      {
        title: "Satu transaksi, satu bukti, satu catatan",
        body: [
          "Aturan dasar pencatatan kas: setiap uang yang masuk atau keluar punya bukti dan dicatat pada hari yang sama. Bukti uang masuk berupa mutasi rekening atau kuitansi yang kamu terbitkan. Bukti uang keluar berupa nota, kuitansi, invoice vendor, atau bukti transfer. Buku kas proyek, yang cukup berupa spreadsheet, memuat tanggal, uraian, pos anggaran, nomor bukti, uang masuk, uang keluar, dan saldo.",
          "Kolom pos anggaran menghubungkan tiap pengeluaran dengan baris di RAB. Dengan begitu kamu bisa melihat kapan saja berapa yang sudah terpakai dari tiap pos. Misalnya pos dekorasi dianggarkan Rp12 juta dan catatan menunjukkan Rp10,5 juta sudah keluar, berarti sisa Rp1,5 juta. Tanpa kolom ini, kelebihan belanja baru ketahuan setelah acara, ketika sudah tidak ada yang bisa dilakukan.",
          "Contoh tiga baris buku kas: 3 Oktober, termin pertama klien masuk Rp50 juta, bukti mutasi rekening, saldo Rp50 juta. 4 Oktober, uang muka vendor panggung keluar Rp10 juta, pos panggung, bukti transfer nomor 001, saldo Rp40 juta. 5 Oktober, cetak spanduk keluar Rp1,5 juta, pos promosi, nota nomor 002, saldo Rp38,5 juta. Saldo di baris terakhir harus selalu bisa dicocokkan dengan uang yang benar-benar ada di rekening dan kas.",
        ],
      },
      {
        title: "Bukti yang layak dan cara menyimpannya",
        body: [
          "Bukti yang baik menyebut tanggal, nama penjual, barang atau jasa yang dibeli, jumlah, dan total. Nota tulisan tangan dari toko kecil tetap sah dipakai sebagai bukti internal asal memuat hal tersebut dan ada cap atau tanda tangan penjual. Untuk pengeluaran tanpa nota, seperti parkir atau ongkos angkut dadakan, buat bukti pengganti berupa catatan yang ditandatangani crew yang membayar dan disetujui pemimpin proyek. Batasi pemakaiannya untuk jumlah kecil.",
          "Nota perlu diperiksa saat diterima, selagi crew yang berbelanja masih ada di depanmu. Cocokkan jumlah di nota dengan uang yang keluar, pastikan tanggalnya benar, dan tanyakan untuk pos apa barang itu dibeli. Nota yang memuat belanja pribadi bercampur dengan belanja proyek dipisahkan saat itu juga, dan hanya bagian proyek yang dicatat.",
          "Foto setiap nota begitu diterima, karena kertas termal memudar dalam beberapa bulan. Beri nomor urut pada nota, tulis nomor itu di buku kas, lalu simpan berkas foto dengan nama yang memuat nomor yang sama. Nota asli ditempel di kertas dan diarsipkan per proyek. Berapa lama dokumen keuangan wajib disimpan diatur oleh ketentuan pajak dan perusahaan, jadi ikuti arahan bagian keuangan dan jangan membuang arsip atas inisiatif sendiri.",
        ],
      },
      {
        title: "Kas kecil dengan dana tetap",
        body: [
          "Kas kecil adalah uang tunai untuk pengeluaran kecil yang tidak praktis dibayar lewat transfer. Cara yang lazim adalah sistem dana tetap. Kas kecil ditetapkan pada jumlah tertentu, misalnya Rp5 juta, dan dipegang satu orang. Setiap pengeluaran ditukar dengan nota. Pada saat apa pun, uang tunai ditambah nota harus sama dengan Rp5 juta.",
          "Ketika uang menipis, pemegang kas mengajukan pengisian kembali sebesar total nota. Misalkan nota terkumpul Rp3,2 juta dan uang tersisa Rp1,8 juta. Jumlahnya tepat Rp5 juta, lalu kas diisi Rp3,2 juta sehingga kembali ke Rp5 juta. Kalau uang yang tersisa ternyata Rp1,75 juta, ada selisih kurang Rp50.000. Selisih dicatat apa adanya, dicari sebabnya, dan dilaporkan. Menutup selisih dengan uang pribadi atau nota karangan menyembunyikan masalah yang nanti berulang dengan jumlah lebih besar.",
        ],
      },
      {
        title: "Uang muka kerja untuk crew",
        body: [
          "Pada hari persiapan dan hari acara, crew sering butuh uang tunai untuk belanja mendadak. Berikan sebagai uang muka kerja dengan tanda terima yang menyebut nama, jumlah, tujuan, dan tenggat pertanggungjawaban. Seorang crew logistik menerima Rp2 juta untuk membeli tali, lakban, dan es batu. Sore harinya ia menyerahkan nota senilai Rp1,7 juta dan mengembalikan Rp300.000. Rp1,7 juta ditambah Rp300.000 sama dengan Rp2 juta, sehingga uang mukanya selesai.",
          "Tetapkan tenggat pertanggungjawaban yang pendek, misalnya paling lambat dua hari kerja setelah acara, dan jangan memberi uang muka baru kepada orang yang belum menyelesaikan uang muka sebelumnya. Uang muka yang menggantung adalah sumber selisih kas paling umum di proyek event, karena setelah acara semua orang lelah dan nota tercecer di saku, tas, serta mobil operasional.",
        ],
      },
      {
        title: "Rekonsiliasi dengan rekening bank",
        body: [
          "Rekonsiliasi berarti mencocokkan buku kas dengan mutasi rekening baris demi baris, lalu menjelaskan setiap perbedaannya. Lakukan minimal seminggu sekali selama proyek dan sekali lagi saat penutupan. Tandai tiap transaksi yang muncul di kedua catatan. Yang tersisa tanpa tanda adalah bahan penelusuran.",
          "Contoh: buku kas menunjukkan saldo Rp42 juta, sedangkan rekening menunjukkan Rp44,5 juta. Setelah dicocokkan, ada transfer pendaftaran peserta Rp3 juta yang belum kamu catat dan pembayaran vendor Rp500.000 lewat transfer yang juga belum masuk buku. Rp42 juta ditambah Rp3 juta dikurangi Rp500.000 sama dengan Rp44,5 juta, sehingga kedua catatan cocok setelah buku kas dilengkapi. Kalau masih ada selisih yang tidak bisa dijelaskan, laporkan ke bagian keuangan hari itu juga.",
          "Rekonsiliasi hanya mungkin kalau uang proyek tidak bercampur dengan uang pribadi. Semua penerimaan masuk ke rekening perusahaan, dan pembayaran peserta atau klien tidak boleh ditampung di rekening pribadi staf walau hanya sementara.",
        ],
      },
      {
        title: "Contoh kasus: kas hari acara yang tidak bisa ditutup",
        body: [
          "Pada sebuah bazar akhir pekan, satu orang memegang kas kecil Rp10 juta sekaligus menerima uang sewa lapak tunai dari pedagang yang membayar di tempat. Uang sewa dimasukkan ke tas yang sama dengan kas kecil dan dipakai membayar tukang serta konsumsi. Malam harinya tas berisi Rp7,4 juta, nota tidak lengkap, dan tidak ada yang tahu berapa pedagang yang membayar tunai. Selisihnya tidak pernah bisa dijelaskan.",
          "Ada tiga pencegahan sederhana. Uang masuk dan uang keluar dipisah dalam dua kantong dengan dua catatan, dan penerimaan tunai tidak dipakai langsung untuk belanja. Setiap penerimaan tunai diberi kuitansi bernomor urut dengan salinan, sehingga jumlah kuitansi bisa dicocokkan dengan uang. Lalu penghitungan kas pada akhir hari dilakukan dua orang dan hasilnya ditandatangani keduanya sebelum pulang.",
        ],
      },
    ],
    points: [
      "Setiap uang masuk dan keluar punya bukti dan dicatat pada hari yang sama di buku kas proyek.",
      "Kolom pos anggaran di buku kas memperlihatkan sisa tiap pos RAB selama proyek masih berjalan.",
      "Nota difoto dan diberi nomor urut yang sama dengan nomor di buku kas, lalu aslinya diarsipkan per proyek.",
      "Pada kas kecil dengan dana tetap, uang tunai ditambah nota selalu sama dengan jumlah dana yang ditetapkan.",
      "Selisih kas dicatat apa adanya dan ditelusuri, tidak ditutup dengan uang pribadi atau nota karangan.",
      "Uang muka kerja crew dipertanggungjawabkan dengan nota dan pengembalian sisa dalam tenggat yang pendek.",
      "Rekonsiliasi mencocokkan buku kas dengan mutasi rekening, dan uang proyek tidak boleh bercampur dengan rekening pribadi.",
    ],
    evidence_brief: "Pegang simulasi kas kecil selama satu minggu dengan dana tetap yang ditentukan atasan. Catat tiap pengeluaran dengan nomor bukti, lakukan penghitungan kas di akhir minggu bersama satu rekan, dan tulis pengajuan pengisian kembalinya.",
    sources: [S.pettyCash, S.bankRec, S.recordKeeping],
    questions: [
      {
        stem: "Kas kecil ditetapkan Rp4 juta. Nota yang terkumpul Rp2,6 juta dan uang tunai tersisa Rp1,3 juta. Apa kesimpulannya?",
        options: [
          "Kas cocok dan tidak ada selisih",
          "Ada kelebihan Rp100.000",
          "Kas harus diisi Rp4 juta",
          "Ada selisih kurang Rp100.000 yang harus dicatat dan ditelusuri",
        ],
        correct_index: 3,
        explanation: "Nota Rp2,6 juta ditambah uang Rp1,3 juta sama dengan Rp3,9 juta, kurang Rp100.000 dari dana tetap Rp4 juta.",
      },
      {
        stem: "Crew menerima uang muka kerja Rp1,5 juta dan menyerahkan nota senilai Rp1,2 juta. Berapa yang harus ia kembalikan?",
        options: ["Rp200.000", "Rp300.000", "Rp1,2 juta", "Tidak ada"],
        correct_index: 1,
        explanation: "Rp1,5 juta dikurangi nota Rp1,2 juta sama dengan Rp300.000 yang dikembalikan supaya uang muka selesai.",
      },
      {
        stem: "Saldo buku kas Rp30 juta. Di rekening ada transfer klien Rp5 juta dan pembayaran vendor Rp2 juta yang belum dicatat di buku. Berapa saldo rekening kalau tidak ada perbedaan lain?",
        options: ["Rp33 juta", "Rp37 juta", "Rp27 juta", "Rp35 juta"],
        correct_index: 0,
        explanation: "Rp30 juta ditambah Rp5 juta dikurangi Rp2 juta sama dengan Rp33 juta.",
      },
      {
        stem: "Seorang peserta ingin membayar pendaftaran dengan transfer ke rekening pribadimu karena lebih cepat. Apa jawabanmu?",
        options: [
          "Menerima lalu meneruskan ke rekening kantor minggu depan",
          "Menerima asal jumlahnya kecil",
          "Mengarahkan pembayaran ke rekening perusahaan",
          "Menerima dan mencatatnya sebagai kas kecil",
        ],
        correct_index: 2,
        explanation: "Uang proyek yang bercampur dengan rekening pribadi membuat rekonsiliasi tidak mungkin dan menimbulkan kecurigaan. Semua penerimaan masuk ke rekening perusahaan.",
      },
      {
        stem: "Mengapa buku kas diberi kolom pos anggaran?",
        options: [
          "Supaya tabel terlihat penuh",
          "Supaya sisa tiap pos RAB bisa dipantau selama proyek berjalan",
          "Supaya nota tidak perlu disimpan",
          "Supaya pajak dihitung otomatis",
        ],
        correct_index: 1,
        explanation: "Dengan pos anggaran di tiap baris, kelebihan belanja terlihat saat masih bisa dicegah.",
      },
    ],
  },
  {
    slug: "mkt-vendor",
    title: "Vendor: pemilihan, purchase order, dan pembayaran",
    curriculum_ref: "Marketing dan admin 10",
    phase_id: 3, week_from: 10, week_to: 10, sort_order: 10,
    summary: "Kamu belajar membandingkan penawaran vendor secara adil, menulis purchase order yang jelas, dan membayar vendor berdasarkan apa yang benar-benar diterima. Sebagian besar biaya event mengalir ke vendor, sehingga ketelitian di sini langsung terasa di margin.",
    units: [unit("SITEEVT026"), unit("SITXMGT005")],
    university: [],
    sections: [
      {
        title: "Pembagian peran dengan tim produksi",
        body: [
          "Dalam urusan vendor, tim produksi dan admin punya bagian masing-masing. Tim produksi menentukan spesifikasi teknis: daya sound system, ukuran rigging, jenis tenda. Admin mengurus sisi dagangnya: meminta penawaran, membandingkan, menerbitkan purchase order, memeriksa tagihan, dan menjadwalkan pembayaran. Pemisahan ini juga berfungsi sebagai kendali, karena orang yang memilih barang tidak sekaligus menjadi orang yang membayar.",
          "Kantor biasanya punya daftar vendor langganan untuk tiap kategori beserta catatan kinerjanya. Daftar ini kamu rawat. Setiap selesai proyek, tambahkan catatan singkat tentang ketepatan waktu, kondisi barang, sikap crew vendor, dan kecocokan tagihan dengan pesanan. Catatan itu lebih berguna daripada ingatan ketika enam bulan kemudian seseorang bertanya apakah vendor tenda yang itu layak dipakai lagi.",
        ],
      },
      {
        title: "Meminta dan membandingkan penawaran",
        body: [
          "Untuk pos bernilai besar, mintalah penawaran dari beberapa vendor, misalnya tiga, dengan spesifikasi tertulis yang sama: barang, jumlah, ukuran, tanggal dan jam pasang serta bongkar, lokasi, dan syarat khusus. Tanpa spesifikasi yang sama, kamu membandingkan hal yang berbeda. Penawaran tenda Rp650.000 per unit terlihat lebih murah dari Rp750.000, sampai ketahuan bahwa yang pertama belum termasuk ongkos kirim, lantai, dan tenaga pasang.",
          "Bandingkan dalam satu tabel dengan baris yang sama untuk tiap vendor: harga total termasuk semua biaya ikutan, syarat pembayaran, pengalaman di acara sejenis, kondisi barang (lihat langsung kalau bisa), ketersediaan cadangan, dan kecepatan mereka menanggapi. Harga termurah tidak selalu dipilih. Vendor sound yang lebih mahal Rp2 juta tetapi membawa teknisi dan perangkat cadangan bisa menyelamatkan acara ketika satu mixer mati. Tulis alasan pemilihan dalam satu kalimat di tabel itu.",
          "Lengkapi contoh tenda tadi. Vendor pertama menawarkan Rp650.000 per unit untuk 20 unit, yaitu Rp13 juta, ditambah ongkos kirim Rp1 juta, lantai Rp1,5 juta, dan tenaga pasang Rp1 juta. Totalnya Rp16,5 juta. Vendor kedua menawarkan Rp750.000 per unit sudah termasuk semuanya, yaitu Rp15 juta. Setelah disamakan, vendor yang tampak lebih mahal ternyata lebih murah Rp1,5 juta.",
        ],
      },
      {
        title: "Menulis purchase order",
        body: [
          "Purchase order (PO) adalah pesanan tertulis dari EO kepada vendor. Setelah vendor menyetujuinya, PO menjadi pegangan kedua pihak. Isinya: nomor PO, tanggal, nama proyek, data vendor, uraian barang atau jasa dengan spesifikasi, jumlah, harga satuan, total, tanggal dan jam serta lokasi pengiriman, nama penerima di lapangan, syarat pembayaran, dan ketentuan kalau barang kurang, rusak, atau terlambat.",
          "Pesanan lewat telepon atau pesan singkat tanpa PO adalah sumber sengketa. Vendor mengingat 20 tenda, kamu mengingat 18, dan tidak ada yang bisa membuktikan. Untuk vendor kecil yang tidak terbiasa dengan dokumen formal, PO boleh sederhana, misalnya satu halaman PDF yang dikirim lewat WhatsApp dan dibalas setuju. Yang perlu ada adalah rincian tertulis dan persetujuan yang bisa ditunjukkan kembali. Nilai PO dicatat ke pos RAB yang sesuai sebagai komitmen walau uangnya belum keluar.",
          "Pencatatan komitmen ini mencegah pos terlampaui tanpa disadari. Kalau pos tenda dianggarkan Rp16 juta dan PO senilai Rp15 juta sudah terbit, sisa yang boleh dipesan tinggal Rp1 juta walau buku kas baru mencatat uang muka Rp7,5 juta. Orang yang hanya melihat uang keluar akan mengira masih ada Rp8,5 juta.",
        ],
      },
      {
        title: "Uang muka dan jadwal pembayaran vendor",
        body: [
          "Kebanyakan vendor meminta uang muka untuk mengunci tanggal. Sesuaikan jadwal pembayaran vendor dengan termin dari klien supaya kas proyek tidak minus. Kalau termin kedua klien baru masuk dua minggu sebelum acara, usahakan pelunasan vendor jatuh setelah tanggal itu. Buat kalender pembayaran sederhana yang memuat tanggal, vendor, jumlah, dan sumber dananya.",
          "Contoh hitungannya: PO tenda 20 unit dengan harga Rp750.000 per unit bernilai Rp15 juta. Uang muka 50 persen berarti Rp7,5 juta dibayar saat pemesanan dan Rp7,5 juta setelah acara. Bayar ke rekening atas nama usaha vendor seperti tertulis di PO, simpan bukti transfernya, dan minta kuitansi. Kalau vendor meminta pembayaran ke rekening lain yang namanya berbeda, konfirmasikan dulu lewat telepon ke kontak yang sudah kamu kenal dan laporkan ke atasan.",
        ],
      },
      {
        title: "Memeriksa sebelum melunasi",
        body: [
          "Sebelum melunasi, cocokkan tiga dokumen: PO (apa yang dipesan), tanda terima barang atau berita acara di lapangan (apa yang diterima), dan invoice vendor (apa yang ditagih). Ketiganya harus menyebut barang, jumlah, dan harga yang sama. Karena itu orang lapangan yang menerima barang perlu mengisi tanda terima sederhana pada hari itu juga: berapa yang datang, jam berapa, dan kondisinya.",
          "Tanda terima cukup setengah halaman dan bisa diisi di ponsel. Mintalah foto barang saat tiba sebagai lampiran, terutama untuk barang sewaan yang nanti dikembalikan, karena foto itu juga melindungi EO kalau vendor menagih kerusakan yang sudah ada sejak awal.",
          "Lanjutkan contoh tadi. Pada hari acara hanya 18 tenda yang terpasang karena dua rusak di jalan, dan tim lapangan mencatatnya di tanda terima yang ditandatangani crew vendor. Tagihan yang benar adalah 18 x Rp750.000, yaitu Rp13,5 juta. Uang muka Rp7,5 juta sudah dibayar, sehingga sisa yang dilunasi tinggal Rp6 juta. Kalau kekurangan itu sampai merugikan acara, pembicaraan ganti ruginya merujuk ketentuan di PO.",
        ],
      },
      {
        title: "Contoh kasus dan etika dengan vendor",
        body: [
          "Pada sebuah resepsi pernikahan, admin melunasi vendor kursi segera setelah menerima invoice untuk 500 kursi futura bersarung. Seminggu kemudian koordinator lapangan bercerita bahwa 60 kursi datang tanpa sarung dan diganti seadanya. Karena pelunasan sudah dilakukan dan tidak ada catatan penerimaan, posisi tawar EO untuk meminta potongan sudah lemah. Urutan yang benar adalah tanda terima lapangan dulu, pencocokan, baru pelunasan.",
          "Dari sisi etika, bayar vendor sesuai tenggat yang dijanjikan. Vendor yang dibayar tepat waktu akan memprioritaskan kamu pada tanggal ramai dan mau membantu saat ada kebutuhan mendadak. Tolak pemberian pribadi dari vendor yang dimaksudkan memengaruhi pemilihan, dan laporkan tawaran seperti itu ke atasan. Kalau kamu punya hubungan keluarga atau usaha dengan salah satu calon vendor, sampaikan sejak awal supaya orang lain yang memutuskan.",
        ],
      },
    ],
    points: [
      "Tim produksi menetapkan spesifikasi teknis, sedangkan admin mengurus penawaran, purchase order, pemeriksaan tagihan, dan pembayaran.",
      "Penawaran vendor dibandingkan dengan spesifikasi tertulis yang sama dan harga total termasuk biaya ikutan.",
      "Purchase order memuat spesifikasi, jumlah, harga, waktu dan lokasi pengiriman, syarat pembayaran, dan ketentuan kalau barang kurang atau terlambat.",
      "Jadwal pembayaran vendor disesuaikan dengan termin dari klien supaya kas proyek tidak minus.",
      "Pelunasan dilakukan setelah purchase order, tanda terima lapangan, dan invoice vendor cocok.",
      "Vendor dibayar menurut jumlah yang benar-benar diterima, misalnya 18 dari 20 tenda.",
      "Pemberian pribadi dari vendor ditolak dan hubungan pribadi dengan calon vendor disampaikan sejak awal.",
    ],
    evidence_brief: "Untuk satu kebutuhan nyata atau simulasi (misalnya sewa 200 kursi dan 10 meja), tulis spesifikasi, minta tiga penawaran, dan susun tabel perbandingannya. Lalu buat purchase order satu halaman untuk vendor yang kamu pilih beserta alasan pemilihannya.",
    sources: [S.exeterBudget, S.prepContract, S.cmp],
    questions: [
      {
        stem: "PO berisi 30 meja dengan harga Rp100.000 per unit dan uang muka 50 persen sudah dibayar. Pada hari acara hanya 28 meja yang datang. Berapa sisa yang dilunasi?",
        options: ["Rp1,5 juta", "Rp1,4 juta", "Rp1,3 juta", "Rp2,8 juta"],
        correct_index: 2,
        explanation: "Nilai PO Rp3 juta sehingga uang muka Rp1,5 juta. Tagihan yang benar 28 x Rp100.000 sama dengan Rp2,8 juta, dan sisanya Rp2,8 juta dikurangi Rp1,5 juta sama dengan Rp1,3 juta.",
      },
      {
        stem: "Tiga dokumen apa yang dicocokkan sebelum melunasi vendor?",
        options: [
          "Purchase order, tanda terima lapangan, dan invoice vendor",
          "Brief, proposal, dan kontrak klien",
          "RAB, rundown, dan daftar tamu",
          "Kuitansi, kartu nama vendor, dan foto acara",
        ],
        correct_index: 0,
        explanation: "Ketiganya menunjukkan apa yang dipesan, apa yang diterima, dan apa yang ditagih. Pelunasan dilakukan kalau ketiganya cocok.",
      },
      {
        stem: "Vendor A menawarkan tenda Rp650.000 per unit belum termasuk kirim dan pasang, vendor B Rp750.000 sudah termasuk semuanya. Bagaimana cara membandingkannya?",
        options: [
          "Memilih A karena harga satuannya lebih rendah",
          "Memilih B karena lebih mahal berarti lebih bagus",
          "Mengundi supaya adil",
          "Meminta A melengkapi biaya kirim dan pasang, lalu membandingkan harga total dengan spesifikasi yang sama",
        ],
        correct_index: 3,
        explanation: "Perbandingan yang adil memakai harga total untuk spesifikasi yang sama. Harga satuan yang rendah bisa menyembunyikan biaya ikutan.",
      },
      {
        stem: "Sehari sebelum pelunasan, vendor mengirim pesan meminta transfer ke rekening atas nama orang lain. Apa yang kamu lakukan?",
        options: [
          "Langsung mentransfer supaya vendor tidak marah",
          "Mengonfirmasi lewat telepon ke kontak yang sudah dikenal dan melapor ke atasan sebelum membayar",
          "Membatalkan seluruh pesanan",
          "Membayar tunai tanpa kuitansi",
        ],
        correct_index: 1,
        explanation: "Perubahan rekening tujuan adalah tanda yang perlu diperiksa. Konfirmasi lewat jalur yang sudah dikenal mencegah salah bayar atau penipuan.",
      },
      {
        stem: "Seorang vendor menawarkan hadiah pribadi kalau kamu memilih penawarannya. Sikap yang benar?",
        options: [
          "Menerima asal harganya tetap wajar",
          "Menerima lalu membaginya dengan tim",
          "Menolak dan melaporkannya ke atasan",
          "Menerima tetapi tidak memilih vendor itu",
        ],
        correct_index: 2,
        explanation: "Pemberian yang dimaksudkan memengaruhi pemilihan merusak kendali dan kepercayaan. Tawaran seperti itu ditolak dan dilaporkan.",
      },
    ],
  },
  {
    slug: "mkt-layanan",
    title: "Layanan klien selama proyek dan pencatatan hubungan (CRM sederhana)",
    curriculum_ref: "Marketing dan admin 11",
    phase_id: 4, week_from: 11, week_to: 11, sort_order: 11,
    summary: "Modul ini membahas cara menjaga komunikasi dengan klien dari kontrak sampai hari acara, menangani permintaan tambahan dan keluhan, serta mencatat riwayat hubungan dalam CRM sederhana. Klien yang merasa diurus cenderung memesan lagi dan merekomendasikan EO ke orang lain.",
    units: [unit("SITXCCS015"), unit("SITXCOM010")],
    university: [],
    sections: [
      {
        title: "Satu pintu komunikasi",
        body: [
          "Sejak kontrak ditandatangani, sepakati dengan klien siapa yang menjadi penghubung di tiap pihak. Dari sisi EO, biasanya kamu atau pemimpin proyek. Dari sisi klien, satu orang yang berwenang memberi persetujuan. Tanpa kesepakatan ini, tiga orang dari pihak klien mengirim tiga permintaan berbeda ke tiga orang di timmu, dan tidak ada yang tahu versi mana yang berlaku.",
          "Buat grup obrolan proyek untuk koordinasi harian, tetapi tetapkan aturan bahwa keputusan yang menyangkut biaya, lingkup, atau jadwal dikonfirmasi lewat pesan ringkasan atau email yang mudah dicari kembali. Obrolan grup cepat tenggelam. Kebiasaan yang membantu: setelah telepon atau rapat, kirim tiga sampai lima baris berisi hal yang diputuskan, siapa mengerjakan apa, dan tenggatnya.",
          "Contoh ringkasan setelah rapat: disepakati gedung A untuk 14 November; klien mengirim daftar tamu final paling lambat 30 Oktober; EO mengirim dua pilihan desain panggung pada Rabu; tambahan layar di sisi kanan disetujui dengan biaya Rp3 juta dan masuk invoice termin kedua. Minta klien membalas dengan kata setuju atau koreksi. Empat baris seperti ini menggantikan perdebatan panjang sebulan kemudian tentang siapa pernah berkata apa.",
        ],
      },
      {
        title: "Kabar berkala dan pengelolaan harapan",
        body: [
          "Klien yang tidak mendapat kabar akan menganggap tidak ada yang dikerjakan. Kirim laporan kemajuan secara berkala, misalnya tiap Jumat, dengan susunan tetap: yang selesai minggu ini, yang dikerjakan minggu depan, hal yang menunggu keputusan klien beserta tenggatnya, dan risiko yang perlu mereka ketahui. Laporan pendek yang rutin lebih berguna daripada laporan panjang yang datang sesekali.",
          "Sampaikan kabar buruk lebih awal dan sertai dengan pilihan jalan keluar. Kalau band yang diminta ternyata tidak bisa pada tanggal acara, beri tahu klien pada hari yang sama bersama dua pengganti yang sudah kamu periksa ketersediaannya. Klien bisa menerima masalah yang disampaikan terbuka, tetapi sulit memaafkan masalah yang mereka temukan sendiri pada hari acara. Hindari juga menjanjikan sesuatu sebelum memeriksanya ke tim produksi.",
          "Atur juga harapan soal waktu tanggap. Sampaikan sejak awal jam kerja tim, berapa lama biasanya pesan dibalas, dan nomor yang dihubungi untuk hal mendesak. Klien yang tahu bahwa pesan malam hari dijawab esok pagi tidak akan merasa diabaikan, dan kamu tidak terdorong menjawab terburu-buru tanpa memeriksa data.",
        ],
      },
      {
        title: "Menangani permintaan tambahan",
        body: [
          "Permintaan tambahan adalah hal wajar dan sering menjadi sumber pendapatan. Yang perlu dijaga adalah prosesnya. Terima permintaannya, periksa ke produksi apakah bisa dipenuhi dalam waktu yang ada, hitung biayanya, lalu kirim konfirmasi tertulis yang memuat rincian, harga, dan batas waktu persetujuan. Kerjakan setelah klien membalas setuju.",
          "Contoh: tiga hari sebelum resepsi, keluarga pengantin meminta tambahan 100 kursi karena tamu bertambah. Vendor menyanggupi dengan harga Rp15.000 per kursi termasuk kirim, sehingga biayanya Rp1,5 juta. Harga ke klien mengikuti kebijakan margin kantor. Kamu mengirim pesan berisi jumlah kursi, harga, dan catatan bahwa tata letak akan berubah sehingga lorong tengah menyempit. Dengan begitu klien menyetujui biaya dan juga akibatnya. Persetujuan itu kamu simpan dan teruskan ke admin sebagai dasar invoice tambahan.",
        ],
      },
      {
        title: "Menangani keluhan",
        body: [
          "Ketika klien mengeluh, urutan yang membantu adalah: dengarkan sampai selesai tanpa membela diri, ulangi keluhannya untuk memastikan kamu paham, akui dampaknya bagi mereka, lalu sampaikan apa yang akan kamu lakukan dan kapan. Jangan menjanjikan ganti rugi atau potongan harga di tempat, karena itu wewenang pimpinan. Yang bisa kamu janjikan adalah waktu: kapan kamu kembali dengan jawaban.",
          "Pada hari acara, dahulukan perbaikan sebelum mencari siapa yang salah. Kalau pendingin ruangan di area VIP mati, pindahkan kipas dan hubungi teknisi dulu. Catatan kejadian, jam, dan tindakan yang diambil ditulis setelah keadaan terkendali. Catatan ini berguna ketika keluhan dibahas lagi setelah acara, karena ingatan kedua pihak biasanya sudah berbeda. Keluhan yang menjadi sengketa atau menyangkut tuntutan uang diteruskan ke pimpinan beserta catatan itu.",
        ],
      },
      {
        title: "CRM sederhana di spreadsheet",
        body: [
          "CRM (customer relationship management) dalam bentuk paling sederhana adalah catatan terpusat tentang setiap klien dan riwayat hubungan dengannya. EO kecil tidak butuh perangkat lunak mahal untuk memulai. Satu spreadsheet dengan dua lembar sudah cukup. Lembar pertama berisi data klien: lembaga, kontak dan jabatan, pengambil keputusan, segmen, sumber perkenalan, dan tanggal tertentu seperti ulang tahun perusahaan.",
          "Lembar kedua berisi riwayat: tanggal, jenis interaksi (rapat, penawaran, proyek, keluhan, ucapan), ringkasan, nilai proyek, dan langkah berikutnya. Setelah proyek selesai, tambahkan catatan tentang selera klien, hal yang mereka puji, hal yang mereka keluhkan, dan kebiasaan pembayaran mereka. Data pribadi di dalamnya dipakai untuk keperluan kerja, disimpan di tempat yang aksesnya terbatas, dan tidak dibagikan ke pihak luar.",
          "Kebiasaan mengisi lebih menentukan daripada alatnya. Sisihkan lima menit setelah tiap rapat atau telepon untuk menambah satu baris riwayat, dan buka daftar langkah berikutnya tiap Senin bersama daftar prospek. Catat pula hal kecil yang klien sebut sambil lalu, misalnya direktur mereka tidak suka acara yang molor atau bagian keuangan mereka tutup buku tiap tanggal 25. Hal seperti itu membuat klien merasa dikenal ketika kamu menghubungi lagi tahun depan.",
        ],
      },
      {
        title: "Contoh kasus: klien lama yang terlupakan",
        body: [
          "Sebuah EO sukses mengerjakan gathering tahunan sebuah perusahaan asuransi. Marketing yang menangani pindah kerja dan semua riwayat hanya ada di ponselnya. Tahun berikutnya tidak ada yang menghubungi klien itu. Ketika staf baru akhirnya menelepon pada bulan September, klien sudah mengontrak EO lain sejak Juli dan berkata mereka mengira EO lama sudah tidak berminat.",
          "Dengan CRM, baris klien itu akan memuat catatan bahwa gathering mereka selalu diadakan bulan November dan anggarannya disetujui sekitar bulan Juni, dengan langkah berikutnya bertanggal Mei. Siapa pun yang membuka daftar pada bulan Mei tahu harus menelepon. Menjual lagi ke klien lama yang puas jauh lebih ringan daripada mencari klien baru, karena kepercayaan sudah ada dan kamu sudah tahu cara kerja mereka.",
        ],
      },
    ],
    points: [
      "Tiap pihak menunjuk satu penghubung, dan keputusan soal biaya, lingkup, atau jadwal dikonfirmasi tertulis.",
      "Laporan kemajuan berkala memuat yang selesai, yang berikutnya, keputusan yang ditunggu dari klien, dan risiko.",
      "Kabar buruk disampaikan pada hari yang sama bersama pilihan jalan keluar.",
      "Permintaan tambahan diperiksa ke produksi, dihitung biayanya, dan dikerjakan setelah klien menyetujui rincian serta akibatnya.",
      "Keluhan ditangani dengan mendengar, mengulang, mengakui dampak, dan memberi waktu jawaban, sedangkan ganti rugi diputuskan pimpinan.",
      "CRM sederhana menyimpan data klien, riwayat interaksi, dan langkah berikutnya yang bertanggal di satu tempat bersama.",
    ],
    evidence_brief: "Buat CRM dua lembar di spreadsheet dan isi dengan lima klien lama kantor beserta riwayat proyeknya. Untuk tiap klien, tulis langkah berikutnya yang bertanggal, lalu kirim satu contoh laporan kemajuan mingguan untuk proyek yang sedang berjalan.",
    sources: [S.customers, S.selling, S.cmp],
    questions: [
      {
        stem: "Band pilihan klien ternyata tidak bisa pada tanggal acara. Kapan dan bagaimana kamu menyampaikannya?",
        options: [
          "Menunggu sampai dekat hari acara supaya klien tidak panik",
          "Pada hari yang sama, bersama dua pengganti yang sudah diperiksa ketersediaannya",
          "Tidak disampaikan dan langsung diganti band lain",
          "Meminta vendor band yang menjelaskan sendiri ke klien",
        ],
        correct_index: 1,
        explanation: "Kabar buruk yang disampaikan lebih awal dengan pilihan jalan keluar memberi klien waktu memutuskan dan menjaga kepercayaan.",
      },
      {
        stem: "Klien meminta tambahan 80 kursi. Vendor memberi harga Rp15.000 per kursi. Berapa biaya tambahan dari vendor?",
        options: ["Rp800.000", "Rp1 juta", "Rp1,5 juta", "Rp1,2 juta"],
        correct_index: 3,
        explanation: "80 kursi x Rp15.000 sama dengan Rp1,2 juta. Harga ke klien kemudian mengikuti kebijakan margin kantor.",
      },
      {
        stem: "Klien marah karena layar LED sempat mati 10 menit dan menuntut potongan harga saat itu juga. Jawaban mana yang tepat?",
        options: [
          "Mendengarkan, mengakui dampaknya, dan berjanji kembali dengan jawaban pada waktu tertentu setelah berbicara dengan pimpinan",
          "Langsung menyetujui potongan 20 persen",
          "Menjelaskan bahwa itu sepenuhnya salah vendor",
          "Meminta klien mengajukan keluhan tertulis dulu sebelum mau mendengarkan",
        ],
        correct_index: 0,
        explanation: "Potongan harga adalah wewenang pimpinan. Yang bisa dijanjikan saat itu adalah perhatian dan waktu jawaban yang pasti.",
      },
      {
        stem: "Kolom mana di CRM yang akan mencegah klien tahunan terlupa dihubungi?",
        options: [
          "Alamat kantor klien",
          "Nama vendor yang dipakai",
          "Langkah berikutnya yang bertanggal",
          "Jumlah foto dokumentasi",
        ],
        correct_index: 2,
        explanation: "Langkah berikutnya yang bertanggal memberi tahu siapa pun yang membuka daftar kapan klien itu harus dihubungi lagi.",
      },
      {
        stem: "Tiga orang dari pihak klien mengirim permintaan yang saling bertentangan ke anggota tim yang berbeda. Apa perbaikan yang paling mendasar?",
        options: [
          "Mengerjakan permintaan yang datang paling akhir",
          "Menyepakati satu penghubung berwenang di tiap pihak dan mengonfirmasi keputusan secara tertulis",
          "Mengerjakan semua permintaan sekaligus",
          "Keluar dari grup obrolan proyek",
        ],
        correct_index: 1,
        explanation: "Satu pintu komunikasi dan konfirmasi tertulis memastikan hanya ada satu versi keputusan yang berlaku.",
      },
    ],
  },
  {
    slug: "mkt-laporan",
    title: "Laporan akhir: realisasi anggaran, laporan sponsor, evaluasi",
    curriculum_ref: "Marketing dan admin 12",
    phase_id: 4, week_from: 12, week_to: 12, sort_order: 12,
    summary: "Modul penutup ini membahas cara menutup proyek: membandingkan realisasi dengan anggaran, menyusun laporan untuk sponsor dan klien, serta menjalankan evaluasi yang menghasilkan perbaikan nyata. Laporan yang baik menjadi bahan menjual untuk acara berikutnya.",
    units: [unit("BSBFIN401"), unit("SITXMGT006")],
    university: [],
    sections: [
      {
        title: "Menutup administrasi proyek",
        body: [
          "Laporan akhir hanya bisa dipercaya kalau angkanya sudah final. Sebelum menulis, selesaikan daftar penutupan: semua uang muka kerja crew sudah dipertanggungjawabkan, semua invoice vendor sudah diterima dan dicocokkan, kas kecil sudah dihitung dan disetor kembali, buku kas sudah direkonsiliasi dengan rekening, dan invoice pelunasan ke klien sudah terbit. Tagihan yang belum dibayar dicatat sebagai piutang atau utang dengan tanggal jatuh temponya.",
          "Tetapkan tenggat penutupan, misalnya dua minggu setelah acara. Makin lama ditunda, makin banyak nota yang hilang dan makin sulit orang mengingat untuk apa sebuah pengeluaran. Kalau ada vendor yang belum mengirim tagihan, hubungi mereka. Biaya yang belum ditagih tetap biaya, dan laporan yang tidak memasukkannya akan menunjukkan laba yang lebih besar dari kenyataan.",
        ],
      },
      {
        title: "Laporan realisasi anggaran",
        body: [
          "Laporan realisasi menyandingkan RAB dengan angka sebenarnya, pos demi pos, lalu menghitung selisihnya dalam rupiah dan persen. Ambil contoh pameran UMKM. Pendapatan dianggarkan Rp100 juta dan terealisasi Rp104 juta karena empat lapak tambahan terjual. Biaya dianggarkan Rp80 juta dan terealisasi Rp86 juta. Selisih biaya Rp6 juta, dan Rp6 juta dibagi Rp80 juta sama dengan 7,5 persen di atas anggaran.",
          "Laba rencana adalah Rp100 juta dikurangi Rp80 juta, yaitu Rp20 juta atau 20 persen dari pendapatan. Laba realisasi adalah Rp104 juta dikurangi Rp86 juta, yaitu Rp18 juta. Marginnya Rp18 juta dibagi Rp104 juta, sekitar 17,3 persen. Jadi walau pendapatan naik Rp4 juta, laba turun Rp2 juta karena biaya naik lebih banyak. Kesimpulan seperti ini tidak terlihat kalau kamu hanya melaporkan bahwa acara ramai dan lapak terjual habis.",
          "Sajikan dalam tabel dengan kolom pos, anggaran, realisasi, selisih rupiah, dan selisih persen. Beri tanda pada selisih yang melewati ambang yang disepakati dengan pimpinan, misalnya lebih dari 5 persen atau lebih dari Rp1 juta, supaya pembaca langsung tahu baris mana yang perlu dibahas. Pos yang hemat ikut ditandai, karena penghematan besar bisa berarti anggarannya dulu terlalu longgar atau ada pekerjaan yang tidak jadi dilakukan.",
        ],
      },
      {
        title: "Menjelaskan selisih",
        body: [
          "Angka selisih baru berguna kalau disertai sebabnya. Telusuri pos mana yang menyumbang Rp6 juta tadi. Misalkan sewa genset lebih Rp4 juta karena daya listrik gedung tidak cukup untuk lapak kuliner, dekorasi lebih Rp3 juta karena revisi desain gapura setelah PO terbit, dan konsumsi hemat Rp1 juta karena jumlah relawan lebih sedikit. Rp4 juta ditambah Rp3 juta dikurangi Rp1 juta sama dengan Rp6 juta, cocok dengan total selisih.",
          "Untuk tiap selisih yang berarti, tulis satu kalimat sebab dan satu kalimat tindakan untuk proyek berikutnya. Kebutuhan daya lapak kuliner ditanyakan saat pendaftaran dan dicek ke pengelola gedung sebelum RAB disahkan. Desain gapura disetujui klien sebelum PO terbit. Catat juga pemakaian dana cadangan dan siapa yang menyetujuinya. Laporan ini ditujukan untuk pimpinan dan tidak dibagikan ke klien kecuali kontraknya memang mensyaratkan pelaporan biaya.",
        ],
      },
      {
        title: "Laporan untuk sponsor",
        body: [
          "Sponsor ingin tahu dua hal: apakah semua yang dijanjikan terpenuhi, dan apa hasilnya bagi mereka. Susun laporan sponsor dari tabel pemenuhan manfaat. Untuk tiap janji, tampilkan buktinya: foto logo di gapura dan jersey, tangkapan layar unggahan beserta angka jangkauan dari fitur statistik platform, foto booth yang ramai, dan rekaman MC menyebut nama sponsor.",
          "Tambahkan data acara yang relevan: jumlah peserta yang hadir, profil usia dan domisili dari data pendaftaran dalam bentuk ringkasan (tanpa data pribadi perorangan), jumlah pengunjung booth atau sampel yang dibagikan, dan hasil survei kalau ada pertanyaan tentang ingatan terhadap sponsor. Tulis angka apa adanya. Kalau peserta yang hadir 850 dari target 1.000, laporkan 850 dan jelaskan. Kirim laporan selagi acara masih segar di ingatan, lalu minta waktu untuk membahasnya. Pertemuan itu sekaligus menjadi pembuka pembicaraan untuk acara berikutnya.",
        ],
      },
      {
        title: "Evaluasi bersama tim dan klien",
        body: [
          "Adakan rapat evaluasi internal dalam satu minggu setelah acara, ketika ingatan masih segar. Pakai susunan sederhana: apa yang direncanakan, apa yang terjadi, apa yang berjalan baik dan perlu dipertahankan, apa yang perlu diubah. Bahas per bagian (penjualan, administrasi, produksi, acara) dan arahkan pembicaraan pada proses, karena rapat yang berubah menjadi ajang menyalahkan membuat orang berhenti bicara jujur.",
          "Dari sisi klien dan peserta, kumpulkan masukan lewat survei singkat yang dikirim sehari atau dua hari setelah acara, dan lewat pertemuan penutup dengan klien. Tanyakan apakah tujuan acara mereka tercapai menurut ukuran yang disepakati di brief. Setiap butir perbaikan diberi penanggung jawab dan tenggat, lalu dimasukkan ke templat atau daftar periksa yang dipakai proyek berikutnya. Notulen evaluasi yang hanya disimpan tidak mengubah apa pun.",
          "Untuk survei, lima sampai tujuh pertanyaan sudah cukup: penilaian keseluruhan, hal yang paling disukai, hal yang paling mengganggu, kemudahan pendaftaran, dan kesediaan ikut lagi. Kalau 240 dari 300 responden menyatakan mau ikut lagi, tulis 80 persen beserta jumlah respondennya, supaya pembaca tahu angka itu berasal dari 300 orang dan tidak mewakili seluruh peserta.",
        ],
      },
      {
        title: "Contoh kasus: laporan yang menyelamatkan kontrak tahun depan",
        body: [
          "Sebuah bank mensponsori fun run dengan paket utama dan mengeluh setelah acara karena merasa logonya kurang terlihat. EO yang hanya mengirim ucapan terima kasih dan beberapa foto tidak punya jawaban. EO yang tertib membuka tabel pemenuhan manfaat dan mengirim laporan 12 halaman: 14 titik logo beserta fotonya, 9 unggahan dengan angka jangkauan, 320 formulir pembukaan rekening yang terkumpul di booth, dan satu catatan jujur bahwa spanduk di kilometer tiga terlambat terpasang 40 menit.",
          "Bank itu memperpanjang dukungan tahun berikutnya dan meminta posisi booth dipindah lebih dekat ke garis finis. Laporan tersebut bisa disusun dalam dua hari karena bahannya sudah dikumpulkan sejak persiapan: tabel janji, foto bukti, dan data pendaftaran. Semua catatan yang kamu pelajari sepanjang 12 minggu ini, dari brief, kontrak, RAB, buku kas, sampai CRM, bermuara di laporan akhir dan kembali terpakai saat kamu menawarkan acara berikutnya.",
        ],
      },
    ],
    points: [
      "Laporan akhir disusun setelah uang muka crew, invoice vendor, kas kecil, dan rekonsiliasi bank selesai.",
      "Biaya yang belum ditagih vendor tetap dimasukkan supaya laba tidak tampak lebih besar dari kenyataan.",
      "Laporan realisasi menyandingkan anggaran dan angka sebenarnya per pos beserta selisih dalam rupiah dan persen.",
      "Tiap selisih yang berarti diberi satu sebab dan satu tindakan untuk proyek berikutnya.",
      "Laporan sponsor menampilkan bukti tiap janji dan data hasil yang ditulis apa adanya.",
      "Evaluasi membahas proses per bagian, dan setiap butir perbaikan diberi penanggung jawab serta tenggat.",
      "Bahan laporan dikumpulkan sejak persiapan lewat tabel janji, foto bukti, buku kas, dan data pendaftaran.",
    ],
    evidence_brief: "Ambil RAB dan buku kas satu proyek yang sudah selesai, lalu susun laporan realisasi satu halaman dengan selisih per pos dalam rupiah dan persen. Tulis sebab dan tindakan untuk tiga selisih terbesar, dan presentasikan ke atasan dalam 10 menit.",
    sources: [S.nswEval, S.budgets, S.cmp],
    questions: [
      {
        stem: "Biaya dianggarkan Rp50 juta dan terealisasi Rp54 juta. Berapa persen selisihnya terhadap anggaran?",
        options: ["4 persen", "7,4 persen", "8 persen", "10 persen"],
        correct_index: 2,
        explanation: "Selisih Rp4 juta dibagi anggaran Rp50 juta sama dengan 8 persen di atas anggaran.",
      },
      {
        stem: "Pendapatan realisasi Rp120 juta dan biaya realisasi Rp96 juta. Berapa margin realisasinya?",
        options: ["20 persen", "24 persen", "25 persen", "80 persen"],
        correct_index: 0,
        explanation: "Laba Rp120 juta dikurangi Rp96 juta sama dengan Rp24 juta. Rp24 juta dibagi Rp120 juta sama dengan 20 persen.",
      },
      {
        stem: "Dua minggu setelah acara, satu vendor belum mengirim tagihan senilai sekitar Rp5 juta. Bagaimana memperlakukannya di laporan akhir?",
        options: [
          "Tidak dimasukkan karena belum ditagih",
          "Dimasukkan sebagai tambahan laba",
          "Ditunda sampai tahun depan",
          "Dimasukkan sebagai biaya dan dicatat sebagai utang, sambil meminta vendor mengirim tagihannya",
        ],
        correct_index: 3,
        explanation: "Biaya yang belum ditagih tetap biaya proyek. Mengabaikannya membuat laba di laporan lebih besar dari kenyataan.",
      },
      {
        stem: "Peserta yang hadir 850 orang dari target 1.000 yang tertulis di proposal sponsor. Angka mana yang ditulis di laporan sponsor?",
        options: [
          "1.000, sesuai proposal",
          "850, disertai penjelasan",
          "Sekitar 1.000 supaya tidak mengecewakan",
          "Tidak perlu menyebut jumlah peserta",
        ],
        correct_index: 1,
        explanation: "Laporan sponsor memuat angka sebenarnya. Sponsor bisa memeriksa sendiri, dan kejujuran menjaga peluang kerja sama berikutnya.",
      },
      {
        stem: "Apa yang membuat hasil rapat evaluasi benar-benar mengubah proyek berikutnya?",
        options: [
          "Notulen yang panjang dan rinci",
          "Menentukan siapa yang paling bersalah",
          "Setiap butir perbaikan diberi penanggung jawab dan tenggat, lalu masuk ke templat atau daftar periksa",
          "Rapat diadakan sebulan setelah acara supaya semua sudah tenang",
        ],
        correct_index: 2,
        explanation: "Perbaikan terjadi kalau ada orang dan tenggat yang jelas serta hasilnya masuk ke alat kerja yang dipakai proyek berikutnya.",
      },
    ],
  },
];
