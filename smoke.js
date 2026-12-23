// jsdom smoke test: node smoke.js  (jsdom from the TB project's node_modules)
const { JSDOM } = require(process.env.JSDOM_PATH || 'jsdom');
const html = require('fs').readFileSync(__dirname + '/demo/index.html', 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log('FAIL', m)); };
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://x.test/', pretendToBeVisual: true,
  beforeParse(w) { w.matchMedia = () => ({ matches: false, addEventListener() { } }); w.scrollTo = () => { }; w.HTMLDialogElement.prototype.showModal = function () { this.open = true; }; w.HTMLDialogElement.prototype.close = function () { this.open = false; }; } });
const w = dom.window, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
const errs = []; w.addEventListener('error', e => errs.push(e.message));
const sleep = () => new Promise(r => setTimeout(r, 15));
const click = async el => { if (!el) throw new Error('no element ' + new Error().stack.split('\n')[2]); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })); await sleep(); };
const nav = async h => { w.location.hash = h; await sleep(); };
const txt = () => $('#view').textContent;
const btnT = s => $$('button').find(b => b.textContent.includes(s));
const setFile = (inp, name) => { Object.defineProperty(inp, 'files', { value: [{ name, size: 300000 }], configurable: true }); inp.dispatchEvent(new w.Event('change', { bubbles: true })); };

(async () => {
// landing
ok(txt().includes('Become a Kalandra supplier'), 'landing');
ok($('#nav').textContent.includes('Register'), 'nav register');
// wizard validation
await nav('register'); ok(txt().includes('Step 1 of 8'), 'wizard step1');
ok($("#f-name").value === "Santan Kelapa Murni" && !$$(".field.err").length, "prefilled step1");
// sample fill then walk all steps
await click($('#sample')); ok($('#f-name').value === 'Santan Kelapa Murni', 'sample filled');
for (let i = 0; i < 7; i++) { $('#wzf').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await sleep(); }
ok(txt().includes('Step 8 of 8'), 'reached step 8: ' + $('.over')?.textContent);
ok(txt().includes('Everything is complete'), 'summary complete');
$('#wzf').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await sleep();
ok(txt().includes('PT Santan Kelapa Murni') && txt().includes('Submitted'), 'submitted -> portal');
// duplicate NPWP rule
const st = JSON.parse(w.localStorage.getItem('kal-vendor-v1')); ok(st.vendors.some(v => v.id === 'me'), 'me saved');
// language
await click($('[data-lang=id]')); ok(txt().includes('Registrasi saya') || $('#nav').textContent.includes('Registrasi saya'), 'ID language');
await click($('[data-lang=en]'));
// procurement
await click($('[data-role=proc]')); ok(txt().includes('Needs your attention'), 'dashboard');
ok(txt().includes('Bank account change'), 'bank change attention');
ok($$('.kpi').length === 6, 'kpis');
await nav('queue'); ok($$('tbody tr').length >= 8, 'queue rows ' + $$('tbody tr').length);
await click($('[data-qf=revision]')); ok($$('tbody tr').length === 2, 'revision filter');
await click($('[data-qf=open]'));
// review my registration
await nav('vendor-me'); ok(txt().includes('Checks'), 'review tab');
ok($('#nav a.on')?.getAttribute('href') === '#queue', 'queue nav on for vendor in review');
await click($('#a-start')); ok(txt().includes('Mark each document'), 'started review');
for (const k of $$('[data-doc][data-v=ok]').map(b => b.dataset.doc)) await click($(`[data-doc=${k}][data-v=ok]`));
ok(!$('#a-ver').disabled, 'verify enabled');
await click($('#a-ver')); ok(txt().includes('Pass due diligence'), 'in dd');
await click($('#a-dd')); ok(txt().includes('Awaiting approval'), 'in approval');
await click($('#a-ap1')); ok(txt().includes('Head of Procurement'), 'critical needs head');
await click($('#a-ap2')); ok(txt().includes('Active') && $('#toast').textContent.includes('KAL-V-'), 'approved');
await click($('#undo')); ok(txt().includes('Awaiting approval'), 'undo');
await click($('#a-ap2')); ok(txt().includes('Active'), 're-approved');
// revision flow on review vendor
await nav('vendor-v17'); for (const k of $$('[data-doc][data-v=ok]').map(b => b.dataset.doc)) await click($(`[data-doc=${k}][data-v=ok]`));
const first = $('[data-doc][data-v=rev]').dataset.doc; await click($(`[data-doc=${first}][data-v=rev]`));
ok($('#a-rev').disabled, 'revision needs note');
const n = $('#n-' + first); n.value = 'Blurry scan, please re-upload'; n.dispatchEvent(new w.Event('input', { bubbles: true }));
ok(!$('#a-rev').disabled, 'revision enabled with note'); await click($('#a-rev')); ok(txt().includes('Waiting for the vendor'), 'revision sent');
// vendor fixes it
await click($('[data-role=vendor]')); await click($('#asb')); ok($$('.pop [data-as]').length === 5, 'viewing-as menu');
await click($('[data-as=v20]')); ok(txt().includes('items need your attention'), 'vendor revision view');
for (const k of $$('[data-fix]').map(i => i.dataset.fix)) { setFile($(`[data-fix=${k}]`), 'fixed.pdf'); await sleep(); }
ok(!$('#resub').disabled, 'resubmit enabled'); await click($('#resub')); ok(txt().includes('In review'), 'resubmitted');
// active vendor: bank change + renew
await click($('#asb')); await click($('[data-as=v2]')); ok(txt().includes('Expiring documents'), 'expiring shown');
await click($('#bankreq')); ok($('#dlg').open, 'bank dialog');
ok($('#f-nb').value && /^\d{10}$/.test($('#f-na').value) && $('#f-nh').value, 'bank dialog prefilled');
// procurement bank change
await click($('[data-role=proc]')); await nav('vendor-v1'); ok(txt().includes('Waiting for Finance verification'), 'bank panel');
ok($('#bk-ok').disabled, 'needs call-back'); $('#cb-call').checked = true; $('#cb-call').dispatchEvent(new w.Event('input', { bubbles: true }));
ok(!$('#bk-ok').disabled, 'call-back enables');
await click(btnT('Profile')); ok(txt().includes('NPWP'), 'profile tab');
await click(btnT('Performance')); ok(txt().includes('PO'), 'performance tab');
await click(btnT('Audit log')); ok(txt().includes('Requested bank account change'), 'audit');
await nav('vendors'); ok($$('tbody tr').length >= 13, 'directory');
await nav('vendors-expiring'); ok($$('tbody tr').length >= 2, 'expiring filter ' + $$('tbody tr').length);
// track
await click($('[data-role=vendor]')); await nav('track'); $('#f-t_reg').value = 'nope'; $('#trk').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await sleep();
ok(txt().includes('No registration matches'), 'track miss');
// theme
await click($('#more')); await click($('.pop [data-theme=light]')); ok(d.body.classList.contains('light'), 'light theme');
// mobile shell: role + language also inside the ⋯ menu, and picking one closes it
ok($$('#top .dsk [data-role]').length === 2 && $$('#top .dsk [data-lang]').length === 2, 'desktop role/lang marked dsk');
await click($('#more')); ok($$('.pop .mob [data-role]').length === 2 && $$('.pop .mob [data-lang]').length === 2, 'role/lang in more menu');
await click($('.pop .mob [data-lang=id]')); ok(!$('.pop') && d.documentElement.lang === 'id', 'menu lang switch closes menu');
await click($('#more')); ok($('.pop .mob').textContent.includes('Tampilan'), 'menu ID strings');
await click($('.pop .mob [data-lang=en]'));
await click($('#more')); await click($('.pop .mob [data-role=proc]')); ok(!$('.pop') && $('#nav').textContent.includes('Dashboard'), 'menu role switch');
await nav('queue'); ok($$('.stk tbody td[data-l]').length && $('.stk tbody td:nth-child(2)').dataset.l === 'Company', 'stacked table labels');
await nav('dashboard'); ok($$('.bar.att').length && !$('.bar.att[style]'), 'attention rows use class');
await click($('[data-lang=id]')); await nav('dashboard'); ok(/ipar pengawas gudang/.test($('#view').textContent) && !/brother-in-law/.test($('#view').textContent), 'reviewer notes are translated'); await click($('[data-lang=en]'));
ok(!errs.length, 'no errors ' + errs.join(' | '));
console.log(`${pass}/${pass + fail}`);
})().catch(e => { console.log('CRASH', e.message); console.log(`${pass}/${pass + fail}`); });
