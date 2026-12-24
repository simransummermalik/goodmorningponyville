/* Good Morning, Ponyville! : every pony is drawn from code, no image files.
   pony(id, opts) returns an SVG string. viewBox 0 0 600 760, facing right. */
(function () {
  let uid = 0;

  const CAST = {
    pinkie:   { name: 'Pinkie Pie',       coat: '#f7b9d4', mane: ['#ee4f93', '#d93a80', '#f984b5'], iris: ['#2f8fc4', '#a5e3f7'], style: 'poof' },
    fluttershy:{ name: 'Fluttershy',      coat: '#fbf1ae', mane: ['#f4b4d0', '#e593ba', '#fbd3e4'], iris: ['#0f8a86', '#8fe5d8'], style: 'long', wings: 1 },
    rainbow:  { name: 'Rainbow Dash',     coat: '#a2dcf6', mane: ['#ee4144', '#f58433', '#fbe96a', '#63bb4e', '#1f93cf', '#6a3390'], iris: ['#a3145e', '#f08ab8'], style: 'spiky', wings: 1 },
    rarity:   { name: 'Rarity',           coat: '#eff0f6', mane: ['#5d4d9f', '#463883', '#8475c4'], iris: ['#2f68a8', '#9bcdf0'], style: 'curl', horn: 1, shadow: '#a3d2f0', line: '#8d86ab' },
    twilight: { name: 'Twilight Sparkle', coat: '#cfa6de', mane: ['#2b3a78', '#6b3592', '#ec4a8e'], iris: ['#5b2585', '#b98ae0'], style: 'straight', horn: 1 },
    applejack:{ name: 'Applejack',        coat: '#fbbd6c', mane: ['#fbf0a4', '#ecd97c', '#fffbd6'], iris: ['#1d8a3f', '#97dd90'], style: 'tail', hat: 1, freckles: 1 },
    applebloom:{ name: 'Apple Bloom',     coat: '#f6f0a0', mane: ['#e8404f', '#bf2b3c', '#f47f86'], iris: ['#c05a1c', '#f9b863'], style: 'bob', bow: 1, foal: 1 },
    luna:     { name: '???',              coat: '#46529c', mane: ['#6f97d8', '#5273bd', '#a9c8f4'], iris: ['#127e86', '#9df0ea'], style: 'flow', horn: 1.4, wings: 1, crown: 1, neck: 46, line: '#141735', mline: '#2c4283' },
    bug:      { name: 'You',              coat: '#39414b', mane: ['#6fa9a4', '#4c827f', '#9fd2cb'], iris: ['#2f8fa0', '#b6f3f5'], style: 'fin', horn: .62, bug: 1, line: '#0c0f13', mline: '#0c0f13' },
    truth:    { name: 'You',              coat: '#fbf5e6', mane: ['#f6eed9', '#e4dac2', '#fffdf6'], iris: ['#8d8778', '#d8d0bd'], style: 'bob', line: '#8f8778', mline: '#8f8778', badge: 1 },
    editor:   { name: 'You',              coat: '#f3e7d6', mane: ['#8fcfb4', '#6db497', '#c0ead8'], iris: ['#5a8f3c', '#cdee9a'], style: 'bob', badge: 1 },
  };
  const TOWN = [
    ['#f2d08c', '#a5563c', '#c97a5a'], ['#c5e3a8', '#e9e4cf', '#c9c09a'], ['#e6b3a7', '#7d4a8c', '#a773b5'], ['#b8c9ec', '#f0f3fb', '#c7d2ec'],
    ['#d9b2e6', '#4d9f9a', '#83c7c0'], ['#e8dfc7', '#7a5a3f', '#a07f5f'], ['#f5b48a', '#d8503f', '#f0806a'], ['#a8d8cf', '#e88fb4', '#f5bad1'],
    ['#cfcfd8', '#4b4f63', '#7a7f96'], ['#f7e08e', '#4a87c0', '#84b5de'],
  ];
  const TSTY = ['bob', 'straight', 'curl', 'long', 'spiky', 'poof'];
  const TIR = [['#7a4a1f', '#e3b27a'], ['#2f68a8', '#9bcdf0'], ['#1d8a3f', '#97dd90'], ['#5b2585', '#b98ae0']];
  for (let i = 0; i < 30; i++) {
    const c = TOWN[i % TOWN.length];
    CAST['t' + i] = { name: 'Townspony', coat: c[0], mane: [c[1], shade(c[1], -18), c[2]], iris: TIR[i % 4], style: TSTY[(i * 7 + (i / 10 | 0)) % 6], horn: i % 3 === 0 ? 1 : 0, wings: i % 3 === 1 ? 1 : 0 };
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = amt < 0 ? 0 : 255, t = Math.abs(amt) / 100;
    r = Math.round(r + (f - r) * t); g = Math.round(g + (f - g) * t); b = Math.round(b + (f - b) * t);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* ---------- hair: [back mane, front mane, tail] ---------- */
  function mane(sty, c, ln) {
    const S = (d, f, w) => '<path d="' + d + '" fill="' + f + '" stroke="' + ln + '" stroke-width="' + (w == null ? 5 : w) + '" stroke-linejoin="round" stroke-linecap="round"/>';
    const L = (d, w, col) => '<path d="' + d + '" fill="none" stroke="' + (col || ln) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
    const F = (d, f) => '<path d="' + d + '" fill="' + f + '"/>';
    const [a, b, h] = c;
    switch (sty) {
      case 'poof': return [
        S('M206 112C140 92 88 138 100 200C50 222 40 296 82 334C44 378 62 448 116 458C122 516 194 532 230 496C274 500 292 452 266 420C286 384 264 344 240 330Z', a) +
        L('M112 196C146 180 176 200 172 232C168 256 140 256 138 236M92 332C126 312 160 330 158 362C154 388 126 384 126 364M126 454C124 420 160 402 186 422C204 440 188 462 172 452M236 492C222 474 226 452 244 444'),
        S('M182 216C132 206 112 146 160 114C152 54 224 8 288 34C322 -14 424 -8 446 50C500 58 518 126 482 160C500 196 466 238 430 220C410 214 392 196 378 172C340 146 280 142 244 170C236 204 212 222 182 216Z', a) +
        L('M244 170C258 128 300 104 346 112C384 118 404 146 430 220M160 114C190 92 228 98 238 126M288 34C318 42 334 64 330 88M446 50C420 46 396 58 390 84M482 160C464 170 444 166 436 150C430 134 446 124 456 134') + L('M196 82C212 62 236 52 258 54M352 28C376 18 400 22 416 38', 9, h),
        S('M-88 560C-116 500 -190 470 -232 516C-292 506 -330 570 -300 616C-346 650 -330 722 -276 730C-272 786 -200 806 -168 764C-118 776 -92 720 -122 688C-88 660 -84 610 -88 560Z', a) + L('M-232 516C-190 520 -168 556 -186 584C-206 606 -238 590 -226 566M-300 616C-262 610 -240 640 -256 664C-272 682 -292 668 -284 652M-276 730C-262 696 -222 692 -206 716C-196 738 -216 750 -226 738M-122 688C-146 668 -146 636 -122 624')];
      case 'long': return [
        S('M214 104C132 104 100 180 112 270C124 360 86 430 84 520C80 610 116 660 88 734C76 772 34 776 20 744C6 806 82 838 128 794C170 752 176 690 172 640C196 690 214 700 236 690C212 640 236 580 250 500C262 440 252 380 240 330Z', a) +
        L('M148 180C142 270 162 330 138 430C120 510 150 600 138 690C134 730 118 760 96 772M196 330C200 420 176 500 176 580C176 610 180 630 186 648M112 540C108 600 128 650 112 716') + L('M126 210C126 280 134 330 112 410', 9, h),
        S('M356 76C300 30 202 54 170 132C142 206 160 290 148 360C140 414 156 470 204 494C226 504 244 490 238 470C214 470 200 440 206 404C216 350 206 290 214 240C222 200 258 168 300 154C332 140 352 112 356 76Z', a) +
        S('M350 72C400 44 466 78 484 148C500 216 486 280 500 334C508 366 534 372 548 352C552 392 512 414 482 388C448 356 456 292 448 240C440 176 398 128 350 72Z', a) +
        L('M334 98C276 112 220 146 200 210C184 270 194 340 180 404C176 430 182 452 192 464M376 84C426 110 456 160 462 220C466 270 460 310 474 350') + L('M308 76C258 80 218 104 200 142', 9, h),
        S('M-90 548C-170 510 -240 570 -240 660C-240 740 -290 770 -286 830C-282 880 -220 894 -196 856C-190 880 -160 888 -140 872C-170 840 -150 790 -140 740C-130 680 -96 640 -90 548Z', a) + L('M-110 566C-170 570 -196 620 -196 690C-196 760 -240 800 -230 844M-104 610C-150 650 -150 700 -166 770C-176 810 -176 836 -170 850')];
      case 'spiky': {
        const R = c.length === 6 ? c : [a, a, b, a, b, a];
        return [
          S('M156 220C128 320 116 450 146 556C160 610 164 650 150 706C196 664 220 600 208 540L200 300Z', R[5]) + S('M160 226C142 340 150 450 180 552C198 612 224 640 226 700C256 648 262 590 248 536L272 556C264 490 244 440 224 380Z', R[4]) + S('M168 240C160 340 174 420 204 480C224 520 244 536 250 566C266 532 266 504 260 478L294 486C270 440 254 410 244 370Z', R[3]),
          F('M190 160C168 124 176 90 204 74C250 14 336 -14 416 10L398 26L456 44L430 60L482 96L454 104C490 142 500 190 502 250C490 236 482 232 474 230L468 262C440 246 420 226 404 214L402 238C362 222 340 192 306 172C268 150 226 150 190 160Z', R[1]) +
          F('M192 92C250 14 336 -14 416 10L398 26L456 44L430 60L482 96L454 104C490 142 500 190 502 250C478 172 436 112 366 78C300 48 240 60 192 92Z', R[0]) + F('M190 160C176 138 174 116 182 104C250 92 310 112 352 150C376 176 388 198 402 238C362 222 340 192 306 172C268 150 226 150 190 160Z', R[2]) +
          L('M190 160C168 124 176 90 204 74C250 14 336 -14 416 10L398 26L456 44L430 60L482 96L454 104C490 142 500 190 502 250C490 236 482 232 474 230L468 262C440 246 420 226 404 214L402 238C362 222 340 192 306 172C268 150 226 150 190 160Z', 5),
          S('M-90 540C-150 500 -230 540 -260 620C-280 680 -300 720 -346 752C-316 756 -300 754 -286 746C-296 790 -316 820 -340 846C-290 840 -250 810 -232 780C-230 810 -236 836 -248 862C-190 836 -160 780 -150 730C-136 680 -100 640 -90 540Z', R[0]) +
          (c.length === 6 ? F('M-96 552C-150 526 -210 560 -236 640C-254 690 -276 730 -310 752L-286 746C-240 730 -210 680 -196 640C-180 600 -140 570 -96 580Z', R[1]) + F('M-94 572C-140 566 -178 600 -194 644C-214 700 -250 740 -286 750C-292 780 -304 806 -322 832C-250 800 -210 730 -190 680C-174 636 -140 604 -94 600Z', R[2]) + F('M-94 594C-140 600 -168 640 -186 688C-210 750 -260 810 -330 842C-290 838 -250 810 -232 780C-190 740 -170 690 -156 660C-142 636 -120 622 -96 618Z', R[3]) + F('M-95 614C-124 622 -146 650 -160 690C-180 740 -210 770 -232 784C-230 810 -236 836 -246 858C-196 830 -170 770 -158 720C-146 680 -124 650 -98 640Z', R[4]) + F('M-98 636C-126 650 -144 690 -154 726C-168 780 -200 830 -246 860C-190 836 -160 780 -150 730C-138 690 -112 664 -98 636Z', R[5]) : L('M-110 570C-180 580 -200 650 -240 720M-104 620C-150 640 -170 720 -220 790')) + L('M-90 540C-150 500 -230 540 -260 620C-280 680 -300 720 -346 752C-316 756 -300 754 -286 746C-296 790 -316 820 -340 846C-290 840 -250 810 -232 780C-230 810 -236 836 -248 862C-190 836 -160 780 -150 730C-136 680 -100 640 -90 540Z', 5)];
      }
      case 'curl': return [
        S('M214 100C126 96 92 170 110 258C124 326 92 372 72 424C36 504 74 592 156 598C240 602 280 526 246 466C258 430 252 380 240 330Z', a) +
        L('M246 466C222 426 158 418 124 458C92 500 116 560 166 560C208 558 224 510 196 488C174 474 148 490 156 514C160 526 172 528 180 520M150 160C136 230 164 290 148 350C140 386 116 410 104 440M200 300C210 350 190 390 160 424') + L('M124 196C122 240 138 280 130 320M88 470C82 500 88 526 98 546', 9, h),
        S('M196 206C144 142 176 50 266 30C356 10 474 42 500 136C518 208 478 268 430 256C394 246 392 200 422 194C440 192 448 208 440 220C458 208 454 176 430 162C396 144 356 150 318 168C276 188 236 210 196 206Z', a) +
        L('M212 188C214 130 262 90 326 86C396 84 456 118 466 176C470 204 462 226 446 236M246 184C262 146 300 122 344 120C384 118 420 132 438 156') + L('M212 104C232 66 278 48 324 48', 9, h),
        S('M-90 548C-140 490 -226 510 -240 590C-250 650 -210 690 -222 730C-300 706 -352 772 -328 828C-300 886 -210 886 -182 826C-166 786 -140 740 -130 700C-110 660 -90 620 -90 548Z', a) + L('M-222 730C-196 748 -186 790 -210 818C-238 846 -286 836 -290 802C-292 776 -262 764 -248 782C-238 798 -252 812 -262 806M-108 570C-160 550 -200 590 -196 640C-192 690 -176 710 -190 760')];
      case 'straight': return [
        S('M212 106C132 112 98 190 106 290C112 390 104 470 92 566L232 584C250 510 254 440 242 340Z', a) + F('M150 150C136 250 146 380 132 571L166 575C178 420 170 280 186 170Z', b) + F('M186 170C170 280 180 420 168 575L190 578C200 430 192 300 204 190Z', h) + L('M212 106C132 112 98 190 106 290C112 390 104 470 92 566L232 584C250 510 254 440 242 340', 5),
        S('M190 244C158 118 226 24 334 24C440 26 508 100 516 214C488 196 460 186 430 182L418 198L406 180C360 170 300 170 250 186L244 214L230 194C212 206 200 222 190 244Z', a) +
        F('M322 25C312 70 314 130 330 174L366 175C352 130 350 74 358 26Z', b) + F('M358 26C350 74 352 130 366 175L386 177C374 134 372 80 382 30Z', h) + L('M190 244C158 118 226 24 334 24C440 26 508 100 516 214C488 196 460 186 430 182L418 198L406 180C360 170 300 170 250 186L244 214L230 194C212 206 200 222 190 244Z', 5) + L('M230 194C226 150 238 112 262 86M430 182C430 144 424 110 408 82'),
        S('M-90 540C-160 500 -250 550 -262 640C-272 730 -266 800 -290 868L-150 878C-130 790 -110 700 -90 540Z', a) + F('M-96 552C-160 540 -204 590 -212 670C-218 750 -220 810 -236 872L-208 874C-190 800 -190 740 -178 680C-166 620 -140 584 -96 580Z', b) + F('M-96 580C-140 584 -166 620 -178 680C-190 740 -190 800 -208 874L-190 875C-172 800 -170 740 -160 690C-150 640 -130 604 -98 600Z', h) + L('M-90 540C-160 500 -250 550 -262 640C-272 730 -266 800 -290 868L-150 878C-130 790 -110 700 -90 540', 5)];
      case 'fin': return [
        S('M206 128C150 120 118 176 128 240L96 262L134 286C126 330 118 356 92 384L140 380C142 420 130 446 112 470L172 462L246 350Z', a) + L('M150 180C142 260 156 330 146 420M178 200C172 280 178 350 170 430') + '<ellipse cx="142" cy="318" rx="9" ry="14" fill="#0c0f13"/><ellipse cx="160" cy="400" rx="7" ry="11" fill="#0c0f13"/>',
        S('M236 112C250 60 300 30 372 40L350 62L398 72L366 88C330 84 280 92 236 112Z', a) + L('M262 96C290 72 320 62 348 62'),
        S('M-88 552C-140 540 -190 576 -200 630L-236 640L-204 668C-214 720 -240 750 -270 770L-222 772C-220 810 -230 836 -246 860C-190 840 -164 780 -150 730C-134 680 -96 640 -88 552Z', a) + L('M-110 580C-160 600 -176 690 -200 760M-104 612C-130 660 -150 740 -190 810') + '<ellipse cx="-176" cy="690" rx="9" ry="14" fill="#0c0f13"/>'];
      case 'tail': return [
        S('M212 108C130 110 104 180 122 270C132 330 150 370 146 430L196 444L244 340Z', a) + S('M142 432C94 470 88 560 124 652C132 620 142 616 152 626L152 690C190 650 224 560 200 446Z', a) + L('M166 180C152 240 172 300 172 400M158 470C130 510 134 570 146 610') + '<rect x="130" y="416" width="78" height="26" rx="10" transform="rotate(11 169 429)" fill="#e5503f" stroke="#7a1f1c" stroke-width="5"/>',
        S('M196 250C166 160 210 84 310 84C400 84 470 126 490 214C450 214 420 200 398 172C394 196 380 206 356 208C352 190 344 178 334 168C300 210 246 236 196 250Z', a) + L('M222 226C236 180 274 142 324 132M398 172C394 150 380 132 362 122'),
        S('M-90 548C-150 510 -220 556 -226 626L-168 660C-140 640 -100 610 -90 548Z', a) + S('M-228 636C-284 700 -276 800 -240 874C-228 846 -216 844 -206 856L-196 890C-160 840 -140 750 -166 664Z', a) + L('M-206 680C-232 740 -226 800 -214 834') + '<rect x="-236" y="630" width="78" height="26" rx="10" transform="rotate(24 -197 643)" fill="#e5503f" stroke="#7a1f1c" stroke-width="5"/>'];
      case 'flow': return [
        '<g class="flow">' + S('M226 70C100 20 26 110 44 220C58 320 -10 370 10 480C28 580 -26 660 20 770C60 720 60 700 90 690C96 740 130 770 170 772C150 700 210 640 230 540C250 450 262 390 246 300Z', a, 4) + F('M170 110C80 170 120 260 82 360C48 450 100 540 70 660L90 690C96 740 130 770 170 772C130 690 160 580 140 480C124 390 180 310 190 190Z', b) + F('M196 160C146 250 184 340 152 440C132 530 170 610 166 700C176 650 214 600 226 540C196 480 230 400 220 200Z', h) +
        [[80, 250], [120, 180], [50, 420], [120, 390], [60, 560], [150, 620], [40, 680], [186, 330], [186, 500], [30, 500], [130, 720]].map(([x, y], i) => '<path d="M' + x + ' ' + (y - 11) + 'l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff" class="tw" style="animation-delay:' + (i * .37) + 's"/>').join('') + '</g>',
        S('M356 74C290 24 200 60 170 140C146 220 168 300 136 384C196 356 220 290 224 236C262 208 326 180 356 74Z', a) + S('M352 74C414 48 480 96 490 176C496 240 476 290 494 340C450 310 452 250 446 214C436 160 390 140 352 74Z', a) + L('M326 98C262 118 214 170 198 240C190 280 188 310 178 336M384 88C436 116 462 160 466 220') + L('M298 74C250 82 212 110 196 152', 9, h),
        '<g class="flow">' + S('M-90 540C-180 480 -260 550 -250 640C-242 730 -320 780 -290 880C-256 850 -230 850 -214 880C-190 820 -130 800 -140 720C-146 660 -96 620 -90 540Z', a, 4) + F('M-104 560C-170 560 -200 620 -192 690C-186 750 -240 800 -240 856L-214 880C-190 820 -150 800 -156 720C-160 660 -110 620 -96 580Z', b) + '</g>'];
      default: return [
        S('M212 104C116 104 90 190 106 290C114 356 92 410 126 446C176 476 246 446 250 350Z', a) + L('M146 170C130 250 150 320 142 390C142 412 150 428 162 436M196 330C188 370 196 410 192 440') + L('M122 220C118 270 126 300 120 350', 9, h),
        S('M186 236C146 130 216 32 322 34C426 36 494 100 502 214C452 214 414 186 390 146C362 196 262 238 186 236Z', a) + L('M222 214C230 160 270 118 326 106M390 146C384 126 372 110 358 100') + L('M218 116C240 82 274 64 308 60', 9, h),
        S('M-90 544C-150 506 -230 540 -236 630C-240 710 -280 760 -250 840C-200 850 -160 800 -146 730C-136 670 -96 630 -90 544Z', a) + L('M-108 570C-170 570 -190 640 -196 710C-200 760 -216 790 -220 820')];
    }
  }

  /* ---------- one eye ---------- */
  function eye(cx, cy, rx, ry, o, C, ln, near) {
    if (C.bug) o = Object.assign({}, o, { noiris: 1, sclera: '#8fe3ea' }); const id = 'e' + (++uid), op = o.eye, low = o.low || 0, p = o.pupil == null ? 1 : o.pupil, ir = o.iris == null ? 1 : o.iris;
    const lookX = (o.lx || 0) * rx * .34, lookY = (o.ly || 0) * ry * .24;
    const irx = rx * .8 * ir, iry = ry * .8 * ir, icx = cx + rx * (near ? .17 : -.04), icy = cy + ry * .05;
    const lidDrop = (1 - op) * ry * 1.92, lidC = C.shadow || shade(C.coat, -7);
    const tilt = near ? -5 : 5;
    const brow = o.brow || 0; // -1 angry .. 1 sad
    const by = cy - ry - 20 - (o.browUp || 0) * 12;
    const browD = near ? `M${cx - rx * .7} ${by + 10 + brow * 10}Q${cx + rx * .05} ${by - 18} ${cx + rx * .85} ${by - 10 - brow * 20}` : `M${cx - rx * .7} ${by - 12 - brow * 20}Q${cx + 4} ${by - 16} ${cx + rx * .8} ${by + 12 + brow * 8}`;
    const lash = near
      ? `M${cx - rx * .86} ${cy - ry * .52}q-20 -6 -28 -22M${cx - rx * .97} ${cy - ry * .24}q-20 0 -30 -12M${cx - rx} ${cy + ry * .04}q-14 4 -24 -2`
      : `M${cx + rx * .78} ${cy - ry * .6}q14 -8 18 -22M${cx + rx * .95} ${cy - ry * .3}q14 -2 22 -14`;
    if (o.closed) {
      const y = cy + ry * .28, d = o.closed === 'happy' ? `M${cx - rx} ${y + 6}Q${cx} ${y - ry * .95} ${cx + rx} ${y + 6}` : `M${cx - rx} ${y - 8}Q${cx} ${y + ry * .5} ${cx + rx} ${y - 8}`;
      return `<path d="${d}" fill="none" stroke="${shade(C.coat, -72)}" stroke-width="8" stroke-linecap="round"/><path d="${browD}" fill="none" stroke="${ln}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return `<g transform="rotate(${tilt} ${cx} ${cy})">
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.iris[0]}"/><stop offset="1" stop-color="${C.iris[1]}"/></linearGradient>
      ${C.shadow && op > .97 ? `<ellipse cx="${cx}" cy="${cy - 9}" rx="${rx + 7}" ry="${ry + 8}" fill="${C.shadow}" stroke="${ln}" stroke-width="3"/>` : ""}<path d="${lash}" fill="none" stroke="#2a1c30" stroke-width="8" stroke-linecap="round"/>
      <g clip-path="url(#${id})">
        <rect x="${cx - rx - 4}" y="${cy - ry - 4}" width="${rx * 2 + 8}" height="${ry * 2 + 8}" fill="${o.sclera || '#fff'}"/>
        
        ${C.bug ? `<ellipse cx="${cx}" cy="${cy + ry * .45}" rx="${rx * .9}" ry="${ry * .5}" fill="#cffafa" opacity=".75"/><ellipse cx="${cx - rx * .3}" cy="${cy - ry * .4}" rx="${rx * .22}" ry="${ry * .18}" fill="#fff"/>` : ""}<g class="look" data-rx="${(rx * .3).toFixed(1)}" data-ry="${(ry * .2).toFixed(1)}"><g transform="translate(${lookX} ${lookY})">
          ${o.noiris ? `<g opacity="0">` : `<g>`}<ellipse cx="${icx}" cy="${icy}" rx="${irx}" ry="${iry}" fill="url(#${id}g)" stroke="${shade(C.iris[0], -35)}" stroke-width="3"/>
          <ellipse cx="${icx}" cy="${icy}" rx="${irx * .62 * p}" ry="${iry * .7 * p}" fill="#140c1c"/>
          ${o.dead ? '' : `<path d="M${icx - irx * .62} ${icy + iry * .42}Q${icx} ${icy + iry * 1.12} ${icx + irx * .62} ${icy + iry * .42}Q${icx} ${icy + iry * .7} ${icx - irx * .62} ${icy + iry * .42}Z" fill="${shade(C.iris[1], 45)}"/><ellipse cx="${icx - irx * .3}" cy="${icy - iry * .4}" rx="${rx * .27}" ry="${ry * .25}" fill="#fff" transform="rotate(-14 ${icx - irx * .3} ${icy - iry * .4})"/><ellipse cx="${icx + irx * .34}" cy="${icy + iry * .36}" rx="${rx * .14}" ry="${ry * .11}" fill="#fff"/>`}
        </g></g></g>
        <g class="lid" data-ry="${ry}" transform="translate(0 ${lidDrop.toFixed(1)})"><path d="M${cx - rx - 14} ${cy - ry * 3.2}H${cx + rx + 14}V${cy - ry * .55}Q${cx} ${cy - ry * 1.42} ${cx - rx - 14} ${cy - ry * .55}Z" fill="${lidC}" stroke="#2a1c30" stroke-width="${op > .97 ? 0 : 9}"/></g>
        ${low ? `<path d="M${cx - rx - 8} ${cy + ry * 2}H${cx + rx + 8}V${cy + ry * (1 - low * .9)}Q${cx} ${cy + ry * (.8 - low * .9)} ${cx - rx - 8} ${cy + ry * (1 - low * .9)}Z" fill="${C.coat}" stroke="${ln}" stroke-width="4"/>` : ''}
      </g>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${ln}" stroke-width="4"/>
      <path d="${near ? `M${cx - rx} ${cy - ry * .06}A${rx} ${ry} 0 0 1 ${cx + rx * .42} ${cy - ry * .9}` : `M${cx - rx * .3} ${cy - ry * .95}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy - ry * .06}`}" fill="none" stroke="#2a1c30" stroke-width="10" stroke-linecap="round"/>
    </g><path d="${browD}" fill="none" stroke="${ln}" stroke-width="6" stroke-linecap="round"/>`;
  }

  const M = (d, ln) => '<path d="' + d + '" fill="none" stroke="' + ln + '" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>';
  const O = (d, ln, t) => '<path d="' + d + '" fill="#7a2140" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/>' + (t || '');
  const MOUTH = {
    smile: ln => M('M450 356Q416 386 376 356M370 348Q372 358 382 362', ln), small: ln => M('M448 360Q430 370 412 364', ln), flat: ln => M('M450 362H410', ln),
    sad: ln => M('M450 366Q428 350 406 370', ln), smirk: ln => M('M450 362Q414 376 382 346M376 342Q382 342 388 338', ln),
    open: ln => O('M368 344Q412 366 452 350C452 382 434 402 410 402C384 402 368 376 368 344Z', ln, '<path d="M382 384C396 372 424 372 440 386C432 397 422 402 410 402C398 402 388 396 382 384Z" fill="#f08a9c"/>'),
    talk: ln => O('M396 352Q424 360 450 352C450 374 440 388 424 388C408 388 398 372 396 352Z', ln), gasp: ln => O('M426 350C444 350 450 364 446 378C442 392 416 394 412 376C410 360 414 350 426 350Z', ln),
    grin: ln => '<path d="M356 340Q408 364 456 346C456 384 434 402 408 402C380 402 358 378 356 340Z" fill="#fff" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/>' + M('M364 368Q408 386 450 370', ln),
    sewn: ln => '<path d="M326 330Q398 398 466 326" fill="none" stroke="#5d0f18" stroke-width="10" stroke-linecap="round"/><path d="M326 330Q398 398 466 326" fill="none" stroke="#1c0b10" stroke-width="4" stroke-linecap="round"/>' + [[340, 342], [360, 354], [382, 362], [404, 363], [426, 357], [446, 344]].map(([x, y], i) => '<path d="M' + (x - 8) + ' ' + (y - 14) + 'L' + (x + 8) + ' ' + (y + 13) + 'M' + (x + 8) + ' ' + (y - 14) + 'L' + (x - 8) + ' ' + (y + 13) + '" stroke="#1c0b10" stroke-width="4.5" stroke-linecap="round"/><circle cx="' + (x - 8) + '" cy="' + (y - 14) + '" r="4.5" fill="#a3121f"/><circle cx="' + (x + 8) + '" cy="' + (y + 13) + '" r="4.5" fill="#a3121f"/>').join('') + '<path d="M326 330C318 340 316 352 318 366M468 328C472 338 472 346 470 356M383 376V398M427 372V386" stroke="#a3121f" stroke-width="7" fill="none" stroke-linecap="round"/>',
    slack: ln => '<path d="M398 356Q424 350 446 358C448 378 440 390 422 390C406 390 398 376 398 356Z" fill="#241018" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/>',
    fang: ln => '<path d="M452 356Q414 384 374 356" fill="none" stroke="' + ln + '" stroke-width="6" stroke-linecap="round"/><path d="M392 368L398 392L408 371ZM428 370L434 391L444 363Z" fill="#f2f5ee" stroke="' + ln + '" stroke-width="3.5" stroke-linejoin="round"/>',
    rictus: () => '<path d="M300 318Q398 366 470 326C474 394 440 418 396 418C344 418 306 388 300 318Z" fill="#fff" stroke="#3a1428" stroke-width="6" stroke-linejoin="round"/><path d="M310 356Q392 398 468 362M338 335V398M364 344V412M390 348V417M416 347V416M442 340V402" fill="none" stroke="#3a1428" stroke-width="3.5"/>',
  };

  const EXPR = {
    sewn: { eye: .92, mouth: 'sewn', brow: 1, tears: 1, bags: 1 }, bleed: { closed: 'happy', mouth: 'open', browUp: .8, brow: .7, tears: 1, gore: 1 }, hollow: { eye: .66, mouth: 'slack', brow: 1, bags: 1, dead: 1, iris: .86 }, hollowlook: { eye: .95, mouth: 'slack', brow: 1, bags: 1, dead: 1, iris: .8, lx: .3 }, bugsad: { eye: .8, mouth: 'fang', brow: 1, browUp: .3 }, bug: { eye: .96, mouth: 'fang', brow: .4 },
    neutral: { eye: 1, mouth: 'small' }, happy: { eye: 1, mouth: 'smile', browUp: .4 }, joy: { closed: 'happy', mouth: 'open', browUp: .8 }, excited: { eye: 1, mouth: 'open', browUp: 1, blush: 1 },
    shy: { eye: .8, mouth: 'small', brow: .9, lx: -.7, ly: .5, blush: 1 }, worried: { eye: .95, mouth: 'sad', brow: 1, browUp: .4 }, sad: { eye: .7, mouth: 'sad', brow: 1, ly: .7 }, cry: { eye: .72, mouth: 'sad', brow: 1, ly: .5, tears: 1 },
    smug: { eye: .66, mouth: 'smirk', brow: -.4, low: .12 }, angry: { eye: .72, mouth: 'flat', brow: -1 }, shock: { eye: 1, mouth: 'gasp', iris: .62, browUp: 1.2, brow: .3 }, flat: { eye: .74, mouth: 'flat' }, away: { eye: .8, mouth: 'flat', lx: -1, ly: .1, brow: .4 },
    tired: { eye: .56, mouth: 'flat', bags: 1, brow: .5 }, ruined: { eye: .58, mouth: 'smirk', bags: 1, mascara: 1, brow: .3 }, ruinedflat: { eye: .5, mouth: 'flat', bags: 1, mascara: 1, brow: .6 },
    talk: { eye: 1, mouth: 'talk' }, giggle: { closed: 'happy', mouth: 'grin', browUp: .6 }, laugh: { closed: 'happy', mouth: 'open', browUp: .8, brow: .7, tears: 1 }, stare: { eye: 1, mouth: 'small' }, ruinedaway: { eye: .55, mouth: 'flat', bags: 1, mascara: 1, lx: -1, brow: .5 }, blank: { eye: 1, mouth: 'small', dead: 1 }, void: { eye: 1, mouth: 'smile', sclera: '#120914', iris: .01, dead: 1 },
    kind: { eye: .82, mouth: 'smile', brow: .7 }, asleep: { closed: 'sleep', mouth: 'small' }, wide: { eye: 1, mouth: 'smile', browUp: .3 },
  };

  const star = (x, y, r, f, n, k) => { let d = ''; for (let i = 0; i < n * 2; i++) { const q = i % 2 ? r * (k || .42) : r, t = Math.PI * i / n - Math.PI / 2; d += (i ? 'L' : 'M') + (x + q * Math.cos(t)).toFixed(1) + ' ' + (y + q * Math.sin(t)).toFixed(1); } return '<path d="' + d + 'Z" fill="' + f + '"/>'; };
  const MARK = {
    pinkie: [[-46, -14, '#6cc7ee'], [-2, -34, '#f8dc4e'], [32, -4, '#6cc7ee']].map(([x, y, c]) => '<path d="M' + x + ' ' + (y + 24) + 'q-8 18 2 34" fill="none" stroke="' + (c === '#f8dc4e' ? '#58b6e0' : '#f2c832') + '" stroke-width="4"/><ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="23" fill="' + c + '" stroke="#5a4a7a" stroke-width="3"/><path d="M' + (x - 5) + ' ' + (y + 28) + 'l5 -6 5 6z" fill="' + c + '" stroke="#5a4a7a" stroke-width="2"/>').join(''),
    fluttershy: [[-34, -20, -20], [24, -30, 14], [0, 26, 0]].map(([x, y, r]) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 0C-10 -26 -34 -24 -28 -4C-26 6 -10 6 0 0C-14 6 -20 22 -8 22C0 20 0 8 0 0C0 8 0 20 8 22C20 22 14 6 0 0C10 6 26 6 28 -4C34 -24 10 -26 0 0Z" fill="#f79ac0" stroke="#b8578a" stroke-width="2.5"/><path d="M0 -8V14" stroke="#57b8b0" stroke-width="6" stroke-linecap="round"/></g>').join(''),
    rainbow: '<path d="M-8 6L-34 70L-14 58L-22 96L18 40L0 48L20 4Z" fill="#fbe04e" stroke="#4a5a8a" stroke-width="3" stroke-linejoin="round"/><path d="M2 5L-20 60L-4 50L-10 72" fill="none" stroke="#ee4144" stroke-width="7"/><path d="M12 5L-4 46" fill="none" stroke="#1f93cf" stroke-width="7"/><path d="M-44 10C-62 6 -58 -20 -38 -18C-36 -42 0 -46 8 -26C28 -38 48 -22 40 -6C54 0 46 14 34 12Z" fill="#fff" stroke="#6a7ab0" stroke-width="3"/>',
    rarity: [[-34, -18], [22, -26], [2, 30]].map(([x, y]) => '<g transform="translate(' + x + ' ' + y + ') rotate(10)"><path d="M0 -32L18 0L0 32L-18 0Z" fill="#8fd6f2" stroke="#3a78b4" stroke-width="3" stroke-linejoin="round"/><path d="M0 -32L7 0L0 32L-7 0ZM-18 0H18" fill="none" stroke="#3a78b4" stroke-width="2.5"/></g>').join(''),
    twilight: star(0, 0, 46, '#ee4a94', 6, .5) + star(0, 0, 26, '#f9a8d0', 6, .4) + [[-50, -24], [44, -34], [54, 18], [-46, 30], [8, 54]].map(([x, y]) => star(x, y, 13, '#fff', 6, .45)).join(''),
    applejack: [[-32, -18], [22, -26], [0, 28]].map(([x, y]) => '<path d="M' + x + ' ' + (y - 14) + 'C' + (x - 26) + ' ' + (y - 26) + ' ' + (x - 28) + ' ' + (y + 18) + ' ' + x + ' ' + (y + 20) + 'C' + (x + 28) + ' ' + (y + 18) + ' ' + (x + 26) + ' ' + (y - 26) + ' ' + x + ' ' + (y - 14) + 'Z" fill="#e5433c" stroke="#8a1f22" stroke-width="3"/><path d="M' + x + ' ' + (y - 14) + 'q2 -10 8 -14" fill="none" stroke="#5a7a2a" stroke-width="5"/>').join(''),
    luna: '<path d="M-70 -50C-20 -80 60 -60 62 -10C64 40 20 60 -6 50C-20 70 -44 62 -40 40C-72 44 -86 -10 -70 -50Z" fill="#15142a"/><path d="M4 -34a30 30 0 1 0 20 50a34 34 0 0 1 -20 -50z" fill="#eef3ff"/>',
  };
  const TM = ['<circle r="24" fill="#f2c14e" stroke="#7a5a2a" stroke-width="3"/>', '<path d="M-24 -20H24V20H-24Z" fill="#7fb5d8" stroke="#3a5a7a" stroke-width="3"/><path d="M0 -20V20" stroke="#3a5a7a" stroke-width="3"/>', '<path d="M0 26C-40 0 -30 -30 0 -10C30 -30 40 0 0 26Z" fill="#e0607a" stroke="#7a2a3e" stroke-width="3"/>', '<path d="M-6 28V-26L22 -18V-4L-6 -12" fill="none" stroke="#5a4a7a" stroke-width="7"/><ellipse cx="-14" cy="26" rx="14" ry="10" fill="#5a4a7a"/>', star(0, 0, 30, '#f5d64a', 5)];

  const HEAD = 'M300 86C396 82 450 140 446 218C444 250 436 268 440 284C446 298 472 300 476 324C478 344 464 350 458 362C446 390 396 410 336 410C232 410 154 354 152 250C150 154 208 90 300 86Z';
  const BODY = 'M204 366C214 412 206 446 172 466C120 482 60 466 2 470C-66 476 -106 524 -106 592C-106 640 -92 672 -84 712C-78 764 -92 816 -102 872C-104 884 -98 890 -88 890H18C28 890 32 884 32 872C32 816 42 772 62 726C70 704 76 686 80 668C124 684 172 684 214 670C228 740 224 810 212 872C210 884 216 890 226 890H330C340 890 344 884 344 872C340 804 340 736 338 672C370 640 384 590 374 540C364 500 336 462 342 400Z';
  const BODY_FLY = 'M204 366C214 412 206 446 172 466C120 482 60 466 2 470C-66 476 -112 508 -152 556C-214 588 -286 604 -346 596C-366 634 -358 690 -334 706C-250 708 -160 694 -92 668C-40 680 40 688 120 680C180 676 232 664 266 642C340 648 430 640 512 616C532 594 536 544 514 524C456 526 404 528 374 522C364 490 336 462 342 400Z';
  const FAR_FLY = 'M-60 600C-150 650 -230 690 -300 700C-312 736 -300 776 -280 786C-190 776 -90 740 -10 680ZM260 600C330 610 420 590 480 566C500 586 506 626 490 648C420 680 330 690 250 676Z';
  const FAR = 'M300 640C330 710 332 790 324 858C322 868 328 874 338 874H424C434 874 438 868 438 858C434 780 420 690 374 600ZM36 650C62 720 62 800 54 858C52 868 58 874 68 874H150C160 874 164 868 162 858C156 790 136 730 116 662Z';

  /* ears and the set of the head carry most of the feeling */
  const EAR = { sewn: -56, bleed: -30, hollow: -60, hollowlook: -50, bugsad: -44, bug: -14, shy: -30, worried: -38, sad: -56, cry: -62, tired: -42, ruined: -26, ruinedflat: -40, ruinedaway: -48, shock: 7, angry: -24, away: -26, kind: -12, excited: 7, laugh: -18, giggle: -14, flat: -10, asleep: -30 };
  const TILT = { sewn: 3, bleed: -7, hollow: 10, hollowlook: 6, bugsad: 6, shy: 5, sad: 7, cry: 8, excited: -4, joy: -6, laugh: -7, giggle: -6, smug: -4, worried: 2, tired: 6, away: -3, kind: 3, ruined: 3, ruinedflat: 6, ruinedaway: -2, shock: -3, stare: 0 };
  const BOW = '<g transform="translate(196 74) rotate(-18)"><path d="M0 0C-40 -70 -120 -70 -112 -10C-108 40 -40 40 0 0C40 -70 120 -70 112 -10C108 40 40 40 0 0Z" fill="#ee5f9a" stroke="#7d2450" stroke-width="5" stroke-linejoin="round"/><path d="M-14 -4C-50 -34 -80 -30 -90 -14M14 -4C50 -34 80 -30 90 -14" fill="none" stroke="#7d2450" stroke-width="4" stroke-linecap="round"/><ellipse rx="19" ry="22" fill="#f58fba" stroke="#7d2450" stroke-width="5"/></g>';
  const SCARF = (() => { const c = ['#ee4144', '#f58433', '#fbe96a', '#63bb4e', '#1f93cf', '#6a3390', '#ee4f93']; return '<g stroke="#3a2440" stroke-width="5" stroke-linejoin="round">' + c.map((f, i) => '<path d="M' + (238 + i * 4) + ' ' + (452 + i * 26) + 'L' + (296 + i * 3) + ' ' + (456 + i * 26) + 'V' + (484 + i * 26) + 'H' + (240 + i * 4) + 'Z" fill="' + f + '"/>').join('') + c.map((f, i) => { const x = 186 + i * 25; return '<path d="M' + x + ' ' + (408 + Math.sin(i / 2) * 22) + 'L' + (x + 27) + ' ' + (408 + Math.sin((i + 1) / 2) * 22) + 'V' + (458 + Math.sin((i + 1) / 2) * 20) + 'L' + x + ' ' + (458 + Math.sin(i / 2) * 20) + 'Z" fill="' + f + '"/>'; }).join('') + '</g>'; })();
  const greyOf = (h, a) => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, l = r * .3 + g * .59 + b * .11, m = v => Math.round(v + (l * .93 + 8 - v) * a); return '#' + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1); };
  const RED = '#a3121f', wrapLeg = (x, y, w, c) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-4 0H' + (w + 4) + 'L' + (w + 2) + ' 66H-2Z" fill="#f4eee0" stroke="#6d6558" stroke-width="4" stroke-linejoin="round"/><path d="M-2 18L' + (w + 2) + ' 8M-2 38L' + (w + 2) + ' 28M-2 56L' + (w + 2) + ' 47" stroke="#a89f8e" stroke-width="3.5"/><path d="M' + (w * .3) + ' 22C' + (w * .5) + ' 10 ' + (w * .8) + ' 20 ' + (w * .74) + ' 36C' + (w * .7) + ' 52 ' + (w * .34) + ' 50 ' + (w * .3) + ' 22Z" fill="' + c + '" opacity=".9"/></g>';
  function pony(id, opt) {
    opt = opt || {}; const C = Object.assign({}, CAST[id], opt.cast || {});
    if (opt.grey) { C.coat = greyOf(C.coat, opt.grey); C.mane = C.mane.map(m => greyOf(m, opt.grey)); C.iris = C.iris.map(m => greyOf(m, opt.grey)); if (C.shadow) C.shadow = greyOf(C.shadow, opt.grey); }
    const o = Object.assign({}, EXPR[opt.expr || 'neutral'], opt.o || {});
    const ln = C.line || shade(C.coat, -48), ml = C.mline || shade(C.mane[0], -48), dk = shade(C.coat, -13), hi = shade(C.coat, 40), sh = shade(C.coat, -30), g = 'p' + (++uid), up = C.neck || 0;
    const parts = mane(C.style, C.mane, ml), mshade = '<pattern id="' + g + 'q" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="6" cy="6" r="3.2" fill="' + shade(C.mane[0], -34) + '"/></pattern><linearGradient id="' + g + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#000"/><stop offset=".95" stop-color="#fff"/></linearGradient><mask id="' + g + 'k" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#' + g + 'l)"/></mask>';
    const dotted = h => opt.lite ? h : h + '<g mask="url(#' + g + 'k)">' + h.replace(/<(?:g|\/g)[^>]*>/g, '').replace(/<path [^>]*fill="none"[^>]*>/g, '').replace(/<rect[^>]*>/g, '').replace(/<path [^>]*class="tw"[^>]*>/g, '').replace(/fill="#[0-9a-f]+"/g, 'fill="url(#' + g + 'q)"').replace(/stroke="[^"]*"/g, 'stroke="none"') + '</g>';
    const back = dotted(parts[0]), front = dotted(parts[1]), tail = dotted(parts[2]), ear = o.ear != null ? o.ear : EAR[opt.expr] || 0, tilt = o.tilt != null ? o.tilt : TILT[opt.expr] || 0, TT = ' transform="rotate(' + tilt + ' 276 400)"';
    const wing = opt.clipped ? '<path d="M150 566C120 512 60 500 24 520C4 536 20 566 60 580C100 596 140 594 150 580Z" fill="#f4eee0" stroke="#6d6558" stroke-width="5" stroke-linejoin="round"/><path d="M44 514L62 580M78 508L96 590M112 520L124 592M26 536L146 560" stroke="#a89f8e" stroke-width="4"/><path d="M22 522C40 500 74 512 70 538C66 566 30 560 22 522Z" fill="' + RED + '"/><path d="M34 552C30 576 36 590 32 612M54 560C52 580 56 600 52 634" stroke="' + RED + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M12 524L-14 512M14 536L-18 540" stroke="' + ln + '" stroke-width="7" stroke-linecap="round"/>' : C.bug ? '<g opacity=".72"><path d="M150 540C110 440 20 400 -60 420C-40 470 0 500 40 510C-10 512 -50 530 -70 560C0 590 100 580 150 560Z" fill="#8fd0cf" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/><path d="M130 530C80 470 20 440 -30 432M130 548C70 540 0 544 -44 556" stroke="' + ln + '" stroke-width="3" fill="none"/><path d="M-10 470L10 486L-4 494Z" fill="' + ln + '"/></g>' : C.wings ? '<path d="M150 560C120 500 60 476 -8 492C-26 496 -28 516 -10 520C-28 526 -28 546 -8 550C-20 560 -14 576 4 578C40 608 110 610 150 590Z" fill="' + shade(C.coat, 8) + '" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/><path d="M-10 520C24 516 60 524 84 538M-8 550C24 548 54 554 76 562" fill="none" stroke="' + ln + '" stroke-width="4" stroke-linecap="round"/>' : '';
    const H = C.horn || 0;
    const horn = H ? '<g transform="translate(372 108) rotate(' + (H > 1.2 ? 22 : 13) + ')"><path d="M-25 8L0 ' + (-112 * H) + 'L25 8Q0 18 -25 8Z" fill="' + shade(C.coat, 14) + '" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/><path d="M-19 ' + (-20 * H) + 'Q2 ' + (-10 * H) + ' 18 ' + (-28 * H) + 'M-13 ' + (-48 * H) + 'Q2 ' + (-40 * H) + ' 12 ' + (-56 * H) + 'M-7 ' + (-76 * H) + 'Q1 ' + (-70 * H) + ' 6 ' + (-82 * H) + '" fill="none" stroke="' + ln + '" stroke-width="4" stroke-linecap="round"/></g>' : '';
    const tear = o.tears ? '<g class="tear"><path d="M262 336C254 358 252 376 256 404" stroke="#c9eeff" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M404 320C406 330 404 338 402 344" stroke="#c9eeff" stroke-width="9" fill="none" stroke-linecap="round"/></g>' : '';
    const masc = o.mascara ? '<g fill="none" stroke="#191020" stroke-linecap="round"><path d="M240 322C236 346 242 366 236 398" stroke-width="9"/><path d="M264 334C264 356 260 370 264 432" stroke-width="7"/><path d="M294 332C296 346 292 358 296 376" stroke-width="8"/><path d="M394 316C396 330 392 336 395 344" stroke-width="6"/><path d="M412 308C416 318 414 326 416 334" stroke-width="5"/></g>' : '';
    const bags = o.bags ? '<path d="M230 338Q276 364 326 332M376 324Q400 336 420 316" fill="none" stroke="' + shade(C.coat, -30) + '" stroke-width="6" stroke-linecap="round"/>' : '';
    const crown = C.crown ? '<path d="M206 104L186 40L228 66L250 14L282 60L320 32L316 88C276 76 236 82 206 104Z" fill="#17162c" stroke="#0a0a18" stroke-width="5" stroke-linejoin="round"/>' : '';
    const collar = id === 'luna' ? '<path d="M196 446C240 480 310 478 350 440C378 480 392 530 384 566C330 600 230 580 178 470Z" fill="#17162c" stroke="#0a0a18" stroke-width="5" stroke-linejoin="round"/><path d="M322 504a26 26 0 1 0 20 42a30 30 0 0 1-20-42z" fill="#eef3ff"/>' : '';
    const holes = C.bug ? '<g fill="#0c0f13"><ellipse cx="-36" cy="742" rx="15" ry="24" transform="rotate(12 -36 742)"/><ellipse cx="-14" cy="806" rx="12" ry="18"/><ellipse cx="-62" cy="820" rx="9" ry="14"/><ellipse cx="270" cy="742" rx="16" ry="25"/><ellipse cx="300" cy="806" rx="11" ry="17"/><ellipse cx="250" cy="822" rx="9" ry="14"/></g><path d="M96 512C90 560 92 610 104 652M136 510C130 560 132 612 144 656M176 512C170 560 172 612 184 650" stroke="#0c0f13" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M116 514C112 560 114 606 124 646M156 512C152 560 154 610 164 646" stroke="#59636f" stroke-width="5" fill="none" stroke-linecap="round"/>' : '';
    const bands = opt.bandage ? wrapLeg(222, 744, 108, opt.blood || RED) + (opt.bandage > 1 ? wrapLeg(-78, 754, 98, opt.blood || RED) : '') : '';
    const badge = C.badge ? '<g transform="translate(236 520) rotate(5)"><rect width="120" height="68" rx="6" fill="#fffdf4" stroke="#7b4b5e" stroke-width="4"/><path d="M0 6Q0 0 6 0H114Q120 0 120 6V20H0Z" fill="#e9578a"/><text class="bname" x="60" y="52" text-anchor="middle" font-family="Gochi" font-size="28" fill="#3a2a3a">' + (opt.badge || '') + '</text></g>' : '';
    const mk = opt.nomark ? '' : '<g transform="translate(-20 572) scale(' + (id === 'luna' ? .95 : .86) + ')">' + (MARK[id] || (id[0] === 't' && id !== 'truth' ? TM[+id.slice(1) % 5] : '')) + '</g>';
    const dots = (n, r) => '<pattern id="' + g + n + '" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="6.5" cy="6.5" r="' + r + '" fill="' + sh + '"/></pattern>';
    return '<svg class="pony ' + (opt.cls || '') + '" viewBox="-360 -70 940 970" xmlns="http://www.w3.org/2000/svg" ' + (opt.attr || '') + '><defs>' + mshade + dots('s', 4.4) + dots('t', 2.8) +
      '<radialGradient id="' + g + 'b"><stop offset="0" stop-color="#ff5f8a" stop-opacity=".55"/><stop offset="1" stop-color="#ff5f8a" stop-opacity="0"/></radialGradient><clipPath id="' + g + 'h"><path d="' + HEAD + '"/></clipPath><clipPath id="' + g + 'n"><path d="' + (opt.fly ? BODY_FLY : BODY) + '"/></clipPath></defs><g class="breathe">' + (opt.lite || opt.fly ? '' : '<ellipse cx="150" cy="884" rx="330" ry="20" fill="#2b1a30" opacity=".22"/>') + tail +
      '<path d="' + (opt.fly ? FAR_FLY : FAR) + '" fill="' + shade(C.coat, -16) + '" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/>' + (up ? '<path d="M200 ' + (366 - up) + 'L204 380C210 420 210 440 190 462H340L342 400V' + (366 - up) + 'Z" fill="' + C.coat + '" stroke="' + ln + '" stroke-width="5"/>' : '') +
      '<path d="' + (opt.fly ? BODY_FLY : BODY) + '" fill="' + C.coat + '" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#' + g + 'n)">' + (up ? '<rect x="207" y="352" width="132" height="60" fill="' + C.coat + '"/>' : '') +
      '<path d="M150 ' + (370 - up) + 'C230 ' + (480 - up) + ' 320 ' + (456 - up) + ' 400 ' + (370 - up) + 'V' + (330 - up) + 'H150Z" fill="url(#' + g + 's)"/><path d="M-110 560C-96 650 -20 690 80 640C140 624 230 640 330 610L372 640L330 700H60L-60 720L-110 700Z" fill="url(#' + g + 't)"/><path d="M-110 640C-60 720 -80 800 -110 900H-60C-40 820 -40 740 -50 690ZM214 660C240 740 236 820 214 900H256C268 820 262 730 250 668Z" fill="url(#' + g + 's)"/><path d="M352 512C362 540 364 566 358 596M-60 500C-40 488 -20 484 0 484" stroke="' + hi + '" stroke-width="11" fill="none" stroke-linecap="round"/></g>' +
      (opt.fly ? '' : '<path d="M232 672C228 640 236 610 254 588M80 668C88 640 84 612 70 594" fill="none" stroke="' + ln + '" stroke-width="5" stroke-linecap="round"/>') + mk + holes + bands + (opt.fly && opt.nowing || opt.clipped ? '' : wing) + '<g transform="translate(0 ' + (-up) + ')"><g class="mback"' + TT + '>' + back + '</g></g>' + (opt.clipped ? '<g transform="translate(-36 6)">' + wing + '</g>' : '') + collar + badge +
      '<g transform="translate(0 ' + (-up) + ')"><g class="head"' + TT + '><path transform="rotate(' + (-ear * .6) + ' 416 150)" d="M392 146C382 96 398 60 436 36C456 78 458 130 440 170Z" fill="' + dk + '" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/><path d="' + HEAD + '" fill="' + C.coat + '" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#' + g + 'h)"><path d="M150 200C156 320 220 388 350 388L450 384L330 440L120 420L110 180Z" fill="url(#' + g + 't)"/><path d="M446 296Q462 304 464 318" stroke="' + hi + '" stroke-width="9" fill="none" stroke-linecap="round"/>' + (o.blush ? '<ellipse cx="236" cy="350" rx="46" ry="24" fill="url(#' + g + 'b)"/><ellipse cx="420" cy="324" rx="26" ry="16" fill="url(#' + g + 'b)"/>' : '') + '</g>' +
      (C.freckles ? '<g fill="' + shade(C.coat, 62) + '"><circle cx="216" cy="338" r="6.5"/><circle cx="238" cy="354" r="6.5"/><circle cx="244" cy="332" r="6.5"/><circle cx="426" cy="322" r="4.5"/><circle cx="414" cy="330" r="4.5"/></g>' : '') +
      eye(393, 244, 35, 72, o, C, ln, false) + eye(276, 250, 60, 84, o, C, ln, true) + bags + masc + '<path d="M460 320q5 3 4 8" fill="none" stroke="' + ln + '" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="m0">' + MOUTH[o.mouth](ln) + '</g>' + (o.gore ? '<g fill="none" stroke="' + RED + '" stroke-linecap="round"><path d="M368 348C360 366 364 384 358 410" stroke-width="10"/><path d="M382 382C380 398 384 412 380 432" stroke-width="8"/><path d="M454 352C460 364 456 374 460 386" stroke-width="8"/><path d="M410 402V424" stroke-width="7"/></g>' : '') + (/rictus|grin|sewn/.test(o.mouth) ? '' : '<g class="m1" style="display:none">' + MOUTH.talk(ln) + '</g>') + tear +
      '<g transform="rotate(' + ear + ' 216 152)"><path d="M184 178C132 140 116 60 146 -6C202 22 246 78 250 146Z" fill="' + C.coat + '" stroke="' + ln + '" stroke-width="5" stroke-linejoin="round"/><path d="M194 150C164 116 152 74 162 34C196 60 218 96 226 132Z" fill="' + shade(C.coat, -20) + '"/></g>' + front + horn + crown + (C.bow ? BOW : '') + (C.scarf ? '' : '') + (C.hat && !opt.nohat ? '<g transform="translate(-14 -16) scale(1.08)">' + HAT + '</g>' : '') + '</g></g>' + (C.scarf ? SCARF : '') + '</g>' + (opt.over || '') + '</svg>';
  }
  const HAT = `<g class="hat"><path d="M140 128C190 160 420 160 486 92C500 116 470 160 400 178C300 200 170 186 128 152C120 140 128 128 140 128Z" fill="#b8793f" stroke="#6b4120" stroke-width="5" stroke-linejoin="round"/><path d="M200 146C190 80 206 14 262 14C284 14 292 30 312 28C334 26 344 8 370 14C410 26 418 80 424 126C360 156 260 162 200 146Z" fill="#d29a5b" stroke="#6b4120" stroke-width="5" stroke-linejoin="round"/><path d="M200 128C260 146 360 142 420 108L424 126C360 156 260 162 200 146Z" fill="#8a3f2c" stroke="#6b4120" stroke-width="4"/><path d="M262 14C280 40 292 40 312 28" fill="none" stroke="#6b4120" stroke-width="4"/></g>`;

  /* ---------- a pony nobody has coloured in ---------- */
  function blank(o) {
    o = o || {}; const p = '#a39a8a', L = (d, w, da) => '<path d="' + d + '" fill="none" stroke="' + p + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (da ? ' stroke-dasharray="' + da + '"' : '') + '/>', T = (x, y, t) => '<text x="' + x + '" y="' + y + '" font-family="Gochi" font-size="30" fill="' + p + '">' + t + '</text>';
    const guides = o.plain ? '' : '<g class="guides">' + L('M300 74A176 176 0 1 1 299 74M124 250Q300 300 476 250M330 72Q372 250 330 424', 3, '14 9') + L('M130 566A150 118 0 1 1 129 566M330 560A92 92 0 1 1 329 560', 3, '14 9') + L('M480 120L560 70H640M388 500L560 470H640M-60 590L-200 690H-290') + T(652, 80, 'mane:') + T(652, 480, 'coat:') + T(-360, 680, 'mark:') + L('M728 84H830M724 484H830M-290 712H-200', 3) + L('M-330 -40V0M-350 -20H-310M800 860V900M780 880H820') + '<circle cx="-330" cy="-20" r="13" fill="none" stroke="' + p + '" stroke-width="3"/><circle cx="800" cy="880" r="13" fill="none" stroke="' + p + '" stroke-width="3"/></g>';
    return pony('truth', { expr: o.expr || 'neutral', attr: o.attr, cls: 'blankp', nomark: 1, badge: o.badge, o: { noiris: !o.eyes }, over: guides, cast: o.scarf ? { scarf: 1 } : {} });
  }

  /* Dot: the little heart who helps you */
  function dot(mood) {
    const m = mood || 'happy';
    const face = { happy: `<ellipse cx="-17" cy="-10" rx="6" ry="9"/><ellipse cx="17" cy="-10" rx="6" ry="9"/><path d="M-13 8Q0 24 13 8" fill="none" stroke="#5b1430" stroke-width="5" stroke-linecap="round"/>`,
      joy: `<path d="M-26 -8Q-17 -22 -8 -8M8 -8Q17 -22 26 -8" fill="none" stroke="#5b1430" stroke-width="6" stroke-linecap="round"/><path d="M-15 6H15Q12 28 0 28Q-12 28 -15 6Z"/>`,
      hungry: `<path d="M-27 -6Q-17 -20 -8 -6M8 -6Q17 -20 27 -6" fill="none" stroke="#5b1430" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="18" rx="13" ry="15"/><path d="M-10 24Q0 16 10 24Q6 33 0 33Q-6 33 -10 24Z" fill="#f08a9c"/>`,
      stare: `<ellipse cx="-17" cy="-10" rx="6" ry="9"/><ellipse cx="17" cy="-10" rx="6" ry="9"/><path d="M-9 14H9" fill="none" stroke="#5b1430" stroke-width="5" stroke-linecap="round"/>`,
      pout: `<ellipse cx="-17" cy="-8" rx="6" ry="8"/><ellipse cx="17" cy="-8" rx="6" ry="8"/><path d="M-10 16Q0 6 10 16M-28 -26L-10 -20M28 -26L10 -20" fill="none" stroke="#5b1430" stroke-width="5" stroke-linecap="round"/>` }[m];
    return `<svg class="dotsvg" viewBox="-70 -70 140 140" xmlns="http://www.w3.org/2000/svg"><path class="dotbody" d="M0 58C-84 6 -78 -54 -40 -58C-16 -60 -4 -44 0 -32C4 -44 16 -60 40 -58C78 -54 84 6 0 58Z" fill="#ff6f9f" stroke="#b72f63" stroke-width="5"/><path d="M-48 -36C-42 -46 -32 -48 -24 -44" stroke="#ffd0e0" stroke-width="8" fill="none" stroke-linecap="round"/><g fill="#5b1430">${face}</g></svg>`;
  }

  window.Art = { greyOf, pony, blank, dot, CAST, EXPR, shade, HAT };
})();
