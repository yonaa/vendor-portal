{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- i18n: English is the key, Indonesian looked up ---------- */
const ID = {
  'Uploaded SK is for the 2015 deed. Please upload the SK for the latest amendment (2023).': 'SK yang diunggah untuk akta 2015. Mohon unggah SK untuk perubahan terakhir (2023).',
  'Account holder on the bank letter is "Felix Tjandra", not the company. Company account required.': 'Pemilik rekening di surat bank adalah "Felix Tjandra", bukan perusahaan. Harus rekening perusahaan.',
  'Two items need revision before we continue.': 'Dua dokumen perlu direvisi sebelum kami lanjutkan.',
  "Halal certificate is in the farm cooperative's name. Upload yours, or a letter from the cooperative.": 'Sertifikat halal atas nama koperasi petani. Unggah milik Anda, atau surat dari koperasi.',
  'Halal certificate holder must match the registrant.': 'Pemilik sertifikat halal harus sama dengan pendaftar.',
  'Director is the brother-in-law of a Kalandra warehouse supervisor (Cikarang).': 'Direktur adalah ipar pengawas gudang Kalandra (Cikarang).',
  'Supplier portal': 'Portal pemasok', 'Vendor': 'Vendor', 'Procurement': 'Procurement', 'Viewing as': 'Dilihat sebagai',
  'Dashboard': 'Dasbor', 'Review queue': 'Antrian review', 'Vendors': 'Vendor', 'My registration': 'Registrasi saya', 'Check status': 'Cek status', 'Register': 'Daftar',
  'Theme': 'Tema', 'Dark': 'Gelap', 'Light': 'Terang', 'System': 'Sistem', 'Reset demo data': 'Reset data demo', 'Settings': 'Pengaturan', 'Language': 'Bahasa', 'View': 'Tampilan', 'Role': 'Peran',
  'Demo data. Fictional company, people and vendors.': 'Data demo. Perusahaan, orang dan vendor fiktif.',
  'New applicant (you)': 'Pendaftar baru (Anda)',
  'Become a Kalandra supplier': 'Jadi pemasok Kalandra',
  'We distribute coffee, dairy, syrups, dry goods, packaging and kitchen equipment to 1,800 cafés, restaurants and hotels across Java and Bali. Register once; our procurement team reviews within 5 working days.': 'Kami mendistribusikan kopi, susu, sirup, bahan kering, kemasan dan peralatan dapur ke 1.800 kafe, restoran dan hotel di Jawa dan Bali. Cukup daftar sekali; tim procurement kami me-review dalam 5 hari kerja.',
  'parts filled in': 'bagian sudah terisi', 'you were at': 'terakhir di', 'check them, then submit': 'periksa, lalu kirim', 'Start registration': 'Mulai registrasi', 'Continue registration': 'Lanjutkan registrasi', 'Have a registration number?': 'Sudah punya nomor registrasi?',
  'What you need': 'Yang perlu disiapkan', 'About 20 minutes. Your progress saves as you type, so you can stop and come back.': 'Sekitar 20 menit. Isian tersimpan otomatis, jadi bisa berhenti dan lanjut nanti.',
  'How it works': 'Cara kerjanya',
  'Fill in and submit': 'Isi dan kirim', 'Document check': 'Cek dokumen', 'Due diligence': 'Due diligence', 'Approval': 'Persetujuan', 'Active vendor': 'Vendor aktif',
  'Company profile': 'Profil perusahaan', 'Legal': 'Legalitas', 'Owners & directors': 'Pemilik & pengurus', 'Contacts': 'Kontak', 'Products & coverage': 'Produk & area', 'Bank account': 'Rekening bank', 'Qualifications': 'Kualifikasi', 'Declarations & submit': 'Pernyataan & kirim',
  'Step': 'Langkah', 'of': 'dari', 'Back': 'Kembali', 'Next': 'Lanjut', 'Submit registration': 'Kirim registrasi', 'Saved': 'Tersimpan', 'Fill with sample data': 'Isi dengan data contoh',
  'Business type': 'Bentuk usaha', 'Individual': 'Perorangan', 'Cooperative': 'Koperasi',
  'Company name': 'Nama perusahaan', 'Without PT / CV': 'Tanpa PT / CV', 'Full name as on KTP': 'Nama lengkap sesuai KTP', 'Year established': 'Tahun berdiri', 'Employees': 'Jumlah karyawan',
  'Street address': 'Alamat', 'City': 'Kota', 'Province': 'Provinsi', 'Website': 'Situs web', 'optional': 'opsional',
  'NIB': 'NIB', '13 digits, from OSS-RBA': '13 digit, dari OSS-RBA', 'Main KBLI code': 'Kode KBLI utama', '5 digits': '5 digit',
  'NPWP': 'NPWP', '16 digits (NIK for individuals)': '16 digit (NIK untuk perorangan)', 'VAT-registered (PKP)?': 'Pengusaha Kena Pajak (PKP)?', 'Yes': 'Ya', 'No': 'Tidak',
  'Documents': 'Dokumen', 'Upload': 'Unggah', 'Replace': 'Ganti', 'Remove': 'Hapus', 'PDF, JPG or PNG, up to 5 MB': 'PDF, JPG atau PNG, maks 5 MB', 'Valid until': 'Berlaku sampai',
  'Director name': 'Nama direktur', 'Beneficial owners': 'Pemilik manfaat (beneficial owner)', 'Everyone who owns 25% or more, or controls the company. Shares must add up to 100%.': 'Semua yang memiliki 25% atau lebih, atau mengendalikan perusahaan. Total saham harus 100%.',
  'Name': 'Nama', 'Share %': 'Saham %', 'Add owner': 'Tambah pemilik', 'Total': 'Total',
  'Sales contact': 'Kontak penjualan', 'Finance contact': 'Kontak keuangan', 'Email': 'Email', 'Mobile / WhatsApp': 'HP / WhatsApp', 'We send status updates here.': 'Update status dikirim ke sini.', 'Invoices and payment notices go here.': 'Invoice dan pemberitahuan pembayaran dikirim ke sini.',
  'What do you supply?': 'Apa yang Anda pasok?', 'Pick all that apply.': 'Pilih semua yang sesuai.', 'Service area': 'Area layanan', 'Lead time (days)': 'Lead time (hari)', 'Preferred payment terms': 'Termin pembayaran yang diinginkan',
  'Food categories need a valid Halal certificate and BPOM registration.': 'Kategori pangan wajib punya sertifikat Halal dan izin edar BPOM yang berlaku.',
  'Bank': 'Bank', 'Account number': 'Nomor rekening', 'Account holder name': 'Nama pemilik rekening',
  'Payments only go to an account in the registered business name. A different name will hold up your approval.': 'Pembayaran hanya ke rekening atas nama usaha terdaftar. Nama berbeda akan menahan persetujuan.',
  'Holder name differs from the legal name': 'Nama pemilik berbeda dengan nama legal',
  'Customer references': 'Referensi pelanggan', 'Up to three customers you supply today.': 'Maksimal tiga pelanggan yang Anda pasok saat ini.', 'Customer': 'Pelanggan', 'Since (year)': 'Sejak (tahun)', 'Add reference': 'Tambah referensi',
  'Integrity pact': 'Pakta integritas', 'I declare the information is true, and that my company will not offer gifts, fees or favours to Kalandra staff.': 'Saya menyatakan informasi ini benar, dan perusahaan saya tidak akan memberi hadiah, imbalan atau fasilitas kepada karyawan Kalandra.',
  'Conflict of interest': 'Benturan kepentingan', 'Is any owner, director or their family related to a Kalandra employee?': 'Apakah ada pemilik, pengurus atau keluarganya yang memiliki hubungan dengan karyawan Kalandra?', 'Tell us who and how': 'Jelaskan siapa dan hubungannya',
  'Personal data consent': 'Persetujuan data pribadi', 'I agree that Kalandra stores the personal data in this form (IDs, names, contacts) to assess and manage my registration, under Law 27/2022 on Personal Data Protection. Kept while we work together plus 5 years.': 'Saya setuju Kalandra menyimpan data pribadi dalam form ini (identitas, nama, kontak) untuk menilai dan mengelola registrasi saya, sesuai UU 27/2022 tentang Pelindungan Data Pribadi. Disimpan selama kerja sama ditambah 5 tahun.',
  'Before you submit': 'Sebelum mengirim', 'Everything is complete.': 'Semua sudah lengkap.', 'items to fix': 'hal perlu diperbaiki', 'Go to step': 'Ke langkah',
  'Required': 'Wajib diisi', 'Must be 13 digits': 'Harus 13 digit', 'Must be 16 digits': 'Harus 16 digit', 'Must be 5 digits': 'Harus 5 digit', 'Enter a year between 1900 and 2026': 'Isi tahun antara 1900 dan 2026',
  'Enter a valid email': 'Isi email yang valid', 'Enter an Indonesian mobile number, e.g. 0812…': 'Isi nomor HP Indonesia, mis. 0812…', 'Shares add up to': 'Total saham', 'must be 100%': 'harus 100%',
  'Pick at least one': 'Pilih minimal satu', 'Upload this document': 'Unggah dokumen ini', 'Enter the expiry date': 'Isi tanggal berlaku', 'Already expired': 'Sudah kedaluwarsa', '8 to 16 digits': '8 sampai 16 digit',
  'This NPWP is already registered with us. Contact procurement@kalandra.co.id instead of registering again.': 'NPWP ini sudah terdaftar. Hubungi procurement@kalandra.co.id, jangan mendaftar ulang.',
  'Tick to continue': 'Centang untuk lanjut', 'File is over 5 MB': 'File lebih dari 5 MB',
  'Registration submitted': 'Registrasi terkirim', 'Registration number': 'Nomor registrasi', 'Submitted': 'Dikirim', 'In review': 'Direview', 'Revision requested': 'Perlu revisi', 'Awaiting approval': 'Menunggu persetujuan', 'Active': 'Aktif', 'Rejected': 'Ditolak', 'Suspended': 'Dibekukan', 'Draft': 'Draf',
  'What happens next': 'Langkah berikutnya', 'We check every document within 5 working days and email you at': 'Kami memeriksa setiap dokumen dalam 5 hari kerja dan mengirim email ke',
  'items need your attention': 'hal perlu Anda perbaiki', 'Upload a corrected file for each item, then resubmit.': 'Unggah file perbaikan untuk setiap item, lalu kirim ulang.', 'Resubmit': 'Kirim ulang', 'Note from procurement': 'Catatan dari procurement',
  'Vendor ID': 'ID vendor', 'Your documents': 'Dokumen Anda', 'Expires': 'Kedaluwarsa', 'Expired': 'Kedaluwarsa', 'Expiring': 'Segera habis', 'Valid': 'Berlaku', 'Renew': 'Perbarui', 'days left': 'hari lagi', 'days ago': 'hari lalu', 'today': 'hari ini', 'yesterday': 'kemarin',
  'Request change': 'Ajukan perubahan', 'Change pending verification': 'Perubahan menunggu verifikasi',
  'For your safety, Kalandra calls your registered finance contact before switching. Payments keep going to the current account until then.': 'Demi keamanan, Kalandra menelepon kontak keuangan terdaftar sebelum mengganti. Pembayaran tetap ke rekening lama sampai saat itu.',
  'Purchase orders': 'Purchase order', 'Rating': 'Rating', 'Quality': 'Kualitas', 'On time': 'Tepat waktu', 'Price': 'Harga', 'Value': 'Nilai', 'Date': 'Tanggal',
  'Reason': 'Alasan', 'Find your registration': 'Cari registrasi Anda', 'Email used at registration': 'Email saat registrasi', 'Find': 'Cari', 'No registration matches that number and email.': 'Tidak ada registrasi dengan nomor dan email itu.',
  'Try': 'Coba', 'with': 'dengan', 'Sign in to the portal to fix them.': 'Masuk ke portal untuk memperbaikinya.',
  'Good afternoon': 'Selamat siang', 'Waiting for review': 'Menunggu review', 'Active vendors': 'Vendor aktif', 'Docs expiring ≤ 30 days': 'Dokumen habis ≤ 30 hari', 'Avg. days to decide': 'Rata-rata hari keputusan',
  'Pipeline': 'Pipeline', 'Active vendors by category': 'Vendor aktif per kategori', 'Needs your attention': 'Perlu tindakan Anda', 'Nothing waiting. Nice.': 'Tidak ada yang menunggu.',
  'Bank account change': 'Perubahan rekening bank', 'Possible duplicate': 'Kemungkinan duplikat', 'over SLA': 'lewat SLA',
  'All': 'Semua', 'Search company, reg. no or NPWP': 'Cari perusahaan, no. reg atau NPWP', 'Company': 'Perusahaan', 'Categories': 'Kategori', 'Reviewer': 'Reviewer', 'Status': 'Status', 'Flags': 'Tanda', 'Unassigned': 'Belum ditugaskan',
  'No vendors match these filters.': 'Tidak ada vendor yang cocok.', 'Clear filters': 'Hapus filter', 'POs (12 mo)': 'PO (12 bln)',
  'Review': 'Review', 'Profile': 'Profil', 'Performance': 'Kinerja', 'Audit log': 'Log audit',
  'Start review': 'Mulai review', 'Request revision': 'Minta revisi', 'Documents verified': 'Dokumen terverifikasi', 'Pass due diligence': 'Lolos due diligence', 'Approve': 'Setujui', 'Reject': 'Tolak', 'Send reminder': 'Kirim pengingat', 'Suspend': 'Bekukan', 'Reactivate': 'Aktifkan lagi',
  'OK': 'OK', 'Needs revision': 'Perlu revisi', 'What should the vendor fix?': 'Apa yang harus diperbaiki vendor?', 'Not checked': 'Belum dicek',
  'Checks': 'Pemeriksaan', 'Decision': 'Keputusan', 'Automatic checks run on every registration.': 'Pemeriksaan otomatis berjalan di setiap registrasi.',
  'NPWP format': 'Format NPWP', 'NPWP not registered to another vendor': 'NPWP belum dipakai vendor lain', 'Not on the blacklist': 'Tidak ada di daftar hitam', 'Bank holder = legal name': 'Pemilik rekening = nama legal', 'No conflict of interest declared': 'Tidak ada benturan kepentingan', 'Required documents present': 'Dokumen wajib lengkap', 'No expired documents': 'Tidak ada dokumen kedaluwarsa',
  'Same NPWP as': 'NPWP sama dengan', 'Declared': 'Dinyatakan',
  'Mark each document before you move on.': 'Tandai setiap dokumen sebelum lanjut.', 'Waiting for the vendor to upload corrections.': 'Menunggu vendor mengunggah perbaikan.',
  'Critical category: needs the Head of Procurement.': 'Kategori kritis: perlu Head of Procurement.', 'Approve as': 'Setujui sebagai',
  'Reject registration': 'Tolak registrasi', 'The vendor sees this reason.': 'Vendor melihat alasan ini.', 'Cancel': 'Batal', 'Undo': 'Urungkan',
  'Legal name': 'Nama legal', 'Type': 'Bentuk', 'Address': 'Alamat', 'Established': 'Berdiri', 'Owners': 'Pemilik', 'Director': 'Direktur', 'Areas': 'Area', 'Lead time': 'Lead time', 'Terms': 'Termin',
  'File': 'File', 'Size': 'Ukuran', 'When': 'Kapan', 'Who': 'Siapa', 'What': 'Apa',
  'Current': 'Saat ini', 'Requested': 'Diminta', 'Requested by': 'Diminta oleh', 'I called the finance contact on the number we already hold (not one from this request) and they confirmed the change.': 'Saya menelepon kontak keuangan di nomor yang sudah kami simpan (bukan dari permintaan ini) dan mereka mengonfirmasi perubahan.',
  'Approve change': 'Setujui perubahan', 'Reject change': 'Tolak perubahan', 'Finance approval required.': 'Perlu persetujuan Finance.',
  'No purchase orders yet.': 'Belum ada purchase order.', 'Average': 'Rata-rata', 'days': 'hari', 'Vendor since': 'Vendor sejak',
  'Request a bank account change': 'Ajukan perubahan rekening bank', 'Send request': 'Kirim permintaan', 'Bank letter or account book cover': 'Surat bank atau cover buku tabungan',
  'Your registration was not approved': 'Registrasi Anda tidak disetujui', 'Your account is suspended': 'Akun Anda dibekukan', 'Fix these and procurement will reactivate you.': 'Perbaiki ini dan procurement akan mengaktifkan kembali.',
  'Registration': 'Registrasi', 'Expiring documents': 'Dokumen akan habis', 'New expiry date': 'Tanggal berlaku baru',
  'Sample vendor': 'Vendor contoh', 'in review': 'direview', 'active': 'aktif', 'revision requested': 'perlu revisi',
  'months': 'bulan', 'Due diligence passed': 'Lolos due diligence', 'Approved': 'Disetujui',
  'Coffee & tea': 'Kopi & teh', 'Dairy & alternatives': 'Susu & alternatif', 'Syrups & sauces': 'Sirup & saus', 'Dry goods & bakery': 'Bahan kering & roti', 'Packaging': 'Kemasan', 'Kitchen equipment': 'Peralatan dapur', 'Cleaning & hygiene': 'Kebersihan & higiene', 'Logistics services': 'Jasa logistik', 'IT & office': 'TI & kantor',
  'NIB (OSS-RBA)': 'NIB (OSS-RBA)', 'NPWP card': 'Kartu NPWP', 'SPPKP (VAT-registered)': 'SPPKP (PKP)', 'Deed of establishment + latest amendment': 'Akta pendirian + perubahan terakhir', 'MoLHR decree (SK Kemenkumham)': 'SK Kemenkumham', 'Director ID card (KTP)': 'KTP direktur', 'Bank account proof': 'Bukti rekening bank', 'Halal certificate (BPJPH)': 'Sertifikat Halal (BPJPH)', 'BPOM registration': 'Izin edar BPOM', 'ISO certificate': 'Sertifikat ISO', 'Financial statement (last year)': 'Laporan keuangan (tahun lalu)', 'Signed integrity pact': 'Pakta integritas bertanda tangan',
  'Submitted registration': 'Mengirim registrasi', 'Started review': 'Memulai review', 'Requested revision': 'Meminta revisi', 'All documents verified': 'Semua dokumen terverifikasi', 'Requested bank account change': 'Mengajukan perubahan rekening', 'Resubmitted with corrections': 'Mengirim ulang dengan perbaikan',
  'Head of Procurement': 'Head of Procurement', 'Procurement Officer': 'Procurement Officer', 'Finance — Vendor Master': 'Finance — Vendor Master',
  'Nationwide': 'Nasional', 'Valid NPWP': 'NPWP valid',
  'Will your registration be quicker?': 'Mau lebih cepat disetujui?', 'Upload clear scans, and make sure the bank account is in the company name.': 'Unggah scan yang jelas, dan pastikan rekening atas nama perusahaan.',
  'documents need checking': 'dokumen perlu dicek', 'flag': 'tanda', 'See all': 'Lihat semua', 'Open': 'Buka',
  'Expiry dates must be in the future.': 'Tanggal berlaku harus di masa depan.', 'Reminder sent to': 'Pengingat dikirim ke', 'Demo': 'Demo',
  'Renewed': 'Diperbarui', 'Bank change approved': 'Perubahan rekening disetujui', 'Bank change rejected': 'Perubahan rekening ditolak', 'Change request sent': 'Permintaan perubahan terkirim',
  'Registration rejected': 'Registrasi ditolak', 'Vendor approved': 'Vendor disetujui', 'Revision requested from vendor': 'Revisi diminta ke vendor', 'Moved to due diligence': 'Masuk due diligence', 'Moved to approval': 'Masuk persetujuan', 'Review started': 'Review dimulai', 'Resubmitted': 'Terkirim ulang',
  'Your first approval is recorded. Head of Procurement signs next.': 'Persetujuan pertama tercatat. Berikutnya Head of Procurement.',
  'Approvals': 'Persetujuan', 'Officer review': 'Review officer', 'Head of Procurement sign-off': 'Tanda tangan Head of Procurement',
  'Assign to me': 'Tugaskan ke saya', 'Suspend vendor': 'Bekukan vendor', 'Vendor reactivated': 'Vendor diaktifkan lagi', 'Vendor suspended': 'Vendor dibekukan',
  'every document marked': 'semua dokumen ditandai', 'All checks passed.': 'Semua pemeriksaan lolos.', 'Checks failed. Reject, or override with a note.': 'Ada pemeriksaan gagal. Tolak, atau lanjutkan dengan catatan.', 'Override note': 'Catatan override',
  'Legal name (as registered)': 'Nama legal (sesuai akta)', 'Account': 'Rekening', 'Proof': 'Bukti', 'Waiting for Finance verification': 'Menunggu verifikasi Finance',
};
let S;
const t = s => S.lang === 'id' ? (ID[s] ?? s) : s;
const loc = () => S.lang === 'id' ? 'id-ID' : 'en-GB';
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fD = s => s ? pd(s).toLocaleDateString(loc(), { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
const dTo = s => Math.round((pd(s) - TODAY) / 864e5);
const rp = n => 'Rp ' + (n / 1e6).toLocaleString(loc(), { maximumFractionDigits: 1 }) + (S.lang === 'id' ? ' jt' : 'M');
const ago = s => { const n = -dTo(s); return n === 0 ? t('today') : n === 1 ? t('yesterday') : `${n} ${t('days ago')}`; };
const ini = n => n.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const kb = n => n >= 1024 ? (n / 1024).toFixed(1) + ' MB' : n + ' KB';

/* ---------- icons ---------- */
const I = {
  chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  ok: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5L20 7"/></svg>',
  x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/></svg>',
  info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/></svg>',
  file: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/></svg>',
  up: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 16V4M6 10l6-6 6 6M4 20h16"/></svg>',
  more: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
};

/* ---------- state ---------- */
const KEY = 'kal-vendor-v1';
const blankMe = () => ({ step: 0, tried: {}, type: 'PT', name: '', since: '', emp: '', addr: '', city: '', prov: '', web: '', nib: '', kbli: '', npwp: '', pkp: 'yes', director: '', owners: [{ name: '', pct: '' }], contact: { name: '', email: '', phone: '' }, fin: { name: '', email: '' }, cats: [], areas: [], lead: '', terms: 'NET 30', bank: { bank: '', acct: '', holder: '' }, refs: [{ name: '', since: '' }], coi: 'no', coiNote: '', pact: false, consent: false, files: {}, started: false, ...sampleData() });
const fresh = () => ({ v: 1, vendors: JSON.parse(JSON.stringify(VENDORS)), me: blankMe(), lang: 'en', theme: '', role: 'vendor', as: 'new', seq: 300 });
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
if (!S || S.v !== 1) S = fresh();
if (!S.me?.name && !S.vendors.some(v => v.id === 'me')) S.me = blankMe(); // demo: old empty drafts get the sample too
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const V = id => S.vendors.find(v => v.id === id);
const staff = id => STAFF.find(s => s.id === id);
const who = w => staff(w)?.name || w;
const catN = c => t(CATS.find(x => x.id === c)?.name || c);
const docN = k => t(DOCS.find(d => d.k === k)?.name || k);
const stB = s => `<span class="badge st-${STATUS[s].h}"><i></i>${esc(t(STATUS[s].n))}</span>`;
const legal = m => m.type === 'Individual' ? m.name.trim() : `${m.type} ${m.name.trim()}`;
const norm = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
const docState = d => !d.exp ? 'none' : dTo(d.exp) < 0 ? 'exp' : dTo(d.exp) <= 30 ? 'soon' : 'ok';
const expTag = d => { const s = docState(d); if (s === 'none') return '<span class="muted">—</span>'; const n = dTo(d.exp); return s === 'exp' ? `<span class="d-t strong">${t('Expired')} · ${fD(d.exp)}</span>` : s === 'soon' ? `<span class="w-t strong">${n} ${t('days left')}</span>` : `<span class="num">${fD(d.exp)}</span>`; };
let undoSnap = null;

/* ---------- theme ---------- */
const applyTheme = () => { const a = document.documentElement.dataset.theme; const th = S.theme || a || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); document.body.classList.toggle('light', th === 'light'); };
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ---------- toast + dialog ---------- */
let tT;
const toast = (msg, undo) => {
  const el = $('#toast'); el.hidden = false;
  el.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button class="link" id="undo">${t('Undo')}</button>` : ''}`;
  if (undo) $('#undo').onclick = () => { S.vendors = undoSnap; undoSnap = null; save(); el.hidden = true; render(); };
  clearTimeout(tT); tT = setTimeout(() => el.hidden = true, 6000);
};
const snap = () => undoSnap = JSON.parse(JSON.stringify(S.vendors));
const dlg = (html, onOk) => {
  const d = $('#dlg'); d.innerHTML = `<form method="dialog">${html}</form>`;
  const f = d.querySelector('form');
  f.onsubmit = e => { e.preventDefault(); if (onOk(f) !== false) d.close(); };
  f.querySelector('[data-x]')?.addEventListener('click', () => d.close());
  d.showModal(); f.querySelector('input,textarea,select')?.focus();
};
const log = (v, w, what) => v.audit.push({ t: iso(TODAY), who: w, what });

/* ---------- wizard validation ---------- */
const STEPS = ['Company profile', 'Legal', 'Owners & directors', 'Contacts', 'Products & coverage', 'Bank account', 'Qualifications', 'Declarations & submit'];
const foodMe = m => m.cats.some(c => FOOD[c]);
const needDocs = m => DOCS.filter(d => docRequired(d, { type: m.type, pkp: m.pkp === 'yes', cats: m.cats })).map(d => d.k);
const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, rePhone = /^(\+62|62|0)8\d{8,11}$/;
const validate = m => {
  const E = STEPS.map(() => ({})), r = (i, k, ok, msg) => { if (!ok) E[i][k] = msg; };
  const fileOk = (i, k) => { const f = m.files[k]; r(i, 'f_' + k, !!f, t('Upload this document')); if (f && DOCS.find(d => d.k === k).exp) r(i, 'f_' + k, f.exp && dTo(f.exp) >= 0, f.exp ? t('Already expired') : t('Enter the expiry date')); };
  r(0, 'name', m.name.trim().length > 1, t('Required'));
  r(0, 'since', +m.since >= 1900 && +m.since <= 2026, t('Enter a year between 1900 and 2026'));
  r(0, 'addr', m.addr.trim(), t('Required')); r(0, 'city', m.city.trim(), t('Required')); r(0, 'prov', m.prov, t('Required'));
  r(1, 'nib', /^\d{13}$/.test(m.nib), t('Must be 13 digits')); r(1, 'kbli', /^\d{5}$/.test(m.kbli), t('Must be 5 digits'));
  r(1, 'npwp', /^\d{16}$/.test(m.npwp), t('Must be 16 digits'));
  if (/^\d{16}$/.test(m.npwp) && S.vendors.some(v => v.npwp === m.npwp && v.id !== 'me')) E[1].npwp = t('This NPWP is already registered with us. Contact procurement@kalandra.co.id instead of registering again.');
  ['nib', 'npwp', 'sppkp', 'akta', 'sk'].filter(k => needDocs(m).includes(k)).forEach(k => fileOk(1, k));
  r(2, 'director', m.director.trim(), t('Required'));
  m.owners.forEach((o, i) => { r(2, 'on' + i, o.name.trim(), t('Required')); r(2, 'op' + i, +o.pct > 0 && +o.pct <= 100, t('Required')); });
  const sum = m.owners.reduce((a, o) => a + (+o.pct || 0), 0); r(2, 'sum', sum === 100, `${t('Shares add up to')} ${sum}%, ${t('must be 100%')}`);
  fileOk(2, 'ktp');
  r(3, 'cn', m.contact.name.trim(), t('Required')); r(3, 'ce', reEmail.test(m.contact.email), t('Enter a valid email'));
  r(3, 'cp', rePhone.test(m.contact.phone.replace(/[\s-]/g, '')), t('Enter an Indonesian mobile number, e.g. 0812…'));
  r(3, 'fn', m.fin.name.trim(), t('Required')); r(3, 'fe', reEmail.test(m.fin.email), t('Enter a valid email'));
  r(4, 'cats', m.cats.length, t('Pick at least one')); r(4, 'areas', m.areas.length, t('Pick at least one'));
  if (foodMe(m)) { fileOk(4, 'halal'); fileOk(4, 'bpom'); }
  r(5, 'bank', m.bank.bank, t('Required')); r(5, 'acct', /^\d{8,16}$/.test(m.bank.acct), t('8 to 16 digits')); r(5, 'holder', m.bank.holder.trim(), t('Required'));
  fileOk(5, 'bank');
  ['iso', 'fin'].forEach(k => { const f = m.files[k]; if (f && DOCS.find(d => d.k === k).exp) r(6, 'f_' + k, f.exp && dTo(f.exp) >= 0, f.exp ? t('Already expired') : t('Enter the expiry date')); });
  r(7, 'pact', m.pact, t('Tick to continue')); r(7, 'consent', m.consent, t('Tick to continue'));
  if (m.coi === 'yes') r(7, 'coiNote', m.coiNote.trim(), t('Required'));
  return E;
};
const holderWarn = m => m.bank.holder.trim() && m.name.trim() && norm(m.bank.holder) !== norm(legal(m));

/* ---------- views: shared bits ---------- */
const fld = (key, label, val, o = {}) => {
  const e = o.err, id = 'f-' + key.replace(/\W/g, '_');
  const inner = o.select ? `<select id="${id}" data-f="${key}" ${o.req ? 'required' : ''}><option value="">—</option>${o.select.map(x => { const [v, l] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(v)}" ${v === val ? 'selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`
    : o.area ? `<textarea id="${id}" data-f="${key}">${esc(val)}</textarea>`
    : `<input id="${id}" data-f="${key}" value="${esc(val)}" ${o.type ? `type="${o.type}"` : ''} ${o.im ? `inputmode="${o.im}"` : ''} ${o.ac ? `autocomplete="${o.ac}"` : ''} ${o.ph ? `placeholder="${esc(o.ph)}"` : ''}>`;
  return `<label class="field ${e ? 'err' : ''}" for="${id}"><span class="${o.req ? 'req' : ''}">${esc(label)}${o.opt ? ` <span class="hint">(${t('optional')})</span>` : ''}</span>${o.hint ? `<span class="hint">${esc(o.hint)}</span>` : ''}${inner}${e ? `<span class="em">${esc(e)}</span>` : ''}${o.warn ? `<span class="wm">${esc(o.warn)}</span>` : ''}</label>`;
};
const upl = (k, f, err, opts = {}) => {
  const d = DOCS.find(x => x.k === k);
  return `<div class="rep"><div class="up ${f ? 'has' : ''}">${I.file}<div class="grow"><div class="strong ${opts.req ? 'req' : ''}">${esc(docN(k))}</div>${f ? `<div class="s"><span class="fn">${esc(f.name)}</span> · <span class="num">${kb(f.size)}</span></div>` : `<div class="s muted">${t('PDF, JPG or PNG, up to 5 MB')}</div>`}</div>
    <label class="btn sm q" for="u-${k}">${I.up}${f ? t('Replace') : t('Upload')}<input type="file" id="u-${k}" data-up="${k}" accept=".pdf,.jpg,.jpeg,.png"></label>${f ? `<button class="btn sm q" data-rm="${k}">${t('Remove')}</button>` : ''}</div>
    ${d.exp ? `<label class="field ${err ? 'err' : ''}" style="max-width:240px"><span>${t('Valid until')}</span><input type="date" id="x-${k}" data-exp="${k}" value="${esc(f?.exp || '')}"></label>` : ''}${err ? `<span class="em s">${esc(err)}</span>` : ''}</div>`;
};
const timeline = v => {
  if (v.status === 'rejected') return `<ol class="tl">${[['Submitted', v.submitted, 'done'], ['Rejected', v.audit.at(-1).t, 'bad']].map(([n, d, c]) => `<li class="${c}"><span class="dt"></span><div><div class="strong">${t(n)}</div><div class="s muted">${fD(d)}</div></div></li>`).join('')}</ol>`;
  const cur = v.status === 'revision' ? 1 : v.status === 'suspended' ? 4 : FLOW.indexOf(v.status);
  const names = ['Fill in and submit', 'Document check', 'Due diligence', 'Approval', 'Active vendor'];
  const when = [v.submitted, v.audit.find(a => a.what === 'All documents verified')?.t, v.audit.find(a => a.what === 'Due diligence passed')?.t, v.audit.find(a => a.what.startsWith('Approved'))?.t, v.audit.find(a => a.what.startsWith('Approved'))?.t];
  return `<ol class="tl">${names.map((n, i) => { const c = i < cur || v.status === 'active' ? 'done' : i === cur ? (v.status === 'revision' ? 'hold' : 'cur') : ''; return `<li class="${c}"><span class="dt"></span><div><div class="strong">${t(n)}${i === cur && v.status === 'revision' ? ` · <span class="w-t">${t('Revision requested')}</span>` : ''}</div>${c === 'done' && when[i] ? `<div class="s muted">${fD(when[i])}</div>` : ''}</div></li>`; }).join('')}</ol>`;
};
const docTable = (v, renew) => `<div class="scroll"><table class="tbl stk"><thead><tr><th>${t('Documents')}</th><th>${t('File')}</th><th>${t('Valid until')}</th>${renew ? '<th></th>' : ''}</tr></thead><tbody>${v.docs.map(d => `<tr><td class="strong">${esc(docN(d.k))}</td><td><span class="num s">${esc(d.file)}</span> <span class="muted s">${kb(d.size)}</span></td><td>${expTag(d)}</td>${renew ? `<td>${docState(d) === 'exp' || docState(d) === 'soon' ? `<button class="btn sm" data-renew="${d.k}">${t('Renew')}</button>` : ''}</td>` : ''}</tr>`).join('')}</tbody></table></div>`;
const mask = a => '•••• ' + String(a).slice(-4);
const kpiBox = (v, l, x, href) => `<a class="kpi" href="#${href}"><span class="v">${v}</span><span class="l">${esc(l)}</span>${x ? `<span class="x">${x}</span>` : ''}</a>`;
const barRows = (rows, max) => `<div class="bars">${rows.map(r => `<a class="bar" href="#${r.href}" style="--c:${r.c || 'var(--accent-g)'}"><span class="s strong">${esc(r.l)}</span><span><span class="b" style="display:block;width:${max ? Math.max(2, r.n / max * 100) : 0}%"></span></span><span class="n">${r.n}</span></a>`).join('')}</div>`;

/* ---------- vendor side ---------- */
const vHome = () => {
  const v = S.as === 'new' ? V('me') : V(S.as);
  if (!v) return landing();
  return vPortal(v);
};
const landing = () => {
  const m = S.me, need = ['NIB (OSS-RBA)', 'NPWP card', 'Deed of establishment + latest amendment', 'Director ID card (KTP)', 'Bank account proof', 'Halal certificate (BPJPH)'];
  const done = validate(m).filter(e => !Object.keys(e).length).length;
  return `<section class="g2" style="align-items:center">
    <div class="col" style="gap:18px"><h1 class="hh">${t('Become a Kalandra supplier')}</h1><p style="font-size:17px">${t('We distribute coffee, dairy, syrups, dry goods, packaging and kitchen equipment to 1,800 cafés, restaurants and hotels across Java and Bali. Register once; our procurement team reviews within 5 working days.')}</p>
    ${m.started ? `<div class="col"><div class="row"><span class="strong">${done} ${t('of')} 8 ${t('parts filled in')}</span><span class="muted">· ${done < 8 ? t('you were at') + ' ' + esc(t(STEPS[m.step])) : t('check them, then submit')}</span></div><span class="track"><i style="width:${done / 8 * 100}%"></i></span></div>` : ''}
    <div class="row wrap"><a class="btn" href="#register">${m.started ? t('Continue registration') : t('Start registration')}</a><a class="btn q" href="#track">${t('Have a registration number?')}</a></div>
    <p class="demo">${t('Demo data. Fictional company, people and vendors.')}</p></div>
    <div class="card"><h2>${t('How it works')}</h2>${timeline({ status: 'submitted', submitted: '', audit: [] }).replace(/class="cur"/, 'class=""')}</div></section>
    <section class="card"><div class="head"><h2>${t('What you need')}</h2><span class="muted s">${t('About 20 minutes. Your progress saves as you type, so you can stop and come back.')}</span></div>
    <div class="g3">${need.map(n => `<div class="row">${I.file}<span>${esc(t(n))}</span></div>`).join('')}</div>
    <div class="note a">${I.info}<div><div class="strong">${t('Will your registration be quicker?')}</div>${t('Upload clear scans, and make sure the bank account is in the company name.')}</div></div></section>`;
};
const vPortal = v => {
  const rev = v.docs.filter(d => d.st === 'rev'), expd = v.docs.filter(d => ['exp', 'soon'].includes(docState(d)));
  let main = '';
  if (v.status === 'revision') main += `<section class="card" style="border:1px solid var(--h-orange)"><div class="head"><h2>${rev.length} ${t('items need your attention')}</h2></div><p class="muted">${t('Upload a corrected file for each item, then resubmit.')}</p>
    ${rev.map(d => `<div class="rep"><div class="strong">${esc(docN(d.k))}</div><div class="note w">${I.warn}<div><div class="s strong">${t('Note from procurement')}</div>${esc(t(d.note))}</div></div>
      <div class="up ${d.fix ? 'has' : ''}">${I.file}<div class="grow s">${d.fix ? `<span class="fn">${esc(d.fix.name)}</span> · <span class="num">${kb(d.fix.size)}</span>` : `<span class="muted">${t('PDF, JPG or PNG, up to 5 MB')}</span>`}</div><label class="btn sm q" for="fx-${d.k}">${I.up}${d.fix ? t('Replace') : t('Upload')}<input type="file" id="fx-${d.k}" data-fix="${d.k}" accept=".pdf,.jpg,.jpeg,.png"></label></div></div>`).join('')}
    <div class="row"><button class="btn" id="resub" ${rev.every(d => d.fix) ? '' : 'disabled'}>${t('Resubmit')}</button></div></section>`;
  if (v.status === 'rejected') main += `<section class="note d">${I.warn}<div><div class="strong">${t('Your registration was not approved')}</div>${esc(v.reason)}</div></section>`;
  if (v.status === 'suspended') main += `<section class="note d">${I.warn}<div><div class="strong">${t('Your account is suspended')}</div>${esc(v.reason)} ${t('Fix these and procurement will reactivate you.')}</div></section>`;
  if (['active', 'suspended'].includes(v.status) && expd.length) main += `<section class="card"><h2>${t('Expiring documents')}</h2>${docTable({ docs: expd }, true)}</section>`;
  if (['submitted', 'review', 'dd', 'approval'].includes(v.status)) main += `<section class="note a">${I.info}<div><div class="strong">${t('What happens next')}</div>${t('We check every document within 5 working days and email you at')} <b>${esc(v.contact.email)}</b>.</div></section>`;
  const bc = v.bankChange?.st === 'pending' ? v.bankChange : null;
  const bank = `<section class="card"><div class="head"><h2>${t('Bank account')}</h2>${v.status === 'active' && !bc ? `<button class="btn sm" id="bankreq">${t('Request change')}</button>` : ''}</div>
    <dl class="dl"><dt>${t('Bank')}</dt><dd>${esc(v.bank.bank)}</dd><dt>${t('Account number')}</dt><dd class="num">${mask(v.bank.acct)}</dd><dt>${t('Account holder name')}</dt><dd>${esc(v.bank.holder)}</dd></dl>
    ${bc ? `<div class="note w">${I.info}<div><div class="strong">${t('Change pending verification')}: ${esc(bc.to.bank)} ${mask(bc.to.acct)}</div>${t('For your safety, Kalandra calls your registered finance contact before switching. Payments keep going to the current account until then.')}</div></div>` : ''}</section>`;
  const pos = v.pos.length ? `<section class="card"><div class="head"><h2>${t('Purchase orders')}</h2><span class="row"><span class="muted">${t('Rating')}</span><span class="num strong" style="font-size:20px">${v.rating}</span><span class="muted">/ 5</span></span></div>${poTable(v, 6)}</section>` : '';
  return `<div class="title"><div class="col" style="gap:6px"><span class="over">${t('My registration')}</span><h1>${esc(v.name)}</h1><div class="row wrap">${stB(v.status)}<span class="num muted">${esc(v.vid || v.reg)}</span></div></div></div>
    <div class="rv"><div class="col" style="gap:20px">${main}${['active', 'suspended'].includes(v.status) ? `<section class="card"><h2>${t('Your documents')}</h2>${docTable(v, true)}</section>` : ''}${pos}</div>
    <aside><section class="card"><h2>${t('Status')}</h2>${timeline(v)}<dl class="dl s"><dt>${t('Registration number')}</dt><dd class="num">${esc(v.reg)}</dd>${v.vid ? `<dt>${t('Vendor ID')}</dt><dd class="num">${esc(v.vid)}</dd>` : ''}<dt>${t('Submitted')}</dt><dd>${fD(v.submitted)}</dd></dl></section>${['active', 'suspended'].includes(v.status) ? bank : ''}</aside></div>`;
};
const poTable = (v, n) => `<div class="scroll"><table class="tbl stk"><thead><tr><th>PO</th><th>${t('Date')}</th><th>${t('Value')}</th><th>${t('Quality')}</th><th>${t('On time')}</th><th>${t('Price')}</th></tr></thead><tbody>${v.pos.slice(0, n).map(p => `<tr><td class="num">${esc(p.po)}</td><td>${fD(p.date)}</td><td class="num">${rp(p.value)}</td>${[p.q, p.t, p.p].map(x => `<td class="num ${x <= 2 ? 'd-t strong' : ''}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const wizard = () => {
  const m = S.me, E = validate(m), st = m.step, e = k => m.tried[st] ? E[st][k] : '', need = needDocs(m);
  const steps = STEPS.map((s, i) => { const bad = m.tried[i] && Object.keys(E[i]).length, done = m.tried[i] && !bad; return `<button data-step="${i}" class="${bad ? 'bad' : done ? 'done' : ''}" ${i === st ? 'aria-current="step"' : ''}><span class="sn">${done ? I.ok : i + 1}</span><span class="sl">${esc(t(s))}</span></button>`; }).join('');
  const types = [['PT', 'PT'], ['CV', 'CV'], ['Koperasi', t('Cooperative')], ['Individual', t('Individual')]];
  const prov = [...new Set(PROV.map(p => p[1]))].concat(['Kalimantan Timur', 'Sumatera Selatan', 'DI Yogyakarta']).sort();
  let body = '';
  if (st === 0) body = `<div class="field"><span class="req">${t('Business type')}</span><div class="sg" role="group">${types.map(([v, l]) => `<button type="button" data-type="${v}" aria-pressed="${m.type === v}">${esc(l)}</button>`).join('')}</div></div>
    <div class="g2">${fld('name', m.type === 'Individual' ? t('Full name as on KTP') : t('Company name'), m.name, { req: 1, err: e('name'), hint: m.type === 'Individual' ? '' : t('Without PT / CV') + (m.name ? ` → ${legal(m)}` : ''), ac: 'organization' })}${fld('since', t('Year established'), m.since, { req: 1, err: e('since'), im: 'numeric' })}</div>
    ${fld('addr', t('Street address'), m.addr, { req: 1, err: e('addr'), ac: 'street-address' })}
    <div class="g3">${fld('city', t('City'), m.city, { req: 1, err: e('city') })}${fld('prov', t('Province'), m.prov, { req: 1, err: e('prov'), select: prov })}${fld('emp', t('Employees'), m.emp, { opt: 1, im: 'numeric' })}</div>
    ${fld('web', t('Website'), m.web, { opt: 1, type: 'url', ph: 'example.co.id' })}`;
  if (st === 1) body = `<div class="g3">${fld('nib', t('NIB'), m.nib, { req: 1, err: e('nib'), hint: t('13 digits, from OSS-RBA'), im: 'numeric' })}${fld('kbli', t('Main KBLI code'), m.kbli, { req: 1, err: e('kbli'), hint: t('5 digits'), im: 'numeric' })}${fld('npwp', t('NPWP'), m.npwp, { req: 1, err: e('npwp'), hint: t('16 digits (NIK for individuals)'), im: 'numeric' })}</div>
    ${m.type !== 'Individual' ? `<div class="field"><span>${t('VAT-registered (PKP)?')}</span><div class="sg">${['yes', 'no'].map(v => `<button type="button" data-pkp="${v}" aria-pressed="${m.pkp === v}">${t(v === 'yes' ? 'Yes' : 'No')}</button>`).join('')}</div></div>` : ''}
    <h3>${t('Documents')}</h3>${['nib', 'npwp', 'sppkp', 'akta', 'sk'].filter(k => need.includes(k)).map(k => upl(k, m.files[k], e('f_' + k), { req: 1 })).join('')}`;
  if (st === 2) {
    const sum = m.owners.reduce((a, o) => a + (+o.pct || 0), 0);
    body = `${fld('director', t('Director name'), m.director, { req: 1, err: e('director') })}
    <div class="col"><h3>${t('Beneficial owners')}</h3><p class="muted s">${t('Everyone who owns 25% or more, or controls the company. Shares must add up to 100%.')}</p>
    ${m.owners.map((o, i) => `<div class="row" style="align-items:flex-end">${fld(`owners.${i}.name`, t('Name'), o.name, { req: 1, err: e('on' + i) }).replace('class="field', 'class="field grow')}<div style="width:110px">${fld(`owners.${i}.pct`, t('Share %'), o.pct, { req: 1, err: e('op' + i), im: 'numeric' })}</div>${m.owners.length > 1 ? `<button class="ghost" data-rmo="${i}" aria-label="${t('Remove')}">${I.x}</button>` : ''}</div>`).join('')}
    <div class="row"><button class="btn sm q" id="addo">${I.plus}${t('Add owner')}</button><span class="grow"></span><span class="${sum === 100 ? 'ok-t' : 'muted'} strong">${t('Total')} <span class="num">${sum}%</span></span></div>${e('sum') ? `<span class="em s" style="color:var(--danger)">${esc(e('sum'))}</span>` : ''}</div>
    ${upl('ktp', m.files.ktp, e('f_ktp'), { req: 1 })}`;
  }
  if (st === 3) body = `<h3>${t('Sales contact')}</h3><p class="muted s">${t('We send status updates here.')}</p><div class="g3">${fld('contact.name', t('Name'), m.contact.name, { req: 1, err: e('cn'), ac: 'name' })}${fld('contact.email', t('Email'), m.contact.email, { req: 1, err: e('ce'), type: 'email', ac: 'email' })}${fld('contact.phone', t('Mobile / WhatsApp'), m.contact.phone, { req: 1, err: e('cp'), type: 'tel', ac: 'tel' })}</div>
    <h3>${t('Finance contact')}</h3><p class="muted s">${t('Invoices and payment notices go here.')}</p><div class="g2">${fld('fin.name', t('Name'), m.fin.name, { req: 1, err: e('fn') })}${fld('fin.email', t('Email'), m.fin.email, { req: 1, err: e('fe'), type: 'email' })}</div>`;
  if (st === 4) body = `<div class="field ${e('cats') ? 'err' : ''}"><span class="req">${t('What do you supply?')}</span><span class="hint">${t('Pick all that apply.')}</span><div class="chips">${CATS.map(c => `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${m.cats.includes(c.id)}">${esc(t(c.name))}</button>`).join('')}</div>${e('cats') ? `<span class="em">${e('cats')}</span>` : ''}</div>
    <div class="field ${e('areas') ? 'err' : ''}"><span class="req">${t('Service area')}</span><div class="chips">${['Jabodetabek', 'Jawa Barat', 'Jawa Tengah', 'Jawa Timur', 'Bali', 'Nationwide'].map(a => `<button type="button" class="chip" data-area="${a}" aria-pressed="${m.areas.includes(a)}">${esc(t(a))}</button>`).join('')}</div>${e('areas') ? `<span class="em">${e('areas')}</span>` : ''}</div>
    <div class="g2">${fld('lead', t('Lead time (days)'), m.lead, { opt: 1, im: 'numeric' })}${fld('terms', t('Preferred payment terms'), m.terms, { select: ['NET 14', 'NET 30', 'NET 45', 'NET 60'] })}</div>
    ${foodMe(m) ? `<div class="note a">${I.info}<span>${t('Food categories need a valid Halal certificate and BPOM registration.')}</span></div>${upl('halal', m.files.halal, e('f_halal'), { req: 1 })}${upl('bpom', m.files.bpom, e('f_bpom'), { req: 1 })}` : ''}`;
  if (st === 5) body = `<div class="note w">${I.warn}<span>${t('Payments only go to an account in the registered business name. A different name will hold up your approval.')}</span></div>
    <div class="g3">${fld('bank.bank', t('Bank'), m.bank.bank, { req: 1, err: e('bank'), select: BANKS.concat(['Danamon', 'OCBC', 'Panin', 'BTN']) })}${fld('bank.acct', t('Account number'), m.bank.acct, { req: 1, err: e('acct'), im: 'numeric' })}${fld('bank.holder', t('Account holder name'), m.bank.holder, { req: 1, err: e('holder'), warn: holderWarn(m) ? `${t('Holder name differs from the legal name')} (${legal(m)})` : '' })}</div>
    ${upl('bank', m.files.bank, e('f_bank'), { req: 1 })}`;
  if (st === 6) body = `${upl('iso', m.files.iso, e('f_iso'))}${m.type !== 'Individual' ? upl('fin', m.files.fin, e('f_fin')) : ''}
    <div class="col"><h3>${t('Customer references')} <span class="hint muted s">(${t('optional')})</span></h3><p class="muted s">${t('Up to three customers you supply today.')}</p>
    ${m.refs.map((r, i) => `<div class="row" style="align-items:flex-end">${fld(`refs.${i}.name`, t('Customer'), r.name, {}).replace('class="field', 'class="field grow')}<div style="width:140px">${fld(`refs.${i}.since`, t('Since (year)'), r.since, { im: 'numeric' })}</div>${m.refs.length > 1 ? `<button class="ghost" data-rmr="${i}" aria-label="${t('Remove')}">${I.x}</button>` : ''}</div>`).join('')}
    ${m.refs.length < 3 ? `<div><button class="btn sm q" id="addr">${I.plus}${t('Add reference')}</button></div>` : ''}</div>`;
  if (st === 7) {
    const all = validate(m), bad = all.slice(0, 7).map((x, i) => [i, Object.values(x)]).filter(x => x[1].length);
    body = `<section class="card" style="background:var(--canvas);border:1px solid var(--line2)"><h3>${t('Before you submit')}</h3>${bad.length ? bad.map(([i, msgs]) => `<div class="row wrap"><span class="d-t strong">${msgs.length} ${t('items to fix')}</span><span>${t('Step')} ${i + 1} · ${esc(t(STEPS[i]))}</span><button class="link" data-step="${i}">${t('Go to step')} ${i + 1}</button></div>`).join('') : `<div class="row ok-t strong">${I.ok}${t('Everything is complete.')}</div>`}</section>
    <div class="field"><span>${t('Conflict of interest')}</span><span class="hint">${t('Is any owner, director or their family related to a Kalandra employee?')}</span><div class="sg">${['no', 'yes'].map(v => `<button type="button" data-coi="${v}" aria-pressed="${m.coi === v}">${t(v === 'yes' ? 'Yes' : 'No')}</button>`).join('')}</div></div>
    ${m.coi === 'yes' ? fld('coiNote', t('Tell us who and how'), m.coiNote, { req: 1, area: 1, err: e('coiNote') }) : ''}
    <label class="chk"><input type="checkbox" id="c-pact" data-ck="pact" ${m.pact ? 'checked' : ''}><span><b>${t('Integrity pact')}.</b> ${t('I declare the information is true, and that my company will not offer gifts, fees or favours to Kalandra staff.')}${e('pact') ? `<br><span class="d-t strong s">${e('pact')}</span>` : ''}</span></label>
    <label class="chk"><input type="checkbox" id="c-consent" data-ck="consent" ${m.consent ? 'checked' : ''}><span><b>${t('Personal data consent')}.</b> ${t('I agree that Kalandra stores the personal data in this form (IDs, names, contacts) to assess and manage my registration, under Law 27/2022 on Personal Data Protection. Kept while we work together plus 5 years.')}${e('consent') ? `<br><span class="d-t strong s">${e('consent')}</span>` : ''}</span></label>`;
  }
  return `<div class="title"><div class="col" style="gap:6px"><span class="over">${t('Step')} ${st + 1} ${t('of')} 8</span><h1>${esc(t(STEPS[st]))}</h1></div><button class="btn sm q" id="sample">${t('Fill with sample data')}</button></div>
    <div class="wz"><nav class="steps" aria-label="Steps">${steps}</nav><form class="wzf" id="wzf" novalidate>${body}
    <div class="wzb">${st ? `<button type="button" class="btn q" id="prev">${t('Back')}</button>` : ''}<span class="grow muted s dsk" id="saved">${t('Saved')}</span>${st < 7 ? `<button type="submit" class="btn">${t('Next')}</button>` : `<button type="submit" class="btn">${t('Submit registration')}</button>`}</div></form></div>`;
};
const track = () => {
  const ex = V('v20') || S.vendors[0];
  return `<div class="title"><h1>${t('Check status')}</h1></div><section class="card" style="max-width:640px"><h2>${t('Find your registration')}</h2>
  <form id="trk" class="col" novalidate><div class="g2">${fld('t_reg', t('Registration number'), S.tq?.reg || '', { ph: 'REG-2612-0173' })}${fld('t_mail', t('Email used at registration'), S.tq?.mail || '', { type: 'email' })}</div><div><button class="btn">${t('Find')}</button></div></form>
  <p class="demo">${t('Try')} <span class="num">${esc(ex.reg)}</span> ${t('with')} ${esc(ex.contact.email)}</p><div id="tres"></div></section>`;
};
const trackResult = v => {
  if (!v) return `<div class="note d">${I.warn}<span>${t('No registration matches that number and email.')}</span></div>`;
  const n = v.docs.filter(d => d.st === 'rev').length;
  return `<div class="col"><div class="row wrap"><span class="strong">${esc(v.name)}</span>${stB(v.status)}</div>${timeline(v)}${v.status === 'revision' ? `<div class="note w">${I.warn}<span>${n} ${t('items need your attention')}. ${t('Sign in to the portal to fix them.')}</span></div>` : ''}${v.status === 'rejected' ? `<div class="note d">${I.warn}<span>${esc(v.reason)}</span></div>` : ''}</div>`;
};

/* ---------- procurement side ---------- */
const PIPE = ['submitted', 'review', 'revision', 'dd', 'approval'];
const checks = v => {
  const dup = S.vendors.find(x => x.id !== v.id && x.npwp === v.npwp), bl = BLACKLIST.find(b => b.npwp === v.npwp);
  const need = DOCS.filter(d => docRequired(d, v)).map(d => d.k), miss = need.filter(k => !v.docs.some(d => d.k === k));
  const expd = v.docs.filter(d => docState(d) === 'exp');
  return [
    { l: 'NPWP format', ok: /^\d{16}$/.test(v.npwp) },
    { l: 'NPWP not registered to another vendor', ok: !dup, x: dup ? `${t('Same NPWP as')} <button class="lk" data-go="vendor-${dup.id}">${esc(dup.name)}</button>` : '' },
    { l: 'Not on the blacklist', ok: !bl, x: bl ? esc(bl.why) : '' },
    { l: 'Bank holder = legal name', ok: norm(v.bank.holder) === norm(v.name), x: norm(v.bank.holder) !== norm(v.name) ? esc(v.bank.holder) : '' },
    { l: 'No conflict of interest declared', ok: !v.coi, w: 1, x: v.coi ? `${t('Declared')}: ${esc(t(v.coiNote))}` : '' },
    { l: 'Required documents present', ok: !miss.length, x: miss.map(docN).join(', ') },
    { l: 'No expired documents', ok: !expd.length, x: expd.map(d => docN(d.k)).join(', ') },
  ];
};
const attention = () => {
  const out = [];
  S.vendors.forEach(v => {
    if (v.bankChange?.st === 'pending') out.push({ v, k: 'Bank account change', c: 'red', x: `${esc(v.bankChange.from.bank)} → ${esc(v.bankChange.to.bank)} · ${ago(v.bankChange.req)}` });
    if (PIPE.includes(v.status) && v.status !== 'revision' && -dTo(v.submitted) > 5) out.push({ v, k: 'over SLA', c: 'orange', x: `${t(STATUS[v.status].n)} · ${ago(v.submitted)}` });
    if (PIPE.includes(v.status) && S.vendors.some(x => x.id !== v.id && x.npwp === v.npwp)) out.push({ v, k: 'Possible duplicate', c: 'red', x: 'NPWP' });
    if (PIPE.includes(v.status) && v.coi) out.push({ v, k: 'Conflict of interest', c: 'orange', x: esc(t(v.coiNote)) });
    if (v.status === 'active') v.docs.filter(d => ['exp', 'soon'].includes(docState(d))).forEach(d => out.push({ v, k: docState(d) === 'exp' ? 'Expired' : 'Expiring', c: docState(d) === 'exp' ? 'red' : 'orange', x: `${esc(docN(d.k))} · ${dTo(d.exp) < 0 ? t('Expired') : dTo(d.exp) + ' ' + t('days left')}` }));
  });
  return out;
};
const pDash = () => {
  const vs = S.vendors, cnt = s => vs.filter(v => v.status === s).length;
  const exp = vs.filter(v => v.status === 'active' && v.docs.some(d => ['exp', 'soon'].includes(docState(d)))).length;
  const dec = vs.filter(v => ['active', 'suspended', 'rejected'].includes(v.status)).map(v => { const a = v.audit.find(x => x.what.startsWith('Approved') || x.what.startsWith('Rejected')); return a ? (pd(a.t) - pd(v.submitted)) / 864e5 : null; }).filter(x => x != null);
  const avg = dec.length ? (dec.reduce((a, b) => a + b, 0) / dec.length).toFixed(1) : '—';
  const pipe = PIPE.map(s => ({ l: t(STATUS[s].n), n: cnt(s), href: 'queue-' + s, c: `var(--h-${STATUS[s].h})` }));
  const cats = CATS.map(c => ({ l: t(c.name), n: vs.filter(v => v.status === 'active' && v.cats.includes(c.id)).length, href: 'vendors-' + c.id })).sort((a, b) => b.n - a.n);
  const att = attention(), me = staff(ME_STAFF);
  return `<div class="title"><div class="col" style="gap:6px"><span class="over">${fD(iso(TODAY))}</span><h1>${t('Good afternoon')}, ${esc(me.name.split(' ')[0])}</h1></div><p class="demo">${t('Demo data. Fictional company, people and vendors.')}</p></div>
  <div class="kpis">${kpiBox(cnt('submitted') + cnt('review'), t('Waiting for review'), '', 'queue-open')}${kpiBox(cnt('revision'), t('Revision requested'), '', 'queue-revision')}${kpiBox(cnt('approval'), t('Awaiting approval'), '', 'queue-approval')}${kpiBox(cnt('active'), t('Active vendors'), '', 'vendors')}${kpiBox(exp, t('Docs expiring ≤ 30 days'), '', 'vendors-expiring')}${kpiBox(avg, t('Avg. days to decide'), '', 'queue')}</div>
  <div class="g2"><section class="card"><div class="head"><h2>${t('Needs your attention')}</h2><span class="num muted">${att.length}</span></div>${att.length ? `<div class="col" style="gap:0">${att.map(a => `<a class="bar att" href="#vendor-${a.v.id}"><span><span class="badge st-${a.c}"><i></i>${esc(t(a.k))}</span></span><span><span class="strong">${esc(a.v.name)}</span><br><span class="s muted">${a.x}</span></span><span class="link s">${t('Open')}</span></a>`).join('')}</div>` : `<div class="empty"><span class="ok-t">${I.ok}</span>${t('Nothing waiting. Nice.')}</div>`}</section>
  <div class="col" style="gap:15px"><section class="card"><h2>${t('Pipeline')}</h2>${barRows(pipe, Math.max(...pipe.map(p => p.n), 1))}</section><section class="card"><h2>${t('Active vendors by category')}</h2>${barRows(cats, Math.max(...cats.map(p => p.n), 1))}</section></div></div>`;
};
let qf = 'open', qs = '';
const pQueue = () => {
  const vs = S.vendors.filter(v => PIPE.includes(v.status) || v.status === 'rejected');
  const F = [['open', 'All', v => PIPE.includes(v.status)], ...PIPE.map(s => [s, STATUS[s].n, v => v.status === s]), ['rejected', 'Rejected', v => v.status === 'rejected']];
  const fn = (F.find(f => f[0] === qf) || F[0])[2], q = qs.toLowerCase();
  const rows = vs.filter(fn).filter(v => !q || (v.name + v.reg + v.npwp).toLowerCase().includes(q)).sort((a, b) => a.submitted < b.submitted ? -1 : 1);
  return `<div class="title"><h1>${t('Review queue')}</h1><input class="search" id="qs" type="search" placeholder="${t('Search company, reg. no or NPWP')}" value="${esc(qs)}" aria-label="${t('Search company, reg. no or NPWP')}"></div>
  <div class="chips">${F.map(([k, l, f]) => `<button class="chip" data-qf="${k}" aria-pressed="${qf === k}">${esc(t(l))}<span class="n">${vs.filter(f).length}</span></button>`).join('')}</div>
  <section class="card" style="padding:10px 15px">${rows.length ? `<div class="scroll"><table class="tbl stk"><thead><tr><th>${t('Registration number')}</th><th>${t('Company')}</th><th>${t('Categories')}</th><th>${t('Submitted')}</th><th>${t('Reviewer')}</th><th>${t('Status')}</th><th>${t('Flags')}</th></tr></thead><tbody>${rows.map(v => { const late = v.status !== 'revision' && PIPE.includes(v.status) && -dTo(v.submitted) > 5, fl = checks(v).filter(c => !c.ok).length; return `<tr class="hov" data-go="vendor-${v.id}"><td class="num s">${esc(v.reg)}</td><td><button class="lk" data-go="vendor-${v.id}">${esc(v.name)}</button><div class="s muted">${esc(v.city)}</div></td><td class="s">${v.cats.map(catN).join(', ')}</td><td><span class="${late ? 'w-t strong' : ''}">${ago(v.submitted)}</span>${late ? `<div class="s w-t">${t('over SLA')}</div>` : ''}</td><td>${v.reviewer ? `<span class="row"><span class="av" style="--c:${staff(v.reviewer).c}">${ini(who(v.reviewer))}</span><span class="s">${esc(who(v.reviewer))}</span></span>` : `<span class="muted s">${t('Unassigned')}</span>`}</td><td>${stB(v.status)}</td><td>${fl ? `<span class="badge st-red"><i></i>${fl}</span>` : ''}</td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty"><p>${t('No vendors match these filters.')}</p><button class="btn sm q" id="qclr">${t('Clear filters')}</button></div>`}</section>`;
};
let vf = 'all', vs2 = '';
const pVendors = () => {
  const all = S.vendors.filter(v => ['active', 'suspended'].includes(v.status));
  const F = [['all', 'All', () => 1], ['expiring', 'Expiring', v => v.docs.some(d => ['exp', 'soon'].includes(docState(d)))], ['suspended', 'Suspended', v => v.status === 'suspended'], ...CATS.map(c => [c.id, c.name, v => v.cats.includes(c.id)])];
  const fn = (F.find(f => f[0] === vf) || F[0])[2], q = vs2.toLowerCase();
  const rows = all.filter(fn).filter(v => !q || (v.name + v.vid + v.npwp).toLowerCase().includes(q)).sort((a, b) => a.name < b.name ? -1 : 1);
  const yr = iso(addD(TODAY, -365));
  return `<div class="title"><h1>${t('Vendors')}</h1><input class="search" id="vs" type="search" placeholder="${t('Search company, reg. no or NPWP')}" value="${esc(vs2)}" aria-label="${t('Search company, reg. no or NPWP')}"></div>
  <div class="chips">${F.filter(f => all.filter(f[2]).length || f[0] === vf).map(([k, l, f]) => `<button class="chip" data-vf="${k}" aria-pressed="${vf === k}">${esc(t(l))}<span class="n">${all.filter(f).length}</span></button>`).join('')}</div>
  <section class="card" style="padding:10px 15px">${rows.length ? `<div class="scroll"><table class="tbl stk"><thead><tr><th>${t('Vendor ID')}</th><th>${t('Company')}</th><th>${t('Categories')}</th><th>${t('Rating')}</th><th>${t('POs (12 mo)')}</th><th>${t('Documents')}</th><th>${t('Status')}</th></tr></thead><tbody>${rows.map(v => { const ex = v.docs.filter(d => ['exp', 'soon'].includes(docState(d))); const p = v.pos.filter(x => x.date >= yr); return `<tr class="hov" data-go="vendor-${v.id}"><td class="num s">${esc(v.vid)}</td><td><button class="lk" data-go="vendor-${v.id}">${esc(v.name)}</button><div class="s muted">${esc(v.city)}</div></td><td class="s">${v.cats.map(catN).join(', ')}</td><td class="num ${v.rating < 3.5 ? 'd-t strong' : ''}">${v.rating ?? '—'}</td><td class="num">${p.length} · ${rp(p.reduce((a, x) => a + x.value, 0))}</td><td>${ex.length ? ex.map(d => `<div class="s ${docState(d) === 'exp' ? 'd-t' : 'w-t'} strong">${esc(docN(d.k))}</div>`).join('') : `<span class="ok-t s strong">${t('Valid')}</span>`}</td><td>${stB(v.status)}${v.bankChange?.st === 'pending' ? `<div class="s d-t strong">${t('Bank account change')}</div>` : ''}</td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty"><p>${t('No vendors match these filters.')}</p><button class="btn sm q" id="vclr">${t('Clear filters')}</button></div>`}</section>`;
};
let vtab = {};
const listOf = v => PIPE.includes(v.status) || v.status === 'rejected' ? 'queue' : 'vendors';   // list a vendor detail belongs to (back link + nav)
const pVendor = id => {
  const v = V(id); if (!v) return `<div class="empty"><p>${t('No vendors match these filters.')}</p></div>`;
  const inPipe = PIPE.includes(v.status);
  const tabs = [inPipe && 'Review', 'Profile', 'Documents', v.pos.length && 'Performance', 'Audit log'].filter(Boolean);
  const tab = tabs.includes(vtab[id]) ? vtab[id] : tabs[0];
  let body = '';
  if (tab === 'Review') body = reviewTab(v);
  if (tab === 'Profile') body = `<section class="card"><dl class="dl"><dt>${t('Legal name')}</dt><dd class="strong">${esc(v.name)}</dd><dt>${t('Type')}</dt><dd>${esc(t(v.type))}</dd><dt>NPWP</dt><dd class="num">${esc(v.npwp)}</dd><dt>NIB</dt><dd class="num">${esc(v.nib)}</dd><dt>KBLI</dt><dd class="num">${esc(v.kbli)}</dd><dt>PKP</dt><dd>${t(v.pkp ? 'Yes' : 'No')}</dd><dt>${t('Address')}</dt><dd>${esc(v.addr)}, ${esc(v.prov)}</dd><dt>${t('Established')}</dt><dd class="num">${v.since}</dd><dt>${t('Employees')}</dt><dd class="num">${v.emp}</dd>${v.web ? `<dt>${t('Website')}</dt><dd>${esc(v.web)}</dd>` : ''}
    <dt>${t('Director')}</dt><dd>${esc(v.director)}</dd><dt>${t('Owners')}</dt><dd>${v.owners.map(o => `${esc(o.name)} <span class="num muted">${o.pct}%</span>`).join(', ')}</dd>
    <dt>${t('Sales contact')}</dt><dd>${esc(v.contact.name)} · ${esc(v.contact.email)} · <span class="num">${esc(v.contact.phone)}</span></dd><dt>${t('Finance contact')}</dt><dd>${esc(v.finContact.name)} · ${esc(v.finContact.email)}</dd>
    <dt>${t('Categories')}</dt><dd>${v.cats.map(c => `<button class="lk" data-go="vendors-${c}">${esc(catN(c))}</button>`).join(', ')}</dd><dt>${t('Areas')}</dt><dd>${v.areas.map(a => esc(t(a))).join(', ')}</dd><dt>${t('Lead time')}</dt><dd class="num">${v.lead} ${t('days')}</dd><dt>${t('Terms')}</dt><dd>${esc(v.terms)}</dd>
    <dt>${t('Bank account')}</dt><dd>${esc(v.bank.bank)} <span class="num">${esc(v.bank.acct)}</span> · ${esc(v.bank.holder)}</dd></dl></section>`;
  if (tab === 'Documents') body = `<section class="card">${docTable(v)}</section>`;
  if (tab === 'Performance') {
    const avg = k => (v.pos.reduce((a, p) => a + p[k], 0) / v.pos.length);
    body = `<div class="kpis">${[['Rating', v.rating], ['Quality', avg('q').toFixed(1)], ['On time', avg('t').toFixed(1)], ['Price', avg('p').toFixed(1)]].map(([l, n]) => `<div class="kpi" style="cursor:default"><span class="v ${n < 3.5 ? 'd-t' : ''}">${n}</span><span class="l">${t(l)}</span><span class="x">/ 5 · ${v.pos.length} PO</span></div>`).join('')}</div><section class="card">${poTable(v, 99)}</section>`;
  }
  if (tab === 'Audit log') body = `<section class="card"><div class="scroll"><table class="tbl stk"><thead><tr><th>${t('When')}</th><th>${t('Who')}</th><th>${t('What')}</th></tr></thead><tbody>${[...v.audit].reverse().map(a => `<tr><td>${fD(a.t)}</td><td>${esc(who(a.who))}</td><td>${esc(t(a.what))}</td></tr>`).join('')}</tbody></table></div></section>`;
  const bc = v.bankChange?.st === 'pending' ? bankPanel(v) : '';
  const act = v.status === 'active' ? `<button class="btn dg sm" id="susp">${t('Suspend vendor')}</button>` : v.status === 'suspended' ? `<button class="btn sm" id="react">${t('Reactivate')}</button>` : '';
  return `<div class="title"><div class="col" style="gap:6px"><a class="link s" href="#${listOf(v)}">← ${t(listOf(v) === 'queue' ? 'Review queue' : 'Vendors')}</a><h1>${esc(v.name)}</h1><div class="row wrap">${stB(v.status)}<span class="num muted">${esc(v.vid || v.reg)}</span><span class="muted">·</span>${v.cats.map(c => `<button class="lk s" data-go="vendors-${c}">${esc(catN(c))}</button>`).join('<span class="muted">,</span>')}<span class="muted">· ${esc(v.city)}</span></div></div>${act}</div>
  ${v.reason && ['suspended', 'rejected'].includes(v.status) ? `<div class="note d">${I.warn}<span>${esc(v.reason)}</span></div>` : ''}${bc}
  <div class="tabs" role="tablist">${tabs.map(x => `<button role="tab" data-tab="${x}" aria-selected="${x === tab}">${t(x)}</button>`).join('')}</div>${body}`;
};
const bankPanel = v => {
  const b = v.bankChange, ok = norm(b.to.holder) === norm(v.name);
  return `<section class="card" style="border:1px solid var(--danger)"><div class="head"><h2>${t('Bank account change')}</h2><span class="badge st-red"><i></i>${t('Waiting for Finance verification')}</span></div>
  <div class="cmp"><span></span><span class="h">${t('Current')}</span><span class="h">${t('Requested')}</span>
  <span class="muted s">${t('Bank')}</span><span>${esc(b.from.bank)}</span><span class="strong">${esc(b.to.bank)}</span>
  <span class="muted s">${t('Account')}</span><span class="num">${esc(b.from.acct)}</span><span class="num strong">${esc(b.to.acct)}</span>
  <span class="muted s">${t('Account holder name')}</span><span>${esc(b.from.holder)}</span><span class="strong ${ok ? '' : 'd-t'}">${esc(b.to.holder)}</span></div>
  <div class="ck"><b class="${ok ? 'p' : 'f'}">${ok ? I.ok : I.x}</b><span>${t('Bank holder = legal name')}</span></div>
  <div class="ck"><b class="w">!</b><span>${t('Requested by')} ${esc(b.by)} · ${fD(b.req)}. ${t('Finance approval required.')}</span></div>
  <label class="chk"><input type="checkbox" id="cb-call"><span>${t('I called the finance contact on the number we already hold (not one from this request) and they confirmed the change.')}</span></label>
  <div class="row wrap"><button class="btn" id="bk-ok" disabled>${t('Approve change')}</button><button class="btn dg" id="bk-no">${t('Reject change')}</button></div></section>`;
};
const reviewTab = v => {
  const C = checks(v), fails = C.filter(c => !c.ok && !c.w).length, warns = C.filter(c => !c.ok && c.w).length;
  const editable = v.status === 'review';
  const docs = v.docs.map(d => `<div class="dc"><div class="row">${I.file}<div><div class="strong">${esc(docN(d.k))}</div><div class="s muted"><span class="num">${esc(d.file)}</span> · ${kb(d.size)}${d.exp ? ` · ${t('Valid until')} ${expTag(d)}` : ''}</div></div></div>
    ${editable ? `<div class="sg"><button data-doc="${d.k}" data-v="ok" aria-pressed="${d.st === 'ok'}">${t('OK')}</button><button data-doc="${d.k}" data-v="rev" aria-pressed="${d.st === 'rev'}">${t('Needs revision')}</button></div>` : `<span class="badge ${d.st === 'ok' ? 'st-green' : d.st === 'rev' ? 'st-orange' : 'st-grey'}"><i></i>${t(d.st === 'ok' ? 'OK' : d.st === 'rev' ? 'Needs revision' : 'Not checked')}</span>`}
    ${editable && d.st === 'rev' ? `<textarea id="n-${d.k}" data-note="${d.k}" placeholder="${t('What should the vendor fix?')}" aria-label="${t('What should the vendor fix?')}">${esc(t(d.note))}</textarea>` : !editable && d.note && d.st === 'rev' ? `<div class="note w s" style="grid-column:1/-1">${esc(t(d.note))}</div>` : ''}</div>`).join('');
  const marked = v.docs.every(d => d.st !== 'pending'), anyRev = v.docs.some(d => d.st === 'rev'), notesOk = v.docs.every(d => d.st !== 'rev' || d.note.trim());
  let dec = '';
  if (v.status === 'submitted') dec = `<button class="btn" id="a-start">${t('Assign to me')} · ${t('Start review')}</button>`;
  if (v.status === 'review') dec = `<p class="s muted">${t('Mark each document before you move on.')} <span class="num">${v.docs.filter(d => d.st !== 'pending').length}/${v.docs.length}</span></p>
    <button class="btn" id="a-rev" ${marked && anyRev && notesOk ? '' : 'disabled'}>${t('Request revision')}</button><button class="btn" id="a-ver" ${marked && !anyRev ? '' : 'disabled'}>${t('Documents verified')}</button>`;
  if (v.status === 'revision') dec = `<p class="s muted">${t('Waiting for the vendor to upload corrections.')}</p><button class="btn q" id="a-rem">${t('Send reminder')}</button>`;
  if (v.status === 'dd') dec = `<p class="s ${fails ? 'd-t strong' : 'ok-t strong'}">${fails ? t('Checks failed. Reject, or override with a note.') : t('All checks passed.')}</p>${fails ? fld('ovr', t('Override note'), '', { area: 1 }) : ''}<button class="btn" id="a-dd">${t('Pass due diligence')}</button>`;
  if (v.status === 'approval') {
    const crit = v.cats.some(c => CRIT[c]), ap = v.approvals || [];
    const meDone = ap.some(a => a.who === ME_STAFF);
    dec = `${crit ? `<p class="s">${t('Critical category: needs the Head of Procurement.')}</p>` : ''}<div class="col s">${[[ME_STAFF, 'Officer review'], ['s1', 'Head of Procurement sign-off']].slice(0, crit ? 2 : 1).map(([w, l]) => { const a = ap.find(x => x.who === w); return `<div class="row"><span class="av" style="--c:${staff(w).c}">${ini(who(w))}</span><span class="grow">${t(l)} · ${esc(who(w))}</span>${a ? `<span class="ok-t strong">${I.ok} ${fD(a.t)}</span>` : `<span class="muted">—</span>`}</div>`; }).join('')}</div>
    ${!meDone ? `<button class="btn" id="a-ap1">${t('Approve')}</button>` : crit ? `<button class="btn" id="a-ap2">${t('Approve as')} ${esc(who('s1'))} <span class="badge">${t('Demo')}</span></button>` : ''}`;
  }
  if (v.status !== 'revision') dec += `<button class="btn dg" id="a-rej">${t('Reject')}</button>`;
  return `<div class="rv"><div class="col" style="gap:15px"><section class="card"><div class="head"><h2>${t('Documents')}</h2><span class="muted s num">${v.docs.length}</span></div><div>${docs}</div></section>
  ${v.notes.length ? `<section class="card"><h2>${t('Note from procurement')}</h2>${v.notes.map(n => `<div class="s"><span class="strong">${esc(who(n.who))}</span> · ${fD(n.t)}<br>${esc(t(n.txt))}</div>`).join('')}</section>` : ''}</div>
  <aside><section class="card"><div class="head"><h2>${t('Checks')}</h2><span class="s ${fails ? 'd-t' : warns ? 'w-t' : 'ok-t'} strong">${fails + warns ? fails + warns + ' ' + t('flag') : I.ok}</span></div><p class="s muted">${t('Automatic checks run on every registration.')}</p>
  ${C.map(c => `<div class="ck"><b class="${c.ok ? 'p' : c.w ? 'w' : 'f'}">${c.ok ? I.ok : c.w ? '!' : I.x}</b><div><div class="${c.ok ? '' : 'strong'}">${t(c.l)}</div>${!c.ok && c.x ? `<div class="s muted">${c.x}</div>` : ''}</div></div>`).join('')}</section>
  <section class="card"><h2>${t('Decision')}</h2>${dec}</section></aside></div>`;
};

/* ---------- shell ---------- */
const NAV = {
  vendor: [['home', 'My registration'], ['register', 'Register'], ['track', 'Check status']],
  proc: [['dashboard', 'Dashboard'], ['queue', 'Review queue'], ['vendors', 'Vendors']],
};
const AS = () => [['new', t('New applicant (you)'), V('me') ? t(STATUS[V('me').status].n) : t('Draft')], ['v20', V('v20').name, t('revision requested')], ['v1', V('v1').name, t('active')], ['v2', V('v2').name, t('active')], ['v17', V('v17').name, t('in review')]];
let pop = null;
const shell = () => { densSide = S.role; applyDens();
  const r = S.role, rt = route(), cv = rt.startsWith('vendor-') && V(rt.slice(7)), cur = cv ? listOf(cv) : rt.split('-')[0];
  const qn = S.vendors.filter(v => ['submitted', 'review'].includes(v.status)).length;
  const as = AS().find(a => a[0] === S.as) || AS()[0];
  const roleSg = `<div class="sg" role="group" aria-label="${t('Role')}"><button data-role="vendor" aria-pressed="${r === 'vendor'}">${t('Vendor')}</button><button data-role="proc" aria-pressed="${r === 'proc'}">${t('Procurement')}</button></div>`;
  const langSg = `<div class="sg" role="group" aria-label="${t('Language')}"><button data-lang="en" aria-pressed="${S.lang === 'en'}">EN</button><button data-lang="id" aria-pressed="${S.lang === 'id'}">ID</button></div>`;
  $('#top').innerHTML = `<div class="logo"><b></b><span>Kalandra <small>${t('Supplier portal')}</small></span></div>
  <nav id="nav">${NAV[r].filter(([k]) => !(k === 'register' && (S.as !== 'new' || V('me')))).map(([k, l]) => `<a href="#${k}" class="${cur === k ? 'on' : ''}">${t(l)}${k === 'queue' && qn ? `<span class="n">${qn}</span>` : ''}</a>`).join('')}</nav><span class="sp"></span>
  ${r === 'vendor' ? `<div class="ddw"><button class="dd" id="asb" aria-haspopup="true" aria-expanded="${pop === 'as'}"><span class="muted s lbl">${t('Viewing as')}</span> <span class="ell">${esc(as[1].length > 22 ? as[1].slice(0, 21) + '…' : as[1])}</span> ${I.chev}</button>${pop === 'as' ? `<div class="pop" role="menu">${AS().map(([k, n, s]) => `<button role="menuitemradio" aria-checked="${S.as === k}" data-as="${k}"><span class="strong">${esc(n)}</span><small>${esc(s)}</small></button>`).join('')}</div>` : ''}</div>` : ''}
  <span class="dsk">${roleSg}</span><span class="dsk">${langSg}</span>
  <div class="ddw"><button class="ghost" id="more" aria-label="${t('Settings')}" aria-haspopup="true" aria-expanded="${pop === 'more'}">${I.more}</button>${pop === 'more' ? `<div class="pop" role="menu"><div class="mob"><div class="over" style="padding:6px 12px">${t('View')}</div><div style="padding:4px 8px">${roleSg}</div><div class="over" style="padding:6px 12px">${t('Language')}</div><div style="padding:4px 8px">${langSg}</div></div>${densMenu()}<div class="over" style="padding:6px 12px">${t('Theme')}</div>${[['', 'System'], ['dark', 'Dark'], ['light', 'Light']].map(([k, l]) => `<button role="menuitemradio" aria-checked="${S.theme === k}" data-theme="${k}">${t(l)}</button>`).join('')}<hr style="border:0;height:1px;background:var(--line2)"><button role="menuitem" id="reset">${t('Reset demo data')}</button></div>` : ''}</div>`;
};
const route = () => { const h = location.hash.slice(1); if (h) return h; return S.role === 'vendor' ? 'home' : 'dashboard'; };
const render = () => {
  document.documentElement.lang = S.lang; applyTheme();
  let h = route();
  const vendorR = /^(home|register|track)$/.test(h), procR = /^(dashboard|queue|vendors|vendor)(-|$)/.test(h);
  if (vendorR && S.role !== 'vendor') S.role = 'vendor'; if (procR && S.role !== 'proc') S.role = 'proc';
  if (h === 'register' && (S.as !== 'new' || V('me'))) h = 'home';
  shell();
  const [k, ...rest] = h.split('-'), arg = rest.join('-');
  if (k === 'queue' && arg) qf = arg; if (k === 'vendors' && arg) vf = arg;
  $('#view').innerHTML = k === 'home' ? vHome() : k === 'register' ? wizard() : k === 'track' ? track() : k === 'dashboard' ? pDash() : k === 'queue' ? pQueue() : k === 'vendors' ? pVendors() : k === 'vendor' ? pVendor(arg) : vHome();
  if (k === 'track' && S.tq?.done) $('#tres').innerHTML = trackResult(S.vendors.find(v => v.reg.toUpperCase() === S.tq.reg.trim().toUpperCase() && v.contact.email.toLowerCase() === S.tq.mail.trim().toLowerCase()));
  // phone: stacked tables label each cell with its column header
  $$('.stk').forEach(tb => { const h = [...tb.querySelectorAll('thead th')].map(th => th.textContent.trim()); tb.querySelectorAll('tbody tr').forEach(tr => [...tr.children].forEach((td, i) => td.dataset.l = h[i] || '')); });
  save();
};
addEventListener('hashchange', () => { pop = null; safe(); scrollTo(0, 0); });

/* ---------- events ---------- */
const setPath = (o, p, val) => { const ks = p.split('.'); let x = o; ks.slice(0, -1).forEach(k => x = x[k]); x[ks.at(-1)] = val; };
const go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };
const reWz = () => { const y = scrollY; render(); scrollTo(0, y); };
let svT;
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.f && route() === 'register') { setPath(S.me, el.dataset.f, el.value); S.me.started = true; save(); const s = $('#saved'); if (s) { s.textContent = '…'; clearTimeout(svT); svT = setTimeout(() => s.textContent = t('Saved'), 400); }
    if (el.dataset.f.startsWith('bank.') || el.dataset.f === 'name' || el.dataset.f.includes('pct') || el.dataset.f === 'npwp') { clearTimeout(el._t); el._t = setTimeout(() => { const a = document.activeElement, id = a?.id, pos = a?.selectionStart; reWz(); const n = id && document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) { } } }, 700); } }
  if (el.dataset.note) { const v = V(route().slice(7)); v.docs.find(d => d.k === el.dataset.note).note = el.value; save(); const ok = v.docs.every(d => d.st !== 'rev' || d.note.trim()); const b = $('#a-rev'); if (b) b.disabled = !(ok && v.docs.every(d => d.st !== 'pending')); }
  if (el.id === 'qs') { qs = el.value; const p = el.selectionStart; render(); const n = $('#qs'); n.focus(); n.setSelectionRange(p, p); }
  if (el.id === 'vs') { vs2 = el.value; const p = el.selectionStart; render(); const n = $('#vs'); n.focus(); n.setSelectionRange(p, p); }
  if (el.id === 'cb-call') $('#bk-ok').disabled = !el.checked;
});
document.addEventListener('change', e => {
  const el = e.target, f = el.files?.[0];
  if (el.dataset.exp) { const m = S.me; if (m.files[el.dataset.exp]) { m.files[el.dataset.exp].exp = el.value; save(); reWz(); } }
  if (!f) { if (el.dataset.ck) { S.me[el.dataset.ck] = el.checked; save(); } return; }
  if (f.size > 5 * 1024 * 1024) { toast(t('File is over 5 MB')); el.value = ''; return; }
  const meta = { name: f.name, size: Math.max(1, Math.round(f.size / 1024)) };
  if (el.dataset.up) { S.me.files[el.dataset.up] = { ...meta, exp: S.me.files[el.dataset.up]?.exp || '' }; S.me.started = true; save(); reWz(); }
  if (el.dataset.fix) { const v = S.as === 'new' ? V('me') : V(S.as); v.docs.find(d => d.k === el.dataset.fix).fix = meta; save(); render(); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'wzf') { const m = S.me, E = validate(m); m.tried[m.step] = 1;
    if (m.step < 7) { const ok = !Object.keys(E[m.step]).length; if (ok) m.step++; save(); render(); scrollTo(0, 0); if (!ok) $('.field.err input, .field.err select, .field.err textarea')?.focus(); return; }
    STEPS.forEach((_, i) => m.tried[i] = 1);
    const bad = E.findIndex(x => Object.keys(x).length); if (bad >= 0) { m.step = bad; save(); render(); scrollTo(0, 0); $('.field.err input, .field.err select, .field.err textarea')?.focus(); return; } // back to the first part with something missing
    submitMe(); }
  if (e.target.id === 'trk') { S.tq = { reg: $('#f-t_reg').value, mail: $('#f-t_mail').value, done: 1 }; render(); }
});
document.addEventListener('click', e => {
  const b = e.target.closest('button, a, tr[data-go]'); if (!b) { if (pop) { pop = null; shell(); } return; }
  const d = b.dataset, m = S.me, vid = route().startsWith('vendor-') ? route().slice(7) : null, v = vid && V(vid);
  if (b.id !== 'asb' && b.id !== 'more' && pop && !b.closest('.pop')) { pop = null; shell(); }
  if (d.go && !(b.tagName === 'TR' && e.target.closest('button'))) { e.preventDefault(); go(d.go); return; }
  if (b.id === 'asb') { pop = pop === 'as' ? null : 'as'; shell(); return; }
  if (b.id === 'more') { pop = pop === 'more' ? null : 'more'; shell(); return; }
  if (d.as) { S.as = d.as; pop = null; go('home'); return; }
  if ('theme' in d && b.closest('.pop')) { S.theme = d.theme; pop = null; render(); return; }
  if (b.id === 'reset') { const l = S.lang; S = fresh(); S.lang = l; pop = null; qf = 'open'; vf = 'all'; go(S.role === 'vendor' ? 'home' : 'dashboard'); return; }
  if (d.role) { S.role = d.role; pop = null; go(d.role === 'vendor' ? 'home' : 'dashboard'); return; }
  if (d.lang) { S.lang = d.lang; pop = null; render(); return; }
  if (d.step) { e.preventDefault(); m.tried[m.step] = 1; m.step = +d.step; save(); render(); scrollTo(0, 0); return; }
  if (b.id === 'prev') { m.step--; save(); render(); scrollTo(0, 0); return; }
  if (d.type && route() === 'register') { m.type = d.type; m.started = true; reWz(); return; }
  if (d.pkp) { m.pkp = d.pkp; reWz(); return; }
  if (d.coi) { m.coi = d.coi; reWz(); return; }
  if (d.cat) { m.cats = m.cats.includes(d.cat) ? m.cats.filter(x => x !== d.cat) : [...m.cats, d.cat]; reWz(); return; }
  if (d.area) { m.areas = m.areas.includes(d.area) ? m.areas.filter(x => x !== d.area) : [...m.areas, d.area]; reWz(); return; }
  if (b.id === 'addo') { e.preventDefault(); m.owners.push({ name: '', pct: '' }); reWz(); return; }
  if (d.rmo) { e.preventDefault(); m.owners.splice(+d.rmo, 1); reWz(); return; }
  if (b.id === 'addr') { e.preventDefault(); m.refs.push({ name: '', since: '' }); reWz(); return; }
  if (d.rmr) { e.preventDefault(); m.refs.splice(+d.rmr, 1); reWz(); return; }
  if (d.rm) { e.preventDefault(); delete m.files[d.rm]; reWz(); return; }
  if (b.id === 'sample') { sample(); return; }
  if (d.qf) { qf = d.qf; history.replaceState(null, '', '#queue'); render(); return; }
  if (d.vf) { vf = d.vf; history.replaceState(null, '', '#vendors'); render(); return; }
  if (b.id === 'qclr') { qf = 'open'; qs = ''; render(); return; }
  if (b.id === 'vclr') { vf = 'all'; vs2 = ''; render(); return; }
  if (d.tab) { vtab[vid] = d.tab; render(); return; }
  if (b.id === 'resub') { const w = S.as === 'new' ? V('me') : V(S.as); if (!w.docs.filter(x => x.st === 'rev').every(x => x.fix)) return; w.docs.filter(x => x.st === 'rev').forEach(x => { x.file = x.fix.name; x.size = x.fix.size; x.st = 'pending'; x.note = ''; delete x.fix; }); w.status = 'review'; log(w, w.contact.name, 'Resubmitted with corrections'); save(); toast(t('Resubmitted')); render(); return; }
  if (b.id === 'bankreq') { bankReq(); return; }
  if (d.renew) { renew(d.renew); return; }
  if (!v) return;
  // procurement actions
  if (b.id === 'a-start') { snap(); v.status = 'review'; v.reviewer = ME_STAFF; log(v, ME_STAFF, 'Started review'); save(); toast(t('Review started'), 1); render(); }
  if (d.doc) { const x = v.docs.find(y => y.k === d.doc); x.st = d.v; if (d.v === 'ok') x.note = ''; save(); render(); if (d.v === 'rev') document.getElementById('n-' + d.doc)?.focus(); }
  if (b.id === 'a-rev') { snap(); v.status = 'revision'; v.notes.push({ t: iso(TODAY), who: ME_STAFF, txt: v.docs.filter(x => x.st === 'rev').map(x => `${docN(x.k)}: ${x.note}`).join(' · ') }); log(v, ME_STAFF, 'Requested revision'); save(); toast(t('Revision requested from vendor'), 1); render(); }
  if (b.id === 'a-ver') { snap(); v.status = 'dd'; log(v, ME_STAFF, 'All documents verified'); save(); toast(t('Moved to due diligence'), 1); render(); }
  if (b.id === 'a-rem') toast(`${t('Reminder sent to')} ${v.contact.email} (${t('Demo')})`);
  if (b.id === 'a-dd') { const fails = checks(v).filter(c => !c.ok && !c.w).length, n = $('#f-ovr'); if (fails && !n.value.trim()) { n.closest('.field').classList.add('err'); n.focus(); return; } snap(); v.status = 'approval'; v.approvals = []; log(v, ME_STAFF, fails ? `Due diligence passed (override: ${n.value.trim()})` : 'Due diligence passed'); save(); toast(t('Moved to approval'), 1); render(); }
  if (b.id === 'a-ap1') { snap(); (v.approvals ||= []).push({ who: ME_STAFF, t: iso(TODAY) }); if (!v.cats.some(c => CRIT[c])) approve(v); else { save(); toast(t('Your first approval is recorded. Head of Procurement signs next.'), 1); render(); } }
  if (b.id === 'a-ap2') { snap(); v.approvals.push({ who: 's1', t: iso(TODAY) }); approve(v); }
  if (b.id === 'a-rej') rejectDlg(v);
  if (b.id === 'susp') dlg(`<h2>${t('Suspend vendor')}</h2>${fld('sr', t('Reason'), '', { area: 1, req: 1, hint: t('The vendor sees this reason.') })}<div class="row"><button class="btn dg">${t('Suspend')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`, f => { const r = f.querySelector('textarea').value.trim(); if (!r) { f.querySelector('.field').classList.add('err'); return false; } snap(); v.status = 'suspended'; v.reason = r; log(v, ME_STAFF, 'Suspended: ' + r); save(); toast(t('Vendor suspended'), 1); render(); });
  if (b.id === 'react') { snap(); v.status = 'active'; v.reason = ''; log(v, ME_STAFF, 'Reactivated'); save(); toast(t('Vendor reactivated'), 1); render(); }
  if (b.id === 'bk-ok') { snap(); const bc = v.bankChange; v.bank = { ...bc.to }; bc.st = 'approved'; log(v, 's4', 'Bank account changed (verified by call-back)'); save(); toast(t('Bank change approved'), 1); render(); }
  if (b.id === 'bk-no') { snap(); v.bankChange.st = 'rejected'; log(v, 's4', 'Bank account change rejected'); save(); toast(t('Bank change rejected'), 1); render(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) { pop = null; shell(); } });

const approve = v => { v.status = 'active'; v.vid = 'KAL-V-' + (1001 + S.vendors.indexOf(v) + (v.id === 'me' ? 100 : 0)); log(v, v.approvals.at(-1).who, `Approved, vendor ID ${v.vid}`); save(); toast(`${t('Vendor approved')} · ${v.vid}`, 1); render(); };
const rejectDlg = v => dlg(`<h2>${t('Reject registration')}</h2>${fld('rr', t('Reason'), '', { area: 1, req: 1, hint: t('The vendor sees this reason.') })}<div class="row"><button class="btn dg">${t('Reject')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`, f => { const r = f.querySelector('textarea').value.trim(); if (!r) { f.querySelector('.field').classList.add('err'); return false; } snap(); v.status = 'rejected'; v.reason = r; log(v, ME_STAFF, 'Rejected: ' + r); save(); toast(t('Registration rejected'), 1); render(); });
const bankReq = () => { const v = S.as === 'new' ? V('me') : V(S.as);
  dlg(`<h2>${t('Request a bank account change')}</h2><div class="note w s">${I.info}<span>${t('For your safety, Kalandra calls your registered finance contact before switching. Payments keep going to the current account until then.')}</span></div>${fld('nb', t('Bank'), BANKS.find(b => b !== v.bank.bank), { req: 1, select: BANKS })}${fld('na', t('Account number'), '1234567890', { req: 1, im: 'numeric' })}${fld('nh', t('Account holder name'), v.name, { req: 1 })}<label class="field"><span class="req">${t('Bank letter or account book cover')}</span><input type="file" id="nf" accept=".pdf,.jpg,.jpeg,.png"></label><div class="row"><button class="btn">${t('Send request')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`,
  f => { const bk = f.querySelector('#f-nb').value, ac = f.querySelector('#f-na').value.trim(), ho = f.querySelector('#f-nh').value.trim(), fl = f.querySelector('#nf').files[0]; let bad = 0;
    [[!bk, '#f-nb'], [!/^\d{8,16}$/.test(ac), '#f-na'], [!ho, '#f-nh'], [!fl, '#nf']].forEach(([x, s]) => { f.querySelector(s).closest('.field').classList.toggle('err', x); bad ||= x; }); if (bad) return false;
    v.bankChange = { req: iso(TODAY), by: v.contact.name, from: { ...v.bank }, to: { bank: bk, acct: ac, holder: ho }, st: 'pending' }; log(v, v.contact.name, 'Requested bank account change'); save(); toast(t('Change request sent')); render(); });
  try { const dt = new DataTransfer(); dt.items.add(new File(['demo'], 'Surat_rekening_bank.pdf', { type: 'application/pdf' })); $('#nf').files = dt.files; } catch (e) { /* demo prefill only */ } };
const renew = k => { const v = S.as === 'new' ? V('me') : V(S.as), d = v.docs.find(x => x.k === k);
  dlg(`<h2>${t('Renew')}: ${esc(docN(k))}</h2><label class="field"><span class="req">${t('Upload')}</span><input type="file" id="rf" accept=".pdf,.jpg,.jpeg,.png"></label><label class="field"><span class="req">${t('New expiry date')}</span><input type="date" id="rd"></label><div class="row"><button class="btn">${t('Renew')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`,
  f => { const fl = f.querySelector('#rf').files[0], dt = f.querySelector('#rd').value; const b1 = !fl, b2 = !dt || dTo(dt) <= 30; f.querySelector('#rf').closest('.field').classList.toggle('err', b1); f.querySelector('#rd').closest('.field').classList.toggle('err', b2); if (b2 && dt) toast(t('Expiry dates must be in the future.')); if (b1 || b2) return false;
    d.file = fl.name; d.size = Math.max(1, Math.round(fl.size / 1024)); d.exp = dt; d.st = 'pending'; log(v, v.contact.name, `Renewed ${DOCS.find(x => x.k === k).name}`); save(); toast(t('Renewed')); render(); }); };
const submitMe = () => {
  const m = S.me, n = ++S.seq;
  const docs = Object.entries(m.files).filter(([k]) => needDocs(m).includes(k) || ['iso', 'fin'].includes(k)).map(([k, f]) => ({ k, file: f.name, size: f.size, exp: f.exp || '', st: 'pending', note: '' }));
  docs.push({ k: 'pakta', file: 'integrity_pact_esign.pdf', size: 84, exp: '', st: 'pending', note: '' });
  const v = { id: 'me', reg: `REG-2612-${String(n).padStart(4, '0')}`, vid: '', name: legal(m), short: m.name.trim(), type: m.type, cats: m.cats, city: m.city, prov: m.prov, since: +m.since, emp: +m.emp || 0, npwp: m.npwp, nib: m.nib, kbli: m.kbli, pkp: m.pkp === 'yes' && m.type !== 'Individual', addr: m.addr, web: m.web, contact: { ...m.contact }, finContact: { ...m.fin }, director: m.director, owners: m.owners.map(o => ({ name: o.name, pct: +o.pct })), areas: m.areas, bank: { ...m.bank }, submitted: iso(TODAY), reviewer: '', status: 'submitted', rating: null, pos: [], audit: [{ t: iso(TODAY), who: m.contact.name, what: 'Submitted registration' }], notes: [], coi: m.coi === 'yes', coiNote: m.coiNote, docs, lead: +m.lead || 7, terms: m.terms };
  S.vendors.push(v); S.as = 'new'; save(); toast(`${t('Registration submitted')} · ${v.reg}`); go('home');
};
function sampleData() {
  const f = (n, exp) => ({ name: n, size: 380 + Math.floor(Math.random() * 900), exp: exp || '' }), y = iso(addD(TODAY, 400));
  return ({ type: 'PT', name: 'Santan Kelapa Murni', since: '2014', emp: '45', addr: 'Jl. Industri Raya No. 12, Kawasan Jababeka', city: 'Bekasi', prov: 'Jawa Barat', web: 'santankelapamurni.co.id', nib: '9120301847261', kbli: '10792', npwp: '0731' + String(Date.now()).slice(-12), pkp: 'yes', director: 'Hendrawan Saputra', owners: [{ name: 'Hendrawan Saputra', pct: '60' }, { name: 'Lilis Suryani', pct: '40' }], contact: { name: 'Anggi Permata', email: 'anggi@santankelapamurni.co.id', phone: '081298765432' }, fin: { name: 'Rudi Hamdani', email: 'finance@santankelapamurni.co.id' }, cats: ['dai', 'dry'], areas: ['Jabodetabek', 'Jawa Barat'], lead: '5', terms: 'NET 30', bank: { bank: 'BCA', acct: '5271048392', holder: 'PT Santan Kelapa Murni' }, refs: [{ name: 'Kopi Senja Group (14 outlets)', since: '2021' }], started: true,
    files: { nib: f('NIB_SKM.pdf'), npwp: f('NPWP_SKM.pdf'), sppkp: f('SPPKP_SKM.pdf'), akta: f('Akta_2014_perubahan_2022.pdf'), sk: f('SK_AHU_2022.pdf'), ktp: f('KTP_Hendrawan.jpg'), halal: f('Halal_BPJPH_SKM.pdf', y), bpom: f('BPOM_MD_SKM.pdf', iso(addD(TODAY, 700))), bank: f('Rekening_BCA_SKM.pdf') }, pact: true, consent: true });
};
const sample = () => { Object.assign(S.me, sampleData()); reWz(); };


/* ---------- boot + reload safety ---------- */
const safe = () => { try { render(); } catch (e) { $('#view').innerHTML = '<div class="note d">Error: ' + esc(e.message) + '</div>'; console.error(e); } };
safe(); // render now; never wait on the host
try { window.claude?.hot?.snapshot?.(() => ({ me: S.me })); window.claude?.hot?.ready?.(d => { if (d?.me?.files) { S.me = d.me; safe(); } }); } catch (e) { }
try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme); } catch (e) { }
}
