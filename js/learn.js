// =======================
// UČENIE – ťahák, nástroje, bleskovky a skratky
// =======================

let sheetSec = 'BM1';

function showLearn(tab) {
  learnTab(tab || 'sheet');
  show('learn');
  riskCalc();
  backupSim();
}

function learnTab(tab) {
  document.querySelectorAll('.learn-tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.learn-pane').forEach(p => p.hidden = p.dataset.pane !== tab);
  if (tab === 'sheet') renderSheet();
  if (tab === 'blesk') renderBlesk();
  if (tab === 'gloss') renderGloss();
}

/* ===== ŤAHÁK ===== */
function practicePool(t) {
  return QUESTIONS.filter(q => q[0] === t.sec && t.practice.test(q[1] + ' ' + q[2]));
}
function renderSheet(sec) {
  if (sec) sheetSec = sec;
  $('sheetChips').innerHTML = SECTIONS.map(([k, name]) =>
    `<button class="chip${k === sheetSec ? ' on' : ''}" onclick="renderSheet('${k}')">${name}</button>`).join('');
  $('learnSheet').innerHTML = LEARN_TOPICS.filter(t => t.sec === sheetSec).map(t => `
    <details class="card learn-topic">
      <summary><span>${t.title}</span><span class="tag">${t.sec}</span></summary>
      <p class="learn-intro">${t.intro}</p>
      ${t.items.map(it => `
        <div class="learn-item">
          <h4>${it.name}</h4>
          ${it.sig ? `<pre class="learn-sig">${esc(it.sig)}</pre>` : ''}
          ${it.about ? `<p>${it.about}</p>` : ''}
          ${it.html || ''}
          ${it.table ? `<table class="learn-table">${it.table.map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join('')}</table>` : ''}
          ${it.notes ? `<ul>${it.notes.map(n => `<li>${n}</li>`).join('')}</ul>` : ''}
        </div>`).join('')}
      <button class="btn-primary learn-practice" onclick="practiceTopic('${t.id}')">🎯 Precvičiť túto tému (${practicePool(t).length} otázok)</button>
    </details>`).join('');
}
function practiceTopic(id) {
  const t = LEARN_TOPICS.find(x => x.id === id);
  startTest(shuffle(practicePool(t)), 'Učenie – ' + t.title.replace(/^\S+\s/, ''));
}
function sheetToggleAll(open) { document.querySelectorAll('.learn-topic').forEach(d => d.open = open); }

/* ===== BLESKOVKY ===== */
// kartičky = otvorené otázky + testové otázky (otázka → správna odpoveď s vysvetlením)
function cardPool(sec) {
  return [
    ...CARDS.filter(c => sec === 'all' || c[0] === sec).map(c => ({ t: c[0], q: c[1], a: c[2], html: !!c[3] })),
    ...QUESTIONS.filter(q => sec === 'all' || q[0] === sec).map(q => ({ t: q[0], q: q[1], a: `<b>${esc(q[2])}</b><br><span class="muted">${esc(q[4])}</span>`, html: true })),
  ];
}
function renderBlesk() {
  const known = store.get('known', []);
  $('bleskList').innerHTML = SECTIONS.map(([k, name]) => {
    const cards = cardPool(k), kn = cards.filter(c => known.includes(c.q)).length, pct = Math.round(kn / cards.length * 100);
    const mc = QUESTIONS.filter(q => q[0] === k).length;
    return `<div class="card">
      <div class="blesk-head"><strong>${name}</strong><span class="blesk-week">${cards.length} kartičiek · ${mc} testových</span>
        <span class="muted">viem ${kn} z ${cards.length}</span></div>
      <div class="blesk-bar"><span style="width:${pct}%"></span></div>
      <div class="action-row blesk-actions">
        <button class="btn-primary" onclick="startCards(cardPool('${k}'), '${k}')">📖 Kartičky</button>
        <button class="btn-secondary" onclick="startCards(cardPool('${k}').filter(c => !store.get('known', []).includes(c.q)), '${k}')" ${kn === cards.length ? 'disabled' : ''}>🔁 Len neznáme (${cards.length - kn})</button>
        <button class="btn-accent" onclick="startTest(shuffle(QUESTIONS.filter(q => q[0] === '${k}')).slice(0, 10), 'Bleskovka ${k}')">⚡ Bleskovka (10)</button>
        <button class="nav-btn" onclick="learnTab('sheet'); renderSheet('${k}')">📋 Ťahák</button>
      </div>
    </div>`;
  }).join('') + `<div class="center"><button class="btn-danger" onclick="if (confirm('Vynulovať, čo vieš z kartičiek?')) { store.set('known', []); renderBlesk(); }">Vynulovať „viem“</button></div>`;
}

/* ===== SKRATKY ===== */
function renderGloss() {
  const f = ($('glossInput').value || '').toLowerCase();
  const rows = GLOSSARY.filter(([a, b]) => (a + ' ' + b).toLowerCase().includes(f));
  $('glossList').innerHTML = rows.length
    ? `<table class="learn-table gloss">${rows.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join('')}</table>`
    : '<p class="muted">Nič sa nenašlo.</p>';
  $('glossInfo').textContent = `${rows.length} z ${GLOSSARY.length} skratiek`;
}

/* ===== NÁSTROJ: kalkulačka rizika ===== */
const eur = n => Math.round(n).toLocaleString('sk-SK') + ' €';
function riskPreset() { $('rAV').value = 11200; $('rEF').value = 100; $('rARO').value = 5; $('rTCO').value = 50000; riskCalc(); }
function riskCalc() {
  const AV = +$('rAV').value || 0, EF = (+$('rEF').value || 0) / 100, ARO = +$('rARO').value || 0, TCO = +$('rTCO').value || 0;
  const SLE = AV * EF, ALE = SLE * ARO, worth = TCO < ALE;
  $('riskOut').innerHTML = `
    <div class="calc-step">SLE = AV × EF = ${eur(AV)} × ${Math.round(EF * 100)} % = <b>${eur(SLE)}</b></div>
    <div class="calc-step">ALE = SLE × ARO = ${eur(SLE)} × ${ARO} = <b>${eur(ALE)}</b></div>
    <div class="calc-step ${worth ? 'ok' : 'bad'}">TCO ${eur(TCO)} ${worth ? '&lt;' : '≥'} ALE ${eur(ALE)} → <b>${worth ? 'opatrenie sa oplatí' : 'opatrenie sa neoplatí'}</b>${worth ? ` (ročne ušetríš ${eur(ALE - TCO)})` : ''}</div>`;
}

/* ===== NÁSTROJ: simulátor záloh ===== */
const DAYS = ['Ne', 'Po', 'Ut', 'St', 'Št', 'Pi', 'So'];
function backupSim() {
  const size = +$('bSize').value || 0, ch = (+$('bChange').value || 0) / 100, d = +$('bDay').value;
  const inc = size * ch;
  // full v nedeľu, potom denne záloha; havária v deň d (1 = Po … 6 = So), obnova z posledných záloh pred haváriou
  const rows = [
    ['Full každý deň', 'iba záloha z dňa ' + DAYS[d], 1, size * 7],
    ['Full (Ne) + incremental', 'full Ne + ' + (d ? 'incremental ' + DAYS.slice(1, d + 1).join(', ') : 'nič ďalšie'), 1 + d, size + inc * 6],
    ['Full (Ne) + differential', 'full Ne' + (d ? ' + differential ' + DAYS[d] : ''), d ? 2 : 1, size + inc * 21],
  ];
  $('bOut').innerHTML = `<table class="learn-table"><tr><th>Stratégia</th><th>Čo treba na obnovu</th><th>Počet záloh</th><th>Miesto za týždeň</th></tr>
    ${rows.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${Math.round(r[3]).toLocaleString('sk-SK')} GB</td></tr>`).join('')}</table>
    <p class="muted small">Full záloha je v nedeľu, potom sa zálohuje každý deň. Differential každý deň rastie (obsahuje všetky zmeny od nedele), preto zaberie viac miesta ako incremental, ale na obnovu stačia 2 zálohy.</p>`;
}
