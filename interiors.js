/*
  أعمال التصميم الداخلي + مخطط 2D لكل مشروع.
  المخططات مرسومة من التصاميم نفسها للتوضيح (بدون قياسات تنفيذية). الوحدة: متر تقريبي.
  p: [رقم الصورة، x، y، زاوية النظر بالدرجات (0 = للأعلى، 90 = لليمين)، وصف عربي، وصف إنجليزي]
*/
const INTERIORS = [
  { id: 'majlis', t: ['مجلس عربي', 'Arabic Majlis'], d: ['جلسة U على طول الغرفة، خشب جوز، أقواس مضاءة ومشربيات.', 'A U-shaped seating room in walnut, with lit arches and mashrabiya panels.'], w: 5, h: 8.6,
    win: [['t', 1.1, 3.9]], door: [['b', 1.8, 3.2, 2]],
    f: [['s', 0, 0, 5, .95], ['s', 0, .95, .95, 4.6], ['s', 4.05, .95, .95, 4.6], ['rug', 1.3, 1.5, 2.4, 3.9], ['tb', 2, 2.5, 1, 1.9], ['cab', 0, 5.9, .5, 2.4], ['cab', 4.5, 5.75, .5, 2.5]],
    p: [[1, 2.5, 7.4, 0, 'من المدخل', 'From the entrance'], [2, 1.5, 6.4, 28, 'زاوية النافذة', 'Window corner'], [3, 2.5, 1.35, 180, 'باتجاه الباب', 'Towards the door'], [4, 3.6, 5.5, -48, 'الجدار الخشبي', 'Walnut wall'], [5, 1.5, 3.4, 90, 'الأقواس', 'The arches'], [6, 3.6, 6.7, -90, 'المكتبة', 'Shelving'], [7, 2.5, 5.2, 180, 'المدخل', 'Entrance']] },
  { id: 'graphite', t: ['مطبخ غرافيت وخشب', 'Graphite & Oak Kitchen'], d: ['جزيرة رخام في الوسط وخزائن بارتفاع كامل.', 'A marble island in the middle and full-height storage.'], w: 5, h: 4.9,
    win: [['t', 1.4, 3.4]], door: [],
    f: [['cab', 0, 0, .65, 4.2], ['cab', .65, 0, 3.7, .65], ['tall', 4.35, 0, .65, 4.2], ['hob', .08, 2, .5, .75], ['sink', 2, .1, .8, .42], ['fr', 4.3, 2, .7, .95], ['isl', 2.05, 1.5, .95, 2.1], ['st', 1.75, 2.1], ['st', 1.75, 2.7], ['st', 1.75, 3.3], ['st', 3.3, 2.1], ['st', 3.3, 2.7], ['st', 3.3, 3.3]],
    p: [[1, 2.5, 4.5, 0, 'المنظر الكامل', 'Full view'], [2, 1.1, 4.4, 32, 'من جهة الفرن', 'From the hob side'], [3, .95, 2.5, 90, 'الجزيرة', 'The island'], [4, 3.9, 2.9, -90, 'جدار الطبخ', 'Cooking wall'], [5, 3.75, 4.3, -34, 'زاوية النافذة', 'Window corner'], [6, 2.5, 1.15, 0, 'المجلى', 'Sink'], [7, 3.55, 1.15, 90, 'الخزائن الطويلة', 'Tall units']] },
  { id: 'walnut', t: ['مطبخ رمادي بطاولة وسط', 'Grey Kitchen with a Bar Table'], d: ['طاولة طعام مدمجة، فيترينا مضاءة، ومخرج للحديقة.', 'A built-in dining bar, a lit glass display, and a garden door.'], w: 5, h: 6.4,
    win: [['t', .9, 2.9]], door: [['t', 3.2, 4, 1]],
    f: [['cab', 0, 0, .7, 1.7], ['cab', .7, 0, 2.2, .62], ['sink', 1.5, .1, .8, .4], ['tall', 0, 1.7, .75, 1.7], ['fr', 0, 2.4, .8, .95], ['gl', 0, 3.4, 1.05, .75], ['cab', 4.3, .5, .7, 3.5], ['hob', 4.4, 1.7, .5, .75], ['isl', 2.05, 1.7, .9, 2.4], ['st', 1.75, 2.1], ['st', 1.75, 2.8], ['st', 1.75, 3.5], ['st', 3.25, 2.1], ['st', 3.25, 2.8], ['st', 3.25, 3.5]],
    p: [[1, 2.5, 5.8, 0, 'المنظر الكامل', 'Full view'], [2, 3.7, 4.6, -30, 'الفيترينا والثلاجة', 'Display and fridge'], [3, 1.35, 4.6, 32, 'جهة الغاز', 'Hob side'], [4, 1.2, 2.2, 90, 'الطاولة', 'The table']] },
  { id: 'classic', t: ['مطبخ كلاسيك أبيض', 'White Classic Kitchen'], d: ['أبواب كلاسيك بإطارات، ركن قهوة بقوس، وثلاجتان.', 'Framed classic doors, an arched coffee corner, and twin fridges.'], w: 6, h: 6,
    win: [['l', 1.5, 3.7]], door: [],
    f: [['cab', 0, 0, .65, 4.6], ['cab', .65, 0, 4.7, .65], ['hob', 2.7, .08, .75, .5], ['sink', .1, 2.2, .42, .8], ['gl', 5.35, .65, .65, .5], ['fr', 5.25, 1.15, .75, 1.05], ['fr', 5.25, 2.2, .75, 1.05], ['gl', 5.35, 3.25, .65, .5], ['tall', 5.35, 3.75, .65, .7], ['isl', 2.6, 1.7, 1.05, 2.1], ['st', 4, 2.1], ['st', 4, 2.75], ['st', 4, 3.4]],
    p: [[1, 3, 5.4, 0, 'المنظر الكامل', 'Full view'], [2, 4.6, 4.7, -40, 'الجزيرة والنافذة', 'Island and window'], [3, 1.3, 4.7, 40, 'جهة الثلاجات', 'Fridge side'], [4, 1.2, 2.75, 90, 'الثلاجتان', 'Twin fridges'], [5, 4.75, 2.75, -90, 'الجزيرة', 'The island'], [6, 3.05, 1.3, 0, 'جدار الطبخ', 'Cooking wall'], [7, 5.3, 5.5, 0, 'ركن القهوة', 'Coffee corner']] },
  { id: 'bedroom', t: ['غرفة نوم رئيسية', 'Master Bedroom'], d: ['ظهر سرير قماش حتى السقف، ركن زينة، وإضاءة دافئة.', 'A ceiling-high upholstered headboard, a vanity corner, and warm light.'], w: 4.8, h: 6.2,
    win: [['l', 1, 2.9]], door: [['t', .3, 1.15, 1]],
    f: [['rug', 1.1, 2, 2.9, 2.4], ['bed', 2.6, 2.1, 2.2, 1.95, 'r'], ['cab', 4.2, 1.4, .6, .55], ['cab', 4.2, 4.2, .6, .55], ['cab', 1.5, 0, 2.2, .45], ['ch', 2.45, .8], ['cab', 0, 3.4, .16, 2.3], ['tvl', .16, 3.9, .07, 1.4]],
    p: [[1, 2.3, 5.7, 0, 'المنظر الكامل', 'Full view'], [2, .75, 3.1, 90, 'السرير', 'The bed'], [3, 2.3, 1.75, 0, 'ركن الزينة', 'Vanity'], [4, 3.9, 5.5, -22, 'جهة التلفزيون', 'TV side']] },
  { id: 'dressing', t: ['غرفة ملابس', 'Dressing Room'], d: ['خزائن حتى السقف بواجهات زجاج مضاءة، مغلقة ومفتوحة.', 'Ceiling-high wardrobes with lit glass fronts, closed and open.'], w: 4.6, h: 3.8,
    win: [], door: [['b', 3.3, 4.15, 1]],
    f: [['tall', .6, 0, 3.4, .62], ['gl', 1.8, 0, 1, .66], ['tall', 0, 0, .6, 1.5], ['gl', 0, .75, .64, .72]],
    p: [[1, 3.3, 3, -28, 'زاوية الخزائن', 'Wardrobe corner'], [2, 2.2, 3.1, 0, 'الأبواب مغلقة', 'Doors closed'], [3, 2.2, 2, 0, 'الأبواب مفتوحة', 'Doors open']] },
  { id: 'youth', t: ['غرفة شبابية', 'Teen Room'], d: ['سرير، مكتب دراسة وخزانة جرّار ضمن مساحة صغيرة.', 'A bed, a study desk and a sliding wardrobe in a compact room.'], w: 4, h: 4.2,
    win: [['r', 1.1, 2.7]], door: [['l', 3, 3.85, 1]],
    f: [['bed', 1.35, 0, 1.25, 2.1, 't'], ['cab', 2.7, 0, .55, .5], ['tall', 0, .5, .6, 2.3], ['cab', 1, 3.65, 2.7, .55], ['ch', 2.7, 3.2], ['pl', 3.7, 3.25]],
    p: [[1, 1.95, 3.5, 0, 'السرير', 'The bed'], [2, 3.5, 1.7, -102, 'الخزانة والمكتب', 'Wardrobe and desk'], [3, .95, 2.6, 78, 'النافذة والمكتب', 'Window and desk'], [4, 1, 3.2, 38, 'زاوية السرير', 'Bed corner'], [5, 2.2, 2.4, 180, 'المكتب', 'The desk']] },
  { id: 'bath', t: ['حمّام رخام', 'Marble Bathroom'], d: ['رخام دافئ، مرآة مضاءة، ودوش خلف جدار زجاج.', 'Warm marble, a lit mirror, and a shower behind glass.'], w: 2.5, h: 3.7,
    win: [['t', .45, 1.05]], door: [['b', .8, 1.6, 1]],
    f: [['shw', 1.2, 0, 1.3, 1.15], ['cab', 0, 1.45, .55, 1.1], ['sink', .08, 1.75, .38, .5], ['wc', 1.85, 1.6], ['rug', .85, 1.7, .75, 1.1]],
    p: [[1, 1.25, 3.2, 0, 'المنظر الكامل', 'Full view'], [2, .9, .6, 180, 'باتجاه الباب', 'Towards the door'], [3, 1.6, 2.75, -80, 'المغسلة', 'Basin']] },
  { id: 'tv', t: ['جدار تلفزيون وموقد', 'TV Wall & Fireplace'], d: ['حجر طبيعي، موقد جانبي، وشرائح خشب بإضاءة مخفية.', 'Natural stone, a corner fire, and timber slats with hidden light.'], w: 5.6, h: 4.2,
    win: [], door: [],
    f: [['stn', .75, 0, 1.15, .4], ['cab', .65, .4, 1.3, .2], ['cab', 1.95, 0, 2.75, .42], ['tvl', 2.2, .02, 2.2, .08], ['slt', 4.7, 0, .6, .1], ['s', 1.5, 3.1, 3, .9], ['rug', 1.3, 1.5, 3.4, 1.9]],
    p: [[1, 2.9, 2.6, 0, 'مواجهة', 'Front'], [2, 1.2, 2.4, 24, 'من جهة الموقد', 'From the fire'], [3, 4.6, 2.4, -26, 'من جهة الخشب', 'From the slats']] },
  { id: 'stairs', t: ['درج وتخزين تحته', 'Staircase with Storage'], d: ['نفس الدرج بثلاث خامات، حتى تختار قبل التنفيذ.', 'One staircase in three finishes, so you choose before building.'], w: 5.2, h: 5,
    win: [], door: [['r', .4, 1.3, 1]],
    f: [['stp', .1, 1.1, 1.05, 3.3, 11], ['cab', .1, .05, 2.2, 1.05], ['stp', 1.25, 1.1, 1.05, 3.3, 11], ['ar', .62, 4.7, .62, 1.3], ['ar', 1.78, 1.3, 1.78, 4.2]],
    p: [[1, 3.9, 4.2, -48, 'بيج فاتح', 'Light greige'], [2, 3.9, 4.2, -48, 'غرافيت وخشب', 'Graphite and walnut'], [3, 3.9, 4.2, -48, 'جوز كامل', 'Full walnut'], [4, 4.6, 2.5, -90, 'منظر جانبي', 'Side view']] },
  { id: 'shop', t: ['محل محمصة وعطارة', 'Roastery & Spice Shop'], d: ['رفوف عرض على ثلاث جدران، وكاشير مضلّع بإضاءة أرضية.', 'Display shelving on three walls and a faceted, underlit cashier desk.'], w: 7.4, h: 7.4,
    win: [], door: [['b', 2.8, 4.6, 2]],
    f: [['cab', 1.6, 0, 4.2, .5], ['bin', 2, .5, 3.4, .75], ['cab', 0, .7, .5, 3], ['cab', 6.95, .4, .45, 5.6], ['bin', 6.15, .8, .8, 5], ['dsk', .7, 4.4], ['col', 3.5, 3.1, .55, .55]],
    p: [[1, 3.6, 6.7, 0, 'من الباب', 'From the door'], [2, 5.4, 5.9, -34, 'جهة الكاشير', 'Cashier side'], [3, 3.7, 2.5, 0, 'جدار البهارات', 'Spice wall'], [4, .9, 6.1, 42, 'من خلف الكاشير', 'Behind the cashier']] }
];

(() => {
  const host = document.getElementById('interiorWorks'); if (!host) return;
  const ln = (d, c = '') => `<path pathLength="1" class="${c}" d="${d}"/>`;
  const R = (x, y, w, h, c = '') => ln(`M${x} ${y}h${w}v${h}h${-w}Z`, c);
  const C = (x, y, r, c = '') => ln(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, c);
  const range = n => Array.from({ length: n }, (_, i) => i);
  // رموز الأثاث
  const F = {
    s: (x, y, w, h) => R(x, y, w, h, 'fu') + (w > h ? range(Math.round(w / .9) - 1).map(i => ln(`M${x + (i + 1) * w / Math.round(w / .9)} ${y + .28}v${h - .28}`)).join('') + ln(`M${x} ${y + .28}h${w}`) : range(Math.round(h / .9) - 1).map(i => ln(`M${x + (x < 1 ? .28 : 0)} ${y + (i + 1) * h / Math.round(h / .9)}h${w - .28}`)).join('') + ln(`M${x + (x < 1 ? .28 : w - .28)} ${y}v${h}`)),
    rug: (x, y, w, h) => R(x, y, w, h, 'th') + R(x + .14, y + .14, w - .28, h - .28, 'th'),
    tb: (x, y, w, h) => R(x, y, w, h, 'fu') + C(x + w / 2, y + h / 2, .18),
    cab: (x, y, w, h) => R(x, y, w, h, 'fu'),
    tall: (x, y, w, h) => R(x, y, w, h, 'fu') + ln(`M${x} ${y}l${w} ${h}M${x + w} ${y}l${-w} ${h}`, 'th'),
    gl: (x, y, w, h) => R(x, y, w, h, 'fu go') + R(x + .08, y + .08, w - .16, h - .16, 'go'),
    hob: (x, y, w, h) => R(x, y, w, h) + [[.28, .28], [.72, .28], [.28, .72], [.72, .72]].map(([a, b]) => C(x + w * a, y + h * b, .085)).join(''),
    sink: (x, y, w, h) => R(x, y, w, h) + C(x + w / 2, y + h / 2, .05),
    fr: (x, y, w, h) => R(x, y, w, h, 'fu dk'),
    isl: (x, y, w, h) => R(x, y, w, h, 'fu') + R(x + .07, y + .07, w - .14, h - .14, 'th'),
    st: (x, y) => C(x, y, .18, 'fu'),
    ch: (x, y) => C(x, y, .24, 'fu'),
    pl: (x, y) => C(x, y, .2, 'fu') + range(6).map(i => ln(`M${x} ${y}L${(x + .3 * Math.cos(i * 1.047)).toFixed(2)} ${(y + .3 * Math.sin(i * 1.047)).toFixed(2)}`)).join(''),
    bed: (x, y, w, h, side) => R(x, y, w, h, 'fu') + (side === 'r' ? ln(`M${x + w - .75} ${y}v${h}`) + R(x + w - .6, y + .15, .42, h / 2 - .22) + R(x + w - .6, y + h / 2 + .07, .42, h / 2 - .22) : ln(`M${x} ${y + .75}h${w}`) + R(x + .18, y + .18, w - .36, .42)),
    tvl: (x, y, w, h) => R(x, y, w, h, 'fu dk'),
    shw: (x, y, w, h) => R(x, y, w, h, 'fu') + ln(`M${x} ${y}l${w} ${h}M${x + w} ${y}l${-w} ${h}`, 'th') + C(x + w / 2, y + h / 2, .1),
    wc: (x, y) => R(x + .45, y, .2, .5, 'fu') + ln(`M${x + .45} ${y + .06}h-.22a.19 .19 0 0 0 0 .38h.22Z`, 'fu'),
    stn: (x, y, w, h) => R(x, y, w, h, 'fu go') + range(5).map(i => ln(`M${x + i * w / 5} ${y + h}l${w / 5} ${-h}`, 'th')).join(''),
    slt: (x, y, w, h) => R(x, y, w, h, 'fu') + range(7).map(i => ln(`M${x + (i + 1) * w / 8} ${y}v${h}`)).join(''),
    stp: (x, y, w, h, n) => R(x, y, w, h, 'fu') + range(n - 1).map(i => ln(`M${x} ${(y + (i + 1) * h / n).toFixed(3)}h${w}`)).join(''),
    ar: (x0, y0, x1, y1) => { const s = Math.sign(y1 - y0); return ln(`M${x0} ${y0}L${x1} ${y1}M${x1 - .12} ${y1 - .2 * s}L${x1} ${y1}L${x1 + .12} ${y1 - .2 * s}`, 'go'); },
    bin: (x, y, w, h) => R(x, y, w, h, 'fu') + (w > h ? range(Math.round(w / .4) - 1).map(i => ln(`M${(x + (i + 1) * w / Math.round(w / .4)).toFixed(2)} ${y}v${h}`, 'th')).join('') + ln(`M${x} ${y + h / 2}h${w}`, 'th') : range(Math.round(h / .4) - 1).map(i => ln(`M${x} ${(y + (i + 1) * h / Math.round(h / .4)).toFixed(2)}h${w}`, 'th')).join('') + ln(`M${x + w / 2} ${y}v${h}`, 'th')),
    dsk: (x, y) => ln(`M${x} ${y}h1.5l.7 .7v1.1h-.6v-.85l-.35 -.35h-1.25Z`, 'fu go'),
    col: (x, y, w, h) => R(x, y, w, h, 'wl')
  };
  const plan = r => {
    const { w, h } = r, T = .18, k_ = Math.max(h / 5.2, w / 6.4, .72); let s = `<path class="wl" fill-rule="evenodd" d="M${-T} ${-T}h${w + 2 * T}v${h + 2 * T}h${-(w + 2 * T)}ZM0 0v${h}h${w}v${-h}Z"/>`;
    const gap = (sd, a, b) => sd === 't' ? [a, -T, b - a, T] : sd === 'b' ? [a, h, b - a, T] : sd === 'l' ? [-T, a, T, b - a] : [w, a, T, b - a];
    r.f.forEach(([k, ...a]) => { s += F[k](...a); });
    r.win.forEach(([sd, a, b]) => { const g = gap(sd, a, b); s += `<rect class="gp" x="${g[0]}" y="${g[1]}" width="${g[2]}" height="${g[3]}"/>` + R(...g) + (g[2] > g[3] ? ln(`M${g[0]} ${g[1] + T / 2}h${g[2]}`) : ln(`M${g[0] + T / 2} ${g[1]}v${g[3]}`)); });
    r.door.forEach(([sd, a, b, n]) => {
      const g = gap(sd, a, b); s += `<rect class="gp" x="${g[0]}" y="${g[1]}" width="${g[2]}" height="${g[3]}"/>`;
      const L_ = (b - a) / n, leaf = (hinge, dir) => { // hinge على خط الجدار، dir اتجاه الفتحة
        if (sd === 't' || sd === 'b') { const y0 = sd === 't' ? 0 : h, sy = sd === 't' ? 1 : -1; return ln(`M${hinge} ${y0}v${sy * L_}A${L_} ${L_} 0 0 ${(dir > 0) === (sy > 0) ? 0 : 1} ${hinge + dir * L_} ${y0}`, 'dr'); }
        const x0 = sd === 'l' ? 0 : w, sx = sd === 'l' ? 1 : -1; return ln(`M${x0} ${hinge}h${sx * L_}A${L_} ${L_} 0 0 ${(dir > 0) === (sx > 0) ? 1 : 0} ${x0} ${hinge + dir * L_}`, 'dr');
      };
      s += leaf(a, 1) + (n > 1 ? leaf(b, -1) : '');
    });
    // نقاط الكاميرا: نقاط متطابقة تتجاور
    const seen = {};
    r.p.forEach(([n, x, y, a, ar, en]) => {
      const k = x + '_' + y, c = seen[k] = (seen[k] || 0) + 1, dx = (c - 1) * .62 * k_;
      s += `<g class="cam" data-n="${n}" role="button" tabindex="0" aria-label="${L('صورة', 'Photo')} ${n}: ${L(ar, en)}" transform="translate(${x - dx} ${y}) scale(${k_.toFixed(2)})"><path class="cone" transform="rotate(${a})" d="M0 0L-.62 -1.15A1.3 1.3 0 0 1 .62 -1.15Z"/><circle class="hit" r=".42"/><circle class="pt" r=".24"/><text y=".09">${n}</text></g>`;
    });
    return `<svg style="--sw:${(k_ * .017).toFixed(3)}" viewBox="${-T - .12} ${-T - .12} ${w + 2 * T + .24} ${h + 2 * T + .24}" direction="ltr" role="group" aria-label="${L('مخطط', 'Plan of')} ${L(...r.t)}">${s}</svg>`;
  };
  const src = (r, n) => `assets/interior/works/${r.id}-${n}.jpg`;

  host.innerHTML = `<nav class="iw-idx wrap" aria-label="${L('المشاريع', 'Projects')}">${INTERIORS.map(r => `<a href="#iw-${r.id}">${L(...r.t)}</a>`).join('')}</nav>` +
    INTERIORS.map((r, i) => `<article class="iw wrap${r.id === 'bath' ? ' tallp' : ''}" id="iw-${r.id}">
    <div class="iw-stage"><div class="iw-tilt">${r.p.map(([n, , , , ar, en]) => `<button type="button" class="iw-ph${n === 1 ? ' on' : ''}" data-n="${n}" data-img="${src(r, n)}" data-g="iw-${r.id}"${n === 1 ? '' : ' tabindex="-1"'}><img ${n === 1 ? 'src' : 'data-src'}="${src(r, n)}" alt="${L(...r.t)}: ${L(ar, en)}" loading="lazy"></button>`).join('')}</div>
      <p class="iw-cap" aria-live="polite">${L(r.p[0][4], r.p[0][5])}</p></div>
    <div class="iw-side">
      <h3>${L(...r.t)}</h3><p>${L(...r.d)}</p>
      <div class="iw-plan"><div class="iw-sheet">${plan(r)}</div></div>
      <p class="iw-tip">${L('اضغط رقم الكاميرا على المخطط لتشوف المكان من نفس النقطة.', 'Press a camera number on the plan to see the room from that spot.')}</p>
    </div></article>`).join('');

  host.querySelectorAll('.iw').forEach((el, k) => {
    const r = INTERIORS[k], phs = [...el.querySelectorAll('.iw-ph')], cams = [...el.querySelectorAll('.cam')], cap = el.querySelector('.iw-cap');
    const pick = n => {
      phs.forEach(b => { const on = +b.dataset.n === n, im = b.firstElementChild; if (on && im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } b.classList.toggle('on', on); b.tabIndex = on ? 0 : -1; });
      cams.forEach(c => { const on = +c.dataset.n === n; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); if (on) c.parentNode.append(c); });
      const q = r.p[n - 1]; cap.textContent = L(q[4], q[5]);
    };
    cams.forEach(c => {
      const n = +c.dataset.n; c.addEventListener('click', () => pick(n));
      c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(n); c.focus(); } });
      c.addEventListener('pointerenter', () => { const im = phs[n - 1].firstElementChild; if (im.dataset.src) new Image().src = im.dataset.src; });
    });
    pick(1);
    const st = el.querySelector('.iw-stage'), tl = el.querySelector('.iw-tilt');
    if (matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      st.addEventListener('pointermove', e => { const b = st.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; tl.style.transform = `rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`; });
      st.addEventListener('pointerleave', () => { tl.style.transform = ''; });
    }
  });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { threshold: .22 });
  host.querySelectorAll('.iw').forEach(e => io.observe(e));
})();
