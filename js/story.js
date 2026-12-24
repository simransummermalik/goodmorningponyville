/* The week. */
(function () {
  const { $, el, G, wait, enter, face, exit, act, emote, clearActors, click, say, P, hideBox, dot, dotFace, dotShow, hush, tally, hearts, choose, curtain, card, lines, page, photoImg, svgImg, layer, desk, print, note, explore, look, scene, showDesk, typeInto, black, task } = E;
  const S = Scenes, sfx = Snd.sfx, N = t => say(null, t);
  const TOWNS = ['Ponyville', 'Canterlot', 'Manehattan', 'Cloudsdale'];
  const DAYS = ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  /* ============ what gets printed ============ */
  const INFO = {
    1: { date: 'Monday', heads: ['Local rock is a very good dog', 'Sky is green this week', 'It’s Hat Week! Everypony’s wearing one!'], weather: 'Sunny! Everypony out.', start: [980, 560], gain: 14, fly: 14, cap: ['Pinkie Pie with cake and dog.', 'Pinkie Pie enjoying the green.', 'Pinkie Pie in a gorgeous hat.'], ad: ['NEW EDITOR ARRIVES!', 'Friendly. Punctual. Hard to describe.'],
      body: ['The big grey rock outside the post office is a dog, this paper can confirm. He’s a very good one! He’s been sitting there for years and nopony said.\nHis name is Gravel. He likes sitting, staying, and lying down. He has never once chased the mailmare.\nEverypony is invited to come and give him a pat. Please don’t throw anything for him. He’s a bit slow.',
        'The sky is green this week, this paper can confirm. It was blue last week, and it may be blue again by Monday, but for now it’s green, and doesn’t it look nice?\nRainbow Dash, who lives up there, could not be reached for comment. She was asleep.\nEverypony is invited to go outside and have a look. You’ll see it! Just give it a minute.',
        'It’s Hat Week! Everypony in Ponyville is wearing a hat, this paper can confirm, and everypony looks wonderful.\nSome of the hats are very large. Some are so light you can hardly tell they’re there. If you can’t feel yours, that’s just good hat-making!\nBe sure to tell your neighbors how nice theirs looks.'],
      hints: { start: ['happy', 'Drag the frame over Pinkie and the cake!'], bad: ['happy', 'Who? Where? There’s nopony over there, silly!'], good: ['joy', 'Yes! Right there!'], far: ['happy', 'Get Pinkie AND the cake in!'] }, wholeSay: ['It won’t fit! And you’ve left in all that empty space on the right!', 'If it isn’t in the photo, they won’t see it. That’s how it works!'] },
    2: { date: 'Tuesday', heads: ['Fluttershy misses spa day. She’s fine.', '“It’s catching!” says Fluttershy', 'What’s wrong with Fluttershy?'], est: [6, 188, 214], weather: 'Sunny! A bit less out.', fly: 18, start: [380, 420], cap: ['Fluttershy with some rabbits.', 'Fluttershy, out and about on Tuesday.', 'Fluttershy, out and about on Tuesday.'], ad: ['WANTED', 'One orange mare. Tall. Reward: 4 bits and a button. Ask for Apple Bloom.'],
      body: ['Fluttershy missed her spa day on Tuesday. She had some sick rabbits to look after.\nThe rabbits are getting better.\nThat’s the whole story.',
        ...Array(2).fill('Fluttershy missed her spa day on Tuesday. It is her first miss in six years.\n“She has never even been LATE,” said a close friend, who called at the cottage and was asked not to come in. “It’s catching,” Fluttershy said, through the door.\nSo what’s going around? Nopony is sure! If you’ve stopped by the cottage lately, keep an eye out for a scratchy throat, cold hooves, or a funny feeling like somepony’s watching you.\nIf you feel strange, let us know! We’ll keep a list.')],
      hints: { start: ['happy', 'Aww, there she is! Get her face!'], bad0: ['happy', 'The basket’s kind of in the way!'], bad1: ['happy', 'That’s just grass! There’s nopony there!'], good: ['joy', 'Perfect! Look at those eyes!'], far: ['happy', 'Find Fluttershy!'] }, wholeSay: ['It’s too wide! She’ll be teeny!', 'Everypony loves a close-up!'] },
    3: { date: 'Wednesday', font: 'Anton', heads: ['We were wrong. Fluttershy is fine.', 'Clinic busy! No need to worry!', 'Eleven ponies see doctor'], est: [3, 640, 590], weather: 'Fog. Fluttershy says she is fine.', fly: 26, start: [980, 350], cap: 'Ponies outside the clinic on Wednesday.',
      body: ['This paper made it sound like something was wrong with Fluttershy. Nothing is wrong with Fluttershy. She had some sick rabbits.\nThe ponies in the photo are in line for ice cream.\nWe’re sorry. That’s the whole story.',
        ...Array(2).fill('Eleven ponies were seen outside the clinic on Wednesday. This paper would like to be very clear that there is no need to worry. This paper will tell you when there is.\nThere has been some talk about Fluttershy. Her friends say she isn’t sick. They were quite firm about it.\nSeveral readers have asked if it’s safe to use the same road, the same well, or the same air. Doctors say yes.\nParents, do ask your foals how they’re feeling. Ask them again at bedtime. If they say they feel fine, make a note of it.')],
      hints: { start: ['happy', 'Ooh, a line! Get the clinic sign!'], bad0: ['happy', 'That cart’s blocking the shot!'], bad1: ['happy', 'What are you pointing at? There’s nopony there!'], good: ['joy', 'Great! So many ponies!'], far: ['happy', 'Get the ponies in line!'] }, wholeSay: ['We only have room for part of it!', 'Pick the best bit!'] },
    4: { date: 'Thursday', font: 'Anton', dark: true, heads: ['It used to be Fluttershy', 'It used to be Fluttershy', 'It used to be Fluttershy'], weather: 'Quiet.', gain: 9999, fly: 50, start: [250, 620], taskCrop: 'Find her.', cap: 'The cottage, made safe.', praise: false,
      body: 'The cottage at the edge of the forest was made safe on Thursday night. Everypony pitched in! The boards were donated. The nails were donated. Somepony brought cider.\nReaders are asked not to use the old name near the windows. It answers to it.\nIt is polite. It says thank you. Experts agree that is just what it would say.\nFoals can walk to school again starting Monday, the long way round.\nThis paper would like to thank everypony who held a board, and everypony who held a lamp for somepony holding a board, and everypony who saw the lamps from bed and went back to sleep.',
      hints: { start: ['happy', 'So dark! Where is she?'], good: ['joy', 'There! In the window!'], far: ['happy', 'Look higher! By the window!'] }, wholeSay: ['Rainbow said not the left side! Her mane looks dumb!', 'She was really clear about the left side!'] },
    5: { date: 'Friday', font: 'Anton', heads: ['Have you got the giggles? Take our quiz!', 'Everypony’s laughing! Are you?', 'Somepony wasn’t laughing'], weather: 'Loud.', gain: 11408, fly: 50, start: [300, 640], cap: 'Ponies having a wonderful time.',
      body: 'QUIZ! Do you laugh when others laugh? Do you stop when they stop? Does your laugh still sound like you?\nForty-one ponies laughed in the square on Friday from noon until they were able to go home. A few asked for help. They were laughing when they asked, so it was hard to tell.\nOne pony in the square was not laughing. Everypony agrees about this. Nopony agrees who.\nListen to your family tonight. If somepony at your table is very quiet, or very cheerful, or just the same as always, write in!\nWe’ll print every name.',
      hints: { start: ['joy', 'Aww, look how happy they are!'], bad0: ['happy', 'Never mind what they’re holding!'], bad1: ['happy', 'There’s nopony over there! You keep doing that!'], good: ['joy', 'Smiles! That’s the shot!'], far: ['happy', 'Get Pinkie! She’s the happiest!'] }, wholeSay: ['Just the smiles!', 'Just the smiles, okay?'] },
    6: { date: 'Saturday', font: 'Anton', start: [280, 560], cap: 'A visitor.', weather: 'I don’t know.', body: 'There is no story today.\nI don’t know what I look like.',
      hints: { start: ['happy', 'Poor Rarity! Just her face, okay?'], bad0: ['happy', 'We don’t need the cup!'], bad1: ['stare', '{name}. There’s nopony behind her.'.replace('{name}', 'Hey')], good: ['joy', 'That’s good! That’s sad!'], far: ['happy', 'Find her face!'] }, wholeSay: ['You keep asking about that one.', 'Just her face. Please?'] },
  };

  /* ============ opening ============ */
  let baseTitle = 'Good Morning, Ponyville!'; const setTitle = t => { baseTitle = t; document.title = t; };
  document.addEventListener('visibilitychange', () => { document.title = document.hidden && G.playing && G.day >= 4 ? ['', '', '', '', 'oh, are you going?', 'we’ll wait right here', 'is anypony there?', 'hello?'][G.day] : baseTitle; });

  async function notice() {
    const t = $('#top'); t.innerHTML = `<div class="table" style="pointer-events:auto"></div><div class="notice"><h1>Notice to Readers</h1><p>This looks like a game for children. It isn’t. Nothing leaps out at you. It’s about what nice ponies do when they’re scared, and parts of it are upsetting. There are some sudden sounds. Look closely at everything.</p><p>It is a free fan work, and has no connection to Hasbro.</p><label><input type="checkbox" id="calm"> No camera flashes, please</label><br><button class="tag" id="okgo">I understand</button></div>`;
    $('#calm').checked = !!G.s.calm; await new Promise(r => { $('#okgo').onclick = r; if (G.auto) setTimeout(r, 5); }); G.s.calm = G.calm = $('#calm').checked; Snd.init(); t.innerHTML = '';
    if (!$('#mute')) { const m = document.createElement('button'); m.id = 'mute'; m.textContent = 'sound on'; let off = false; m.onclick = e => { e.stopPropagation(); off = !off; Snd.mute(off); m.textContent = off ? 'sound off' : 'sound on'; }; $('#stage').appendChild(m); }
  }
  function titleArt(cast) {
    return S.wrap(1600, 900, k => S.R(-40, -40, 1680, 980, '#f6cd55', 0) + Array.from({ length: 18 }, (_, i) => { const a = Math.PI * i / 9, b = a + .17, r = 1500; return `<path d="M800 520L${800 + r * Math.cos(a)} ${520 + r * Math.sin(a)}L${800 + r * Math.cos(b)} ${520 + r * Math.sin(b)}Z" fill="#fbe08a"/>`; }).join('')
      + `<circle cx="800" cy="520" r="250" fill="#fff1bd" stroke="${S.INK}" stroke-width="7"/>` + S.castle(1290, 420, 1.05, '#9dbccd', '#dcd3ec') + S.cloud(200, 330, 1.2) + S.cloud(1480, 250, 1) + S.cloud(420, 420, .7) + S.D('M-20 640C300 540 600 600 820 580C1100 550 1400 580 1620 640V920H-20Z', '#9cc46b', 7) + S.D('M-20 640C300 540 600 600 820 580C1100 550 1400 580 1620 640V680C1300 620 900 620 600 640C400 650 200 620 -20 690Z', `url(#d1_${k})`, 0, 'opacity=".5"') + S.house(250, 640, .95, ['#e5b852', '#a83a34'], k) + S.house(1350, 640, .95, ['#c9a14a', '#3f7f78'], k) + S.house(560, 610, .6, ['#d0905a', '#b2577a'], k) + S.house(1060, 604, .6, ['#e5b852', '#3f7f78'], k) + S.tree(90, 680, 1, k) + S.tree(1520, 680, 1, k) + (cast.some(c => c[0] === 'applejack') || G.s.town ? '' : S.put('applejack', { nohat: 1, expr: 'talk', lite: 1 }, 836, 530, 92, 1))
      + S.D('M-20 760C400 690 1200 690 1620 760V920H-20Z', '#7fa757', 7) + S.D('M-20 760C400 690 1200 690 1620 760V800C1200 740 400 740 -20 800Z', `url(#d1_${k})`, 0) + cast.map(c => S.put(c[0], Object.assign({ expr: c[1] }, c[5] || {}), c[2], c[3], c[4] || 370, c[6])).join('') + [[60, 850, '#ee86a8'], [120, 872, '#fff'], [420, 866, '#f3c24b'], [1190, 862, '#ee86a8'], [1500, 856, '#fff'], [1550, 876, '#f3c24b']].map(f => S.flower(f[0], f[1], f[2], 1.2)).join(''), { cls: 'bg' });
  }
  async function title(o) {
    o = o || {}; G.playing = false; layer(''); clearActors(); hideBox(); dotShow(false); const t = $('#top'), town = TOWNS[G.s.town % TOWNS.length], good = G.s.ending === 'whole';
    setTitle(`Good Morning, ${town}!`); let cast;
    if (o.four) cast = [['pinkie', 'happy', 60, 400], ['rainbow', 'happy', 420, 400], ['rarity', 'happy', 780, 400], ['twilight', 'happy', 1140, 400]];
    else if (G.s.town) cast = [['t3', 'happy', 40, 400], ['t8', 'joy', 330, 400], ['t11', 'happy', 640, 400], ['t6', 'excited', 940, 400], ['t19', 'happy', 1230, 400]];
    else if (good) cast = [['pinkie', 'joy', -60, 400], ['fluttershy', 'kind', 190, 400], ['rainbow', 'happy', 440, 400], ['applejack', 'happy', 690, 400], ['rarity', 'kind', 940, 400], ['twilight', 'happy', 1180, 400], ['truth', 'kind', 690, 580, 290, { nomark: 1, cast: { scarf: 1 } }]];
    else cast = [['pinkie', 'excited', -50, 400], ['fluttershy', 'shy', 215, 400], ['rainbow', 'smug', 480, 400], ['rarity', 'happy', 960, 400], ['twilight', 'happy', 1225, 400]];
    const mid = G.s.day > 1 && G.s.name && !good && !o.four;
    t.innerHTML = `<div class="title">${titleArt(cast)}<div class="logo">Good Morning,<span>${town}!</span></div><div class="menu"><button class="tag" data-a="${o.four ? 'go' : 'new'}">${mid && !G.s.town ? 'Start over' : 'Start the day'}</button>${G.s.town ? '<button class="tag" data-a="go">Go back to Sunday</button>' : mid ? `<button class="tag" data-a="go">Back to ${DAYS[G.s.day]}</button>` : ''}</div></div>`;
    Snd.play('theme', { vol: .5 }); await curtain(false); const a = await new Promise(r => { t.querySelectorAll('[data-a]').forEach(b => b.onclick = () => r(b.dataset.a)); if (G.auto) setTimeout(() => r('go'), 10); }); sfx.stamp(); sfx.chime(); await curtain(true, ''); t.innerHTML = ''; return a;
  }

  /* ============ helpers ============ */
  const LOOK = [0, [1], [1], [.84, .97], [1], [.56, .93], [.26, .88], [0, .74]];
  /* the silly thing you printed on Monday stays true all week */
  const lie = () => ['dog', 'sky', 'hat'][G.s.picks.h1 || 0], by = o => o[lie()];
  /* she is right there */
  const aj = (expr, pos, o) => enter('applejack', expr, pos, Object.assign({ p: { nohat: 1 }, cls: 'unseen', y: 236, h: 600 }, o || {}));
  const mouthing = async ms => { const a = act.applejack; if (!a) return; const m0 = a.e.querySelector('.m0'), m1 = a.e.querySelector('.m1'); let k = 0; const f = setInterval(() => { k ^= 1; if (m0) m0.style.display = k ? 'none' : ''; if (m1) m1.style.display = k ? '' : 'none'; }, 110); await wait(ms); clearInterval(f); if (m0) m0.style.display = ''; if (m1) m1.style.display = 'none'; };
  const faded = () => G.s.picks.kind2;
  async function morning(d, sub, o) { $('#stage').classList.remove('routing', 'desking'); Art.CAST.luna.name = d > 2 ? 'Princess Luna' : '???';
    o = Object.assign({ lie: lie() }, o || {}); const slept = (G.s.night || 0) < d; if (slept && d > 1) { G.s.hearts = Math.ceil((+G.s.hearts || 0) * .3); G.s.night = d; }
    G.day = d; G.s.day = d; G.save(); G.playing = true; clearActors(); layer(''); hideBox(); setTitle('Good Morning, Ponyville!');
    if (d < 6) { sfx.jingle(); await card(DAYS[d], sub, 'morning'); } else await card(DAYS[d], sub); scene(S.office(d, o)); showDesk(true); look(...LOOK[d]); await E.rebuildPins(INFO); E.pins(); tally(G.s.hearts || 0); dotFace('happy'); dotShow(d < 7); await wait(1300); await curtain(false);
  }
  async function night(t) { $('#stage').classList.remove('routing'); Snd.stop(1.2); await curtain(true, ''); clearActors(); layer(''); if (t) await lines([].concat(t)); }
  async function office(d) { $('#stage').classList.remove('routing'); clearActors(); layer(''); scene(S.office(d, { lie: lie() })); showDesk(true); look(...LOOK[d]); dotShow(true); }
  async function walk(mode, fn) { hideBox(); await curtain(true, ''); layer(''); clearActors(); scene(S.street(mode)); showDesk(false); dotShow(false); look(1, 1); Snd.play('box', { tempo: .72, vol: mode === 1 ? .4 : .2, detune: mode === 1 ? 0 : -60 }); await curtain(false); await wait(900); await fn(); hideBox(); }
  async function route(mode) { hideBox(); hush(); await curtain(true, ''); clearActors(); dotShow(true); look(1, 1); $('#dot').style.opacity = 0; Snd.play('theme', mode === 1 ? { tempo: 1.22, vol: .55, restart: 1 } : mode === 3 ? { tempo: 1.0, vol: .4, lp: 2400, detune: -30 } : { tempo: .95, vol: .4, detune: 0 }); $('#stage').classList.add('routing'); return deliver(mode, lie()); }

  /* ============ MONDAY ============ */
  async function badge(was) {
    const Lr = layer('<div class="table" style="background:rgba(23,18,26,.45)"></div>'), T = Lr.firstChild; const b = el('badge', `<header>HELLO, I MAKE THE NEWS</header>${was ? `<div class="was">${E.esc(was)}</div>` : ''}<input maxlength="12" aria-label="Your name" autocomplete="off" spellcheck="false" ${was ? 'style="margin-top:70px"' : ''}><p>write your name</p>`, T), bt = el('nbtn', '<button class="tag">Pin it on</button>', T); const i = b.querySelector('input'); i.focus(); i.oninput = () => sfx.key();
    const v = await new Promise(r => { const go = () => r(i.value.trim()); bt.firstChild.onclick = go; i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } }; if (G.auto) { i.value = 'Tester'; setTimeout(go, 5); } }); sfx.stamp(); layer(''); return v || 'Editor';
  }
  async function day1() {
    await morning(1, 'your first day'); Snd.play('theme');
    await dot('joy', 'Good morning! Good morning! You’re here!');
    await dot('happy', 'I’m Dot! You make the newspaper, and I count the hearts! Hearts are how much they SEE us. More hearts, more us!');
    await dot('happy', 'Press badge first! What’s your name?');
    G.s.name = await badge(); G.save();
    await dot('joy', '{name}! I LOVE it! I’m going to say it all day!'); await dot('happy', 'We don’t have a picture of you yet. That’s okay! We’ll fill you in as we go!');
    await enter('pinkie', 'excited', 'center', { fx: 'pop' });
    await P('pinkie', 'excited', 'HI!');
    await P('pinkie', 'excited', 'You’re new! I know you’re new because I know everypony, and I mean *EVERYPONY* in Ponyville, and I don’t know you, so you must be NEW!');
    await P('pinkie', 'joy', 'And new ponies get a party! So I threw you one! Yesterday! Which was a teensy bit early, because you weren’t here.');
    if (await choose(['You had my party without me?', 'Is there cake left?']) === 0) { await P('pinkie', 'sad', 'I know! It was so sad! I had to blow out your candles FOR you!'); await P('pinkie', 'excited', 'I wished for a new friend! And then you came! So it WORKED!'); }
    else { emote('pinkie', 'bounce'); await P('pinkie', 'joy', 'I saved you a CORNER PIECE! That’s the most frosting per bite! I did the math! Twilight did the math.'); }
    await P('pinkie', 'talk', 'I set out plates for everypony, and I had one left over! I NEVER have one left over! I’m really good at plates!');
    await P('pinkie', 'excited', 'Anyhoo! Here’s a photo for your paper! It’s me and the cake! It’s got drama! It’s got frosting! Okie dokie lokie, byeeee!'); emote('pinkie', 'hop'); await exit('pinkie');
    await wait(500); await enter('fluttershy', 'shy', 'center', { fx: 'peek' });
    await P('fluttershy', 'shy', 'um', { cls: 'tiny' });
    await choose(['Hello?', 'Is somepony down there?']);
    await emote('fluttershy', 'duck'); await wait(500); await emote('fluttershy', 'rise');
    await P('fluttershy', 'shock', 'Oh! Oh my. I’m so sorry. I can go. I’ll go.');
    await P('fluttershy', 'shy', 'I’m Fluttershy. I only wanted to say welcome. If that’s okay with you.');
    if (await choose(['That’s very okay!', 'Say it louder!']) === 0) await P('fluttershy', 'kind', 'Yay.', { cls: 'tiny' }); else { await P('fluttershy', 'worried', 'Louder? Oh. Um. All right.'); await P('fluttershy', 'joy', 'yay', { cls: 'tiny' }); }
    await P('fluttershy', 'kind', 'I brought you a carrot muffin. The bunnies helped. Well, Angel threw one at me. That’s a kind of helping.');
    await P('fluttershy', 'worried', 'He’s being so silly today. He won’t come in. He just sat down in the road and thumped.');
    await P('fluttershy', 'shy', 'I’d better go. Two of the little ones have a cough. It was lovely to meet you, {name}.'); await exit('fluttershy');
    await dot('happy', 'I like them! Okay, snoop around if you want, and then let’s make a newspaper!');
    await explore([{ n: 'mirror', x: 1440, y: 360, t: ['A mirror with a bedsheet over it. Whoever hung the sheet used nails.'] }, { n: 'hat', x: 1226, y: 214, t: ['A cowpony hat on a hook. It’s way too big for you.'] }, { n: 'cabinet', x: 394, y: 690, t: [drawer1] }, { n: 'clock', x: 1226, y: 400, t: ['The clock stopped at six. You can’t tell which six.'] }]);
    await dot('happy', 'So! What’s the big news today?'); await dot('stare', '...'); await dot('happy', 'Nothing happened?'); await dot('joy', 'That’s okay! Let’s make something up! Something SILLY!');
    await desk(1, INFO[1]);
    await dot('joy', 'It’s BEAUTIFUL! Now who’s going to deliver it?');
    await enter('rainbow', 'smug', 'center', { fx: 'crash' }); await wait(300);
    await P('rainbow', 'smug', 'Nailed it.');
    await P('rainbow', 'happy', 'Rainbow Dash! Fastest flyer in Equestria, and as of right now, your paper pony. You’re welcome.');
    if (await choose(['Is my window okay?', 'How fast is fastest?']) === 0) await P('rainbow', 'smug', 'What window?'); else { await P('rainbow', 'excited', 'Whole town, ten seconds flat.'); await P('rainbow', 'smug', 'But I’ll go slow so you can hold on.'); }
    await P('rainbow', 'happy', 'I fly, you throw! Get it on the doorstep and they go NUTS. Try not to hit anypony. Try not to hit anypony I LIKE. Let’s go!');
    const r = await route(1); r.end && r.end(); await office(1); await enter('rainbow', 'happy', 'center'); Snd.play('theme'); await curtain(false);
    await P('rainbow', 'excited', r.hit > 8 ? 'That was AWESOME! Did you see that last one? Right through the letterbox!' : 'That was awesome! You hit, like, three chimneys! On PURPOSE, right?');
    await P('rainbow', 'shock', by({ dog: 'And that rock’s a DOG? I’ve been SITTING on him!', sky: 'And, whoa. The sky IS green. I LIVE up there! How did I not notice?', hat: 'And everypony looked so good in their hats! Hey, do I look good in mine?' }));
    if (await choose(by({ dog: ['He’s a very good dog.', 'It’s a rock.'], sky: ['Isn’t it nice?', 'It’s blue.'], hat: ['You look great!', 'You’re not wearing a hat.'] })) === 0) await P('rainbow', 'happy', by({ dog: 'He IS. I’m gonna go say sorry to him.', sky: 'It’s about twenty percent greener than I’d have gone, but yeah.', hat: 'I KNEW it.' })); else { await P('rainbow', 'giggle', 'Ha! Good one!'); await P('rainbow', 'happy', by({ dog: 'A rock. You’re hilarious. He WAGGED at me.', sky: 'Blue. You’re hilarious. Look UP.', hat: 'No hat. You’re hilarious. It’s right HERE.' })); }
    sfx.whoosh(); await exit('rainbow');
    await dot('joy', 'Did you see that? DID YOU SEE THAT?'); await dot('joy', 'They see whatever we print! Anything! We just have to SAY it!'); await dot('happy', 'And if we leave something out, they don’t see it at all. Isn’t that the best thing you ever heard?');
    await walk(1, async () => {
      await N('You walk home the long way.'); await N('One house has the curtains open. Six ponies are having supper. They’ve set seven plates.');
      if (await choose(['Wave', 'Stay and watch a minute']) === 0) await N('They all wave back. The littlest one waves with a spoon.'); else await N('You watch until the plates are empty. Six of them, anyway. Then you remember you were walking home.');
    }); await night();
  }
  const paperNote = (t, o) => () => note(Object.assign({ hand: 'type', text: t }, o));
  const drawer1 = async () => { await N('The drawer’s stuck. You can just get a hoof in. There’s a recipe card.'); hideBox(); await note({ hand: 'homemade', text: 'Supper for nine\n\n9 potatoes, 3 onions, the good cheese. Bake it till it sings.\n\nSet ten. Always set ten.\n\n— G. Smith' }); };

  /* ============ TUESDAY ============ */
  async function day2() {
    await morning(2, 'day two'); Snd.play('theme');
    await dot('happy', 'Good morning, {name}! We had LOTS of hearts, and now we have ' + G.s.hearts + '! They forget a bit overnight.'); await dot('joy', 'That’s okay! That’s why it’s a DAILY paper!');
    await enter('rarity', 'happy', 'center', { fx: 'sweep' });
    await P('rarity', 'happy', 'Daaarling! There you are! Rarity, of Carousel Boutique, and may I say, those curtains are a cry for help.');
    await P('rarity', 'talk', by({ dog: 'And do mind the dog, he’s asleep right outside. Such a *quiet* breed.', sky: 'And this GREEN! It simply washes me out! I’ve had to change three times!', hat: 'You haven’t said anything about my hat! It’s from Prance! It’s so light I can’t even tell it’s on!' }));
    await P('rarity', 'excited', 'I’m here about a fashion column. I have Ideas. I have a BINDER of Ideas.');
    if (await choose(['I’d love a fashion column!', 'What’s in the binder?']) === 0) await P('rarity', 'joy', 'I KNEW you had taste! One can always tell!'); else await P('rarity', 'happy', 'Hats, mostly! A good hat is the exclamation point of an outfit. Take that one on the hook, for insta');
    await P('rarity', 'shock', 'Oh.'); await P('rarity', 'worried', 'How funny. I had the strangest feeling I was about to say a name.');
    if (await choose(['Whose name?', 'Do you know whose hat it is?']) === 0) await P('rarity', 'away', 'It’s gone. It was right on the tip of my tongue. It was sort of... orange.'); else await P('rarity', 'away', 'No idea. And yet I’m quite sure I’ve told somepony it was hideous. At least twice a week. For years.');
    await P('rarity', 'worried', 'Moving on! I’ve had the most DREADFUL morning. Fluttershy missed our spa day! She has not missed a spa day in SIX YEARS!');
    await P('rarity', 'sad', 'I sat in that mud bath *alone*. Of all the things that could happen, this is THE. WORST. POSSIBLE. THING!'); await emote('rarity', 'swoon');
    await P('rarity', 'flat', 'You really ought to have a couch there.');
    await P('rarity', 'talk', 'I went and knocked, of course, and she called out, “Oh, don’t come in, it’s catching!” Now what in Equestria could be *catching*?');
    await P('rarity', 'happy', 'I’m sure it’s nothing! Ta-ta, darling!'); await exit('rarity');
    await dot('joy', 'Ooooh. Now that’s a HEADLINE.');
    enter('applebloom', 'excited', 'center', { h: 480, y: 330, fx: 'pop' }); await wait(700);
    await P('applebloom', 'excited', 'Howdy! Are you the news pony? I’m Apple Bloom! I wanna put an ad in the paper! I got four bits and a button!');
    await aj('worried', 440); await wait(700);
    await P('applebloom', 'worried', 'It’s for my big sister. She went away Sunday and she ain’t come home.'); face('applejack', 'sad'); await mouthing(1300);
    await P('applebloom', 'sad', 'Everypony says she moved. But she didn’t take her hat, and she’d never go noplace without her hat.'); await mouthing(900);
    const c = await choose(['Is that her behind you?', 'What does she look like?'], { at: 'right' });
    if (c === 0) { act.applebloom.e.style.scale = '-1 1'; await wait(1300); act.applebloom.e.style.scale = ''; await P('applebloom', 'worried', 'Where?'); await P('applebloom', 'sad', 'There ain’t nopony there.'); face('applejack', 'cry'); await dot('happy', 'There’s nopony there, {name}!'); }
    else { await P('applebloom', 'happy', 'She’s orange, and she’s real tall, and she’s got three apples on her behind, and she always knows what to do.'); face('applejack', 'cry'); }
    await P('applebloom', 'talk', 'Put “LOST: one big sister.” And put that I ain’t mad.');
    if (await choose(['I’ll put it in today.', 'Keep your four bits.'], { at: 'right' }) === 0) await P('applebloom', 'joy', 'Thank you! You’re real nice!'); else await P('applebloom', 'joy', 'Really? Then I can buy TWO ads!');
    emote('applebloom', 'hop'); await exit('applebloom'); await wait(500);
    await explore([{ n: 'nopony', x: 560, y: 330, t: [async () => { await mouthing(1400); }, 'There’s nopony there.'] }, { n: 'mirror', x: 1440, y: 360, t: ['They’re very big nails for a bedsheet.'] }, { n: 'hat', x: 1226, y: 214, t: ['You try it on. It smells like apples. You put it back exactly where it was.'] }, { n: 'cabinet', x: 394, y: 690, t: [drawer2] }, { n: 'window', x: 780, y: 200, t: [by({ dog: 'Somepony’s taking the rock for a walk. They’ve been at it since breakfast. They’ve gone about a foot.', sky: 'Ponies keep stopping in the road to look up. “So green,” they say. It’s a very blue day.', hat: 'Two ponies are admiring each other’s hats. Neither of them is wearing a hat.' })] }]);
    await exit('applejack'); await dot('happy', 'Ooh, look, I can tell how many hearts each one will get! Isn’t that handy?');
    await desk(2, INFO[2]); const kind = G.s.picks.h2 === 0; G.s.picks.kind2 = kind ? 1 : 0;
    if (kind) { await dot('stare', 'Six.'); await dot('happy', 'That’s okay! It was a nice story. It was really... nice.'); await note({ text: 'Dear Editor,\n\nGlad to hear it!\n\nIs there anything else on?', stamp: 'TODAY' }); }
    else { await dot('joy', G.s.picks.h2 === 2 ? '214! Look at them GO!' : '188! Look at them GO!'); await note({ text: 'Dear Editor,\n\nMy foal petted one of her bunnies on Monday, and this morning she sneezed. The foal, not the bunny.\n\nIs that anything?', stamp: 'TODAY' }); await note({ text: 'Dear Editor,\n\nNow that you mention it, my throat IS a little scratchy!\n\nPlease put me on the list.', stamp: 'TODAY', r: 1.4 }); }
    await dot('happy', 'And I fixed up Apple Bloom’s little ad! It was way too long!');
    await night(); await dream2();
  }
  const drawer2 = async () => { await N('It opens a little more today. There’s a page torn out of an almanac.'); hideBox(); await note({ hand: 'type', text: 'ON THE SPARE PLATE\n\nIn the valley towns it is usual to set one more place than there are ponies. Ask why, and you’ll be told it’s for luck, or for a cousin who is running late.\n\nNopony has ever seen who sits there. In the morning the plate is clean.\n\nIt is thought to be mice.', stamp: 'VERY OLD' }); };
  async function dreamSet() { dotShow(false); scene(S.dream()); showDesk(false); look(1, 1); Snd.play('dream', { tempo: .42, vol: .75 }); await curtain(false); await wait(500); }
  const hop = async svg => { hideBox(); await curtain(true, ''); clearActors(); scene(svg); await curtain(false); await wait(600); };
  async function dream2() {
    await dreamSet(); await enter('luna', 'angry', 'right', { h: 720, y: 150, fx: 'thunder' });
    await P('luna', 'angry', 'CITIZEN!', { label: '???' }); emote('luna', 'shake');
    await P('luna', 'shock', 'Forgive us! We have been told to use the *inside* voice. Even inside of dreams.');
    await P('luna', 'neutral', 'We are Luna, Princess of the Night! We visit everypony’s dreams. It is much like delivering the newspaper, but with more flying teacups.'); Art.CAST.luna.name = 'Princess Luna';
    await P('luna', 'smug', 'Tonight thou mayest come along! It is MOST irregular! It shall be FUN!');
    const left = [['The pink door', 0], ['The door with an apple on it', 1]]; Snd.play('dream', { tempo: .42, vol: .75 });
    while (left.length) {
      const i = await choose(left.map(l => l[0])), w = left.splice(i, 1)[0][1];
      if (w === 0) { await hop(S.party()); Snd.play('theme', { tempo: .9, solo: 1, vol: .35, lp: 3000 }); await enter('pinkie', 'joy', 'center', { fx: 'pop' }); await P('pinkie', 'joy', 'Everypony’s having fun! Look! They’re ALL having fun!'); await P('pinkie', 'happy', 'If they stop I can’t find them.'); emote('pinkie', 'bounce'); await P('pinkie', 'joy', 'So I just have to keep going! Easy peasy!'); await exit('pinkie'); await say('luna', 'The guests are made of cardboard. We do not think she has noticed. We did not like to say.'); }
      else { await hop(S.supper({ empty: 1 })); Snd.play('dream', { tempo: .4, vol: .7 }); await say('luna', 'This one is a farmhouse. She will not tell us her name. She says it does not work anymore.'); hideBox(); await aj('neutral', 'center', { h: 600, y: 90, cls: '' }); await P('applejack', 'neutral', 'Howdy. Don’t mind the extra plate. That’s for company.', { label: 'somepony' });
        if (await choose(['Who are you?', 'What company?']) === 0) { await P('applejack', 'sad', 'Shoot. If you don’t know, then I guess it’s workin’.', { label: 'somepony' }); } else await P('applejack', 'kind', 'Whoever comes. That’s the whole point of it, sugarcube.', { label: 'somepony' });
        await P('applejack', 'tired', 'You mind if I just sit? I been hollerin’ since Sunday.', { label: 'somepony' }); await exit('applejack'); await say('luna', 'There is always one plate too many in this one. We have never liked to ask.'); }
      await hop(S.dream()); Snd.play('dream', { tempo: .42, vol: .75 }); await enter('luna', 'happy', 'right', { h: 720, y: 150 });
    }
    await P('luna', 'talk', 'One door more! And this one is THINE!'); await choose(['Open it']); await hop(S.nothing()); Snd.stop(1);
    await wait(1400); await say('luna', 'Hm.'); await say('luna', 'We looked behind it. We looked underneath. It is very tidy.'); hideBox(); await wait(900);
    await say('luna', 'Good night, {name}. That is a nice name. We are sure we have heard it before.'); await night();
  }

  /* ============ WEDNESDAY ============ */
  async function day3() {
    if (faded()) return day3kind();
    await morning(3, 'day three'); Snd.play('theme', { tempo: .98, lp: 6000 });
    await dot('happy', 'Good morning! It’s foggy out there! But look at your picture! You’re coming in so nice!');
    await enter('twilight', 'worried', 'center', { fx: 'teleport' });
    await P('twilight', 'worried', 'Okay! Okay okay okay. Hi! Twilight Sparkle, I run the library. I made a checklist for this conversation. Item one: say hi. Check!');
    await P('twilight', 'talk', 'Item two! Eleven ponies are sick. Scratchy throat, then cold hooves, then a feeling that somepony’s watching. *Always* in that order.');
    await P('twilight', 'excited', 'Which is FASCINATING! Because that isn’t how being sick works! That’s how *reading* works!');
    await P('twilight', 'worried', by({ dog: 'And the dog! I examined the dog! He’s GRANITE! I *know* he’s granite! And he’s such a GOOD BOY! You see? You see what I’m dealing with?', sky: 'And the sky! I measured it! I wrote down BLUE! And then I looked up, and it was green! I’ve got two columns now! They’re BOTH my handwriting!', hat: 'And my hat! I weighed it! It weighs NOTHING! And it’s so CUTE! I don’t want to take it off! You see what I’m dealing with?' }));
    await P('twilight', 'neutral', 'Item three. There are six Elements of Harmony. I wrote the book on them. Magic, Kindness, Laughter, Generosity, Loyalty.');
    await aj('worried', 420); await P('twilight', 'worried', 'That’s five. I’ve counted it forty times. I’ve got six hooks and five necklaces and NOPONY will tell me what I’m missing!'); await mouthing(1300);
    if (await choose(['She’s right behind you.', 'What do you think it is?'], { at: 'right' }) === 0) { act.twilight.e.style.scale = '-1 1'; await wait(1500); act.twilight.e.style.scale = ''; await P('twilight', 'away', 'That’s just a corner.'); await P('twilight', 'worried', 'Why did that make me want to cry?'); } else await P('twilight', 'angry', 'I don’t know. There’s just a gap. I *hate* gaps.');
    await P('twilight', 'neutral', 'Item four! I looked up the last Gazette. It was printed a hundred and four years ago. But I remember it from last WEEK. Everypony does! So I’m going up to the castle to check.');
    await P('twilight', 'happy', 'I’ll write every single day! You’ll know it’s me, because I always number my points!'); hideBox(); await note({ hand: 'homemade', text: '1.  Boil your water.\n2.  Don’t panic. (This one’s important.)\n3.  Please print that Fluttershy is fine. One sentence would do it!\n\n— Twilight Sparkle' });
    sfx.teleport(); E.sparkle(830, 480, '#d99bf0'); await exit('twilight'); await exit('applejack');
    await enter('pinkie', 'giggle', 'center', { fx: 'pop' }); sfx.laugh({ pitch: 420, n: 3, g: .2, pan: 0 });
    await P('pinkie', 'giggle', 'Ha! Hi! Ha ha! Oopsie! I’ve got the giggles! I’ve had them since breakfast! *Yesterday’s* breakfast!');
    if (await choose(['Tell me the joke!', 'Are you okay?']) === 0) await P('pinkie', 'joy', 'That’s the, ha, that’s the funny part! There isn’t one!'); else { await P('pinkie', 'joy', 'Okie, ha, dokie, ha, lokie!'); await P('pinkie', 'tired', 'I’m a teensy bit tired, actually.'); }
    await P('pinkie', 'worried', 'And my tail’s been twitchy. That means something’s gonna fall. But it won’t stop twitching, so I guess it’s something really, ha, really big.'); await exit('pinkie');
    await dot('happy', 'Somepony’s at the window!');
    await enter('fluttershy', 'worried', 400, { outside: 1, h: 430, y: 60 }); sfx.tapglass();
    await P('fluttershy', 'worried', 'Um. Hello again. I made soup. It’s for the sick ponies, if they’d like it. And if they wouldn’t, that’s okay too.');
    await P('fluttershy', 'sad', 'I’ve been to every door on the street. I think they must all be napping.');
    await P('fluttershy', 'worried', 'Rarity saw me and crossed the road. She crossed it into a bush. I hope she’s all right.');
    await P('fluttershy', 'shy', 'I was wondering. If it isn’t any trouble. Could you put in the paper that I’m fine? It doesn’t have to be big. It could go down by the weather.');
    G.s.picks.promise = await choose(['I promise.', 'I’ll try.']);
    await P('fluttershy', 'kind', 'Yay.', { cls: 'tiny' }); await P('fluttershy', 'kind', 'I’ll look for it.'); await exit('fluttershy'); await aj('sad', 1010);
    await explore([{ n: 'nopony', x: 1066, y: 330, t: [async () => { await mouthing(1100); }, 'There’s nopony there.', 'She’s crying.'] }, { n: 'window', x: 700, y: 330, t: ['There’s a bowl of soup on the sill, with a little spoon.'] }, { n: 'cabinet', x: 394, y: 690, t: [drawer3] }, { n: 'hat', x: 1226, y: 214, t: ['There’s a note tucked in the band now, in crayon. “DONT MOVE THIS PLEASE.”'] }, { n: 'mirror', x: 1440, y: 360, t: ['The bottom of the sheet is moving a little. There must be a draft.'] }]);
    await exit('applejack'); await dot('stare', 'You could do the sorry one. If you wanted. It’s only that it’s *three*.');
    await desk(3, INFO[3]); if (G.s.picks.h3 === 0) return fadeEnding(1); await afterWednesday();
  }
  async function afterWednesday() {
    await dot('happy', 'And look! I got Fluttershy in! Right by the weather! “Says she is fine!”');
    await enter('rainbow', 'worried', 'center', { fx: 'crash' }); await P('rainbow', 'worried', 'Hey. Let’s just get this one done, okay? Everypony’s being super weird.');
    const r = await route(3); r.end && r.end(); await office(3); await enter('rainbow', 'worried', 'center'); await curtain(false);
    await P('rainbow', 'worried', 'Did you see that? Nopony waved. They just sort of... *took* it.'); await P('rainbow', 'angry', 'I’m not scared. YOU’RE scared.'); await P('rainbow', 'away', 'And it was so windy. It kept sounding like somepony yelling my name.'); await exit('rainbow');
    await note({ text: G.s.picks.h3 === 1 ? 'Dear Editor,\n\nShould we be worried? You said not to be. What made you say that?' : 'Dear Editor,\n\nWHICH eleven?', stamp: 'TODAY' });
    await note({ text: 'Dear Editor,\n\nYou can hear shouting in the orchard at night, and when you go and look, there’s nopony there.\n\nA few of us are going up to the cottage later to talk about it. Bring a lamp!', stamp: 'TODAY', r: 1.2 });
    await walk(3, async () => {
      await N('There’s a bowl of soup on every doorstep. They’re all still warm. They’re all still full.'); await N('A lot of ponies are walking the other way, with lamps. Nopony says good evening.');
      if (await choose(['Where’s everypony going?', 'Go home']) === 0) await N('“Just to look,” somepony says. They’re carrying a board.'); else await N('It’s late. You go home. It isn’t any of your business. You only print it.');
    }); await night(); await dreamSet();
    await enter('luna', 'worried', 'right', { h: 720, y: 150 });
    await P('luna', 'worried', 'Citizen. We are using the inside voice on purpose.');
    await P('luna', 'neutral', 'There was a town called Hollow Shades. We went there every night. One of them had a dream about a goose. We *loved* that goose.');
    await P('luna', 'sad', 'Now nopony there dreams at all. So we went to see. They are quite well. They are very polite. They lock their doors at noon.');
    await P('luna', 'away', 'We asked what happened. Every one of them said it was next door’s fault.');
    sfx.hammer(.24); sfx.hammer(.26, .5); sfx.hammer(.22, 1); await P('luna', 'worried', 'Dost thou hear hammering?');
    const y = await choose(['No.', 'Yes.']); sfx.hammer(.35); sfx.hammer(.36, .45); sfx.hammer(.3, .9);
    await P('luna', 'sad', y ? 'It is not coming from in here.' : 'Oh. Then it is only the rest of us.'); hideBox();
    Snd.stop(.6); await curtain(true, ''); clearActors(); for (let i = 0; i < 8; i++) { sfx.hammer(.45 + i * .04); await wait(520); } await wait(900);
  }
  /* Wednesday, if you were kind on Tuesday */
  async function day3kind() {
    await morning(3, 'day three'); Snd.play('theme', { solo: 1, vol: .35, lp: 3200, tempo: .9 });
    await dot('stare', 'Good morning. We have ' + G.s.hearts + '.'); await dot('happy', 'Your picture’s gone a little bit... It’s probably the light.');
    await enter('twilight', 'worried', 'center', { fx: 'teleport' }); await P('twilight', 'talk', 'Hello? Is anypony here?'); await choose(['Hi!', 'I’m right here!']);
    await P('twilight', 'shock', 'Oh! Sorry! I didn’t see you there! I made a checklist. Item one: go to the newspaper office. Item two...'); await P('twilight', 'worried', 'I don’t remember item two. I ALWAYS remember item two. I’m going up to the castle to look it up. I’ll write! I always number my points!'); hideBox(); await note({ hand: 'homemade', text: '1.  Boil your water.\n2.  Don’t panic.\n3.  Who is this note for?\n\n— Twilight Sparkle' }); sfx.teleport(); E.sparkle(830, 480, '#d99bf0'); await exit('twilight');
    await enter('pinkie', 'excited', 'center', { fx: 'pop' }); await P('pinkie', 'excited', 'HI!'); await P('pinkie', 'worried', 'Huh. I was sure somepony was in here.'); await choose(['Pinkie! It’s me!', 'Wave both hooves']); await P('pinkie', 'happy', 'Oh well! I’ve got this corner piece, and I don’t remember who it’s for! I’ll just leave it on this desk! Byeeee, nopony!'); await exit('pinkie');
    await enter('fluttershy', 'shy', 'center', { fx: 'peek' }); await P('fluttershy', 'shy', 'um', { cls: 'tiny' }); await emote('fluttershy', 'rise'); await P('fluttershy', 'worried', 'Hello? I wanted to say thank you for the nice story. I don’t remember who wrote it. I thought maybe they’d be here.'); await P('fluttershy', 'kind', 'I’ll leave them some soup. Just in case.'); await exit('fluttershy');
    await aj('shock', 440); await wait(900); face('applejack', 'neutral');
    await explore([{ n: 'somepony', x: 560, y: 330, t: ['There’s somepony there.', 'She’s orange. She’s looking right at you. She’s the only one all day who has.'] }, { n: 'hat', x: 1226, y: 214, t: ['A cowpony hat. You think it might be hers.'] }, { n: 'cabinet', x: 394, y: 690, t: [drawer3] }, { n: 'mirror', x: 1440, y: 360, t: ['The sheet is hanging very still.'] }]);
    await exit('applejack'); await dot('stare', '{name}? I can’t count if there’s nothing to count.'); await dot('happy', 'We could just do ONE big one. One big one, and then we’ll be nice again. Okay?');
    const D = Object.assign({}, INFO[3], { heads: ['It was a lovely day in Ponyville', 'Clinic busy! No need to worry!', 'Something is going around'], est: [1, 640, 702], body: ['Nothing happened in Ponyville on Wednesday. It was a bit foggy in the morning, and then it cleared up.\nPonies had lunch.\nThat’s the whole story.', INFO[3].body[1], INFO[3].body[2]] });
    await desk(3, D); if (G.s.picks.h3 === 0) return fadeEnding(0); await dot('joy', 'There you are! There you ARE! Oh, I missed you!'); await afterWednesday();
  }
  /* you stopped being printed */
  async function fadeEnding(sorry) {
    dotFace('stare'); await dot('stare', sorry ? 'Three.' : 'One.'); await dot('happy', 'That’s okay.'); await dot('happy', 'It was a really nice story, {name}.'); Snd.stop(2); tally(0); await wait(1300); $('#dot').style.transition = 'opacity 3s'; $('#dot').style.opacity = 0; $('#tally').style.opacity = 0; await wait(3200); $('#me').style.transition = 'opacity 3s'; $('#me').style.opacity = 0; await wait(3000); $('#dot').style.transition = $('#me').style.transition = '';
    await night(sorry ? ['By suppertime nopony could remember what they’d been so worried about.', 'In the morning there wasn’t a paper. Nopony noticed. You can’t miss what isn’t there.'] : ['In the morning there wasn’t a paper. Nopony noticed.', 'You can’t miss what isn’t there.']);
    G.playing = false; scene(S.office(2)); showDesk(true); $('#pins').innerHTML = ''; dotShow(false); look(1, 1); Snd.play('box', { tempo: .55, vol: .4 }); await curtain(false); await wait(1600);
    await enter('pinkie', 'happy', 300, { fx: 'pop' }); await enter('twilight', 'neutral', 640); await enter('rainbow', 'happy', 1010); await P('twilight', 'talk', 'What IS this place? It’s so dusty!'); await P('pinkie', 'worried', 'I feel like I was going to throw somepony a party.'); await P('rainbow', 'away', 'Is that AJ’s hat?'); await wait(900); await P('twilight', 'shock', 'Applejack.'); await P('twilight', 'cry', 'APPLEJACK! That’s SIX! That’s *six!*'); sfx.knock(2, .4);
    await enter('applejack', 'shock', 1290, { p: { nohat: 1 }, y: 206, h: 640 }); await P('applejack', 'shock', 'Y’all can SEE me?'); emote('pinkie', 'bounce'); emote('rainbow', 'hop'); await P('rainbow', 'cry', 'Where have you BEEN?'); await P('applejack', 'cry', 'I was standin’ right HERE!'); await wait(700); await say('pinkie', 'GROUP HUG!'); hideBox(); sfx.thud(); await wait(1500); await curtain(true, ''); clearActors(); await lines(['They all went out together. They were very loud. It got quiet after.', 'It was nearly six.']);
    await curtain(false); await wait(900); S.office.nohat = true; scene(S.office(2)); await enter('applejack', 'neutral', 'center'); await wait(700); await P('applejack', 'neutral', 'Well.'); await P('applejack', 'kind', 'I can’t see you no more. There ain’t any of you left to see. But I know what it’s like, standin’ in a room and nopony says hey.'); await P('applejack', 'kind', 'So. Hey.');
    await P('applejack', 'talk', 'Granny always set one more than we needed. I’m gonna set it here from now on. You don’t gotta say thank you.'); await exit('applejack'); hideBox(); const p = el('plate', '<svg viewBox="0 0 480 220"><ellipse cx="240" cy="150" rx="210" ry="46" fill="#fff" stroke="#2b1a30" stroke-width="7"/><path d="M120 90C126 170 354 170 360 90Z" fill="#f7efdc" stroke="#2b1a30" stroke-width="7"/><ellipse cx="240" cy="90" rx="121" ry="26" fill="#e08b3c" stroke="#2b1a30" stroke-width="7"/><path d="M200 50q-14 -18 0 -34M244 46q-14 -18 0 -34M288 50q-14 -18 0 -34" fill="none" stroke="#fffdf6" stroke-width="7" stroke-linecap="round"/></svg>', $('#stage')); p.style.zIndex = 3; p.style.position = 'absolute'; p.style.inset = '540px auto auto 560px'; sfx.tap(); await wait(3200); await choose(['Eat'], { at: 'low' }); await wait(400); p.remove(); sfx.chime(); await wait(1600);
    S.office.nohat = false; G.s.ending = 'mice'; G.s.day = 2; G.s.picks.kind2 = 0; G.save(); return end('It is thought to be mice.', 'You were kind, and nopony remembers it. The plate is always clean by morning.', 2);
  }
  const drawer3 = async () => { await N('Halfway open now. At the back there’s a newspaper so old it’s gone soft.'); hideBox(); await note({ hand: 'type', text: 'THE PONYVILLE GAZETTE\nFirst Issue Ever! One Bit!\n\nWHO IS EATING AT YOUR TABLE?\n\nThis paper has learned that plates are being set each night for NOPONY. Who comes in to eat? What does it look like? And why has it never once said thank you?\n\nThis paper advises everypony to lock up their supper.', stamp: 'No. 1' }); await N('The second issue is twice as thick.'); };

  /* ============ THURSDAY ============ */
  async function day4() {
    await morning(4, 'day four'); Snd.play('theme', { tempo: 1.05 });
    await dot('joy', 'Good morning! What a beautiful day! And it’s so QUIET!');
    await N('Some foals are skipping rope under the window.'); hideBox(); const v = el('verse', '', $('#hud').parentElement); v.style.zIndex = 4; for (const l of ['Nine for supper, set for ten,\nleave the door and count again.', 'If it’s hungry, if it’s shy,\nfeed it soup or feed it pie.', 'If you don’t, then lock it well,\nor it’ll eat the things you tell.']) { await typeInto(v, l, [1.7], 40); await wait(700); await click(); } v.remove();
    await enter('rainbow', 'tired', 'center'); await P('rainbow', 'tired', 'Hey.'); aj('angry', 410);
    await P('rainbow', 'talk', 'So, uh. I got you a photo. It’s a good one. It’s got, like. Nails.');
    await P('rainbow', 'excited', 'Everypony pitched in! It was this whole team thing! Somepony brought cider! It was...'); await P('rainbow', 'away', 'Write that everypony pitched in.');
    if (await choose(['What did you do?', 'Where’s Fluttershy?'], { at: 'right' }) === 0) await P('rainbow', 'away', 'We made it safe. Like it said. In the paper.'); else { await P('rainbow', 'happy', 'Home! She’s home. She’s super safe.'); await P('rainbow', 'away', 'She can’t get out. So.'); }
    face('applejack', 'cry'); await mouthing(1200); await P('rainbow', 'sad', 'She kept saying thank you. We’re out there hammering, and she’s all, “Oh, you didn’t have to do that.” Like it was a *present*.'); await P('rainbow', 'worried', 'And the boards kept falling off. Like, all by themselves. We had to do the door three times.');
    await P('rainbow', 'tired', 'Just don’t use the left side of the photo, okay? My, um. My mane looks dumb.'); await exit('rainbow'); await wait(600); await N(by({ dog: 'Somepony has tied the rock to a post outside the cottage, to guard it.', sky: 'Outside, somepony says what a lovely green evening it’s going to be.', hat: 'Rainbow Dash took her hat off to say goodbye. There was nothing in her hoof.' })); await exit('applejack');
    await desk(4, Object.assign({}, INFO[4], { after: closer }));
    await dot('joy', 'NINE THOUSAND! {name}! NINE THOUSAND!'); await dot('happy', 'We did so good today.'); await dot('happy', 'Didn’t we?');
    await curtain(true, ''); await wait(900); G.s.day = 5; G.save(); look(1); scene(''); showDesk(false); await title({ four: 1 });
  }
  /* the crop tool, one more time */
  const PLANKS = [[548, 4], [-34, -3], [404, -4], [188, 3]];
  const planked = (n, ex) => { const s = S.closeup(ex), b = PLANKS.slice(0, n).map(p => `<g transform="rotate(${p[1]} 600 ${p[0] + 110})"><rect x="-60" y="${p[0]}" width="1320" height="232" fill="#a87443" stroke="#2b1a30" stroke-width="9"/><path d="M-60 ${p[0] + 60}H1260M-60 ${p[0] + 120}H1260M-60 ${p[0] + 180}H1260" stroke="#5e3f25" stroke-width="4"/><circle cx="70" cy="${p[0] + 116}" r="15" fill="#4d4a55" stroke="#2b1a30" stroke-width="5"/><circle cx="1130" cy="${p[0] + 116}" r="15" fill="#4d4a55" stroke="#2b1a30" stroke-width="5"/></g>`).join(''); return s.slice(0, s.lastIndexOf('</svg>')) + b + '</svg>'; };
  async function closer(T, crop, cv, base) {
    const neg = T.querySelector('.neg'), C = el('close', '', neg), g = () => C.querySelector('.cu'); let n = 0, ex = 'worried'; const bub = $('#bubble'), tell = (m, t) => { dotFace(m); bub.classList.add('on'); bub.textContent = t; sfx.blip(1, 'dot'); };
    const draw = () => { const o = C.querySelector('svg'); const t = document.createElement('div'); t.innerHTML = S.closeup(ex); if (o) o.replaceWith(t.firstChild); else C.prepend(t.firstChild); }; draw(); C.animate([{ clipPath: 'inset(40% 28% 34% 52%)', scale: .4 }, { clipPath: 'inset(0)', scale: 1 }], { duration: 700, easing: 'cubic-bezier(.3,0,.2,1)' });
    const glass = el('glass', '', C), btn = el('crop-btns', '<span></span><button class="tag go">Crop it!</button>', T).querySelector('.go'); btn.style.visibility = 'hidden'; const mood = e => { ex = e; draw(); }; const paper = async () => page(cv, Object.assign({}, base, { img: await svgImg(planked(n, ex)), crop: [0, 0, 1200, 735] }), 1); await paper();
    const speak = async (e, t) => { mood(e); await typeInto(glass, t, [1.3], 34); };
    tell('happy', 'Oh! She moved! It’s blurry!'); await wait(1700); await speak('shock', 'Oh!'); await wait(700); sfx.tapglass(); await speak('kind', 'Hello!'); await wait(1100); await speak('shy', 'Is it out yet?|| My bit? By the weather?'); await wait(700); tell('happy', 'We need it closer! Crop it!');
    const idle = [['kind', 'You can stay, if you’d like.'], ['kind', 'It’s nice to have somepony to talk to.'], ['worried', 'Are you warm enough out there?'], ['shy', 'I don’t mind if you just stand there.']]; const says = [['shock', 'Oh! Was the window broken? That’s so nice of you.'], ['kind', 'It’s getting a little bit dark.|| That’s okay. I don’t mind the dark.'], ['worried', 'Um.|| {name}?'], ['worried', '']];
    for (let i = 0; i < 4; i++) {
      btn.style.visibility = ''; let k = i, tm = setTimeout(async function f() { if (!G.auto && btn.style.visibility === '') { await speak(...idle[k % 4]); k += 1; tm = setTimeout(f, 9000); } }, 9000); await new Promise(r => { btn.onclick = r; if (G.auto) setTimeout(r, 5); }); clearTimeout(tm); btn.style.visibility = 'hidden'; hush();
      const p = PLANKS[i], b = el('plank', '', C); b.style.cssText = `top:${p[0] / 735 * 522}px;rotate:${p[1]}deg`; b.animate([{ translate: '0 -620px' }, { translate: '0 0' }], { duration: 170, easing: 'ease-in' }); sfx.hammer(.8, .15); sfx.hammer(.9, .5); sfx.hammer(1, .85); $('#stage').animate([{ translate: '0 0' }, { translate: '0 9px' }, { translate: '0 0' }], { duration: 120, delay: 160 }); n++; glass.textContent = ''; await wait(1000); await paper();
      const st = el('stampw', 'Great crop!', T); sfx.stamp(); sfx.chime(); if (i === 3) E.confetti(T, 60); await wait(1150); st.remove(); if (i < 3) { glass.style.top = '20px'; await speak(says[i][0], says[i][1].replace('{name}', E.esc(G.s.name || 'Editor'))); await wait(600); tell('happy', ['Closer!', 'Almost!', 'One more!'][i]); }
    }
    Snd.stop(.4); await wait(2200); sfx.tapglass(); await wait(1500); glass.style.cssText = 'z-index:9;top:216px;font-size:40px;color:#f6e6c8;background:none;border:0'; await typeInto(glass, 'thank you for coming by', [1.3], 60); await wait(2300); Snd.play('theme', { tempo: 1.05 });
    return { img: await svgImg(planked(4, 'worried')), crop: [0, 0, 1200, 735] };
  }

  /* ============ FRIDAY ============ */
  async function day5() {
    await morning(5, 'day five', { drawer: 40 }); sfx.farKnocks(true); Snd.play('theme', { tempo: .86, detune: -40, drop: .2, lp: 2600, wobble: 8 });
    const t = new Date(), hh = t.getHours(), tm = `${hh % 12 || 12}:${String(t.getMinutes()).padStart(2, '0')}`;
    await dot('happy', `Good morning! It’s ${tm}! ${hh < 6 || hh > 21 ? 'You’re up so late with us!' : 'You came back!'}`); await dot('joy', 'Look! You got a letter from Twilight!');
    hideBox(); await note({ hand: 'gochi', text: 'Dear {name},\n\nThe castle is lovely and everypony is calm. There’s no need to print anything about me. I’ve decided to stay here for a while.\n\nYour paper is so good. Please don’t stop.\n\nYour friend,\nTwilight Sparkle', stamp: 'EXPRESS' });
    await enter('pinkie', 'laugh', 'center', { fx: 'pop' }); sfx.laugh({ pitch: 400, n: 9, g: .3, pan: 0 });
    await P('pinkie', 'laugh', 'Ha ha ha! Hi! Ha ha ha ha! Knock knock! Ha ha! Who’s there! Ha ha ha, I don’t KNOW! Ha ha ha!', { still: 1 }); sfx.laugh({ pitch: 380, n: 10, g: .3, pan: 0 });
    await P('pinkie', 'laugh', 'It’s not, ha ha, it isn’t even, ha ha ha ha, *please*, ha ha ha', { still: 1 });
    await choose(['Get help', 'Write it down'], { swap: ['Write it down'] }); sfx.key(); sfx.laugh({ pitch: 360, n: 12, g: .3, pan: 0, slow: .02 });
    await P('pinkie', 'laugh', 'ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha ha', { still: 1, speed: 12 });
    Snd.stop(.05); await P('pinkie', 'stare', 'Oh.', { still: 1 }); await P('pinkie', 'happy', 'All better!', { still: 1 }); sfx.crowd(4, .05); await wait(900); await P('pinkie', 'worried', 'Listen.|| Somepony else has it now.', { still: 1 }); sfx.crowd(10, .07); await exit('pinkie');
    await enter('applebloom', 'worried', 'center', { h: 480, y: 330 }); await P('applebloom', 'worried', 'I came about my ad. It says WANTED. I didn’t say wanted. I said LOST.'); await aj('sad', 440); await P('applebloom', 'sad', 'They all went lookin’ for her in the orchard last night. With a rope. They said she weren’t there. They said there was just a lot of shoutin’.'); await mouthing(1100);
    if (await choose(['That must be a mistake.', 'I’m so sorry.'], { at: 'right' }) === 0) await P('applebloom', 'happy', 'That’s what I told ’em! I said, the news pony’s NICE!'); else await P('applebloom', 'kind', 'It’s okay. I know you didn’t mean it.');
    await exit('applebloom'); face('applejack', 'tired');
    await explore([{ n: 'nopony', x: 560, y: 330, t: ['There’s nopony there.', 'She’s lost her voice. She’s still trying.'] }, { n: 'window', x: 780, y: 330, t: ['Everypony’s down in the square. You can hear them from here.'] }, { n: 'cabinet', x: 394, y: 690, t: [drawer5] }, { n: 'hat', x: 1226, y: 214, t: ['There are four bits and a button in it.'] }, { n: 'mirror', x: 1440, y: 360, t: ['One of the nails has worked its way halfway out. You push it back in.'] }], 'Take the camera');
    clearActors(); await curtain(true, ''); await square(); await curtain(false);
    await desk(5, INFO[5]); await enter('rainbow', 'tired', 'center'); await P('rainbow', 'tired', 'Let’s go.');
    const r = await route(5); await lastDoor(r); await office(5); await night(); await peephole();
  }
  const drawer5 = async () => { await N('A letter, folded up very small. It isn’t addressed to you. It isn’t addressed to anypony.'); hideBox(); await note({ hand: 'type', text: 'HOLLOW SHADES CLINIC\n\n41 patients. Throat, then hooves, then the watched feeling. No cause found. On Friday they laughed until they fell over.\n\nBy Monday, all well! Nopony’s been in since. Nopony’s been in for ANYTHING. I took cough drops round and they talked to me through the letterbox.\n\nThat new editor was such a help. Does anypony remember what they looked like?', stamp: 'LAST SPRING' }); };
  async function lastDoor(r) {
    if (!r.end) return; await say('rainbow', 'Not that one.'); await say('rainbow', 'She’s, um. She can’t open it anyway.'); await say('rainbow', 'Is that board coming loose *again*?'); hideBox();
    if (await choose(['Throw it', 'Keep the paper']) === 0) { await r.throwAt(790, 610); await wait(1300); sfx.tapglass(); await wait(900); await say('fluttershy', 'oh! thank you', { label: ' ', cls: 'tiny', speed: 60 }); await say('rainbow', 'I didn’t hear anything.'); } else { await wait(900); sfx.tapglass(); await wait(1400); await say('rainbow', 'Can we go? I want to go.'); }
    hideBox(); await curtain(true, ''); r.end();
  }

  async function square() {
    hideBox(); dotShow(false); clearActors(); const Lr = layer('<div class="view2" style="position:absolute;inset:0;overflow:hidden;cursor:none"></div>'), V = Lr.firstChild; look(.75, 1);
    V.innerHTML = `<div class="room" style="position:absolute;inset:-60px">${S.square()}</div>`; const C = el('crowd track', '', V); const ps = [];
    const rows = [[330, 210, 9, 0], [420, 270, 8, 60], [540, 380, 7, -20], [700, 520, 5, 40]]; let id = 0; rows.forEach(([y, h, n, off], r) => { for (let i = 0; i < n; i++) { const who = r === 2 && i === 3 ? 'pinkie' : r === 1 && i === 2 ? 'rarity' : r === 1 && i === 5 ? 'rainbow' : r === 2 && i === 1 ? 'applejack' : 't' + (id++ % 30), w = h * .97, x = off + (i + .5) * (1640 / n) - w * .5, fl = i > n / 2 || (id % 5 === 0); const e = el('', Art.pony(who, { expr: who === 'applejack' ? 'sad' : 'laugh', nomark: 1, lite: 1, nohat: 1 }), C); e.style.cssText = `left:${x}px;top:${y - h * .5}px;width:${w}px;height:${h}px;${fl ? 'scale:-1 1' : ''}`; if (fl) e.dataset.flip = 1; ps.push({ e, who }); } });
    const all = ex => ps.forEach(p => p.e.innerHTML = Art.pony(p.who, { expr: p.who === 'applejack' ? 'worried' : ex, nomark: 1, lite: 1, nohat: 1 })); ps.forEach((p, i) => p.who !== 'applejack' && p.e.animate([{ translate: '0 0' }, { translate: '0 -9px' }], { duration: 150 + (i * 37) % 90, iterations: Infinity, direction: 'alternate' }));
    const lens = el('lens', '', V), cr = el('cross', '', V), cnt = el('hint', 'click to take a picture     0 / 3', V); const mv = () => { const m = G.mouse; lens.style.setProperty('--mx', m.x + 'px'); lens.style.setProperty('--my', m.y + 'px'); cr.style.transform = `translate(${m.x - 240}px,${m.y - 240}px)`; }; mv(); V.onpointermove = mv;
    const laughing = setInterval(() => sfx.crowd(7, .07), 1200); sfx.crowd(14, .07); await curtain(false);
    for (let s = 1; s <= 3; s++) { await click(); sfx.flash(); if (!G.calm) { const f = el('', '', V); f.style.cssText = 'position:absolute;inset:0;background:#fff'; f.animate([{ opacity: .8 }, { opacity: 0 }], 420); setTimeout(() => f.remove(), 420); } C.style.transform = `scale(${1 + s * .13}) translateY(${s * 6}px)`; cnt.textContent = `click to take a picture     ${s} / 3`; if (s < 3) await wait(700); }
    clearInterval(laughing); ps.forEach(p => p.e.getAnimations().forEach(a => a.cancel())); all('stare'); cnt.textContent = ''; await wait(2600);
    lens.style.transition = 'opacity 1.4s'; lens.style.opacity = 0; cr.style.opacity = 0; V.style.cursor = 'default'; await wait(2300);
    const sq = t => say('crowd', t, { label: 'everypony', speed: 42 }); await sq('One of us isn’t laughing.');
    hideBox(); await choose(['Laugh']); sfx.laugh({ pitch: 210, n: 3, g: .3, pan: 0, wrong: 1 }); await wait(1100); await sq('Oh, come on! You can do better than that!'); hideBox(); await choose(['Laugh']); sfx.laugh({ pitch: 230, n: 6, g: .4, pan: 0, wrong: 1 }); await wait(1500);
    await sq('Like you mean it!'); hideBox(); await choose(['Laugh']); for (let i = 0; i < 3; i++) sfx.laugh({ pitch: 250 + i * 60, n: 12, g: .4, pan: 0, delay: i * .2 }); await wait(1700); all('joy'); await sq('There you go!'); hideBox(); all('laugh'); sfx.crowd(26, .1); await wait(1500); await curtain(true, ''); layer(''); showDesk(true); look(...LOOK[5]); dotShow(true); dotFace('happy'); tally(G.s.hearts || 0); Snd.play('theme', { tempo: .8, detune: -70, drop: .25, lp: 2200, wobble: 10 });
  }

  async function peephole() {
    layer('<div class="door"></div>'); const Dd = $('#layer').firstChild, hole = document.createElement('button'); hole.className = 'hole'; hole.setAttribute('aria-label', 'look through the peephole'); Dd.appendChild(hole); dotShow(true); look(.6, 1); Snd.play('drone', { tempo: .5, vol: .16 }); await curtain(false);
    const peek = () => new Promise(r => { hole.onclick = () => r(); if (G.auto) setTimeout(r, 4); }); const views = [
      () => `<div>${S.corridor()}</div><div style="left:42%;top:45.5%;width:17%;height:17.5%">${Art.pony('pinkie', { expr: 'happy' })}</div>`,
      () => `<div>${S.corridor()}</div><div class="track" style="left:4%;top:9%;width:92%;height:92%">${S.peep()}</div>`,
      () => `<div class="track" style="left:-37%;top:-91%;width:270%;height:270%">${S.peep()}</div>`,
      () => `<div>${S.corridor()}</div>`];
    const see = async (i, fn, ms) => { const v = el('view', views[i](), $('#layer').firstChild); hole.style.visibility = 'hidden'; if (fn) await fn(); else { await wait(ms || 2600); if (!G.auto) await click(); } hideBox(); v.remove(); hole.style.visibility = ''; };
    sfx.knock(3, .9); await dot('happy', 'It’s so late! Who could that be?', { auto: 1500 }); await peek(); await see(0, null, 1800);
    await wait(1100); sfx.knock(3, 1); await wait(500); await peek(); await see(1, async () => { await say('pinkie', 'Knock knock!', { still: 1 }); hideBox(); await choose(['Who’s there?']); await say('pinkie', 'That’s what I was going to ask YOU, silly!', { still: 1 }); });
    await wait(900); sfx.knock(5, 1); await wait(300); await peek(); await see(2, () => say('pinkie', 'I’m looking right in and I can’t see anypony.', { still: 1 }));
    await wait(3000); await peek(); Snd.stop(.4); await see(3, null, 3000); await wait(1500);
    layer(''); scene(S.office(5)); showDesk(true); look(.2, .36); hush(); await wait(1700); sfx.knock(3, 1, .8); const sh = document.querySelector('path.sheet'); if (sh) sh.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-12px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], 500); await wait(1700);
    await dot('happy', 'That one wasn’t the door.'); await dot('happy', 'Let’s go to bed!'); await curtain(true, ''); await wait(700);
  }

  /* ============ SATURDAY ============ */
  async function day6() {
    await morning(6, '', { drawer: 60 }); sfx.farKnocks(true); Snd.play('theme', { solo: 1, tempo: .6, detune: -90, drop: .3, lp: 1500, vol: .4 });
    await dot('happy', 'Good morning, {name}! Let’s not do the mirror today, okay? We’ve got so much to do!');
    await enter('rarity', 'ruined', 'center'); await P('rarity', 'ruined', 'Don’t get up, darling. I look a *fright*. I haven’t slept since... what day is it? No. Don’t tell me.');
    await P('rarity', 'ruinedflat', 'You’ll want a quote. “I always had my doubts about Fluttershy.” There. Rarity, Carousel Boutique. Do print the address, business has been dreadful.');
    if (await choose(['Did you have doubts?', 'She’s your best friend.']) === 0) await P('rarity', 'ruinedflat', 'I held the *nails*, darling. I don’t think it matters what I had.'); else await P('rarity', 'ruinedflat', 'Yes. That’s why it’s such a good quote.');
    await P('rarity', 'ruined', 'If I’m in the paper *saying* it, then it isn’t about me. You do see.');
    await P('rarity', 'ruinedaway', 'I was going to make you a scarf. To say welcome! I sat down to choose the thread, and it’s the strangest thing. I couldn’t think what color you are.', { still: 1 });
    await P('rarity', 'ruinedflat', 'I’m looking right at you, and I couldn’t tell you.'); await exit('rarity');
    await dot('joy', 'Mail time! Print the good ones!'); await mail(); await archive();
    await desk(6, Object.assign({}, INFO[6], { typed: typeHead }));
    await aj('neutral', 'right', { cls: '' }); await P('applejack', 'neutral', '“Somepony please come and look at me.”'); await P('applejack', 'kind', 'Well. That ain’t what I asked for. But I reckon it’s the first true thing this paper ever printed.'); await exit('applejack'); await dot('pout', 'Zero hearts.'); await dot('pout', 'That’s okay! That’s okay. Everypony has an off day. Tomorrow we’ll do a really good one.');
    await night(); await mirror();
  }
  async function mail() {
    const M = [{ hand: 'type', text: 'Dear Editor,\n\nOld Fetlock at number nine doesn’t laugh right.\n\nSigned, Cherry Pip, number eight' }, { hand: 'type', text: 'Dear Editor,\n\nCherry Pip is telling stories about me. Ask her where SHE was on Tuesday!\n\nSigned, Old Fetlock' }, { hand: 'homemade', text: 'My husband has started to hum. In thirty years he’s never hummed. I love him very much.\n\nPlease print this.' }, { hand: 'type', text: 'Dear Editor,\n\nI’d like to report myself, just to be safe.\n\nMarigold, from the flower stall' }, { hand: 'type', text: by({ dog: 'Dear Editor,\n\nIt’s about the dog. He won’t eat. I don’t think he’s EVER eaten. He just sits there, looking at the house.\n\nShould somepony do something about the dog?', sky: 'Dear Editor,\n\nI told my wife the sky looked blue to me, and she’s locked me in the shed. Fair enough!\n\nHow long does it last?', hat: 'Dear Editor,\n\nI saw a mare today with no hat on. She said nopony has one. She was very upset. We’ve put her somewhere quiet.\n\nWhat a lovely hat you have, by the way.' }) }, { hand: 'foal', text: 'my mom says to rite that my teacher is one. i dont want to. she is nice\n\nPip, age 6' }];
    let bin = 0; for (let i = 0; i < M.length; i++) { const r = await note(Object.assign({ buttons: ['Bin it', 'Print it'], r: (i * 1.7) % 3 - 1.4, stamp: 'SATURDAY' }, M[i])); if (r === 1) { sfx.stamp(); await dot('joy', i === 5 ? 'Aww, look at the handwriting!' : ['Ooh, good one!', 'Thank you, reader!', 'So romantic!', 'So responsible!', 'Poor thing!'][i % 5], { auto: 800 }); } else { sfx.paper(); await dot('happy', ['Oops! I already put that one in!', 'That one’s in too!', 'They’re all in! I like to get up early!', 'I got it back out of the bin for you!', 'It was so cute, I had to!'][i === 5 ? 4 : Math.min(3, bin)], { auto: 1100 }); bin++; } }
    Snd.stop(.5); await N('There’s one more, at the bottom. The postmark’s from before you got here. It’s already been opened.');
    hideBox(); layer('<div class="table" style="background:rgba(23,18,26,.72)"></div>');
    await note({ hand: 'type', into: $('#layer').firstChild, text: 'Howdy, sugarcube.\n\nI seen you get off the train. I seen you standing in the road that night, looking in folks’ windows at supper. I don’t think anypony else did. I don’t think there was much to see.\n\nYou don’t gotta do it with the newspaper. Granny always had us set one more plate than we needed, and I never knew why till I saw your face. There’s a plate. There’s always been a plate. All you gotta do is knock.\n\nSupper’s at six.\n\nApplejack', stamp: 'LAST FRIDAY', over: 'NO ROOM', r: 1 });
    await N('Somepony’s written “no room” on it. It’s your handwriting.'); await dot('pout', 'We were really busy that day.');
  }
  const EDS = [{ nm: 'Penny', cast: { coat: '#e8c9a8', mane: ['#c4574a', '#9a3f38', '#e08a78'] } }, { nm: 'Wick', cast: { coat: '#c9d6ea', mane: ['#4a5a9a', '#36437a', '#8494cc'] } }, { nm: 'Barley', cast: { coat: '#d8e6c0', mane: ['#d8a83c', '#b4862a', '#f0d080'] } }];
  const edImg = (cast, nm) => svgImg(S.wrap(1200, 750, k => S.R(-40, -40, 1280, 830, '#e8d9b0', 0) + S.D('M-20 560H1220V800H-20Z', '#86552f', 6) + S.D('M700 60H1120V420H700Z', '#bfe3e8', 9) + S.put('editor', { expr: 'happy', cast, badge: nm }, 170, 60, 720), { size: 1, font: 1, rough: 6 }));
  async function archive() {
    hideBox(); sfx.pull(); await wait(500); sfx.stamp(); await N('Behind you, the drawer rolls the rest of the way open.'); hideBox();
    const nm = G.s.name || 'Editor', mk = (mast, sub, i, x) => ({ mast, sub, head: 'New editor arrives!', cast: EDS[i].cast, nm: EDS[i].nm, cap: `${EDS[i].nm}, the new editor!`, body: `A new editor has arrived in town and was welcomed with ${x}!\nEverypony who has met them says they are friendly, punctual, and sort of hard to describe.\nAsked what the paper will be like from now on, the editor said it would print good news only.` });
    const A = [mk('The Dodge Junction Dispatch', 'Good Morning, Dodge Junction!', 0, 'cherries'), mk('The Hollow Shades Herald', 'Good Morning, Hollow Shades!', 1, 'candles'), mk('The Tall Tale Telegraph', 'Good Morning, Tall Tale!', 2, 'fresh bread'),
      { mast: 'The Ponyville Gazette', sub: 'Good Morning, Ponyville!', head: 'Applejack moves away!', own: 1, cap: 'An empty apple cart.', weather: 'Clear. You can see right down the road.', body: 'Applejack has moved away from Ponyville, this paper can confirm! She was happy to go, and everypony wishes her well.\nShe isn’t at the farm. She isn’t at the market. She isn’t standing right there.\nIf you think you hear her, that’s the wind. If you find a sixth plate, it’s only extra. If you catch yourself about to say a name, just wait. It’ll pass.\nA new editor will arrive tomorrow. You’ll like them! They’re friendly, punctual, and hard to describe.' }];
    for (const a of A) { layer('<div class="table"></div>'); const T = $('#layer').firstChild, b = el('big', '<canvas></canvas>', T); b.classList.add('noanim'); b.animate([{ transform: 'translateY(900px) rotate(14deg)' }, { transform: `rotate(${(A.indexOf(a) * 1.3 - 1.6).toFixed(1)}deg)` }], { duration: 480, easing: 'cubic-bezier(.2,1.1,.4,1)', fill: 'forwards' }); sfx.paper(); page(b.firstChild, { mast: a.mast, sub: a.sub, date: a.own ? 'Sunday' : 'Monday', no: a.own ? 'No. 0' : 'No. 1', head: a.head, font: a.font, img: a.own ? await photoImg(1) : await edImg(a.cast, a.nm), crop: a.own ? [890, 160, 290, 172] : [240, 60, 860, 516], cap: a.cap, body: a.body, weather: a.weather }); await wait(700); await click(); }
    layer(''); await dot('happy', 'Oh, I loved Tall Tale. They had such good bread.'); await dot('happy', 'Not that we ever had any.');
    await N('You put down the paper. You look up.'); hideBox(); await aj('tired', 'center', { cls: '' }); await wait(1500); await N('Applejack.'); face('applejack', 'shock'); await wait(700);
    await P('applejack', 'shock', 'You’re lookin’ at me.'); await P('applejack', 'shock', 'You’re lookin’ right AT me!'); await choose(['I can see you.']); await P('applejack', 'cry', 'Well, it’s about TIME!');
    await P('applejack', 'angry', 'I been hollerin’ since SUNDAY! You got any idea how hard it is to get a pony’s attention when the newspaper says you ain’t there? I threw a BUCKET at Rainbow Dash! She said, “Huh! Windy!”');
    await P('applejack', 'sad', 'My own sister set a plate down right in front of me and said, “That one’s for nopony.”');
    if (await choose(['Why can you see me?', 'I’m so sorry.']) === 0) await P('applejack', 'flat', 'I don’t read the paper, sugarcube. Never have. So I just see what’s there.'); else { await P('applejack', 'flat', 'I know you are. You’re real nice. I ain’t never met anypony so nice.'); await P('applejack', 'sad', 'I don’t read the paper, see. So I just see what’s there.'); }
    await P('applejack', 'worried', 'You ever looked under that sheet?'); await dot('pout', 'We don’t do the mirror!'); await P('applejack', 'neutral', 'It’s your paper. You could print that I’m here. It’d only take a line.'); await exit('applejack'); await dot('stare', 'If she’s back, they’ll listen to HER.');
  }
  async function typeHead(T, draw) {
    const want = 'SOMEPONY PLEASE COME AND LOOK AT ME'; const h2 = T.querySelector('h2'); h2.textContent = 'Print that Applejack is here'; task('Type on your keyboard'); h2.style.cssText = 'left:70px;top:196px'; const t = el('typer', '<span class="ph">type a headline</span><i></i>', T); let i = 0; const bub = $('#bubble'); dotFace('joy'); bub.classList.add('on'); bub.textContent = 'Fine! Go on, then! Type it!';
    await new Promise(res => { const step = () => { if (i >= want.length) return; i++; if (want[i] === ' ') i++; sfx.key(); t.innerHTML = want.slice(0, i) + '<i></i>'; draw(want.slice(0, i)); if (i === 9) { dotFace('stare'); bub.textContent = 'That’s not what you typed.'; } if (i >= want.length) { removeEventListener('keydown', kd); t.onclick = null; setTimeout(res, G.auto ? 5 : 1400); } }; const kd = e => { if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); step(); } }; addEventListener('keydown', kd); t.onclick = step; if (G.auto) { const f = () => { if (i < want.length) { step(); setTimeout(f, 1); } }; f(); } });
    dotFace('stare'); bub.textContent = 'I didn’t do that. Did you do that?'; await wait(2300); t.remove(); hush(); return want;
  }

  /* ============ the mirror ============ */
  const DRAPE = () => S.wrap(740, 930, k => S.D('M24 60C60 -20 680 -20 716 60C740 340 710 640 738 890C690 860 650 920 600 880C550 926 500 860 440 900C390 860 330 930 280 884C220 920 170 860 110 900C80 870 40 900 4 880C34 620 4 320 24 60Z', '#f7efdc', 8) + S.D('M110 30C90 300 130 600 96 890M260 20C240 300 280 620 250 890M420 20C440 340 400 600 440 890M580 30C560 320 610 600 580 880M340 60C350 260 330 400 346 600M500 80C490 240 512 360 500 480', 0, 5) + S.D('M24 60C4 320 34 620 4 880C40 900 80 870 100 880C130 600 90 300 110 30Z', `url(#d1_${k})`, 0) + S.D('M580 30C560 320 610 600 580 880C640 900 690 860 738 890C710 640 740 340 716 60Z', `url(#d1_${k})`, 0));
  async function mirror() {
    look(1, 1); dotShow(true); dotFace('happy'); tally(G.s.hearts || 0); const nm = G.s.name || 'Editor';
    layer(`<div class="mroom"><div class="mframe"><div class="bgm"></div><div class="refl"><div class="lay bl">${Art.blank()}</div><div class="lay col">${Art.pony('editor', { expr: 'happy', badge: E.esc([...nm].reverse().join('')) })}</div></div><div class="hdot">${Art.dot('happy')}</div><div class="mname"></div><div class="shine"></div></div><div class="drape">${DRAPE()}</div></div>`);
    const R = $('.mroom'), dr = R.querySelector('.drape'), rf = R.querySelector('.refl'), co = R.querySelector('.col'), mn = R.querySelector('.mname'), hd = R.querySelector('.hdot'), bl = R.querySelector('.bl'); bl.style.opacity = 0; const lvl = (v, t) => { co.style.setProperty('--dt', (G.auto ? .01 : t) + 's'); co.style.setProperty('--dr', v + '%'); }, draw = (ex, cast, b) => co.innerHTML = Art.pony('editor', { expr: ex, cast, badge: b || '' });
    await curtain(false); await wait(800); sfx.knock(3, 1);
    const L4 = ['Hey! That’s nailed down for a reason!', 'We’re having such a nice week.', 'You always get so sad after.', 'Okay.|| I’m right here.'.replace('||', '')]; let n = 0; const bub = $('#bubble');
    await new Promise(res => { [[486, 60], [1112, 60], [462, 800], [1138, 800]].forEach(([x, y]) => { const b = document.createElement('button'); b.className = 'nailb'; b.style.cssText = `left:${x}px;top:${y}px`; b.setAttribute('aria-label', 'pull out the nail'); b.onclick = e => { e.stopPropagation(); if (b.dataset.x) return; b.dataset.x = 1; sfx.pull(); setTimeout(() => sfx.nail(), G.auto ? 1 : 480); b.animate([{ transform: 'none' }, { transform: 'translateY(-20px) rotate(90deg)', offset: .3 }, { transform: 'translateY(900px) rotate(600deg)' }], { duration: 1000, fill: 'forwards', easing: 'ease-in' }); dotFace(n === 3 ? 'happy' : 'pout'); bub.classList.add('on'); bub.textContent = L4[n++]; if (n === 4) setTimeout(res, G.auto ? 5 : 2100); }; R.appendChild(b); }); if (G.auto) R.querySelectorAll('.nailb').forEach(b => b.click()); });
    hush(); sfx.tear(); dr.style.transform = 'translateY(1100px) rotate(9deg)'; await wait(1300); Snd.play('box', { tempo: .7, vol: .35 }); await wait(700);
    await dot('joy', 'See? There you are! Super cute!');
    await choose(['Wave']); rf.animate([{ transform: 'none' }, { transform: 'translateY(-26px) rotate(-2deg)' }, { transform: 'none' }], { duration: 420, iterations: 2 }); sfx.pop(); await wait(1000);
    await choose(['Make a silly face']); draw('joy', null, ''); sfx.boing(); await wait(900); draw('smug'); await wait(700); draw('happy', null, E.esc([...nm].reverse().join(''))); await wait(500);
    await choose(['Take off the badge']); draw('happy', null, ''); sfx.stamp(); bl.style.opacity = 1; await wait(1100); Snd.stop(1.4); draw('neutral', null, ''); await wait(900); sfx.drain(); lvl(100, 3.6); await wait(4000); rf.classList.add('sk'); await wait(3600);
    for (const e of EDS.concat([{ nm, cast: null }])) { draw('happy', e.cast, ''); lvl(0, .55); sfx.fill(.55); await wait(700); mn.textContent = e.nm; await wait(800); lvl(100, .5); mn.textContent = ''; await wait(650); }
    await wait(1700); // what the hearts are for
    const g = +G.s.hearts || 20000; draw('happy', null, ''); lvl(16, 2.7); sfx.feed(); const f = hearts(32, 0, { x: 120, y: 160, tx: 800, ty: 560, notally: 1, gap: 80 }); for (let i = 1; i <= 32; i++) setTimeout(() => tally(Math.round(g * (1 - i / 32))), G.auto ? 1 : i * 82); await f; await wait(500); sfx.drain(); lvl(100, 3); await wait(3200);
    const d = $('#dot'); d.style.transition = 'transform 1.8s cubic-bezier(.5,0,.4,1)'; const st = $('#stage').getBoundingClientRect(), hb = hd.getBoundingClientRect(); d.style.transform = `translate(${(hb.left - st.left) / G.k - 26}px,${(hb.top - st.top) / G.k - 22}px) scale(${112 / 104})`; $('#tally').style.opacity = 0; await wait(1850); hd.style.opacity = 1; d.style.opacity = 0; d.style.transition = ''; d.style.transform = ''; sfx.heart(.9); G.s.hearts = 0; await wait(1400);
    await dv('Hi.'); await dv('It’s okay. This is just what we look like when nopony’s looking.'); const c = await choose(['What do we look like when they are?', 'Does it hurt?']); await dv(c ? 'Only when it’s quiet.' : 'Whoever they’d like best! We’re so good at it!'); await dv('That’s why we need them to look. You see? That’s all it’s ever been.'); await dv('Come to bed. One more paper, and then there’s a train.');
    hideBox(); await curtain(true, ''); layer(''); dotShow(false); await wait(1000);
  }

  /* ============ SUNDAY ============ */
  const dv = (t, o) => say('dotv', t, Object.assign({ label: 'Dot', cls: 'dotv', tape: '#d8347d' }, o || {}));
  async function day7() {
    G.s.hearts = 0; await morning(7, ''); sfx.farKnocks(true); Snd.play('drone', { tempo: .5, vol: .18 }); dotShow(false);
    await N('They read it. They came! They’re all outside, with lamps. Nopony’s talking.'); await aj('worried', 380, { cls: '' });
    sfx.teleport(); await enter('twilight', 'worried', 'center', { fx: 'teleport' });
    await P('twilight', 'worried', 'Item one! I never GOT to the castle! They’d chained the town gate! There was a notice on it, cut out of the paper!'); await P('twilight', 'worried', 'Item two. I’ve been walking around in the rain for three days.');
    await P('twilight', 'neutral', 'Item three. Why does everypony keep telling me how much they liked my letters?'); await P('twilight', 'away', 'Item four.||| Item four.'); await P('twilight', 'sad', 'You’re not surprised.', { still: 1 }); await exit('twilight');
    await enter('rainbow', 'tired', 'center'); await P('rainbow', 'tired', 'Okay. So. They want a name. Just one. Then everypony can go home.');
    if (await choose(['Whose name?', 'And then what?'], { at: 'right' }) === 0) await P('rainbow', 'away', 'I don’t think it matters. I don’t think it ever had to be the *right* one.'); else { await P('rainbow', 'away', 'Then it’s over! It was over last time.'); await P('rainbow', 'cry', 'It was over for a whole week.'); }
    await P('rainbow', 'cry', 'You could say me. I’d go. I’m loyal, right? That’s my whole *thing*.', { still: 1 }); await exit('rainbow'); hideBox();
    await dv('Last one! Let’s make it a good one!'); await dv('Any name you like! We’ll be on the train by supper!'); await P('applejack', 'neutral', 'They can’t hear me. You can. So here it is. I ain’t gonna tell you what to do.'); await P('applejack', 'kind', 'But you know what’s in them photos, sugarcube. All of it.'); await dv('And do a nice close crop, okay?|| Not the whole photo.'); hideBox(); await finale();
  }
  async function finale() {
    G.day = 7; look(0, 1); const names = ['Rainbow Dash', 'Rarity', 'Pinkie Pie', 'Twilight Sparkle']; layer('<div class="table"><h2 style="left:70px;top:44px">Whose name goes in the paper?</h2></div>'); const T = $('#layer').firstChild; T.style.setProperty('--hf', 'Anton');
    const ph = el('neg', S.photo(7), T); ph.style.cssText = 'left:830px;top:120px;width:700px;height:437px;transform:rotate(1.4deg);cursor:default'; const wt = document.createElement('button'); wt.className = 'tag quiet'; wt.textContent = 'Use the whole photo'; wt.style.cssText = 'position:absolute;left:1010px;top:610px;font-size:34px;padding:18px 28px 14px'; T.appendChild(wt);
    const pick = await new Promise(res => { names.concat(['']).forEach((h, i) => { const w = el('slugw', '', T), b = document.createElement('button'); b.className = 'slug'; b.style.cssText = `top:${130 + i * 142}px;width:690px;height:124px;transform:rotate(${i % 2 ? .6 : -.7}deg)`; b.style.setProperty('--t', E.torn(26, 7)); b.innerHTML = h || '<span style="font:34px Elite;text-transform:none;color:#8a7f6c">print nothing</span>'; b.onclick = () => res(i); w.appendChild(b); }); wt.onclick = () => res(9); if (G.auto) setTimeout(() => res(G.end == null ? 9 : G.end), 10); }); sfx.stamp(); G.s.picks.end = pick;
    if (pick === 9) return whole(); if (pick === 4) return blankPaper(); return blame(names[pick], pick);
  }
  async function blame(n, i) {
    const pid = [4, 6, 5, 8][i], crop = [[70, 250, 380, 228], [540, 230, 380, 228], [500, 270, 440, 264], [430, 130, 460, 276]][i]; layer('<div class="table"></div>'); look(1, 1); Snd.play('theme', { tempo: 1.1, restart: 1 }); const st = el('stampw', 'Great crop!', $('#layer').firstChild); st.style.left = '800px'; st.style.top = '430px'; sfx.chime(); await wait(1700);
    dotShow(true); tally(0); dotFace('joy'); G.day = 1; await print(7, { mast: 'The Ponyville Gazette', sub: 'Good Morning!', date: 'Sunday', no: 'No. 7', head: `It was ${n}`, font: 'Anton', img: await photoImg(pid), crop, cap: 'Photo supplied.', weather: 'Clear. You can see right down the road.', body: `${n} was asked to leave Ponyville on Sunday, after a meeting everypony went to.\nEverypony agreed there had been signs. Everypony agreed somepony should have said something. Everypony agreed that somepony had.\n${n} didn’t say much, and a lot of ponies felt that was suspicious. If there had been more to say, a lot of ponies would have felt that was suspicious too.\nThe laughing has stopped! The clinic is empty! Everypony feels so much better!\nThis paper would like to thank its readers for the nicest week it can remember.` }, { gain: 99999, fly: 90 });
    G.day = 7; await dot('joy', 'You did it, {name}! They love us! They love us SO much!'); await dot('happy', 'Get your things! There’s a train at six!'); Snd.stop(1); sfx.wind(); await curtain(true, ''); await lines(['There’s always a seat by the window. There’s an orange mare on the platform. Nopony else seems to see her.', 'By the second stop, you can’t remember what you were so sad about.']);
    G.s.town = (G.s.town % 3) + 1; G.s.ending = 'loved'; const was = G.s.name; G.s.day = 7; G.save(); const tn = TOWNS[G.s.town]; look(1, 1); G.day = 1; scene(S.office(1)); showDesk(true); $('#pins').innerHTML = ''; tally(0); setTitle(`Good Morning, ${tn}!`); sfx.farKnocks(false); sfx.jingle(); await card('Monday', 'your first day', 'morning'); await wait(1400); Snd.play('theme'); dotShow(true); dotFace('joy'); await curtain(false);
    await dot('joy', 'Good morning! Good morning! You’re here!'); await dot('happy', 'I’m Dot! You make the newspaper, and I count the hearts. Press badge first! What’s your name?'); const nn = await badge(was); await dot('joy', `${nn}! I LOVE it! I’m going to say it all day!`); G.save();
    return end('You were loved.', `Good Morning, ${tn}!`);
  }
  async function blankPaper() {
    layer(''); sfx.press(); $('#stage').classList.add('quake'); await wait(1900); $('#stage').classList.remove('quake'); Snd.stop(1); layer('<div class="table"></div>'); el('big', '', $('#layer').firstChild).style.background = '#efe5cc'; await wait(900); await click(); await dv('That’s empty.'); await dv('We can’t send that! There’s nothing to|| There’s nothing for them to'); hideBox(); await curtain(true, ''); await lines(['You printed nothing. You sat with the lamp off and waited for them to go home.', 'In the morning there was a paper on every doorstep.']);
    layer('<div class="table"></div>'); const b = el('big', '<canvas></canvas>', $('#layer').firstChild); page(b.firstChild, { mast: 'The Ponyville Gazette', sub: 'by all of us!', subc: '#221724', date: 'Monday', no: 'No. 8', head: 'Who else?', font: 'Gochi', img: await photoImg(5), crop: [40, 240, 1100, 510], weather: 'You know who you are.', body: 'We did it ourselves! It wasn’t hard. We’ve been reading for a week.\nThe editor has stopped. We think that’s interesting. We think it’s interesting who stops.\nEverypony put in one name. Some ponies put in more! The foals did the folding.\nThere’ll be another one tomorrow. There’ll be one every day until we’re finished. Somepony asked how we’ll know when we’re finished, and we’ve put in that pony’s name too.' }); sfx.paper(); await curtain(false); await wait(1200); await click(); sfx.farKnocks(false); await dv('Oh.'); await dv('They don’t need us for it.'); hideBox(); await curtain(true, ''); sfx.tapglass(); await wait(3800); sfx.tapglass(); await wait(4200); G.s.ending = 'learned'; G.save(); return end('They learned.', 'The knocking from the cottage stopped on Tuesday. Nopony printed it.');
  }

  /* everything you cut out, in order */
  async function whole() {
    $('#layer').firstChild.querySelectorAll('.slugw,h2,button').forEach(e => e.remove()); await dv('No, crop it! You have to crop it!'); await dv('If they see all of it they won’t'); await dv('{name}, please. They won’t look at us like that anymore.'); hideBox(); Snd.stop(.3); await curtain(true, ''); layer(''); await wait(1300); look(1, 1); sfx.farKnocks(false); Snd.play('box', { tempo: .5, vol: .55, restart: 1 });
    for (const d of [1, 2, 3, 4, 5, 6]) {
      const c = G.s.crops[d] || [S.CROP[d].want[0] - S.CROP[d].fw / 2, S.CROP[d].want[1] - S.CROP[d].fw * .3, S.CROP[d].fw, S.CROP[d].fw * .6], bot = 750 - c[1] - c[3], rt = 1200 - c[0] - c[2];
      layer(`<div style="position:absolute;inset:0;background:#0d0a0f"><div style="position:absolute;left:0;right:0;top:18px;text-align:center;font:38px ${d > 2 ? 'Anton' : 'Abril'};color:#efe6d0;text-transform:uppercase" class="hh">${E.esc(G.s.heads[d] || (INFO[d].heads || ['SOMEPONY PLEASE COME AND LOOK AT ME'])[0])}</div><div class="whole">${S.photo(d)}</div></div>`);
      const w = $('.whole'), sv = w.querySelector('svg.photo'), hh = $('.hh'); w.style.clipPath = `inset(${c[1]}px ${rt}px ${bot}px ${c[0]}px)`; sv.style.filter = 'grayscale(1) contrast(1.15)'; await curtain(false); await wait(1700);
      w.style.transition = 'clip-path 3.2s cubic-bezier(.5,0,.3,1)'; w.style.clipPath = 'inset(0px 0px 0px 0px)'; hh.style.transition = 'opacity 2.4s'; hh.style.opacity = 0; sv.style.filter = 'none'; await wait(3400); await click(); await curtain(true, '');
    }
    layer(`<div style="position:absolute;inset:0;background:#0d0a0f"><div class="whole">${S.photo(7)}</div></div>`); await curtain(false); await wait(2600); await click(); await curtain(true, ''); await wait(500);
    layer('<div class="table"></div>'); const b = el('big', '<canvas></canvas>', $('#layer').firstChild); b.classList.add('noanim'); page(b.firstChild, { clean: 1, mast: 'The Ponyville Gazette', sub: 'Good Morning.', date: 'Sunday', no: 'No. 7', head: 'It was me', img: await photoImg(7), crop: [0, 0, 1200, 750], cap: 'The editor, in the mirror. The whole photo.', weather: 'Clearing. Fluttershy is fine.', body: 'Applejack never moved away. She’s been standing next to you all week. She’s in every photo. I cut her out. She’s next to you now.\nFluttershy was giving cough medicine to rabbits. The ponies at the clinic were in line for ice cream. Nopony was ever sick. You were laughing because this paper told you to check.\nIt was only ever Fluttershy.\n' + by({ dog: 'The dog is a rock.', sky: 'The sky is blue.', hat: 'Nopony is wearing a hat.' }) + '\nThere isn’t a new editor. There’s only what I said about one. I wanted you to look at me and I didn’t know how to ask.\nPlease go and open her door.' }); sfx.paper(); await curtain(false); await wait(1500); el('hint', 'click to send it out', $('#layer').firstChild); await click(); await curtain(true, '');
    Snd.stop(1.5); await lines(['All over town, ponies looked up from the paper, and turned around, and screamed.', '“WELL, IT’S ABOUT TIME!” said Applejack.', 'Apple Bloom got there first.', 'After that, nopony said anything for a long time.', 'Then somepony put down their lamp, and picked up a hammer, and turned it around to the other end.']); for (let i = 0; i < 7; i++) { sfx.pull(); await wait(560); sfx.nail(); await wait(520); } await lines(['It took all night. It’s slower than putting them in.']);
    layer(''); clearActors(); S.office.nohat = false; scene(S.office(2)); showDesk(true); look(1, 1); dotShow(false); await wait(400); Snd.play('box', { tempo: .55, vol: .45 }); await curtain(false); sfx.knock(2, .22); await wait(900);
    await enter('fluttershy', 'tired', 'center', { fx: 'peek' }); await P('fluttershy', 'shy', 'um', { cls: 'tiny' }); await emote('fluttershy', 'rise');
    await P('fluttershy', 'tired', 'Good morning. I saw it.|| By the weather.'); await P('fluttershy', 'joy', 'yay', { cls: 'tiny' });
    await P('fluttershy', 'worried', 'They told me you don’t really look like anything. I hope it’s all right to say, but I think you look cold.'); await P('fluttershy', 'kind', 'So I brought soup.');
    await choose(['Take the soup']); await N('It’s warm. It tastes like carrots. Nopony’s ever asked if you were hungry before. You hadn’t thought to check.'); hideBox();
    const f = $('#fly'), h = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); h.setAttribute('viewBox', '-70 -70 140 140'); h.innerHTML = '<path d="M0 58C-84 6 -78 -54 -40 -58C-16 -60 -4 -44 0 -32C4 -44 16 -60 40 -58C78 -54 84 6 0 58Z" fill="#ff6f9f" stroke="#2b1a30" stroke-width="12"/>'; f.appendChild(h); h.animate([{ transform: 'translate(780px,930px) scale(2.2)' }, { transform: 'translate(740px,640px) scale(2)', offset: .4 }, { transform: 'translate(800px,420px) scale(.6)' }], { duration: G.auto ? 10 : 4200, easing: 'ease-in-out', fill: 'forwards' }); await wait(4200); h.remove(); sfx.chime(); face('fluttershy', 'joy'); await wait(1300); await exit('fluttershy');
    await enter('rarity', 'worried', 'center', { fx: 'sweep' }); await P('rarity', 'worried', 'I made you the scarf.'); await P('rarity', 'sad', 'I still couldn’t think what color you are. So I stopped guessing, darling, and I used all of them.'); await exit('rarity'); await wait(400);
    await enter('applejack', 'flat', 'right', { p: { nohat: 1 } }); await P('applejack', 'flat', 'Well, shoot. There’s my hat.'); S.office.nohat = true; scene(S.office(2)); sfx.pop(); face('applejack', 'neutral', { nohat: 0 }); await wait(1100);
    await P('applejack', 'neutral', 'I got hugged so hard I think Pinkie cracked somethin’.'); await P('applejack', 'flat', 'I ain’t gonna lie to you, sugarcube. I’m still good and mad.');await P('applejack', 'neutral', by({ dog: 'And that’s a rock. It was always a rock. Apple Bloom wants to keep it.', sky: 'And it’s a real nice blue out there, if you ain’t looked lately.', hat: 'And folks keep pattin’ their heads and lookin’ sad. Rarity’s takin’ orders.' })); await P('applejack', 'kind', 'But it’s nearly six.'); await exit('applejack'); hideBox(); await curtain(true, '');
    clearActors(); showDesk(false); scene(S.supper({ dog: lie() === 'dog' })); await wait(500); await curtain(false); await wait(2600); await N('Ten plates.'); await say('pinkie', 'Ooh! Ooh! Does anypony want the CORNER PIECE?'); hideBox(); await choose(['I do.'], { at: 'low' }); sfx.chime(); await wait(2600);
    S.office.nohat = false; G.s.ending = 'whole'; G.s.town = 0; G.save(); return end('The whole picture.', 'Supper’s at six. Set one more.');
  }

  async function end(h, p, back) {
    hideBox(); await curtain(true, ''); clearActors(); layer(''); dotShow(false); look(1, 1); const t = $('#top'); t.innerHTML = `<div class="endc"><p>THE END</p><h1>${h}</h1><p>${p}</p><div><button class="tag" data-a="sun">Go back to ${back === 2 ? 'Tuesday' : 'Sunday'}</button><button class="tag quiet" data-a="t">Title</button></div></div>`; await curtain(false); G.ended = G.s.ending;
    if (G.auto) { window.DONE = G.s.ending; return new Promise(() => { }); } const a = await new Promise(r => t.querySelectorAll('[data-a]').forEach(b => b.onclick = () => r(b.dataset.a))); await curtain(true, ''); t.innerHTML = ''; if (a === 'sun') { G.s.day = back || 7; G.s.town = 0; if (back === 2) { G.s.hearts = 11; G.s.night = 2; } return run(back || 7); } return main();
  }

  /* ============ run ============ */
  const week = [0, day1, day2, day3, day4, day5, day6, day7];
  async function run(d) { for (; d <= 7; d++) await week[d](); }
  async function main() {
    const a = await title(); let d = 1; if (a === 'go') { d = G.s.day || 1; if (G.s.town) { d = 7; G.s.town = 0; } } else { G.wipe(false); G.thumbs = {}; }
    if (d > 1 && d < 7 && G.s.last && !G.ended) { const m = Math.round((Date.now() - G.s.last) / 60000); if (m >= 1) { const t = m < 60 ? `${m} minute${m === 1 ? '' : 's'}` : m < 2880 ? `${Math.round(m / 60)} hours` : `${Math.round(m / 1440)} days`; await curtain(true, ''); await lines([`You were gone for ${t}. Dot counted.`]); } } G.ended = 0; return run(d);
  }
  (async () => {
    G.load(); const h = /day(\d)/.exec(location.hash); if (h) { G.s.day = +h[1]; if (!G.s.name) G.s.name = 'Juniper'; } const e = /end(\d)/.exec(location.hash); if (e) G.end = +e[1]; const p = /pick(\d)/.exec(location.hash); if (p) G.pick = +p[1];
    await Promise.all(['Chewy', 'Baloo', 'Masthead', 'Abril', 'Anton', 'Caslon', 'OldStd', 'Gochi', 'Homemade', 'Elite'].map(f => document.fonts.load(`30px ${f}`).catch(() => 0)));
    await notice(); if (h) { await curtain(true, ''); return run(+h[1]); } return main();
  })();
  window.Story = { INFO, square, peephole, mirror, archive, whole, finale, mail, title, titleArt, day7, dream2, route, lastDoor, closer };
})();
