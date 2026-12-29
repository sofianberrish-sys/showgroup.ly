/* Enhance the existing opening with reversible scroll-driven photographic scenes. */
(() => {
  'use strict';

  const hero = document.querySelector('.hero');
  if (!hero || !window.matchMedia || !window.requestAnimationFrame) return;

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactScreen = window.matchMedia('(max-width: 700px)');
  const journey = document.createElement('div');
  journey.className = 'cinema-journey';
  hero.before(journey);
  journey.append(hero);

  const opening = hero.querySelector('.hero-image');
  const openingCopy = hero.querySelector('.hero-content');
  const shade = hero.querySelector('.hero-shade');
  const world = document.createElement('div');
  world.className = 'cinema-world';
  world.setAttribute('aria-hidden', 'true');
  hero.insertBefore(world, shade);
  world.append(opening);
  const assembly = window.ShowGroupAssembly?.create(world, requestPaint);
  const wall = createWall();
  const pointerCapable = window.matchMedia('(hover: hover) and (pointer: fine)');
  let pointerX = 0;
  let pointerY = 0;

  // جدار الصور: لوحته الوسطى هي مشهد الحديقة نفسه، فتقترب الكاميرا منه دون قطع.
  function createWall() {
    const plane = document.createElement('div');
    plane.className = 'wall';
    plane.setAttribute('aria-hidden', 'true');
    for (let row = 0; row < 7; row++) {
      const line = document.createElement('div');
      line.className = 'wall-row';
      for (let column = 0; column < 5; column++) {
        if (row === 3 && column === 2) {
          line.append(document.createElement('span'));
          continue;
        }
        const tile = document.createElement('img');
        // ترتيب يبدأ بالصفوف الوسطى الظاهرة على كل الشاشات.
        const order = [28, 14, 4, 0, 9, 19, 24][row] + (row === 3 && column > 2 ? column - 1 : column);
        tile.src = 'images/wall/' + String(order % 34 + 1).padStart(2, '0') + '.webp';
        tile.alt = '';
        tile.width = 600;
        tile.height = 400;
        tile.decoding = 'async';
        line.append(tile);
      }
      plane.append(line);
    }
    const light = document.createElement('div');
    light.className = 'wall-light';
    light.append(document.createElement('span'));
    hero.insertBefore(plane, world);
    hero.insertBefore(light, shade);
    return { plane, light };
  }

  const scenes = [
    {
      image: 'images/8.jpeg',
      title: 'نقترب… فتظهر الحكاية.',
      chapter: 'المشهد',
    },
    {
      image: 'images/14.jpeg',
      title: 'وفي كل تفصيلة، أثر.',
      chapter: 'التفاصيل',
    },
  ];

  // Keep scene imagery decorative: the same work is accessible in the gallery.
  const layers = scenes.map((scene, index) => {
    const layer = document.createElement('div');
    layer.className = 'cinema-scene';
    layer.setAttribute('aria-hidden', 'true');
    const image = document.createElement('img');
    image.src = scene.image;
    image.alt = '';
    image.decoding = 'async';
    layer.append(image);
    hero.insertBefore(layer, shade);

    const caption = document.createElement('div');
    caption.className = 'cinema-caption';
    caption.setAttribute('aria-hidden', 'true');
    const title = document.createElement('h2');
    title.textContent = scene.title;
    caption.append(title);
    if (index === scenes.length - 1) {
      caption.classList.add('is-actionable');
      const explore = document.createElement('a');
      explore.className = 'button button-light cinema-explore';
      explore.href = '#portfolio';
      explore.textContent = 'شاهد أعمالنا';
      caption.append(explore);
    }
    caption.inert = true;
    hero.append(caption);
    return { layer, image, caption };
  });

  const controls = document.createElement('div');
  controls.className = 'cinema-controls';
  const chapters = document.createElement('nav');
  chapters.className = 'cinema-chapters';
  chapters.setAttribute('aria-label', 'مشاهد الافتتاحية');
  const stops = [0, .938, .995];
  const chapterLinks = ['البداية', ...scenes.map(scene => scene.chapter)].map((title, i) => {
    const anchor = document.createElement('span');
    anchor.className = 'cinema-anchor';
    anchor.id = 'cinema-chapter-' + i;
    journey.append(anchor);
    const link = document.createElement('a');
    link.href = '#' + anchor.id;
    link.textContent = title;
    link.addEventListener('click', event => {
      event.preventDefault();
      const top = journey.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: i === 0 ? top : top + leadLength() +
          Math.max(0, journey.offsetHeight - window.innerHeight - leadLength()) * stops[i],
        behavior: 'auto',
      });
    });
    chapters.append(link);
    return link;
  });
  const actions = document.createElement('div');
  actions.className = 'cinema-actions';
  const skip = document.createElement('a');
  skip.href = '#intro';
  skip.textContent = 'تخطّي';
  skip.setAttribute('aria-label', 'تخطّي المشهد');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.setAttribute('aria-pressed', 'false');
  actions.append(skip, toggle);
  controls.append(chapters, actions);
  // مؤشر التمرير: قوس يمتلئ بالضوء مع التمرير، والضغط عليه يبدأ المشهد.
  const cue = document.createElement('button');
  cue.type = 'button';
  cue.className = 'scroll-cue';
  cue.innerHTML = '<svg viewBox="0 0 44 62" aria-hidden="true"><defs><clipPath id="cue-arch">' +
    '<path d="M2 60V26C2 14 13 10 22 2c9 8 20 12 20 24v34z"/></clipPath></defs>' +
    '<g clip-path="url(#cue-arch)"><rect class="cue-fill" width="44" height="62"/></g>' +
    '<path class="cue-line" d="M2 60V26C2 14 13 10 22 2c9 8 20 12 20 24v34z"/>' +
    '<path class="cue-arrow" d="M22 22v22m-7-7 7 7 7-7"/></svg><span>مرّر لبدء المشهد</span>';
  cue.addEventListener('click', playOpening);
  let idleTimer = 0;
  let playing = 0;

  // يمرّر الصفحة بهدوء حتى تكتمل الكوشة، ويتوقف فور تدخّل المستخدم.
  function playOpening() {
    const top = journey.getBoundingClientRect().top + window.scrollY;
    const from = window.scrollY;
    const track = journey.offsetHeight - window.innerHeight - leadLength();
    const inside = Math.max(0, from - top - leadLength()) / track;
    const next = [.12, .19, .255, .355, .44, .58, .65, .725, .78, .87, .938, .995].find(stop => stop > inside + .01) || 1;
    const to = top + leadLength() + track * next;
    const duration = Math.min(4200, Math.max(1400, (to - from) / window.innerHeight * 1700));
    const id = ++playing;
    const began = performance.now();
    const step = now => {
      if (id !== playing) return;
      const t = clamp((now - began) / duration);
      window.scrollTo({ top: from + (to - from) * t * t * (3 - 2 * t), behavior: 'instant' });
      if (t < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(type =>
    window.addEventListener(type, () => { playing++; }, { passive: true }));

  // إن توقف الزائر داخل المشهد يعود المؤشر ليذكّره بالمتابعة.
  function waitForIdle() {
    cue.classList.remove('is-idle');
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => cue.classList.add('is-idle'), 1800);
  }

  const buildStatus = document.createElement('p');
  buildStatus.className = 'cinema-build-status';
  buildStatus.setAttribute('aria-live', 'polite');
  hero.append(buildStatus);
  let lastBuildStep = -1;
  const progress = document.createElement('div');
  progress.className = 'cinema-progress';
  progress.setAttribute('aria-hidden', 'true');
  const progressFill = document.createElement('span');
  progress.append(progressFill);
  hero.append(controls, cue, progress);

  const clamp = value => Math.max(0, Math.min(1, value));
  const blend = (value, start, end) => {
    const t = clamp((value - start) / (end - start));
    return t * t * (3 - 2 * t);
  };
  let manualStatic = false;
  let scheduled = false;
  let pageVisible = true;
  let displayedProgress = null;
  let displayedZoom = 0;
  const leadLength = () => window.innerHeight * 1.3;
  let displayedPointerX = 0;
  let displayedPointerY = 0;

  function follow(current, target) {
    return Math.abs(target - current) < .0001 ? target : current + (target - current) * .2;
  }

  // Briefly settle visual motion after input; stop scheduling once it reaches the target.
  function paint() {
    scheduled = false;
    if (motionPreference.matches || manualStatic || !pageVisible) return;
    const rect = journey.getBoundingClientRect();
    const lead = leadLength();
    const target = clamp((-rect.top - lead) /
      Math.max(1, journey.offsetHeight - window.innerHeight - lead));
    const zoomTarget = clamp(-rect.top / lead);
    if (displayedProgress === null || Math.abs(target - displayedProgress) > .35) {
      displayedProgress = target;
      displayedZoom = zoomTarget;
    }
    displayedProgress = follow(displayedProgress, target);
    displayedZoom = follow(displayedZoom, zoomTarget);
    displayedPointerX = follow(displayedPointerX, pointerX);
    displayedPointerY = follow(displayedPointerY, pointerY);
    const p = displayedProgress;
    const depth = compactScreen.matches ? .05 : .1;
    const firstFade = blend(p, .885, .92);
    const secondFade = blend(p, .955, .98);
    const approach = blend(p, .1, .86);
    const build = assembly?.render(p);
    if (build && build.label !== lastBuildStep) {
      buildStatus.textContent = build.label;
      lastBuildStep = build.label;
    }
    const zoom = blend(displayedZoom, 0, 1);
    buildStatus.style.opacity = String((1 - firstFade) * blend(displayedZoom, .92, 1));
    const cameraX = compactScreen.matches ? 0 : displayedPointerX * 5;
    const cameraY = compactScreen.matches ? 0 : displayedPointerY * 3;
    const tile = wall.plane.querySelector('span').offsetWidth / Math.max(1, world.offsetWidth);
    const camera = Math.pow(1.02 / tile, zoom);
    const tilt = -9 * (1 - zoom);
    world.style.transform =
      `translate(-50%, -50%) rotate(${tilt}deg) scale(${tile * camera + depth * approach}) ` +
      `translate(${cameraX * zoom}px, ${cameraY * zoom}px)`;
    wall.plane.style.transform =
      `translate(-50%, -50%) rotate(${tilt}deg) scale(${camera})`;
    wall.plane.style.opacity = String(1 - blend(displayedZoom, .72, 1));
    wall.light.style.opacity = String(1 - blend(displayedZoom, .25, .85));
    wall.light.style.transform =
      `translate3d(${displayedPointerX * 34}vw, ${displayedPointerY * 30}svh, 0)`;
    const onWall = displayedZoom < 1;
    if (onWall === wall.plane.hidden) wall.plane.hidden = wall.light.hidden = !onWall;
    shade.style.opacity = String(blend(displayedZoom, .6, 1));
    controls.classList.toggle('is-opening', displayedZoom < .9);
    const onScene = displayedZoom > .5;
    cue.classList.toggle('is-scene', onScene);
    cue.classList.toggle('is-away', !onScene && displayedZoom > .3 || p > .97);
    cue.style.setProperty('--fill', String(clamp(displayedZoom / .3)));
    const cueName = onScene ? 'تابع المشهد' : 'مرّر لبدء المشهد';
    if (cue.getAttribute('aria-label') !== cueName) cue.setAttribute('aria-label', cueName);
    openingCopy.style.opacity = String(1 - blend(displayedZoom, .12, .42));
    openingCopy.style.transform = `translateY(${-40 * blend(displayedZoom, .12, .42)}px)`;
    openingCopy.inert = displayedZoom > .42;

    layers[0].layer.style.opacity = String(firstFade);
    layers[0].image.style.transform =
      `scale(${1.04 + depth * blend(p, .3, .76)}) translateY(${-2 * blend(p, .3, .76)}%)`;
    layers[1].layer.style.opacity = String(secondFade);
    layers[1].image.style.transform =
      `scale(${1.03 + depth * .7 * blend(p, .68, 1)})`;
    const captionProgress = [
      blend(p, .915, .928) * (1 - blend(p, .948, .958)),
      blend(p, .978, .99),
    ];
    layers.forEach((scene, i) => {
      scene.caption.style.opacity = String(captionProgress[i]);
      scene.caption.style.transform = `translateY(${20 * (1 - captionProgress[i])}px)`;
      scene.caption.setAttribute('aria-hidden', String(captionProgress[i] < .6));
      scene.caption.inert = captionProgress[i] < .6;
    });
    const chapter = p < .9 ? 0 : p < .967 ? 1 : 2;
    chapterLinks.forEach((link, i) => {
      if (i === chapter) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    progressFill.style.transform = `scaleX(${p})`;
    if (p !== target || displayedZoom !== zoomTarget || displayedPointerX !== pointerX || displayedPointerY !== pointerY) {
      requestPaint();
    }
  }

  function requestPaint() {
    if (scheduled || !pageVisible) return;
    scheduled = true;
    window.requestAnimationFrame(paint);
  }

  function updateMode() {
    const isStatic = manualStatic || motionPreference.matches;
    journey.classList.toggle('is-static', isStatic);
    toggle.innerHTML = isStatic
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
    toggle.setAttribute('aria-label', 'إيقاف الحركة');
    toggle.title = isStatic ? 'تشغيل الحركة' : 'إيقاف الحركة';
    toggle.setAttribute('aria-pressed', String(isStatic));
    // A system preference always takes precedence over the optional motion button.
    toggle.disabled = motionPreference.matches;
    if (motionPreference.matches) toggle.title = 'الحركة متوقفة حسب إعدادات جهازك';
    openingCopy.inert = false;
    pointerX = 0;
    pointerY = 0;
    displayedPointerX = 0;
    displayedPointerY = 0;
    displayedProgress = null;
    layers.forEach(scene => {
      scene.caption.setAttribute('aria-hidden', 'true');
      scene.caption.inert = true;
    });
    if (typeof CustomEvent === 'function') {
      document.dispatchEvent(new CustomEvent('showgroup:motion-mode', {
        detail: { static: isStatic },
      }));
    }
    if (isStatic) {
      assembly?.render(1, true);
      buildStatus.style.opacity = '0';
      world.style.transform = 'translate(-50%, -50%)';
      wall.plane.hidden = wall.light.hidden = true;
      shade.style.opacity = '1';
    }
    requestPaint();
  }

  toggle.addEventListener('click', () => {
    const wasInside = journey.getBoundingClientRect().top < 0 &&
      journey.getBoundingClientRect().bottom > window.innerHeight;
    manualStatic = !manualStatic;
    updateMode();
    if (wasInside) journey.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  window.addEventListener('scroll', () => { requestPaint(); waitForIdle(); }, { passive: true });
  window.addEventListener('resize', requestPaint, { passive: true });
  hero.addEventListener('pointermove', event => {
    if (!pointerCapable.matches || manualStatic || motionPreference.matches) return;
    const box = hero.getBoundingClientRect();
    pointerX = Math.max(-1, Math.min(1, event.clientX / window.innerWidth * 2 - 1));
    pointerY = Math.max(-1, Math.min(1, (event.clientY - box.top) / window.innerHeight * 2 - 1));
    requestPaint();
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    pointerX = 0;
    pointerY = 0;
    requestPaint();
  });
  motionPreference.addEventListener('change', updateMode);
  document.addEventListener('visibilitychange', () => {
    pageVisible = !document.hidden;
    if (pageVisible) requestPaint();
  });
  journey.classList.add('is-ready');
  updateMode();
})();
