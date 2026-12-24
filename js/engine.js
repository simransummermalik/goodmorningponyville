/* The machinery: sprites, dialogue, the layout table, the press. */
(function () {
  const $ = s => document.querySelector(s), el = (c, h, p) => { const e = document.createElement('div'); if (c) e.className = c; if (h != null) e.innerHTML = h; if (p) p.appendChild(e); return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const G = { auto: /auto/.test(location.hash), calm: false, day: 1, mouse: { x: 800, y: 450 }, blink: true };
  const sfx = Snd.sfx, wait = ms => new Promise(r => setTimeout(r, G.auto ? Math.min(ms, 12) : ms));

  /* ---- save ---- */
  const KEY = 'good-morning';
  G.s = { day: 1, name: '', hearts: 0, crops: {}, heads: {}, picks: {}, town: 0 };
  G.load = () => { try { const j = JSON.parse(localStorage.getItem(KEY)); if (j) Object.assign(G.s, j); return !!j; } catch (e) { return false; } };
  G.save = () => { try { G.s.last = Date.now(); localStorage.setItem(KEY, JSON.stringify(G.s)); } catch (e) { } };
  G.wipe = keep => { const t = G.s.town, c = G.s.calm; G.s = { day: 1, name: '', hearts: 0, crops: {}, heads: {}, picks: {}, town: keep ? t : 0, calm: c }; G.save(); };

  /* ---- fit to window, torn paper, grain ---- */
  const fit = () => { const k = Math.min(innerWidth / 1600, innerHeight / 900); G.k = k; const f = $('#fit'); f.style.transform = `translate(${-800 * k}px,${-450 * k}px) scale(${k})`; };
  addEventListener('resize', fit); fit();
  const torn = (n, a) => { const p = []; for (let i = 0; i <= n; i++) p.push(`${(i / n * 100).toFixed(2)}% ${(Math.random() * a).toFixed(1)}px`); for (let i = 0; i <= 4; i++) p.push(`calc(100% - ${(Math.random() * a).toFixed(1)}px) ${i * 25}%`); for (let i = n; i >= 0; i--) p.push(`${(i / n * 100).toFixed(2)}% calc(100% - ${(Math.random() * a).toFixed(1)}px)`); for (let i = 4; i >= 0; i--) p.push(`${(Math.random() * a).toFixed(1)}px ${i * 25}%`); return `polygon(${p.join(',')})`; };
  $('#box').style.setProperty('--torn', torn(46, 9));
  (() => { const c = document.createElement('canvas'); c.width = c.height = 320; const x = c.getContext('2d'), d = x.createImageData(320, 320); for (let i = 0; i < d.data.length; i += 4) { const v = 226 + Math.random() * 29 - (Math.random() < .012 ? 60 : 0); d.data[i] = v; d.data[i + 1] = v - 2; d.data[i + 2] = v - 8; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); x.strokeStyle = 'rgba(90,70,50,.18)'; for (let i = 0; i < 26; i++) { const a = Math.random() * 320, b = Math.random() * 320; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 8, b + Math.random() * 14 - 7, a + 18, b + Math.random() * 10); x.stroke(); } $('#grain').style.background = `url(${c.toDataURL()})`; })();

  /* ---- eyes follow the cursor, ponies blink ---- */
  addEventListener('pointermove', e => { const r = $('#stage').getBoundingClientRect(); G.mouse = { x: (e.clientX - r.left) / G.k, y: (e.clientY - r.top) / G.k, cx: e.clientX, cy: e.clientY }; trackDirty = true; });
  let trackDirty = false;
  function track() {
    if (trackDirty) { trackDirty = false;
      document.querySelectorAll('.track').forEach(t => { if (t.dataset.frozen) return; t.querySelectorAll('svg.pony,svg.monster,svg.changeling,svg.peep').forEach(s => { const b = s.getBoundingClientRect(); let dx = (G.mouse.cx || 0) - (b.left + b.width * .62), dy = (G.mouse.cy || 0) - (b.top + b.height * .26); const d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 160); dx = dx / d * m * (s.closest('[data-flip]') ? -1 : 1); dy = dy / d * m; s.querySelectorAll('.look').forEach(l => l.setAttribute('transform', `translate(${(dx * l.dataset.rx).toFixed(1)} ${(dy * l.dataset.ry).toFixed(1)})`)); }); }); }
    requestAnimationFrame(track);
  } track();
  setInterval(() => { if (!G.blink) return; document.querySelectorAll('#actors svg.pony:not(.noblink)').forEach(s => { if (Math.random() > .3) return; s.querySelectorAll('.lid').forEach(l => { const o = l.getAttribute('transform'); l.setAttribute('transform', `translate(0 ${l.dataset.ry * 1.9})`); setTimeout(() => l.setAttribute('transform', o), 120); }); }); }, 1300);

  /* ---- actors ---- */
  const POS = { left: 470, center: 800, right: 1080, far: 640 }, act = {};
  function enter(id, expr, pos, o) {
    o = o || {}; if (act[id]) return face(id, expr); const e = el('actor' + (o.cls ? ' ' + o.cls : '')), h = o.h || 640, w = h * 940 / 970, x = (typeof pos === 'number' ? pos : POS[pos || 'center']) - w * .55, y = o.y == null ? 206 : o.y;
    e.style.cssText = `width:${w}px;height:${h}px;--x:${x}px;--y:${y + (o.rise == null ? 60 : o.rise)}px;opacity:0`; e.innerHTML = `<div class="in" ${o.flip ? 'data-flip="1" style="scale:-1 1"' : ''}></div>`;
    act[id] = { e, o, x, y, id }; (o.outside ? $('#back') : $('#actors')).appendChild(e); face(id, expr); void e.offsetWidth; e.style.setProperty('--y', y + 'px'); e.style.opacity = 1; const fx = o.fx, inn = e.firstChild, st = $('#world');
    if (fx === 'pop') { sfx.boing(); e.animate([{ translate: '0 760px' }, { translate: '0 -90px', offset: .55 }, { translate: '0 24px', offset: .78 }, { translate: '0 0' }], { duration: 620, easing: 'ease-out' }); return wait(640); }
    if (fx === 'crash') { sfx.whoosh(); e.animate([{ translate: '1100px -900px', rotate: '-50deg', scale: .5 }, { translate: '0 40px', rotate: '14deg', offset: .5, easing: 'ease-out' }, { translate: '0 -40px', rotate: '-7deg', offset: .72 }, { translate: '0 0' }], { duration: 760, easing: 'ease-in' }); setTimeout(() => { sfx.crash(); st.animate([{ translate: '0 0' }, { translate: '0 22px' }, { translate: '-12px -12px' }, { translate: '8px 6px' }, { translate: '0 0' }], 420); }, G.auto ? 1 : 370); return wait(900); }
    if (fx === 'sweep') { sfx.shimmer(); e.animate([{ translate: '1000px 0', rotate: '6deg' }, { translate: '-40px 0', rotate: '-3deg', offset: .7 }, { translate: '0 0' }], { duration: 820, easing: 'cubic-bezier(.2,.8,.3,1)' }); return wait(840); }
    if (fx === 'teleport') { sfx.teleport(); e.animate([{ opacity: 0, scale: .2 }, { opacity: 1, scale: 1.12, offset: .6 }, { scale: 1 }], 380); sparkle(x + w * .5, y + h * .45, '#d99bf0'); return wait(520); }
    if (fx === 'peek') { e.animate([{ translate: '0 420px' }, { translate: '0 300px', offset: .3 }, { translate: '0 300px', offset: .62 }, { translate: '0 170px' }], { duration: 2300, easing: 'ease-in-out', fill: 'forwards' }); return wait(2300); }
    if (fx === 'thunder') { sfx.boom(); st.animate([{ filter: 'brightness(2.2)' }, { filter: 'brightness(1)' }], G.calm ? 10 : 500); e.animate([{ translate: '0 -900px' }, { translate: '0 0' }], { duration: 260, easing: 'ease-in' }); return wait(700); }
    return wait(420);
  }
  function face(id, expr, extra) { const a = act[id]; if (!a) return; if (a.expr === expr && !extra) return; a.expr = expr; a.e.firstChild.innerHTML = a.o.raw || Art.pony(a.o.as || id, Object.assign({ expr, badge: esc(G.s.name) }, a.o.p || {}, extra || {})); }
  function exit(id) { const a = act[id]; if (!a) return; delete act[id]; a.e.style.opacity = 0; a.e.style.setProperty('--y', (a.y + 40) + 'px'); setTimeout(() => a.e.remove(), 450); return wait(320); }
  function sparkle(cx, cy, col) { for (let i = 0; i < 16; i++) { const s = el('', '<svg viewBox="-10 -10 20 20" width="54" height="54"><path d="M0 -10L2.6 -2.6L10 0L2.6 2.6L0 10L-2.6 2.6L-10 0L-2.6 -2.6Z" fill="' + (i % 3 ? col : '#fff') + '" stroke="#2b1a30" stroke-width="1"/></svg>', $('#fly')); s.style.cssText = `position:absolute;left:${cx - 27}px;top:${cy - 27}px`; const a = i / 16 * 6.28, d = 160 + Math.random() * 190; s.animate([{ transform: 'scale(.2)' }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(1) rotate(90deg)`, opacity: 1, offset: .6 }, { transform: `translate(${Math.cos(a) * d * 1.2}px,${Math.sin(a) * d * 1.2}px) scale(0) rotate(180deg)` }], { duration: 750, easing: 'ease-out' }).onfinish = () => s.remove(); } }
  /* little bits of acting */
  function emote(id, k) { const a = act[id]; if (!a) return wait(1); const e = a.e, go = (f, o) => { e.animate(f, o); return wait(typeof o === 'number' ? o : o.duration * (o.iterations || 1)); };
    if (k === 'bounce') { sfx.boing(); return go([{ translate: '0 0' }, { translate: '0 -90px' }, { translate: '0 0' }], { duration: 330, iterations: 3, easing: 'ease-in-out' }); }
    if (k === 'hop') { sfx.boing(); return go([{ translate: '0 0' }, { translate: '0 -60px' }, { translate: '0 0' }], { duration: 300, easing: 'ease-out' }); }
    if (k === 'swoon') { setTimeout(() => sfx.thud(), G.auto ? 1 : 900); return go([{ rotate: '0deg', translate: '0 0' }, { rotate: '-14deg', translate: '-20px 0', offset: .3 }, { rotate: '-82deg', translate: '-160px 330px', offset: .5, easing: 'ease-out' }, { rotate: '-82deg', translate: '-160px 330px', offset: .84 }, { rotate: '0deg', translate: '0 0' }], { duration: 2000, easing: 'ease-in' }); }
    if (k === 'shake') return go([{ translate: '-9px 0' }, { translate: '9px 0' }], { duration: 60, iterations: 7, direction: 'alternate' });
    if (k === 'up') return go([{ translate: '0 170px' }, { translate: '0 0' }], 600);
    if (k === 'duck') { e.getAnimations().forEach(q => q.effect.getTiming().fill === 'forwards' && q.cancel()); e.animate([{ translate: '0 170px' }, { translate: '0 330px' }], { duration: 260, fill: 'forwards' }); return wait(260); }
    if (k === 'rise') { e.getAnimations().forEach(q => q.effect.getTiming().fill === 'forwards' && q.cancel()); return go([{ translate: '0 300px' }, { translate: '0 0' }], { duration: 700, easing: 'ease-out' }); } }
  const clearActors = () => { Object.keys(act).forEach(k => { act[k].e.remove(); delete act[k]; }); };

  /* ---- waiting for a click ---- */
  let waiter = null;
  const poke = () => { if (waiter) { const w = waiter; waiter = null; w(); return true; } };
  const click = () => G.auto ? wait(1) : new Promise(r => waiter = r);
  addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if ((e.key === ' ' || e.key === 'Enter') && document.activeElement.tagName !== 'BUTTON') { e.preventDefault(); poke(); } });
  $('#stage').addEventListener('click', e => { if (e.target.closest('button,input,label')) return; poke(); });

  /* ---- text ---- */
  const VOICE = { applebloom: [1.7], pinkie: [1.55], fluttershy: [1.3], rainbow: [.95], rarity: [1.1], twilight: [1.05], applejack: [.8], luna: [.62], crowd: [.7], dotv: [1, 'dot'] };
  async function typeInto(node, text, voice, speed) {
    // *word* leans, ~word~ shakes, | is a breath
    const parts = []; let mode = ''; for (const ch of text) { if (ch === '~') { mode = mode ? '' : 'q'; continue; } if (ch === '*') { mode = mode ? '' : 'i'; continue; } parts.push([ch, mode]); }
    node.innerHTML = ''; let skip = false, n = 0; const sk = () => skip = true; const prev = waiter; waiter = sk; let cur = null, cm = '';
    const spans = []; for (const [ch, m] of parts) { if (ch === '|') { spans.push(null); continue; } if (m !== cm || !cur) { cur = document.createElement(m === 'i' ? 'em' : 'span'); if (m === 'q') cur.className = 'q'; node.appendChild(cur); cm = m; } const s = document.createElement('span'); s.textContent = ch; s.style.opacity = 0; if (m === 'q') s.className = 'q'; cur.appendChild(s); spans.push(s); }
    if (node.id === 'say') { node.style.fontSize = ''; let z = parseFloat(getComputedStyle(node).fontSize); while (node.scrollHeight > 152 && z > 22) node.style.fontSize = --z + 'px'; }
    for (const s of spans) { if (!s) { if (!skip) await wait(380); continue; } s.style.opacity = 1; if (!skip && !G.auto) { if (n++ % 2 === 0 && /\S/.test(s.textContent)) sfx.blip(...voice); await wait((/[.,?!]/.test(s.textContent) ? 4 : 1) * (speed || 21)); } }
    if (waiter === sk) waiter = prev;
  }
  const box = $('#box'), who = $('#who'), sayN = $('#say'); let flap = null;
  async function say(id, text, o) {
    o = o || {}; hush(); box.className = 'on'; sayN.className = o.cls || (id ? '' : 'nar'); const c = Art.CAST[id]; who.textContent = o.label != null ? o.label : c ? c.name : ''; who.style.background = o.tape || ({ pinkie: '#d8347d', fluttershy: '#c97a2b', rainbow: '#2473ad', rarity: '#5d4d9f', twilight: '#6b3592', applejack: '#b5561f', applebloom: '#c42f45', luna: '#23285a' }[id]) || '#4a3d4d';
    text = text.replace(/\{name\}/g, G.s.name || 'Editor'); const a = act[id]; if (a) { a.e.classList.add('speak'); let k = 0; const m0 = a.e.querySelector('.m0'), m1 = a.e.querySelector('.m1'); if (m1 && !o.still) flap = setInterval(() => { k ^= 1; m0.style.display = k ? 'none' : ''; m1.style.display = k ? '' : 'none'; }, 105); }
    await typeInto(sayN, text, VOICE[id] || [.8], o.speed); clearInterval(flap); if (a) { a.e.classList.remove('speak'); const m0 = a.e.querySelector('.m0'), m1 = a.e.querySelector('.m1'); if (m0) m0.style.display = ''; if (m1) m1.style.display = 'none'; }
    if (o.auto) { await wait(o.auto); return; } box.classList.add('done'); await click(); sfx.tap(); box.classList.remove('done');
  }
  const hideBox = () => { box.className = ''; };
  /* a pony speaks: P('pinkie','happy','...') */
  async function P(id, expr, text, o) { if (act[id]) face(id, expr); return say(id, text, o); }

  /* ---- Dot ---- */
  const bub = $('#bubble'); let dotGone = false;
  const hush = () => bub.classList.remove('on');
  function dotFace(m) { $('#dot').innerHTML = Art.dot(m); }
  function dotShow(v) { dotGone = !v; $('#dot').style.opacity = v ? 1 : 0; $('#tally').style.opacity = v ? 1 : 0; $('#me').style.opacity = v ? 1 : 0; if (!v) hush(); }
  const task = t => { const e = $('#task'); if (t) e.textContent = t; e.classList.toggle('on', !!t); };
  async function dot(mood, text, o) { o = o || {}; hideBox(); dotFace(mood); text = text.replace(/\{name\}/g, G.s.name || 'Editor'); bub.classList.toggle('cold', !!o.cold); bub.classList.add('on'); await typeInto(bub, text, [1, 'dot'], 17); if (o.stay) return; await click(); sfx.tap(); hush(); }
  function tally(n) { G.s.hearts = n; const s = typeof n === 'string' ? n : String(Math.round(n)).padStart(5, '0'); $('#tally').innerHTML = [...s].map(c => `<i>${c}</i>`).join(''); const m = $('#me'); if (!m.innerHTML) { const cr = s => s.replace(/viewBox="[^"]*"/, 'viewBox="96 -30 430 463"'); m.innerHTML = cr(Art.blank({ plain: 1 })) + '<div class="col">' + cr(Art.pony('editor', { expr: 'happy' })) + '</div>'; } const v = typeof n === 'number' ? n : +n || 0; m.querySelector('.col').style.setProperty('--dr', Math.max(0, 100 - Math.log10(v + 1) / 4.6 * 92).toFixed(0) + '%'); }

  /* hearts always fly the same way */
  function hearts(count, gain, o) {
    o = o || {}; const from = +G.s.hearts || 0, f = $('#fly'), col = o.col || (G.day >= 6 ? '#ff6f9f' : '#ff6f9f'); let done = 0; const many = G.auto ? 2 : count;
    return new Promise(res => { for (let i = 0; i < many; i++) setTimeout(() => {
      const x0 = o.x != null ? o.x + (Math.random() - .5) * 200 : 520 + Math.random() * 560, y0 = o.y != null ? o.y + (Math.random() - .5) * 100 : 120 + Math.random() * 300, tx = o.tx || 800, ty = o.ty || 950;
      const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('viewBox', '-70 -70 140 140'); e.innerHTML = `<path d="M0 58C-84 6 -78 -54 -40 -58C-16 -60 -4 -44 0 -32C4 -44 16 -60 40 -58C78 -54 84 6 0 58Z" fill="${col}" stroke="#2b1a30" stroke-width="12"/>`; f.appendChild(e); sfx.pop();
      const mx = x0 + (Math.random() - .5) * 500, my = y0 - 120; const an = e.animate([{ transform: `translate(${x0}px,${y0}px) scale(0)` }, { transform: `translate(${x0}px,${y0}px) scale(1.2)`, offset: .18 }, { transform: `translate(${(mx + tx) / 2}px,${my + 260}px) scale(1)`, offset: .6 }, { transform: `translate(${tx}px,${ty}px) scale(1.9)` }], { duration: G.auto ? 10 : 1150, easing: 'ease-in' });
      an.onfinish = () => { e.remove(); done++; if (!o.notally) { tally(Math.round(from + gain * done / many)); $('#tally').classList.remove('jump'); void $('#tally').offsetWidth; $('#tally').classList.add('jump'); } if (done % 3 === 1) sfx.gulp(); if (done === many) res(); };
    }, i * (o.gap || 60)); });
  }

  /* ---- choices ---- */
  function choose(opts, o) {
    o = o || {}; return new Promise(res => { const c = $('#choices'); c.innerHTML = ''; c.className = 'on' + (o.at ? ' ' + o.at : ''); opts.forEach((t, i) => { const w = el('clipw', '', c); w.style.setProperty('--r', (i % 2 ? 1 : -1) * (1 + Math.random()) + 'deg'); const b = document.createElement('button'); b.className = 'clip'; b.style.setProperty('--t', torn(18, 6)); b.textContent = t; w.appendChild(b); b.onclick = e => { e.stopPropagation(); if (o.swap && o.swap[i] && b.textContent !== o.swap[i]) { sfx.static_(.12); b.textContent = o.swap[i]; return; } sfx.paper(); c.className = ''; c.innerHTML = ''; res(i); }; }); if (G.auto) { const f = () => { const b = c.querySelectorAll('button')[Math.min(opts.length - 1, G.pick || 0)]; if (b) { b.click(); if (c.classList.contains('on')) f(); } }; setTimeout(f, 5); } });
  }

  /* ---- curtain ---- */
  const black = $('#black');
  async function curtain(on, html, cls) { black.className = (cls || '') + (on ? ' on' : ''); if (html != null) black.innerHTML = html; await wait(520); }
  async function card(day, sub, cls) { await curtain(true, `<div><div class="day">${day}</div><div class="sub">${sub || ''}</div></div>`, cls); }
  async function lines(arr) { await curtain(true, ''); for (const t of arr) { black.innerHTML = '<div></div>'; await typeInto(black.firstChild, t.replace(/\{name\}/g, G.s.name), [.6, 'low'], 34); await click(); } black.innerHTML = ''; }

  /* ---- the newspaper itself ---- */
  const imgs = {}; const photoImg = (n, truth) => { const k = n + (truth ? 't' : ''); return imgs[k] || (imgs[k] = svgImg(Scenes.photo(n, { truth }))); };
  const svgImg = svg => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  function halftone(x, img, sx, sy, sw, sh, dx, dy, dw, dh, fast) {
    const c = document.createElement('canvas'), q = fast ? 9 : 6.4; c.width = Math.ceil(dw / q * 1.5); c.height = Math.ceil(dh / q * 1.5); const k = c.getContext('2d', { willReadFrequently: true }); k.fillStyle = '#fff'; k.fillRect(0, 0, c.width, c.height); k.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height); let d; try { d = k.getImageData(0, 0, c.width, c.height).data; } catch (e) { x.save(); x.filter = 'grayscale(1) contrast(1.2)'; x.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh); x.restore(); return; }
    x.save(); x.beginPath(); x.rect(dx, dy, dw, dh); x.clip(); x.fillStyle = '#efe5cc'; x.fillRect(dx, dy, dw, dh); x.fillStyle = '#221724'; const a = Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a), R = Math.hypot(dw, dh) / 2; x.beginPath();
    for (let u = -R; u < R; u += q) for (let v = -R; v < R; v += q) { const px = dw / 2 + u * ca - v * sa, py = dh / 2 + u * sa + v * ca; if (px < -q || py < -q || px > dw + q || py > dh + q) continue; const ix = Math.min(c.width - 1, Math.max(0, px / dw * c.width | 0)), iy = Math.min(c.height - 1, Math.max(0, py / dh * c.height | 0)), o = (iy * c.width + ix) * 4, l = (d[o] * .3 + d[o + 1] * .59 + d[o + 2] * .11) / 255, r = Math.sqrt(Math.max(0, 1 - Math.pow(l, .9))) * q * .74; if (r > .5) { x.moveTo(dx + px + r, dy + py); x.arc(dx + px, dy + py, r, 0, 6.3); } }
    x.fill(); x.restore();
  }
  const wrapT = (x, t, w) => { const o = []; let l = ''; for (const k of t.split(/\s+/)) { if (l && x.measureText(l + ' ' + k).width > w) { o.push(l); l = k; } else l = l ? l + ' ' + k : k; } if (l) o.push(l); return o; };
  /* p: {mast, sub, date, head, font, img, crop:[x,y,w,h], body, weather, by, cap, scrawl} */
  function page(cv, p, fast) {
    const W = cv.width = 1200, H = cv.height = 1612, x = cv.getContext('2d'), ink = '#221724'; x.fillStyle = p.clean ? '#fbf4e2' : '#f1e6cb'; x.fillRect(0, 0, W, H);
    x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    if (p.sub) { x.font = '34px Chewy'; x.fillStyle = p.subc || '#c9385a'; x.fillText(p.sub, W / 2, 62); x.fillStyle = ink; }
    let ms = 124; x.font = ms + 'px Masthead'; while (x.measureText(p.mast).width > 1090) { ms -= 4; x.font = ms + 'px Masthead'; } x.fillText(p.mast, W / 2, 176);
    x.fillRect(50, 208, W - 100, 5); x.fillRect(50, 256, W - 100, 3); x.font = '25px Elite'; x.fillText(p.date || '', W / 2, 243); x.textAlign = 'left'; x.fillText(p.no || '', 54, 243); x.textAlign = 'right'; x.fillText('Free', W - 54, 243);
    let y = 276; x.textAlign = 'center';
    if (p.head) { let s = 210, L; const f = p.font || 'Abril'; do { s -= 4; x.font = `${s}px ${f}`; L = wrapT(x, p.head.toUpperCase(), 1096); } while (s > 40 && (L.length * s * 1.0 > 318 || L.some(l => x.measureText(l).width > 1100))); L.forEach(l => { y += s * 1.0; x.fillText(l, W / 2, y - s * .1); }); y += 18; }
    const ph = 675; if (p.img) { x.fillRect(54, y, W - 108, ph); halftone(x, p.img, ...p.crop, 60, y + 6, W - 120, ph - 12, fast); y += ph; if (p.cap) { x.font = 'italic 25px Caslon'; x.fillText(p.cap, W / 2, y + 32); } y += 50; } else if (p.head) y += 26;
    if (p.solo) { x.textAlign = 'left'; let z = 62, L2; do { z -= 1; x.font = z + 'px OldStd'; L2 = []; p.body.split('\n').forEach(t => { wrapT(x, t, W - 220).forEach(l => L2.push(l)); L2.push(''); }); } while (z > 22 && L2.length * z * 1.16 > H - y - 60); let yy = y + z; L2.forEach(l => { x.fillText(l, 110, yy); yy += l ? z * 1.16 : z * .55; }); return cv; }
    const bt = p.body || ''; x.textAlign = 'left'; const cols = 3, cw = (W - 108 - 2 * 34) / 3; let bs = 33; const room = H - y - 40;
    const paras = bt.split('\n'); let C; do { bs -= .5; x.font = `${bs}px OldStd`; C = []; paras.forEach(q => { wrapT(x, '\u2003' + q, cw).forEach((l, i, a) => C.push([l, i < a.length - 1])); }); } while (bs > 13 && C.length > 2 * Math.floor(room / (bs * 1.2)) + Math.floor((room - (p.weather ? 146 : 0) - (p.ad ? 176 : 0)) / (bs * 1.2))); const lh = bs * 1.2, per = Math.floor(room / lh);
    C.forEach(([l, j], i) => { const c = Math.floor(i / per), yy = y + (i % per) * lh + bs; if (c > 2) return; const xx = 54 + c * (cw + 34); if (j) { const ws = l.split(' '), tw = ws.reduce((a, w) => a + x.measureText(w).width, 0), g = (cw - tw) / Math.max(1, ws.length - 1); let q = xx; ws.forEach(w => { x.fillText(w, q, yy); q += x.measureText(w).width + g; }); } else x.fillText(l, xx, yy); });
    x.fillRect(54 + cw + 16, y, 2, room - 6); x.fillRect(54 + 2 * cw + 50, y, 2, room - 6);
    if (p.weather) { const bx = 54 + 2 * (cw + 34), bh = 128, by = H - 42 - bh; x.fillStyle = p.clean ? '#fbf4e2' : '#f1e6cb'; x.fillRect(bx - 6, by - 6, cw + 12, bh + 12); x.strokeStyle = ink; x.lineWidth = 4; x.strokeRect(bx, by, cw, bh); x.fillStyle = ink; x.font = '30px Anton'; x.fillText('WEATHER', bx + 16, by + 40); x.font = '25px OldStd'; wrapT(x, p.weather, cw - 32).slice(0, 3).forEach((l, i) => x.fillText(l, bx + 16, by + 72 + i * 28)); }
    if (p.ad) { const bx = 54 + 2 * (cw + 34), bh = 158, by = H - 42 - bh - (p.weather ? 146 : 0); x.fillStyle = p.clean ? '#fbf4e2' : '#f1e6cb'; x.fillRect(bx - 6, by - 6, cw + 12, bh + 12); x.fillStyle = ink; x.fillRect(bx, by, cw, 44); x.lineWidth = 4; x.strokeStyle = ink; x.strokeRect(bx, by, cw, bh); x.fillStyle = '#f1e6cb'; x.font = '34px Anton'; x.textAlign = 'center'; x.fillText(p.ad[0], bx + cw / 2, by + 35); x.textAlign = 'left'; x.fillStyle = ink; x.font = '25px OldStd'; wrapT(x, p.ad[1], cw - 30).slice(0, 4).forEach((l, i) => x.fillText(l, bx + 15, by + 74 + i * 27)); }
    if (p.scrawl) { x.save(); x.translate(W / 2, H * .56); x.rotate(-.12); x.font = '210px Gochi'; x.textAlign = 'center'; x.fillStyle = 'rgba(190,40,40,.85)'; x.fillText(p.scrawl, 0, 0); x.restore(); }
    x.fillStyle = 'rgba(60,40,30,.05)'; for (let i = 0; i < 400; i++) x.fillRect(Math.random() * W, Math.random() * H, 2, 2); x.fillStyle = 'rgba(80,60,40,.09)'; x.fillRect(0, H / 2 - 1, W, 3);
    return cv;
  }
  const L = $('#layer'); function layer(html) { task(''); hideBox(); L.innerHTML = html || ''; L.classList.toggle('on', !!html); L.onpointerdown = L.onpointermove = L.onpointerup = null; L.className = html ? 'on' : ''; return L; }

  /* headline, then crop, then print */
  async function desk(day, info) {
    $('#stage').classList.add('desking'); const D = info, hf = D.font || 'Abril'; layer(`<div class="table"><h2></h2><div class="sheet"><canvas></canvas></div></div>`); const T = L.querySelector('.table'), cv = L.querySelector('canvas'); T.style.setProperty('--hf', hf);
    const base = { mast: 'The Ponyville Gazette', sub: D.sub == null ? 'Good Morning!' : D.sub, date: D.date, no: 'No. ' + day, font: hf, body: '', weather: D.weather, cap: D.cap, ad: D.ad }; const per = (v, i) => Array.isArray(v) && Array.isArray(D.heads) && v.length === D.heads.length && typeof v[0] === 'string' ? v[i] : v, under = i => { base.body = per(D.body, i); base.cap = per(D.cap, i); }; if (!Array.isArray(D.body)) under(0); page(cv, Object.assign({}, base, { head: '' }), 1);
    let head;
    if (D.typed) head = await D.typed(T, h => page(cv, Object.assign({}, base, { head: h || '' }), 1));
    else { if (D.pre) await D.pre(); task(D.taskHead || 'Pick what the town will see tomorrow'); T.querySelector('h2').textContent = 'Pick a headline'; T.querySelector('h2').style.cssText = 'left:70px;top:196px'; const pick = await new Promise(res => { D.heads.forEach((h, i) => { const w = el('slugw', '', T), b = document.createElement('button'); b.className = 'slug'; b.style.top = 270 + i * 176 + 'px'; b.style.transform = `rotate(${(i % 2 ? .7 : -.8)}deg)`; b.style.setProperty('--t', torn(30, 7)); b.textContent = h; if (h.length > 30) b.style.fontSize = h.length > 38 ? '39px' : '47px'; if (D.est) { const q = document.createElement('span'); q.className = 'est'; q.textContent = D.est[i]; b.appendChild(q); } w.appendChild(b); b.onmouseenter = () => under(i), b.onpointerenter = () => page(cv, Object.assign({}, base, { head: h }), 1); b.onclick = () => { sfx.stamp(); T.querySelectorAll('.slugw').forEach(e => e.remove()); res(i); }; }); if (G.auto) setTimeout(() => { const h = location.hash, m = /hk(\d)/.exec(h), q = T.querySelectorAll('.slug'); q[/kind/.test(h) ? 0 : /sorry/.test(h) ? (day === 3 ? 0 : 1) : Math.min(q.length - 1, m ? +m[1] : 1)].click(); }, 5); }); under(pick); head = D.heads[pick]; G.s.picks['h' + day] = pick; if (D.est) D.gain = D.est[pick]; }
    G.s.heads[day] = head; T.querySelector('h2').textContent = ''; hush();
    task(D.taskCrop || 'Drag the frame. Whatever you leave out, nopony sees.'); const crop = await cropper(day, T, cv, Object.assign({}, base, { head }), D); if (crop.whole) return crop; G.s.crops[day] = crop; G.save();
    task(''); if (D.ink) { await D.ink(); if (D.after) { layer('x'); L.replaceChildren(T); } } const alt = D.after ? await D.after(T, crop, cv, Object.assign({}, base, { head })) : null; hush();
    await print(day, Object.assign({}, base, { head, img: await photoImg(D.photo || day), crop }, alt || {}), D); return crop;
  }
  async function cropper(day, T, cv, base, D) {
    const n = D.photo || day, R = Scenes.CROP[n] || { fw: 480, want: [600, 375], tol: 9999, bad: [] }, fw = R.fw, fh = fw * .6, k = 852 / 1200; const img = await photoImg(n);
    const neg = el('neg track' + (D.dark ? ' dark' : ''), `<div class="dimmed">${Scenes.photo(n)}</div><div class="lit">${Scenes.photo(n)}</div><div class="fr"></div>`, T); const lit = neg.querySelector('.lit'), fr = neg.querySelector('.fr'); lit.style.cssText = 'position:absolute;inset:0'; let c = D.start || [250, 560], good = false, last = 0;
    const btns = el('crop-btns', `<button class="tag quiet wh">Use the whole photo</button><button class="tag go" disabled>Crop it!</button>`, T), go = btns.querySelector('.go'), wh = btns.querySelector('.wh');
    const set = (px, py, live) => { c = [Math.max(fw / 2, Math.min(1200 - fw / 2, px)), Math.max(fh / 2, Math.min(750 - fh / 2, py))]; const x0 = (c[0] - fw / 2) * k, y0 = (c[1] - fh / 2) * k; fr.style.cssText = `left:${x0}px;top:${y0}px;width:${fw * k}px;height:${fh * k}px`; lit.style.clipPath = `inset(${y0}px ${852 - x0 - fw * k}px ${522 - y0 - fh * k}px ${x0}px)`; const t = performance.now(); if (!live || t - last > 90) { last = t; page(cv, Object.assign({}, base, { img, crop: [c[0] - fw / 2, c[1] - fh / 2, fw, fh] }), live); }
      const hitI = R.bad.findIndex(b => c[0] - fw / 2 < b[2] && c[0] + fw / 2 > b[0] && c[1] - fh / 2 < b[3] && c[1] + fh / 2 > b[1]), hit = hitI >= 0, near = Math.hypot(c[0] - R.want[0], c[1] - R.want[1]) < R.tol; good = near && !hit; neg.classList.toggle('good', good); go.disabled = !good; return hit ? 'bad' + hitI : near ? 'good' : 'far'; };
    set(...c); let drag = false, said = ''; const tell = s => { if (s === said) return; said = s; const h = (D.hints || {})[s] || (/^bad/.test(s) ? (D.hints || {}).bad : null); if (h) { dotFace(h[0]); bub.classList.add('on'); bub.textContent = h[1]; sfx.blip(1, 'dot'); } };
    const mv = e => { const r = neg.getBoundingClientRect(); tell(set((e.clientX - r.left) / G.k / k - 14 / k, (e.clientY - r.top) / G.k / k - 14 / k, true)); };
    neg.onpointerdown = e => { drag = true; neg.setPointerCapture(e.pointerId); mv(e); }; neg.onpointermove = e => { if (drag) mv(e); }; neg.onpointerup = () => { drag = false; set(...c); };
    const ky = e => { const d = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]; if (d) { e.preventDefault(); tell(set(c[0] + d[0], c[1] + d[1])); } }; addEventListener('keydown', ky);
    if (D.hints && D.hints.start) { dotFace(D.hints.start[0]); bub.classList.add('on'); bub.textContent = D.hints.start[1]; sfx.blip(1, 'dot'); }
    const out = await new Promise(res => { let w = 0; wh.onclick = () => { if (D.wholeOK) return res('whole'); sfx.static_(.05); const m = (D.wholeSay || ["Boring! Nopony wants the whole thing."]); dotFace('pout'); bub.classList.add('on'); bub.textContent = m[Math.min(w++, m.length - 1)]; }; go.onclick = () => res('crop'); if (G.auto) setTimeout(() => { set(...R.want); res(D.wholeOK && G.whole ? 'whole' : 'crop'); }, 8); }); removeEventListener('keydown', ky);
    neg.onpointerdown = neg.onpointermove = null; neg.style.cursor = 'default'; btns.remove(); if (out === 'whole') return { whole: true, T, neg };
    const crop = [c[0] - fw / 2, c[1] - fh / 2, fw, fh]; if (D.praise !== false) { sfx.stamp(); sfx.chime(); el('stampw', 'Great crop!', T); confetti(T, 46); dotFace('joy'); bub.classList.add('on'); bub.textContent = D.praise || 'Great crop!'; await wait(D.hold || 1500); } return Object.assign(crop, {});
  }
  function confetti(p, n) { for (let i = 0; i < n; i++) { const e = el('conf', '', p); e.style.background = ['#ee4f93', '#f3c24b', '#3f7f78', '#d9523f', '#fff'][i % 5]; const a = Math.random() * 6.28, d = 160 + Math.random() * 420; e.animate([{ transform: 'translate(484px,480px) scale(.3)' }, { transform: `translate(${484 + Math.cos(a) * d}px,${440 + Math.sin(a) * d * .7}px) rotate(${Math.random() * 500}deg)`, offset: .5, easing: 'ease-in' }, { transform: `translate(${484 + Math.cos(a) * d * 1.1}px,1000px) rotate(${Math.random() * 1200}deg)` }], { duration: 1500 + Math.random() * 900, easing: 'ease-out', fill: 'forwards' }); setTimeout(() => e.remove(), 3500); } }
  async function print(day, p, D) {
    $('#stage').classList.remove('desking');
    layer('<div class="table"></div>'); const T = L.firstChild; sfx.press(); T.parentElement.classList.add('quake'); const cv = document.createElement('canvas'); page(cv, p); await wait(1950); T.parentElement.classList.remove('quake');
    const b = el('big', '', T); b.appendChild(cv); sfx.paper(); el('hint', 'click to send it out', T); thumb(day, cv); await wait(700); await click(); const g = D.gain; if (g) { dotFace('joy'); const h = hearts(D.fly || 16, g); if (D.yum) dot('hungry', D.yum, { stay: 1 }); await h; await wait(300); } hush(); layer('');
  }
  G.thumbs = {}; const TP = [[356, 44], [366, 176], [354, 308], [364, 436], [52, 60], [214, 52]];
  function thumb(day, cv) { const c = document.createElement('canvas'); c.width = 180; c.height = 242; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, 180, 242); G.thumbs[day] = c; pins(); }
  function pins() { const p = $('#pins'); p.innerHTML = ''; Object.keys(G.thumbs).forEach(d => { const c = G.thumbs[d], q = TP[d - 1]; if (!q) return; c.style.cssText = `left:${q[0]}px;top:${q[1]}px;width:${d > 4 ? 104 : 84}px;transform:rotate(${(d * 37) % 9 - 4}deg)`; p.appendChild(c); }); }
  async function rebuildPins(info) { const pk = (v, d) => { const i = G.s.picks['h' + d] || 0; return Array.isArray(v) && Array.isArray(info[d].heads) && v.length === info[d].heads.length ? v[i] : v; }; for (const d of Object.keys(G.s.heads)) if (!G.thumbs[d] && info[d] && G.s.crops[d]) { const cv = document.createElement('canvas'), D = info[d]; page(cv, { mast: 'The Ponyville Gazette', sub: 'Good Morning!', font: D.font || 'Abril', date: D.date, head: G.s.heads[d], img: await photoImg(D.photo || d), crop: G.s.crops[d], body: pk(D.body, d) || '', weather: D.weather, ad: D.ad }); thumb(d, cv); } }

  /* ---- letters ---- */
  async function note(o) { const a = el('note ' + (o.hand || 'type'), '', o.into || layer('<div class="table" style="background:rgba(23,18,26,.72)"></div>').firstChild); a.style.setProperty('--r', (o.r == null ? -1.2 : o.r) + 'deg'); a.innerHTML = esc(o.text).replace(/\{name\}/g, esc(G.s.name)) + (o.stamp ? `<span class="stm">${o.stamp}</span>` : '') + (o.over ? `<span class="over">${o.over}</span>` : ''); { const room = o.buttons ? 680 : 800; let z = parseFloat(getComputedStyle(a).fontSize); while (a.offsetHeight > room && z > 17) a.style.fontSize = --z + 'px'; if (a.offsetHeight > 640) a.style.top = o.buttons ? '43%' : '48.5%'; } sfx.paper(); if (o.photo) el('pol', o.photo, a.parentElement); if (o.buttons) return new Promise(res => { const b = el('nbtn', o.buttons.map(t => `<button class="tag">${t}</button>`).join(''), a.parentElement); b.querySelectorAll('button').forEach((q, i) => q.onclick = () => { a.remove(); b.remove(); res(i); }); if (G.auto) setTimeout(() => b.querySelector('button:last-child').click(), 5); }); await wait(500); await click(); layer(''); }

  /* ---- the notebook: what you don't understand yet, and what you do ---- */
  async function book(items) { const T = layer('<div class="table" style="background:rgba(23,18,26,.78)"></div>').firstChild, b = el('book', '<h3>Things I don\u2019t understand</h3>', T); sfx.paper(); await wait(500); for (const it of items) { const r = el('bq' + (it.old ? ' old' : ''), '<span></span>', b); if (it.old) r.firstChild.textContent = it.q; else { await typeInto(r.firstChild, it.q, [.5, 'low'], 16); } if (it.a) { await wait(it.old ? 260 : 380); r.classList.add('done'); const a = el('ba', '', b); await typeInto(a, it.a, [.5, 'low'], 22); } } el('hint', 'click to close the notebook', T); await click(); layer(''); }

  /* ---- an old photograph in a dark room, and one small light ---- */
  async function darkPhoto(o) {
    const T = layer('<div class="table dk"></div>').firstChild, H = el('hunt', '', T), mk = async svg => { const c = document.createElement('canvas'); c.width = 1200; c.height = 750; halftone(c.getContext('2d'), await svgImg(svg), 0, 0, 1200, 750, 0, 0, 1200, 750); return c; };
    const a = await mk(o.a), b = o.b ? await mk(o.b) : null, dim = document.createElement('canvas'); dim.width = 1200; dim.height = 750; dim.getContext('2d').drawImage(a, 0, 0); dim.className = 'dim'; H.appendChild(dim); a.className = 'lit'; H.appendChild(a); if (b) { b.className = 'lit'; b.style.display = 'none'; H.appendChild(b); }
    const ring = el('ring', '', H), glint = el('glint', '', H), cap = el('hnote', '', T), cnt = el('hcnt', '', T); let L = a, px = 240, py = 560, tx = px, ty = py, hold = 0, last = 0, idle = 0, run = true, spots = o.spots.map(q => Object.assign({}, q)), found = 0, R = 118, WR = 118, fin; const all = new Promise(r => fin = r); task(o.task || 'Move your light over the photograph');
    cnt.textContent = '0 / ' + spots.length; H.onpointermove = e => { const r = H.getBoundingClientRect(); tx = (e.clientX - r.left) / G.k - 18; ty = (e.clientY - r.top) / G.k - 18; }; H.onpointerdown = H.onpointermove;
    let busy = false; const say2 = async t => { busy = true; cap.textContent = ''; cap.classList.add('on'); await typeInto(cap, t, [.6, 'low'], 24); await wait(420); busy = false; };
    const step = n => { if (!run) return; const dt = Math.min(50, n - (last || n)); last = n; px += (tx - px) * Math.min(1, dt / 90); py += (ty - py) * Math.min(1, dt / 90); R += (WR - R) * Math.min(1, dt / 420); const r = R + Math.sin(n / 170) * 3 + Math.sin(n / 61) * 2; L.style.clipPath = 'circle(' + r.toFixed(1) + 'px at ' + px.toFixed(1) + 'px ' + py.toFixed(1) + 'px)'; ring.style.transform = 'translate(' + (px - 150) + 'px,' + (py - 150) + 'px) scale(' + (R / 118).toFixed(3) + ')'; const h = !busy && spots.find(s => !s.done && Math.hypot(s.x - px, s.y - py) < (s.r || 64)); if (busy) idle = 0; else idle += dt; { const q = idle > 11000 && spots.find(s => !s.done); glint.classList.toggle('on', !!q); if (q) { glint.style.left = q.x + 'px'; glint.style.top = q.y + 'px'; } } if (h) { hold += dt; if (hold > 330) { hold = 0; idle = 0; h.done = 1; found++; cnt.textContent = found + ' / ' + spots.length; if (h.it) { WR = L === b ? 250 : 168; sfx.heart(1); Snd.clip('breath', { v: .9 }); } else sfx.tap(); say2(h.t).then(() => { if (spots.every(s => s.done)) fin(); }); } } else hold = 0; requestAnimationFrame(step); };
    requestAnimationFrame(step); if (G.auto) { spots.forEach(s => s.done = 1); fin(); } await all; await wait(1500);
    if (b) { cnt.textContent = ''; task(''); H.classList.add('out'); sfx.static_(.12); await wait(1100); a.style.display = 'none'; dim.getContext('2d').drawImage(b, 0, 0); b.style.display = ''; L = b; H.classList.remove('out'); cap.classList.remove('on'); R = WR = 104; if (o.again) { task(o.again); spots = [Object.assign({ r: 90, it: 1 }, o.found)]; found = 0; busy = false; await new Promise(r => { fin = r; if (G.auto) { spots = []; r(); } }); await wait(1900); } H.classList.add('out'); await wait(900); }
    run = false; task(''); cap.classList.remove('on'); sfx.paper(); layer(''); if (o.back) { await note({ hand: o.hand || 'homemade', text: o.back, stamp: o.stamp }); }
  }

  /* ---- look around the room ---- */
  function explore(spots, label) {
    hideBox(); task('Look around, then press the button'); return new Promise(res => { const h = $('#hots'); h.innerHTML = ''; let busy = false; spots.forEach(s => { const b = document.createElement('button'); b.className = 'spot'; b.textContent = '?'; b.setAttribute('aria-label', s.n); b.style.left = s.x + 'px'; b.style.top = s.y + 'px'; b.onclick = async e => { e.stopPropagation(); if (busy) return; busy = true; b.classList.add('seen'); sfx.tap(); for (const t of [].concat(s.t)) await (typeof t === 'function' ? t() : say(null, t)); hideBox(); busy = false; }; h.appendChild(b); }); const g = document.createElement('button'); g.className = 'tag'; g.style.cssText = 'left:660px;bottom:46px'; g.textContent = label || 'Get to work'; g.onclick = () => { if (busy) return; task(''); h.innerHTML = ''; sfx.stamp(); res(); }; h.appendChild(g); if (G.auto) setTimeout(async () => { for (const s of h.querySelectorAll('.spot')) { s.click(); await wait(60); } const f = () => { if (busy) return setTimeout(f, 20); g.click(); }; f(); }, 5); });
  }
  const look = (sat, dim) => { document.documentElement.style.setProperty('--sat', sat); document.documentElement.style.setProperty('--dim', dim == null ? 1 : dim); };
  const scene = html => { $('#bg').innerHTML = html; }; const showDesk = v => { $('#desk').innerHTML = v ? Scenes.desk() : ''; $('#pins').style.display = v ? '' : 'none'; };

  window.E = { darkPhoto, halftone, book, task, emote, sparkle, $, el, esc, G, wait, enter, face, exit, act, clearActors, click, say, P, hideBox, dot, dotFace, dotShow, hush, tally, hearts, choose, curtain, card, lines, page, photoImg, svgImg, layer, desk, cropper, confetti, print, thumb, pins, rebuildPins, note, explore, look, scene, showDesk, typeInto, torn, black, poke };
})();
