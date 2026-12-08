// BZM TestLab – test s výberom odpovede, kartičky, história a zlé otázky (ukladá sa v prehliadači)
let v = 'web verzia';

const $ = id => document.getElementById(id);
const TOPICS = [['all', 'Všetko'], ['BM1', '🔐 BM1 – princípy a riziká'], ['BM2', '💾 BM2 – zálohovanie'], ['Kód', '🧑‍💻 Bezpečnosť v kóde']];
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem('bzm_' + k)) ?? d; } catch { return d; } },
  set: (k, val) => localStorage.setItem('bzm_' + k, JSON.stringify(val)),
};
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

let topic = 'all';
function show(id) { ['home', 'test', 'result', 'cards'].forEach(s => $(s).hidden = s !== id); window.scrollTo(0, 0); }
const pool = () => QUESTIONS.filter(q => topic === 'all' || q[0] === topic);

/* ===== HOME ===== */
function renderHome() {
  $('ver').textContent = v;
  $('qCount').textContent = QUESTIONS.length + ' testových otázok · ' + CARDS.length + ' kartičiek';
  $('topicChips').innerHTML = TOPICS.map(([k, name]) => {
    const n = k === 'all' ? QUESTIONS.length : QUESTIONS.filter(q => q[0] === k).length;
    return `<button class="chip${k === topic ? ' on' : ''}" data-t="${k}">${name}<small>${n}</small></button>`;
  }).join('');
  document.querySelectorAll('.chip').forEach(b => b.onclick = () => { topic = b.dataset.t; renderHome(); });
  const wrong = store.get('wrong', []);
  $('selInfo').textContent = `V tomto výbere je ${pool().length} otázok · zlé otázky: ${wrong.length}`;
  $('wrongTestBtn').disabled = !wrong.length;
  $('wrongTestBtn').textContent = `❌ Test zo zlých otázok (${wrong.length})`;
  const h = store.get('history', []);
  $('history').innerHTML = h.length ? h.slice(0, 15).map(r =>
    `<div class="hist"><span>${r.d} · ${esc(r.t)}</span><span class="${r.p >= 75 ? 'ok' : 'bad'}">${r.g}/${r.n} · ${r.p} %</span></div>`).join('')
    : '<p class="muted">Zatiaľ žiadne testy</p>';
}

/* ===== TEST ===== */
let qs = [], qi = 0, good = 0, wrongList = [], testName = '';
function startTest(list, name) {
  qs = list.map(q => ({ t: q[0], q: q[1], ok: q[2], opts: shuffle([q[2], ...q[3]]), ex: q[4] }));
  qi = 0; good = 0; wrongList = []; testName = name;
  show('test'); renderQ();
}
function renderQ() {
  const q = qs[qi];
  $('tPos').textContent = `Otázka ${qi + 1} / ${qs.length}`;
  $('tTag').textContent = q.t;
  $('tLive').textContent = `Správne: ${good}`;
  $('tProg').style.width = (qi / qs.length * 100) + '%';
  $('tQ').textContent = q.q;
  $('tOpts').innerHTML = '';
  q.opts.forEach((txt, i) => {
    const b = document.createElement('button');
    b.className = 'opt'; b.dataset.v = txt;
    b.innerHTML = `<b>${'ABCD'[i]}</b><span>${esc(txt)}</span>`;
    b.onclick = () => pick(b);
    $('tOpts').appendChild(b);
  });
  $('tFb').className = 'feedback';
  $('tNext').disabled = true;
  $('tNext').textContent = qi === qs.length - 1 ? 'Vyhodnotiť' : 'Ďalšia →';
}
function pick(btn) {
  const q = qs[qi], ok = btn.dataset.v === q.ok;
  document.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (b.dataset.v === q.ok) b.classList.add('ok'); });
  let wrong = store.get('wrong', []);
  if (ok) {
    good++;
    $('tFb').className = 'feedback ok'; $('tFb').innerHTML = `<b>Správne.</b> ${esc(q.ex)}`;
    wrong = wrong.filter(w => w !== q.q);
  } else {
    btn.classList.add('bad');
    $('tFb').className = 'feedback bad'; $('tFb').innerHTML = `<b>Nesprávne.</b> Správne: <b>${esc(q.ok)}</b>. ${esc(q.ex)}`;
    wrongList.push({ q, your: btn.dataset.v });
    if (!wrong.includes(q.q)) wrong.push(q.q);
  }
  store.set('wrong', wrong);
  $('tLive').textContent = `Správne: ${good}`;
  $('tNext').disabled = false; $('tNext').focus();
}
function nextQ() { qi++; qi < qs.length ? renderQ() : finish(); }
function finish() {
  const done = good + wrongList.length;
  if (!done) { show('home'); renderHome(); return; }
  const p = Math.round(good / done * 100);
  $('rScore').textContent = p + ' %';
  $('rGrade').textContent = p >= 90 ? 'Výborne, na zápočet si pripravený.' : p >= 75 ? 'Dobre, zopakuj si chybné otázky.' : p >= 50 ? 'Ešte to chce opakovanie.' : 'Prečítaj si znova Učenie a skús to znova.';
  $('rSum').textContent = `Zodpovedané ${done} z ${qs.length} · správne ${good} · nesprávne ${wrongList.length}`;
  $('rWrongCard').hidden = !wrongList.length; $('rRetry').hidden = !wrongList.length;
  $('rWrong').innerHTML = wrongList.map(w => `<div class="wrong"><b>${esc(w.q.q)}</b><br><span class="y">Tvoja odpoveď: ${esc(w.your)}</span><br><span class="c">Správne: ${esc(w.q.ok)}</span></div>`).join('');
  const h = store.get('history', []);
  h.unshift({ d: new Date().toLocaleDateString('sk-SK'), t: testName, g: good, n: done, p });
  store.set('history', h.slice(0, 50));
  show('result');
}

/* ===== CARDS ===== */
let cs = [], ci = 0, known = 0;
function startCards() {
  cs = shuffle(CARDS.filter(c => topic === 'all' || c[0] === topic)); ci = 0; known = 0;
  show('cards'); renderCard();
}
function renderCard() {
  if (ci >= cs.length) { $('cQ').textContent = `Hotovo – vedel si ${known} z ${cs.length}.`; $('cA').hidden = true; $('cShowRow').hidden = true; $('cRateRow').hidden = true; return; }
  const c = cs[ci];
  $('cPos').textContent = `Kartička ${ci + 1} / ${cs.length}`; $('cTag').textContent = c[0]; $('cKnow').textContent = `Vedel som: ${known}`;
  $('cQ').textContent = c[1]; $('cA').textContent = c[2];
  $('cA').hidden = true; $('cShowRow').hidden = false; $('cRateRow').hidden = true;
}
function rate(k) { if (k) known++; else cs.push(cs[ci]); ci++; renderCard(); }

/* ===== EVENTS ===== */
const topicName = () => TOPICS.find(t => t[0] === topic)[1].replace(/^\S+ /, '');
$('startBtn').onclick = () => startTest(shuffle(pool()).slice(0, +$('count').value), topic === 'all' ? 'Všetko' : topicName());
$('wrongTestBtn').onclick = () => { const w = store.get('wrong', []); startTest(shuffle(QUESTIONS.filter(q => w.includes(q[1]))), 'Zlé otázky'); };
$('cardsBtn').onclick = startCards;
$('clearBtn').onclick = () => { if (confirm('Zmazať históriu testov aj zoznam zlých otázok?')) { store.set('history', []); store.set('wrong', []); renderHome(); } };
$('tNext').onclick = nextQ;
$('tStop').onclick = finish;
$('rRetry').onclick = () => startTest(shuffle(wrongList.map(w => QUESTIONS.find(q => q[1] === w.q.q))), 'Opakovanie chýb');
$('rHome').onclick = () => { show('home'); renderHome(); };
$('cShow').onclick = () => { $('cA').hidden = false; $('cShowRow').hidden = true; $('cRateRow').hidden = false; };
$('cYes').onclick = () => rate(true);
$('cNo').onclick = () => rate(false);
$('cStop').onclick = () => { show('home'); renderHome(); };
$('themeBtn').onclick = () => { document.body.classList.toggle('dark'); store.set('light', !document.body.classList.contains('dark')); };
document.addEventListener('keydown', e => {
  if ($('test').hidden) return;
  const k = '1234'.indexOf(e.key), opts = document.querySelectorAll('.opt');
  if (k >= 0 && opts[k] && !opts[k].disabled) opts[k].click();
  else if (e.key === 'Enter' && !$('tNext').disabled) { e.preventDefault(); nextQ(); }
});
if (store.get('light', false)) document.body.classList.remove('dark');
renderHome();
