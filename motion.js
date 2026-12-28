/* حركة الأقسام المرتبطة بالتمرير: العنوان، النص المضيء، الغرف الملوّنة واللقطة العريضة. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.header');
  const journey = document.querySelector('.cinema-journey') || document.querySelector('.hero');
  const rooms = document.querySelector('.rooms');
  const roomList = [...rooms.querySelectorAll('.room')];
  const statement = document.querySelector('.statement');
  const lines = document.querySelector('.intro-lines');
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = t => t * t * (3 - 2 * t);
  let still = reduced.matches;
  let queued = false;

  // التقسيم على مستوى الكلمة فقط: تقسيم الحروف يكسر اتصال الخط العربي.
  function splitWords(root) {
    const words = [];
    [...root.childNodes].forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const parts = node.textContent.split(/(\s+)/).map(part => {
        if (!part.trim()) return document.createTextNode(part);
        const word = document.createElement('span');
        word.className = 'word';
        word.textContent = part;
        word.style.setProperty('--i', words.length);
        words.push(word);
        return word;
      });
      node.replaceWith(...parts);
    });
    return words;
  }
  if (!still) splitWords(document.getElementById('hero-title'));
  const litWords = splitWords(lines);

  function paint() {
    queued = false;
    const vh = window.innerHeight;
    header.classList.toggle('is-solid', journey.getBoundingClientRect().bottom < 80);
    if (still) return;

    const text = lines.getBoundingClientRect();
    if (text.top < vh && text.bottom > 0) {
      const lit = clamp((vh * .85 - text.top) / (text.height + vh * .35)) * (litWords.length + 3);
      litWords.forEach((word, i) => word.style.setProperty('--lit', clamp((lit - i) / 3).toFixed(3)));
    }

    const box = rooms.getBoundingClientRect();
    if (box.top < vh && box.bottom > 0) {
      const q = clamp(-box.top / Math.max(1, box.height - vh)) * 3.5;
      roomList.forEach((room, i) => {
        // كل غرفة تنفتح كقوس من أسفل الشاشة فوق الغرفة السابقة.
        const t = i === 0 ? 1 : ease(clamp((q - (i - 1) - .4) / .6));
        const shut = 1 - t;
        room.style.visibility = t > 0 && q < i + 1.02 ? 'visible' : 'hidden';
        room.style.clipPath = t === 1 ? 'none' :
          `inset(${shut * 100}% ${shut * 38}% 0 ${shut * 38}% round ${shut * 50}vw ${shut * 50}vw 0 0)`;
        room.style.setProperty('--push', (1.22 - .22 * clamp((q - i + .6) / 1.4)).toFixed(4));
      });
    }

    const wide = statement.getBoundingClientRect();
    if (wide.top < vh && wide.bottom > 0) {
      const shut = 1 - ease(clamp((vh - wide.top) / (vh * .95)));
      statement.style.setProperty('--open', shut === 0 ? 'none' :
        `inset(${shut * 12}% ${shut * 30}% 0 round ${shut * 50}vw ${shut * 50}vw 0 0)`);
    }
  }
  function request() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(paint);
  }
  function setMode(value) {
    still = value;
    rooms.classList.toggle('is-live', !still);
    if (still) {
      roomList.forEach(room => room.removeAttribute('style'));
      litWords.forEach(word => word.style.setProperty('--lit', '1'));
      statement.style.removeProperty('--open');
    }
    request();
  }
  document.addEventListener('showgroup:motion-mode', event => setMode(Boolean(event.detail?.static)));
  reduced.addEventListener('change', () => setMode(reduced.matches));
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  setMode(still);
})();
