/* طبقات مشهد البناء بعد ضغطها: نفس الصور والأقنعة السابقة، مدمجة مسبقًا كملفات WebP شفافة. */
(() => {
  'use strict';
  const base = 'images/scene/';
  // [الملف، بداية الظهور، اكتماله، الترتيب، الوصف]
  const stages = [
    ['backdrop', .035, .075, 1, 'خلفية الكوشة'],
    ['platform', .085, .12, 2, 'المنصّة'],
    ['sofa', .13, .165, 3, 'جلسة المنصّة'],
    ['decor', .175, .215, 4, 'ورد الكوشة'],
    ['tables', .225, .29, 5, 'الطاولات'],
    ['chairs', .31, .41, 6, 'الكراسي'],
    ['linen', .43, .47, 7, 'المفارش'],
    ['settings', .49, .53, 7, 'أدوات التقديم'],
    ['flowers', .55, .59, 7, 'ورد الطاولات'],
  ];
  const later = [[.61, 'الممر'], [.69, 'المزهريات'], [.75, 'اللمسة الأخيرة']];
  const fade = (p, a, b) => {
    const t = Math.max(0, Math.min(1, (p - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  function create(world) {
    const add = (name, start, end, depth) => {
      const image = document.createElement('img');
      image.className = 'cinema-photo-layer';
      image.dataset.layer = name;
      image.alt = '';
      image.decoding = 'async';
      image.src = base + name + '.webp';
      image.style.zIndex = String(depth);
      image.hidden = true;
      world.append(image);
      return { nodes: [image], start, end };
    };
    const layers = stages.map(s => add(s[0], s[1], s[2], s[3]));
    layers.push(add('finish', .55, .61, 8));

    // حامل المزهرية الجانبية ومزهريتها يظهران مع ورد الكوشة.
    const support = document.createElement('div');
    support.className = 'cinema-jar-support';
    ['top', 'apron', 'back-left', 'back-right', 'front-left', 'front-right', 'shadow'].forEach(part => {
      const piece = document.createElement('span');
      piece.className = 'cinema-jar-support-' + part;
      support.append(piece);
    });
    const jar = document.createElement('img');
    jar.className = 'cinema-table-vase';
    jar.alt = '';
    jar.src = base + 'bouquet.webp';
    jar.style.zIndex = '4';
    support.hidden = jar.hidden = true;
    world.append(support, jar);
    layers.push({ nodes: [support, jar], start: .175, end: .215 });

    function render(progress, staticMode = false) {
      layers.forEach(({ nodes, start, end }) => {
        const amount = staticMode ? 1 : fade(progress, start, end);
        nodes.forEach(node => {
          node.hidden = amount === 0;
          node.style.opacity = String(amount);
        });
      });
      let step = 0;
      let label = 'المكان قبل التجهيز';
      stages.forEach((s, i) => { if (progress >= s[1]) { step = i + 1; label = s[4]; } });
      later.forEach((s, i) => { if (progress >= s[0]) { step = 10 + i; label = s[1]; } });
      return { step, label };
    }
    return { render };
  }
  window.ShowGroupAssembly = { create, stages };
})();
