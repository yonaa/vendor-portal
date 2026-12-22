// Kalandra demo data library. Fictional company, people and vendors; deterministic so every load matches.
const TODAY = new Date(2026, 11, 22); // Tue 22 Dec 2026
const CO = { name: 'PT Kalandra Pangan Distribusi', short: 'Kalandra', city: 'Jakarta', wh: ['Cikarang', 'Surabaya'] };

const STAFF = [
  { id: 's1', name: 'Rahmat Siregar', role: 'Head of Procurement', c: '#4d4cb3' },
  { id: 's2', name: 'Nadia Purba', role: 'Procurement Officer', c: '#238632' },
  { id: 's3', name: 'Bayu Wicaksono', role: 'Procurement Officer', c: '#a2670b' },
  { id: 's4', name: 'Sekar Ayuningtyas', role: 'Finance — Vendor Master', c: '#964abc' },
];
const ME_STAFF = 's2';

const CATS = [
  { id: 'cof', name: 'Coffee & tea' }, { id: 'dai', name: 'Dairy & alternatives' },
  { id: 'syr', name: 'Syrups & sauces' }, { id: 'dry', name: 'Dry goods & bakery' },
  { id: 'pak', name: 'Packaging' }, { id: 'kit', name: 'Kitchen equipment' },
  { id: 'cln', name: 'Cleaning & hygiene' }, { id: 'log', name: 'Logistics services' },
  { id: 'it', name: 'IT & office' },
];
const CRIT = { dai: 1, cof: 1, log: 1 }; // critical categories need 2-level approval

const DOCS = [
  { k: 'nib', name: 'NIB (OSS-RBA)', req: 1, exp: 0 },
  { k: 'npwp', name: 'NPWP card', req: 1, exp: 0 },
  { k: 'sppkp', name: 'SPPKP (VAT-registered)', req: 'pkp', exp: 0 },
  { k: 'akta', name: 'Deed of establishment + latest amendment', req: 'co', exp: 0 },
  { k: 'sk', name: 'MoLHR decree (SK Kemenkumham)', req: 'co', exp: 0 },
  { k: 'ktp', name: 'Director ID card (KTP)', req: 1, exp: 0 },
  { k: 'bank', name: 'Bank account proof', req: 1, exp: 0 },
  { k: 'halal', name: 'Halal certificate (BPJPH)', req: 'food', exp: 1 },
  { k: 'bpom', name: 'BPOM registration', req: 'food', exp: 1 },
  { k: 'iso', name: 'ISO certificate', req: 0, exp: 1 },
  { k: 'fin', name: 'Financial statement (last year)', req: 0, exp: 1 },
  { k: 'pakta', name: 'Signed integrity pact', req: 1, exp: 0 },
];
const FOOD = { cof: 1, dai: 1, syr: 1, dry: 1 };
const docRequired = (d, v) => d.req === 1 || (d.req === 'pkp' && v.pkp) || (d.req === 'co' && v.type !== 'Individual') || (d.req === 'food' && v.cats.some(c => FOOD[c]));

const BANKS = ['BCA', 'Mandiri', 'BNI', 'BRI', 'CIMB Niaga', 'Permata', 'BSI'];
const PROV = [['Jakarta', 'DKI Jakarta'], ['Bandung', 'Jawa Barat'], ['Bekasi', 'Jawa Barat'], ['Bogor', 'Jawa Barat'], ['Tangerang', 'Banten'], ['Surabaya', 'Jawa Timur'], ['Malang', 'Jawa Timur'], ['Semarang', 'Jawa Tengah'], ['Medan', 'Sumatera Utara'], ['Denpasar', 'Bali'], ['Makassar', 'Sulawesi Selatan']];

const STATUS = {
  draft: { n: 'Draft', h: 'grey' }, submitted: { n: 'Submitted', h: 'blue' }, review: { n: 'In review', h: 'blue' },
  revision: { n: 'Revision requested', h: 'orange' }, dd: { n: 'Due diligence', h: 'indigo' }, approval: { n: 'Awaiting approval', h: 'purple' },
  active: { n: 'Active', h: 'green' }, rejected: { n: 'Rejected', h: 'red' }, suspended: { n: 'Suspended', h: 'red' },
};
const FLOW = ['submitted', 'review', 'dd', 'approval', 'active'];

// seeded random
let _s = 20261222; const rnd = () => ((_s = (_s * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = a => a[Math.floor(rnd() * a.length)];
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const digits = n => Array.from({ length: n }, () => Math.floor(rnd() * 10)).join('');

const SEED = [
  // name, type, cats, city idx, status, daysAgo submitted, contact, director
  ['Kopi Gunung Halimun', 'PT', ['cof'], 3, 'active', 410, 'Yusuf Harahap', 'Teguh Prasetyo'],
  ['Susu Lembang Segar', 'CV', ['dai'], 1, 'active', 380, 'Rina Marlina', 'Asep Sunandar'],
  ['Sirup Rasa Nusantara', 'PT', ['syr'], 4, 'active', 300, 'Lia Kartika', 'Hendra Wijaya'],
  ['Tepung Prima Abadi', 'PT', ['dry'], 2, 'active', 520, 'Agus Salim', 'Budi Santosa'],
  ['Kemasan Hijau Lestari', 'PT', ['pak'], 4, 'active', 260, 'Dina Febriani', 'Rudi Hartono'],
  ['Dapur Baja Teknik', 'CV', ['kit'], 5, 'active', 640, 'Eko Saputra', 'Joko Susilo'],
  ['Bersih Cemerlang Mandiri', 'PT', ['cln'], 0, 'active', 200, 'Wulan Sari', 'Irwan Gunawan'],
  ['Armada Cepat Logistik', 'PT', ['log'], 2, 'active', 455, 'Fajar Nugroho', 'Dedi Kurniawan'],
  ['Teh Puncak Wangi', 'CV', ['cof'], 3, 'active', 150, 'Siti Rahayu', 'Hasan Basri'],
  ['Cokelat Jawa Raya', 'PT', ['syr', 'dry'], 7, 'active', 330, 'Maya Anggraini', 'Wahyu Hidayat'],
  ['Gelas Plastik Sentosa', 'CV', ['pak'], 6, 'active', 90, 'Tono Sugiarto', 'Rizal Effendi'],
  ['Mesin Kopi Andalan', 'PT', ['kit', 'cof'], 0, 'active', 700, 'Putri Ramadhani', 'Andreas Tanoto'],
  ['Data Kantor Solusi', 'PT', ['it'], 0, 'active', 120, 'Ilham Maulana', 'Kevin Halim'],
  ['Kacang Mete Sulawesi', 'CV', ['dry'], 10, 'suspended', 260, 'Andi Rahman', 'Muh. Syukur'],
  ['Oat Nabati Indonesia', 'PT', ['dai'], 4, 'approval', 9, 'Clara Wijaya', 'Stefanus Lim'],
  ['Gula Aren Banten', 'CV', ['syr'], 4, 'dd', 6, 'Ujang Sopian', 'Haji Mukti'],
  ['Kardus Kuat Jaya', 'PT', ['pak'], 2, 'review', 3, 'Benny Setiawan', 'Lukas Gunadi'],
  ['Es Kristal Bening', 'CV', ['dai', 'dry'], 0, 'submitted', 1, 'Nur Aini', 'Slamet Riyadi'],
  ['Roti Mentega Bali', 'CV', ['dry'], 9, 'submitted', 0, 'Kadek Ayu', 'Made Suarta'],
  ['Teknik Pendingin Utama', 'PT', ['kit'], 5, 'revision', 12, 'Hendro Gunawan', 'Felix Tjandra'],
  ['Kopi Toraja Murni', 'Individual', ['cof'], 10, 'revision', 15, 'Yohanes Paembonan', 'Yohanes Paembonan'],
  ['Sabun Herbal Asri', 'CV', ['cln'], 6, 'rejected', 40, 'Ratna Dewi', 'Bambang Irawan'],
  ['Ekspedisi Laju Prima', 'PT', ['log'], 8, 'review', 4, 'Ricky Siahaan', 'Togar Simanjuntak'],
  ['Matcha Kebun Ciwidey', 'CV', ['cof'], 1, 'approval', 11, 'Anisa Putri', 'Dadang Hermawan'],
];

const VENDORS = SEED.map((r, i) => {
  const [nm, type, cats, ci, status, ago, contact, director] = r;
  const [city, prov] = PROV[ci];
  const sub = addD(TODAY, -ago);
  const legal = type === 'Individual' ? nm : `${type} ${nm}`;
  const v = {
    id: 'v' + (i + 1), reg: `REG-${String(sub.getFullYear()).slice(2)}${String(sub.getMonth() + 1).padStart(2, '0')}-${String(40 + i * 7).padStart(4, '0')}`,
    vid: status === 'active' || status === 'suspended' ? `KAL-V-${String(1001 + i)}` : '',
    name: legal, short: nm, type, cats, city, prov, since: 1995 + Math.floor(rnd() * 28),
    emp: pick([8, 15, 24, 40, 75, 120, 260]), npwp: digits(16), nib: digits(13), kbli: pick(['46311', '46333', '46699', '10792', '22220', '49431', '46900']),
    pkp: type !== 'Individual' && rnd() > .2, addr: `Jl. ${pick(['Raya', 'Merdeka', 'Sudirman', 'Pahlawan', 'Industri', 'Gatot Subroto'])} No. ${1 + Math.floor(rnd() * 180)}, ${city}`,
    web: type === 'Individual' ? '' : `${nm.toLowerCase().replace(/[^a-z]/g, '')}.co.id`,
    contact: { name: contact, email: `${contact.split(' ')[0].toLowerCase()}@${type === 'Individual' ? 'mail.id' : nm.toLowerCase().replace(/[^a-z]/g, '') + '.co.id'}`, phone: '08' + digits(10) },
    finContact: { name: pick(['Lestari', 'Indah', 'Yuni', 'Ferry', 'Rizky']) + ' ' + pick(['Pane', 'Utami', 'Wahyuni', 'Pratama']), email: 'finance@' + (nm.toLowerCase().replace(/[^a-z]/g, '')) + '.co.id' },
    director, owners: [{ name: director, pct: type === 'Individual' ? 100 : pick([51, 60, 70, 100]) }],
    areas: pick([['Jabodetabek'], ['Jabodetabek', 'Jawa Barat'], ['Jawa Timur'], ['Nationwide'], ['Jabodetabek', 'Jawa Timur']]),
    bank: { bank: pick(BANKS), acct: digits(10), holder: legal },
    submitted: iso(sub), reviewer: status === 'submitted' ? '' : pick(['s2', 's3']), status,
    rating: null, pos: [], audit: [], notes: [], coi: false, exp: [],
    lead: pick([3, 5, 7, 14]), terms: pick(['NET 30', 'NET 30', 'NET 14', 'NET 45']),
  };
  v.docs = DOCS.filter(d => docRequired(d, v) || (d.k === 'iso' && rnd() > .5) || (d.k === 'fin' && v.type === 'PT')).map(d => {
    const done = status !== 'submitted';
    const exp = d.exp ? iso(addD(TODAY, Math.floor(rnd() * 500) - 40)) : '';
    return { k: d.k, file: `${d.k}_${nm.split(' ')[0].toLowerCase()}.pdf`, size: 200 + Math.floor(rnd() * 2400), exp, st: done ? 'ok' : 'pending', note: '' };
  });
  if (status === 'active' || status === 'suspended') {
    const n = 4 + Math.floor(rnd() * 10);
    for (let j = 0; j < n; j++) {
      const d = addD(TODAY, -Math.floor(rnd() * Math.min(ago, 360)));
      v.pos.push({ po: `PO-${iso(d).slice(2, 7).replace('-', '')}-${digits(3)}`, date: iso(d), value: (5 + Math.floor(rnd() * 120)) * 1e6, q: 3 + Math.floor(rnd() * 3), t: 3 + Math.floor(rnd() * 3), p: 3 + Math.floor(rnd() * 3) });
    }
    v.pos.sort((a, b) => a.date < b.date ? 1 : -1);
  }
  const by = v.reviewer || 's2';
  v.audit.push({ t: iso(sub), who: v.contact.name, what: 'Submitted registration' });
  if (status !== 'submitted') v.audit.push({ t: iso(addD(sub, 1)), who: by, what: 'Started review' });
  if (status === 'revision') { v.audit.push({ t: iso(addD(sub, 2)), who: by, what: 'Requested revision' }); }
  if (['dd', 'approval', 'active', 'suspended', 'rejected'].includes(status)) v.audit.push({ t: iso(addD(sub, 2)), who: by, what: 'All documents verified' });
  if (['approval', 'active', 'suspended'].includes(status)) v.audit.push({ t: iso(addD(sub, 3)), who: by, what: 'Due diligence passed' });
  if (['active', 'suspended'].includes(status)) v.audit.push({ t: iso(addD(sub, 5)), who: 's1', what: `Approved, vendor ID ${v.vid}` });
  if (status === 'rejected') v.audit.push({ t: iso(addD(sub, 4)), who: 's1', what: 'Rejected: product safety certificates not valid for food-contact use' }), v.reason = 'Product safety certificates not valid for food-contact use. You may register again after 20 Jan 2027.';
  if (status === 'suspended') v.audit.push({ t: '2026-11-28', who: 's1', what: 'Suspended: Halal certificate expired, two late deliveries in November' }), v.reason = 'Halal certificate expired; two late deliveries in November.';
  return v;
});

// Specific story beats so every screen has something real to show.
const byName = n => VENDORS.find(v => v.short === n);
(() => {
  const tp = byName('Teknik Pendingin Utama');
  const d = tp.docs.find(x => x.k === 'sk'); d.st = 'rev'; d.note = 'Uploaded SK is for the 2015 deed. Please upload the SK for the latest amendment (2023).';
  const b = tp.docs.find(x => x.k === 'bank'); b.st = 'rev'; b.note = 'Account holder on the bank letter is "Felix Tjandra", not the company. Company account required.';
  tp.bank.holder = 'Felix Tjandra'; tp.notes.push({ t: tp.audit[2].t, who: tp.reviewer, txt: 'Two items need revision before we continue.' });
  const kt = byName('Kopi Toraja Murni'); const k = kt.docs.find(x => x.k === 'halal'); k.st = 'rev'; k.note = 'Halal certificate is in the farm cooperative\'s name. Upload yours, or a letter from the cooperative.';
  kt.notes.push({ t: kt.audit[2].t, who: kt.reviewer, txt: 'Halal certificate holder must match the registrant.' });
  const ek = byName('Ekspedisi Laju Prima'); ek.npwp = byName('Armada Cepat Logistik').npwp; // duplicate NPWP to flag
  const ga = byName('Gula Aren Banten'); ga.coi = true; ga.coiNote = 'Director is the brother-in-law of a Kalandra warehouse supervisor (Cikarang).';
  const ox = byName('Oat Nabati Indonesia'); ox.approvals = [{ who: 's2', t: '2026-12-19', ok: true }];
  // a pending bank-account change on an active vendor: the classic fraud vector
  const kg = byName('Kopi Gunung Halimun');
  kg.bankChange = { req: '2026-12-21', by: 'Yusuf Harahap', from: { ...kg.bank }, to: { bank: 'BRI', acct: '0981' + digits(8), holder: 'Yusuf Harahap' }, st: 'pending' };
  kg.audit.push({ t: '2026-12-21', who: 'Yusuf Harahap', what: 'Requested bank account change' });
  // expiring documents
  const sl = byName('Susu Lembang Segar'); const h = sl.docs.find(x => x.k === 'halal'); if (h) h.exp = iso(addD(TODAY, 12));
  const tw = byName('Teh Puncak Wangi'); const tb = tw.docs.find(x => x.k === 'bpom'); if (tb) tb.exp = iso(addD(TODAY, 26));
  const km = byName('Kacang Mete Sulawesi'); const kh = km.docs.find(x => x.k === 'halal'); if (kh) kh.exp = '2026-11-20';
  VENDORS.filter(v => v.pos.length).forEach(v => { const s = v.pos.reduce((a, p) => a + (p.q + p.t + p.p) / 3, 0) / v.pos.length; v.rating = Math.round(s * 10) / 10; });
  km.pos.slice(0, 2).forEach(p => { p.t = 1; }); km.rating = 2.9;
})();

const BLACKLIST = [{ npwp: '0912345678901234', name: 'PT Sumber Rejeki Palsu', why: 'Forged invoices, 2025' }];
