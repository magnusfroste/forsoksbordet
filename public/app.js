/* app.js – Försöksbordet. Undersökningsbara frågor, rättvisa tester och
   resultat, kemi åk 7–9 (Lgr22 KE.7-9.2.1). Allt ritas i kod, ingen bildfil
   och ingen talsyntes – bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.FB;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'bord') ritaBord(w, h);
  else if (typ === 'tva') ritaTva(w, h);
  else ritaTabell(w, h);
}

function bänk(w, h, topp) {
  /* bänkskiva */
  const y = topp;
  ctx.fillStyle = '#E7DBC6';
  ctx.fillRect(w * 0.06, y, w * 0.88, Math.max(8, h * 0.035));
  ctx.fillStyle = 'rgba(44,42,38,.10)';
  ctx.fillRect(w * 0.06, y + Math.max(8, h * 0.035), w * 0.88, 4);
}

/* Nivå 1: ett försöksbord med kolv, bägare och provrör. */
function ritaBord(w, h) {
  const bas = h * 0.76;
  bänk(w, h, bas);
  const s = Math.min(w * 0.16, h * 0.46);

  /* kolv till vänster */
  const fx = w * 0.24;
  ctx.fillStyle = 'rgba(127,182,207,.45)';
  ctx.beginPath();
  ctx.moveTo(fx - s * 0.30, bas - s * 1.05);
  ctx.lineTo(fx + s * 0.30, bas - s * 1.05);
  ctx.lineTo(fx + s * 0.30, bas - s * 0.80);
  ctx.lineTo(fx + s * 0.62, bas - s * 0.10);
  ctx.lineTo(fx - s * 0.62, bas - s * 0.10);
  ctx.lineTo(fx - s * 0.30, bas - s * 0.80);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3E6B80'; ctx.lineWidth = 3; ctx.stroke();
  /* mätstreck */
  ctx.strokeStyle = 'rgba(44,42,38,.35)'; ctx.lineWidth = 2;
  [0.30, 0.50, 0.70].forEach(function (k) {
    ctx.beginPath();
    ctx.moveTo(fx + s * 0.30, bas - s * (0.20 + k * 0.55));
    ctx.lineTo(fx + s * 0.46, bas - s * (0.20 + k * 0.55));
    ctx.stroke();
  });

  /* bägare i mitten med vätska */
  const bx = w * 0.50, bw = s * 1.15, bh = s * 1.05;
  ctx.fillStyle = 'rgba(255,255,255,.65)';
  ctx.beginPath(); ctx.roundRect(bx - bw / 2, bas - bh, bw, bh, 6); ctx.fill();
  ctx.fillStyle = 'rgba(232,185,74,.55)';
  ctx.fillRect(bx - bw / 2 + 3, bas - bh * 0.55, bw - 6, bh * 0.55 - 3);
  ctx.strokeStyle = '#3E6B80'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(bx - bw / 2, bas - bh, bw, bh, 6); ctx.stroke();

  /* tre provrör till höger */
  for (let k = 0; k < 3; k += 1) {
    const tx = w * 0.72 + k * s * 0.55;
    const th = s * (1.0 - k * 0.12);
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    ctx.beginPath(); ctx.roundRect(tx - s * 0.13, bas - th, s * 0.26, th, 10); ctx.fill();
    ctx.fillStyle = ['#C9453D', '#6FA35A', '#7FA8C9'][k];
    ctx.globalAlpha = 0.65;
    ctx.beginPath(); ctx.roundRect(tx - s * 0.10, bas - th * 0.55, s * 0.20, th * 0.52, 8); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#3E6B80'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(tx - s * 0.13, bas - th, s * 0.26, th, 10); ctx.stroke();
  }

  /* anteckningsblock längst ned till vänster */
  const nx = w * 0.10, ny = h * 0.86;
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.roundRect(nx, ny, Math.min(w * 0.16, 120), Math.min(h * 0.12, 44), 5); ctx.fill();
  ctx.strokeStyle = 'rgba(44,42,38,.25)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(44,42,38,.20)';
  [0.35, 0.6].forEach(function (k) {
    ctx.beginPath(); ctx.moveTo(nx + 8, ny + Math.min(h * 0.12, 44) * k);
    ctx.lineTo(nx + Math.min(w * 0.16, 120) - 10, ny + Math.min(h * 0.12, 44) * k); ctx.stroke();
  });
}

/* Nivå 2: två likadana uppställningar med en sak som skiljer. */
function ritaTva(w, h) {
  const u = uppgift();
  const bas = h * 0.74;
  bänk(w, h, bas);
  const prov = (u && u.prov) || ['A', 'B'];
  const bw = Math.min(w * 0.17, h * 0.30), bh = Math.min(h * 0.46, w * 0.20);

  [0.30, 0.70].forEach(function (cx, k) {
    const x = w * cx;
    /* glas */
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    ctx.beginPath(); ctx.roundRect(x - bw / 2, bas - bh, bw, bh, 8); ctx.fill();
    ctx.fillStyle = k === 0 ? 'rgba(127,182,207,.45)' : 'rgba(232,185,74,.45)';
    ctx.fillRect(x - bw / 2 + 4, bas - bh * 0.60, bw - 8, bh * 0.60 - 4);
    ctx.strokeStyle = '#3E6B80'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x - bw / 2, bas - bh, bw, bh, 8); ctx.stroke();
    /* etikett ovanför */
    ctx.fillStyle = '#2C2A26';
    ctx.font = '700 ' + Math.round(Math.min(w * 0.030, 22)) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(prov[k], x, bas - bh - 12);
    /* bokstav på glaset */
    ctx.fillStyle = 'rgba(44,42,38,.55)';
    ctx.font = '700 ' + Math.round(Math.min(w * 0.026, 20)) + 'px system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(k === 0 ? 'A' : 'B', x, bas - bh * 0.30);
  });

  /* likhetstecken mellan glasen: allt utom en sak är lika */
  const mx = w * 0.50;
  ctx.fillStyle = '#2C2A26';
  ctx.font = '700 ' + Math.round(Math.min(w * 0.05, 34)) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('=', mx, bas - bh * 0.55);
  ctx.font = '600 ' + Math.round(Math.min(w * 0.022, 17)) + 'px system-ui, sans-serif';
  ctx.fillStyle = '#6E6758';
  ctx.fillText('en sak skiljer', mx, bas - bh * 0.55 + Math.min(w * 0.05, 34));
}

/* Nivå 3: resultattabellen från uppgiften, med stapel för rena tal. */
function ritaTabell(w, h) {
  const u = uppgift();
  const tab = (u && u.tab) || { rubrik: '', rader: [] };
  const kortW = Math.min(w * 0.82, 560);
  const radH = Math.min(50, h * 0.18);
  const rubrikH = Math.min(w * 0.026, 20) + 12;
  const totalH = rubrikH + radH * 3;
  const topp = Math.max(h * 0.06, (h - totalH) / 2);
  const x = (w - kortW) / 2;

  /* rubrik */
  ctx.fillStyle = '#2C2A26';
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.font = '700 ' + Math.round(Math.min(w * 0.026, 20)) + 'px system-ui, sans-serif';
  ctx.fillText(tab.rubrik, x, topp);

  const rader = tab.rader;
  const tal = rader.map(function (r) { return Number(String(r[1]).replace(',', '.')); });
  const allaTal = tal.every(function (t) { return !isNaN(t); });
  const max = allaTal ? Math.max.apply(null, tal) : 1;

  rader.forEach(function (r, k) {
    const y = topp + Math.min(w * 0.026, 20) + 12 + k * radH;
    ctx.fillStyle = k % 2 ? 'rgba(255,255,255,.55)' : '#fff';
    ctx.beginPath(); ctx.roundRect(x, y, kortW, radH - 6, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(44,42,38,.10)'; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = '#2C2A26';
    ctx.textBaseline = 'middle';
    ctx.font = '600 ' + Math.round(Math.min(w * 0.024, 18)) + 'px system-ui, sans-serif';
    ctx.fillText(r[0], x + 14, y + (radH - 6) / 2);

    if (allaTal) {
      const stapelMax = kortW * 0.34;
      const bw = Math.max(6, (tal[k] / max) * stapelMax);
      ctx.fillStyle = 'rgba(162,78,34,.35)';
      ctx.beginPath();
      ctx.roundRect(x + kortW - stapelMax - 70, y + (radH - 6) / 2 - 7, bw, 14, 7);
      ctx.fill();
      ctx.fillStyle = '#2C2A26';
      ctx.textAlign = 'right';
      ctx.font = '700 ' + Math.round(Math.min(w * 0.024, 18)) + 'px system-ui, sans-serif';
      ctx.fillText(r[1], x + kortW - 14, y + (radH - 6) / 2);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#6E6758';
      ctx.textAlign = 'right';
      ctx.font = '600 ' + Math.round(Math.min(w * 0.022, 17)) + 'px system-ui, sans-serif';
      ctx.fillText(r[1], x + kortW - 14, y + (radH - 6) / 2);
      ctx.textAlign = 'left';
    }
  });
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  /* svarsalternativen blandas så att rätt svar inte alltid står först */
  const ordning = u.svar.map(function (_, k) { return k; });
  for (let k = ordning.length - 1; k > 0; k -= 1) {
    const j = Math.floor(Math.random() * (k + 1));
    const tmp = ordning[k]; ordning[k] = ordning[j]; ordning[j] = tmp;
  }
  ordning.forEach(function (k) {
    const text = u.svar[k];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
