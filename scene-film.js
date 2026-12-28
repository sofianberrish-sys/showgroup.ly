/* مشهد التجهيز: لقطات كاملة متطابقة تنتهي بالصورة الحقيقية images/12.jpeg، تُرسم على Canvas حسب التمرير.
   الأسلوب مستوحى من MotionSites «Cinematic Scroll Websites» (MIT): لقطة واحدة متصلة، زمن واحد، ووقفة عند كل مرحلة. */
(() => {
  'use strict';
  const W = 1536;
  const H = 1024;
  const base = 'images/film/';
  // عنصر: [الحركة، x0، y0، x1، y1] بإحداثيات الصورة. الترتيب هو ترتيب الدخول.
  const bands = (move, list) => list.map(b => [move, ...b]);
  // plate: موضع اللقطة داخل الصورة. window: بداية المرحلة ونهايتها. spread: مقدار التتابع بين العناصر.
  const stages = [
    { id: '1', plate: [0, 0, 1536, 1024], window: [.015, .115], spread: .5, label: 'خلفية الكوشة',
      items: [['rise', 600, 80, 990, 514], ['rise', 355, 170, 616, 514], ['rise', 978, 160, 1262, 514]] },
    { id: '2', plate: [304, 0, 1312, 592], window: [.135, .185], spread: 0, label: 'المنصّة',
      items: [['extend', 470, 470, 1120, 575]] },
    { id: '3', plate: [304, 0, 1312, 592], window: [.205, .25], spread: 0, label: 'جلسة المنصّة',
      items: [['place', 645, 360, 925, 508]] },
    { id: '4', plate: [304, 0, 1312, 592], window: [.265, .35], spread: .68, label: 'ورد الكوشة',
      items: bands('bloom', [[572, 205, 690, 500], [945, 270, 1042, 500], [890, 335, 982, 496],
        [402, 380, 512, 520], [1112, 370, 1212, 522], [560, 395, 660, 502], [498, 425, 592, 526], [958, 395, 1066, 526]]) },
    { id: '5', plate: [0, 320, 1536, 1024], window: [.37, .435], spread: .15, label: 'الطاولات',
      items: [['extend', 0, 430, 600, 900], ['extend', 960, 430, 1536, 900]] },
    { id: '6', plate: [0, 0, 1536, 1024], window: [.455, .575], spread: .12, label: 'الكراسي',
      items: [['sweepLeft', 0, 330, 520, 900], ['sweepRight', 960, 330, 1536, 900]] },
    { id: '8', plate: [0, 328, 1536, 1024], window: [.595, .645], spread: .1, label: 'أدوات التقديم',
      items: [['sweepLeft', 0, 340, 520, 900], ['sweepRight', 960, 340, 1536, 900]] },
    { id: '9', plate: [0, 328, 1536, 1024], window: [.66, .72], spread: .6, label: 'ورد الطاولات',
      items: bands('bloom', [[220, 330, 330, 540], [1110, 330, 1250, 530], [110, 340, 240, 560], [1230, 330, 1370, 550],
        [0, 340, 130, 590], [1350, 340, 1536, 570]]) },
    { id: '10', plate: [328, 512, 1328, 1024], window: [.735, .775], spread: 0, label: 'الممر',
      items: [['extend', 350, 535, 1310, 985]] },
    { id: '11', plate: [0, 0, 1536, 1024], window: [.785, .845], spread: .55, label: 'اللمسة الأخيرة',
      items: [['place', 250, 485, 550, 895], ['place', 980, 485, 1350, 900], ['lift', 385, 765, 965, 1024], ['lift', 895, 850, 1536, 1024]] },
  ];
  const clamp = v => Math.max(0, Math.min(1, v));
  const smooth = t => t * t * (3 - 2 * t);
  const land = t => 1 - Math.pow(1 - t, 3);

  function create(world, notify) {
    const small = Math.min(window.innerWidth, window.innerHeight) * Math.min(window.devicePixelRatio || 1, 3) < 1000 &&
      window.innerWidth < 900;
    const k = small ? .625 : 1;
    const canvas = document.createElement('canvas');
    canvas.className = 'film';
    canvas.width = Math.round(W * k);
    canvas.height = Math.round(H * k);
    canvas.setAttribute('aria-hidden', 'true');
    world.append(canvas);
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    const opening = world.querySelector('.hero-image');
    let last = [0, false];
    let drawn = '';

    const load = src => new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
    });

    // يقصّ كل عنصر من لقطته الكاملة بحواف ناعمة، فيحمل معه ظله وإضاءته الأصليين.
    function cut(stage, plate, matte, [move, x0, y0, x1, y1]) {
      const node = document.createElement('canvas');
      node.width = Math.ceil((x1 - x0) * k);
      node.height = Math.ceil((y1 - y0) * k);
      const c = node.getContext('2d');
      c.scale(k, k);
      c.translate(-x0, -y0);
      const [px, py, qx, qy] = stage.plate;
      c.drawImage(plate, px, py, qx - px, qy - py);
      c.globalCompositeOperation = 'destination-in';
      c.drawImage(matte, 0, 0, W, H);
      const edge = move === 'bloom' ? 24 : 10;
      const feather = (a, b, horizontal, near, far) => {
        const g = horizontal ? c.createLinearGradient(a, 0, b, 0) : c.createLinearGradient(0, a, 0, b);
        const e = edge / (b - a);
        g.addColorStop(0, near ? '#0000' : '#000');
        g.addColorStop(e, '#000');
        g.addColorStop(1 - e, '#000');
        g.addColorStop(1, far ? '#0000' : '#000');
        c.fillStyle = g;
        c.fillRect(x0, y0, x1 - x0, y1 - y0);
      };
      if (move !== 'rise') {
        feather(x0, x1, true, x0 > 0, x1 < W);
        feather(y0, y1, false, true, y1 < H);
      }
      return { move, node, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }

    async function prepare() {
      const suffix = small ? '-s.webp' : '.webp';
      for (const stage of stages) {
        try {
          const [plate, matte] = await Promise.all([load(base + 'p' + stage.id + suffix), load(base + 'm' + stage.id + '.webp')]);
          stage.cuts = stage.items.map(item => cut(stage, plate, matte, item));
          stage.image = plate;
        } catch { continue; }
        drawn = '';
        render(...last);
        notify?.();
      }
    }

    const scratch = document.createElement('canvas');
    // كشف متدرّج: extend من جهة الكوشة نحو المشاهد، و sweep من الكوشة نحو طرفي الصورة.
    function drawReveal(item, t) {
      const { width, height } = item.node;
      scratch.width = width;
      scratch.height = height;
      const c = scratch.getContext('2d');
      c.drawImage(item.node, 0, 0);
      c.globalCompositeOperation = 'destination-in';
      const soft = item.move === 'extend' ? (item.h > 460 ? .3 : item.h > 300 ? .05 : .12) : .34;
      const front = t * (1 + soft);
      const line = { extend: [0, 0, 0, height], sweepLeft: [width, 0, 0, 0], sweepRight: [0, 0, width, 0] }[item.move];
      const g = c.createLinearGradient(...line);
      // منحنى ناعم حتى لا يظهر حد الكشف.
      for (let n = 0; n <= 6; n++) {
        const at = front - soft + soft * n / 6;
        if (at >= 0 && at <= 1) g.addColorStop(at, `rgba(0,0,0,${1 - smooth(n / 6)})`);
      }
      const edgeAlpha = at => 1 - smooth(clamp((at - front + soft) / soft));
      g.addColorStop(0, `rgba(0,0,0,${edgeAlpha(0)})`);
      g.addColorStop(1, `rgba(0,0,0,${edgeAlpha(1)})`);
      c.fillStyle = g;
      c.fillRect(0, 0, width, height);
      ctx.drawImage(scratch, item.x, item.y, item.w, item.h);
    }

    function drawItem(item, t) {
      if (t <= 0) return;
      const { node, x, y, w, h } = item;
      ctx.save();
      if (item.move === 'rise') {
        ctx.beginPath();
        ctx.rect(x, 0, w, y + h);
        ctx.clip();
        ctx.drawImage(node, x, y + (1 - smooth(t)) * h, w, h);
      } else if (/^(extend|sweep)/.test(item.move)) {
        drawReveal(item, smooth(t));
      } else if (item.move === 'bloom') {
        const s = .72 + .28 * land(t);
        ctx.globalAlpha = smooth(clamp(t * 1.7));
        ctx.drawImage(node, x + w * (1 - s) / 2, y + h * (1 - s), w * s, h * s);
      } else {
        const travel = item.move === 'lift' ? h * .55 : -Math.min(46, h * .13);
        ctx.globalAlpha = smooth(clamp(t * 1.8));
        ctx.drawImage(node, x, y + (1 - land(t)) * travel, w, h);
      }
      ctx.restore();
    }

    function drawPlate(stage, alpha) {
      const [px, py, qx, qy] = stage.plate;
      ctx.globalAlpha = alpha;
      ctx.drawImage(stage.image, px, py, qx - px, qy - py);
      ctx.globalAlpha = 1;
    }

    function render(progress, staticMode = false) {
      last = [progress, staticMode];
      const p = staticMode ? 1 : progress;
      let step = 0;
      stages.forEach((stage, i) => { if (p >= stage.window[0]) step = i + 1; });
      const label = p >= .845 ? 'صورة حقيقية من أعمالنا' : step ? stages[step - 1].label : 'المكان قبل التجهيز';
      // لا يُعاد الرسم أثناء الوقفات.
      const active = step ? clamp((p - stages[step - 1].window[0]) / (stages[step - 1].window[1] - stages[step - 1].window[0])) : 0;
      const key = step + ':' + active.toFixed(4);
      if (key === drawn || !(opening.complete && opening.naturalWidth)) return { step, label };
      drawn = key;
      ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(opening, 0, 0, W, H);
      stages.slice(0, step).forEach((stage, i) => {
        if (!stage.image) return;
        const t = i === step - 1 ? active : 1;
        if (t < 1) {
          const count = stage.cuts.length;
          const motion = clamp(t / .85);
          const length = 1 - stage.spread;
          stage.cuts.forEach((item, n) => {
            const start = count > 1 ? stage.spread * n / (count - 1) : 0;
            drawItem(item, clamp((motion - start) / length));
          });
        }
        // تكتمل المرحلة باللقطة الكاملة: ظلالها وانعكاساتها كما هي في الصورة.
        const settle = smooth(clamp((t - .84) / .16));
        if (settle > 0) drawPlate(stage, settle);
      });
      return { step, label };
    }

    opening.addEventListener('load', () => { drawn = ''; render(...last); });
    prepare();
    return { render };
  }
  window.ShowGroupAssembly = { create, stages };
})();
