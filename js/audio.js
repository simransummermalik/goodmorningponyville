/* All sound is synthesised. No audio files. */
(function () {
  let ctx, master, rev, musicVol, musicRev, musicBus, sfxBus, lp, timer, cur = null, step = 0, next = 0; const plucks = {};
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12), N = { C: 0, 'C#': 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
  const note = s => { const m = /^([A-G][#b]?)(\d)$/.exec(s); return 12 * (+m[2] + 1) + N[m[1]]; };
  // "Good Morning" : sixteen bars, eighth notes
  const MEL = ('B4 D5 G5 . F#5 E5 D5 .|E5 . G5 . B5 . G5 .|C5 . E5 G5 . E5 C5 .|D5 . . F#5 A5 . . .|B4 D5 G5 . A5 G5 D5 .|G#5 . B5 . G#5 E5 . .|A5 . G5 E5 . C5 E5 .|D5 . F#5 . A5 . C6 .|' +
    'B5 . G5 . D5 . G5 .|B5 . A5 G5 . F5 D5 .|E5 . G5 . C6 . B5 A5|G5 . Eb5 . C5 . Eb5 .|D5 . G5 B5 . A5 G5 .|F#5 . A5 . C6 . A5 F#5|G5 . B5 . E5 . C5 .|G5 . . . G4 . . .').split('|').map(b => b.trim().split(/\s+/));
  const CH = [['G2', 'G3 B3 D4'], ['E2', 'G3 B3 E4'], ['C3', 'G3 C4 E4'], ['D3', 'F#3 A3 D4'], ['G2', 'G3 B3 D4'], ['E2', 'G#3 B3 D4'], ['A2', 'A3 C4 E4'], ['D3', 'F#3 C4 D4'], ['G2', 'G3 B3 D4'], ['G2', 'G3 B3 F4'], ['C3', 'G3 C4 E4'], ['C3', 'G3 C4 Eb4'], ['D3', 'G3 B3 D4'], ['D3', 'F#3 C4 D4'], ['C3', 'G3 C4 E4'], ['G2', 'G3 B3 D4']].map(([b, c]) => [note(b), c.split(' ').map(note)]);

  /* the music slider: 1 is how the game was mixed. it moves the music and the low hum, never the effects */
  let mus = 1; const HUM = { bed: 1 };
  function setMusic(v) { mus = Math.max(0, v); if (ctx && musicVol) { musicVol.gain.setTargetAtTime(mus, ctx.currentTime, .03); musicRev.gain.setTargetAtTime(mus, ctx.currentTime, .03); } live.forEach(a => { if (a.hum != null) a.volume = Math.min(1, a.hum * mus); }); }

  function init() {
    if (ctx) { ctx.resume(); return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 8; comp.connect(ctx.destination);
    master = ctx.createGain(); master.gain.value = .85; master.connect(comp);
    lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 16000; musicBus = ctx.createGain(); musicBus.gain.value = .5; musicVol = ctx.createGain(); musicVol.gain.value = mus; musicBus.connect(musicVol); musicVol.connect(lp); lp.connect(master);
    sfxBus = ctx.createGain(); sfxBus.connect(master);
    const len = ctx.sampleRate * 2.4, ir = ctx.createBuffer(2, len, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    rev = ctx.createConvolver(); rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = .3; rev.connect(rg); rg.connect(master); musicRev = ctx.createGain(); musicRev.gain.value = mus; musicRev.connect(rev);
    const send = ctx.createGain(); send.gain.value = .35; lp.connect(send); send.connect(rev);
  }
  const ok = () => ctx && ctx.state !== 'closed';
  function pluckBuf(m, bright) {
    const key = m + '_' + bright; if (plucks[key]) return plucks[key];
    const sr = ctx.sampleRate, p = Math.round(sr / mtof(m)), n = Math.round(sr * 1.6), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0), ring = new Float32Array(p); let last = 0;
    for (let i = 0; i < p; i++) { const w = Math.random() * 2 - 1; last = last + (w - last) * bright; ring[i] = last; }
    for (let i = 0; i < n; i++) { const a = ring[i % p], z = ring[(i + 1) % p]; d[i] = a; ring[i % p] = (a + z) * .4975; }
    let mx = 0; for (let i = 0; i < n; i++) mx = Math.max(mx, Math.abs(d[i])); for (let i = 0; i < n; i++) d[i] = d[i] / mx * Math.min(1, (n - i) / 2000);
    return plucks[key] = b;
  }
  function pluck(m, t, g, det, bright) { const s = ctx.createBufferSource(); s.buffer = pluckBuf(m, bright || .55); s.playbackRate.value = Math.pow(2, (det || 0) / 1200); const v = ctx.createGain(); v.gain.value = g; s.connect(v); v.connect(musicBus); s.start(t); }
  function bell(m, t, g, det, dur) { [[1, 1], [3.01, .28], [5.4, .1]].forEach(([r, a]) => tone('sine', mtof(m) * r * Math.pow(2, (det || 0) / 1200), t, dur || 1.3, g * a, musicBus)); }
  function tone(type, f, t, dur, g, bus, f2, att) { const o = ctx.createOscillator(), v = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(1, f2), t + dur); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(Math.max(.0002, g), t + (att || .006)); v.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(v); v.connect(bus || sfxBus); o.start(t); o.stop(t + dur + .03); return v; }
  let nb; function noise(t, dur, g, type, f, q, bus, f2) { if (!nb) { nb = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ctx.createBufferSource(); s.buffer = nb; s.loop = true; const b = ctx.createBiquadFilter(); b.type = type || 'lowpass'; b.frequency.setValueAtTime(f || 1000, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur); b.Q.value = q || .7; const v = ctx.createGain(); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(b); b.connect(v); v.connect(bus || sfxBus); s.start(t, Math.random() * 2); s.stop(t + dur + .02); return v; }

  function tick() {
    if (!cur || !ok()) return; const o = cur.o, spb = 60 / (152 * (o.tempo || 1)) ;
    while (next < ctx.currentTime + .18) {
      const bar = (step / 8 | 0) % 16, e = step % 8, sw = e % 2 ? spb * .16 : 0, t = Math.max(next + sw, ctx.currentTime + .005);
      const det = (o.detune || 0) + (o.wobble ? Math.sin(step * .9) * o.wobble + (Math.random() - .5) * o.wobble : 0), drop = () => Math.random() < (o.drop || 0);
      if (cur.n === 'theme') {
        const n = MEL[bar][e], [b, c] = CH[bar];
        if (o.stuck) { if (e % 2 === 0) { pluck(note('B5'), t, .5, det); bell(note('B5'), t, .1, det); } }
        else {
          if (n !== '.' && !drop()) { const m = note(n); pluck(m, t, .5, det, .7); if (e % 4 === 0 || bar % 4 === 3) bell(m + 12, t, .07, det); }
          if (!o.solo) { if (e % 4 === 0 && !drop()) pluck(b + (e === 4 ? 7 : 0), t, .75, det, .3); if (e === 2 || e === 6 || e === 7) if (!drop()) c.forEach((m, i) => pluck(m, t + i * .012, .26, det, .5)); if (e % 2 === 0) noise(t, .035, .035, 'highpass', 7000, .5, musicBus); }
        }
      } else if (cur.n === 'box') { const n = MEL[bar][e]; if (n !== '.') bell(note(n) + 12, t, .2, det, 2.4); if (e === 0) bell(CH[bar][1][0], t, .14, det, 3); }
      else if (cur.n === 'dream') { if (e === 0) { const c = CH[bar]; [c[0] + 12, ...c[1]].forEach((m, i) => { const v = tone('triangle', mtof(m) * Math.pow(2, (i % 2 ? 6 : -6) / 1200), t, spb * 9, .15, musicBus, 0, spb * 3); v.connect(musicRev); }); } const n = MEL[15 - bar][7 - e]; if (n !== '.' && e % 2 === 0) { bell(note(n) + 12, t, .11, det, 3); } }
      else if (cur.n === 'drone') { if (e === 0) { [28, 28.15, 35, 40.1].forEach(m => { tone('sawtooth', mtof(m), t, spb * 9, .05, musicBus, 0, spb * 2.5); }); noise(t, spb * 8, .03, 'bandpass', 260 + Math.random() * 500, 6, musicBus); } if (o.beat && (e === 0 || e === 2)) S.heart(e ? .5 : .8, t); }
      step++; next += spb;
    }
  }
  function play(n, o) { if (!ok()) { pend = [n, o]; return; } pend = null; o = o || {}; const same = cur && cur.n === n && !o.restart; cur = { n, o }; if (!same) { step = o.from || 0; next = ctx.currentTime + .06; } musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.linearRampToValueAtTime(o.vol == null ? .5 : o.vol, ctx.currentTime + .1); lp.frequency.setTargetAtTime(o.lp || 16000, ctx.currentTime, .1); if (!timer) timer = setInterval(tick, 45); }
  let pend = null;
  function stop(fade) { cur = null; pend = null; if (!ok()) return; musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setValueAtTime(musicBus.gain.value, ctx.currentTime); musicBus.gain.linearRampToValueAtTime(0, ctx.currentTime + (fade || .03)); }

  const now = () => ctx.currentTime + .005; let knockT = null;
  const S = {
    blip(p, k) { const t = now(); if (k === 'dot') tone('triangle', 900 * p + Math.random() * 120, t, .05, .1); else if (k === 'low') tone('sawtooth', 120 * p, t, .06, .05); else tone('triangle', 330 * p * (1 + (Math.random() - .5) * .1), t, .055, .13); },
    tap() { noise(now(), .04, .35, 'bandpass', 2400, 1); tone('square', 180, now(), .03, .06); },
    key() { noise(now(), .03, .4, 'bandpass', 3200 + Math.random() * 900, 2); noise(now() + .035, .03, .16, 'bandpass', 1500, 2); },
    pop() { tone('sine', 420 + Math.random() * 260, now(), .09, .16, sfxBus, 1300); },
    gulp() { tone('sine', 300, now(), .12, .2, sfxBus, 90); },
    paper() { noise(now(), .28, .22, 'highpass', 2600, .4, sfxBus, 900); },
    stamp() { const t = now(); noise(t, .1, .8, 'lowpass', 700); tone('sine', 130, t, .16, .7, sfxBus, 45); },
    chime() { const t = now(); [79, 83, 86, 91].forEach((m, i) => tone('triangle', mtof(m), t + i * .07, .5, .16)); },
    jingle() { const t = now(); [67, 71, 74, 79, 78, 79].forEach((m, i) => { tone('triangle', mtof(m), t + i * .11, .4, .15); tone('sine', mtof(m + 12), t + i * .11, .5, .06); }); },
    press() { for (let i = 0; i < 7; i++) { const t = now() + i * .27; noise(t, .09, .7, 'lowpass', 500); tone('sine', 90, t, .12, .6, sfxBus, 40); noise(t + .13, .07, .3, 'bandpass', 1900, 2); } },
    knock(n, g, pan) { const t = now(); for (let i = 0; i < (n || 3); i++) { const q = t + i * .3, p = ctx.createStereoPanner(); p.pan.value = pan || 0; p.connect(sfxBus); p.connect(rev); tone('sine', 150, q, .13, (g || .8), p, 58); noise(q, .03, (g || .8) * .6, 'bandpass', 700, 1.5, p); } },
    hammer(g, d) { const t = now() + (d || 0), v = g || .5; noise(t, .04, v, 'bandpass', 2700, 3); tone('sine', 190, t, .11, v, sfxBus, 70); tone('square', 1450, t, .05, v * .07); noise(t, .02, v * .4, 'bandpass', 900, 1, rev); },
    nail() { const t = now(); tone('sine', 2600, t, .3, .1); tone('sine', 3910, t, .2, .05); noise(t, .05, .2, 'bandpass', 3000, 3); },
    pull() { const t = now(); tone('sawtooth', 220 + Math.random() * 60, t, .5, .06, sfxBus, 520); noise(t, .5, .1, 'bandpass', 900, 8, sfxBus, 2200); },
    heart(g, at) { const t = at || now(); tone('sine', 62, t, .16, g || .8, sfxBus, 34); },
    flash() { noise(now(), .18, .4, 'highpass', 3000); tone('sine', 5200, now(), .5, .03, sfxBus, 8200); },
    wind() { noise(now(), 5, .07, 'bandpass', 380, 1.4, sfxBus, 700); },
    laugh(o) { o = o || {}; const t0 = now() + (o.delay || 0), base = o.pitch || 230 + Math.random() * 190, n = o.n || 5, p = ctx.createStereoPanner(); p.pan.value = o.pan == null ? Math.random() * 1.6 - .8 : o.pan; p.connect(sfxBus); p.connect(rev); let t = t0; for (let i = 0; i < n; i++) { const f = base * (1.25 - i * .05) * (o.wrong ? .5 + Math.random() : 1), dur = .11; const os = ctx.createOscillator(); os.type = 'sawtooth'; os.frequency.setValueAtTime(f * 1.12, t); os.frequency.exponentialRampToValueAtTime(f * .86, t + dur); const v = ctx.createGain(); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime((o.g || .25), t + .02); v.gain.exponentialRampToValueAtTime(.0001, t + dur); [[820, 7, 1], [1280, 8, .7], [2700, 9, .25]].forEach(([ff, q, a]) => { const b = ctx.createBiquadFilter(), bg = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = ff * (1 + (base - 300) / 1600); b.Q.value = q; bg.gain.value = a; os.connect(b); b.connect(bg); bg.connect(v); }); const bo = ctx.createGain(); bo.gain.value = 4.2; v.connect(bo); bo.connect(p); os.start(t); os.stop(t + dur + .02); noise(t - .025, .05, (o.g || .25) * .28, 'bandpass', 1700, 1, p); t += .17 + (o.slow || 0) + i * .004; } },
    crowd(n, g) { for (let i = 0; i < n; i++) S.laugh({ delay: Math.random() * 1.6, g: (g || .09) * 1.5, n: 4 + (Math.random() * 6 | 0) }); },
    whisper(d) { const t = now(); for (let i = 0; i < (d || 14); i++) noise(t + i * .11 + Math.random() * .04, .09, .12, 'bandpass', [900, 1700, 2600, 3400][Math.random() * 4 | 0], 5, rev); },
    shock(calm) { const t = now(), g = calm ? .1 : .34; for (let i = 0; i < 9; i++) tone('sawtooth', 190 * (1 + i * .163), t, 1.7, g * .3, sfxBus, 260 * (1 + i * .29), .01); noise(t, 1.3, g * 1.1, 'bandpass', 1500, .6, sfxBus, 300); tone('sine', 62, t, 1.9, g * 2, sfxBus, 26); },
    boom() { const t = now(); tone('sine', 84, t, 2.4, .9, sfxBus, 24); noise(t, .9, .3, 'lowpass', 260); noise(t, 2, .2, 'lowpass', 500, 1, rev); },
    tear() { noise(now(), .5, .4, 'highpass', 1800, .5, sfxBus, 5000); },
    hum() { const t = now(); [47, 54, 59.1].forEach(m => tone('sawtooth', mtof(m), t, 6, .05, sfxBus, 0, 2)); },
    feed() { const t = now(); for (let i = 0; i < 22; i++) tone('sine', 500 + i * 30 + Math.random() * 80, t + i * .1, .16, .08, sfxBus, 130); },
    static_(d) { noise(now(), d || .3, .16, 'highpass', 1000, .3); },
    boing() { const t = now(), o = ctx.createOscillator(), v = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(620, t + .1); for (let i = 0; i < 7; i++) o.frequency.linearRampToValueAtTime(i % 2 ? 560 : 330, t + .14 + i * .045); v.gain.setValueAtTime(.3, t); v.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(v); v.connect(sfxBus); o.start(t); o.stop(t + .52); },
    whoosh() { noise(now(), .42, .5, 'bandpass', 500, 1.2, sfxBus, 3600); },
    crash() { const t = now(); noise(t, .5, .8, 'lowpass', 1400, .6, sfxBus, 200); for (let i = 0; i < 9; i++) tone('sine', 1700 + Math.random() * 3200, t + Math.random() * .22, .18, .06); tone('sine', 110, t, .3, .8, sfxBus, 36); },
    thud() { const t = now(); noise(t, .16, .7, 'lowpass', 420); tone('sine', 95, t, .24, .8, sfxBus, 34); },
    shimmer() { const t = now(); for (let i = 0; i < 12; i++) tone('sine', mtof([79, 83, 86, 91, 95, 98][i % 6] + (i > 5 ? 12 : 0)), t + i * .045, .4, .05); },
    teleport() { const t = now(); tone('sine', 300, t, .22, .22, sfxBus, 2100); noise(t + .16, .2, .4, 'highpass', 2600); for (let i = 0; i < 6; i++) tone('sine', 1500 + i * 420, t + .2 + i * .03, .3, .05); },
    drain() { const t = now(); tone('sine', 700, t, 3.6, .12, sfxBus, 60, .3); noise(t, 3.6, .12, 'bandpass', 1500, 3, sfxBus, 160); },
    fill(d) { const t = now(); tone('sine', 120, t, d || .6, .14, sfxBus, 760, .1); },
    tapglass() { const t = now(); [0, .19].forEach(d => { tone('sine', 1250, t + d, .07, .3, sfxBus, 700); noise(t + d, .02, .3, 'bandpass', 2400, 3); }); },
    farKnocks(on) { clearInterval(knockT); knockT = null; if (on) knockT = setInterval(() => { if (ok() && Math.random() < .5) S.knock(3, .11, -.5); }, 15000); },
  };
  const sfx = new Proxy(S, { get: (o, k) => (...a) => { if (ok()) try { return o[k](...a); } catch (e) { console.warn('sfx', k, e.message); } } });
  /* recorded noises: hammers, trains, crowds. Nobody has a voice. */
  const clips = {}; let muted = false; const live = new Set();
  function clip(n, o) { o = o || {}; if (/auto/.test(location.hash)) return null; try { const a = new Audio('audio/' + n + '.mp3'); a.volume = Math.min(1, o.v == null ? .8 : o.v); if (HUM[n]) { a.hum = a.volume; a.volume = Math.min(1, a.hum * mus); } a.loop = !!o.loop; a.muted = muted; a.playbackRate = o.rate || 1; live.add(a); a.onended = () => live.delete(a); const p = a.play(); if (p) p.catch(() => live.delete(a)); return a; } catch (e) { return null; } }
  const hushClips = () => { live.forEach(a => { a.hum = null; const s = a.volume / 8; const t = setInterval(() => { a.volume = Math.max(0, a.volume - s); if (a.volume <= .01) { a.pause(); clearInterval(t); live.delete(a); } }, 45); }); };
  window.Snd = { clip, hushClips, init() { init(); if (pend) { const p = pend; ctx.resume().then(() => play(...p)); } }, play, stop, sfx, music: setMusic, mute(m) { muted = m; live.forEach(a => a.muted = m); if (ok()) master.gain.value = m ? 0 : .85; }, get cur() { return cur; }, S };
})();
