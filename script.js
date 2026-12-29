/* Curated gallery, filtering, accessible image viewer and mobile navigation. */
'use strict';

// Asset paths stay relative so the same files work on the existing host.
const photos = [
  ['talia/39.webp', 'spaces', 'حديقة داخل القاعة', 1280, 854],
  ['12.jpeg', 'spaces', 'احتفال بين الخضرة والورد', 1280, 854],
  ['talia/30.webp', 'stages', 'قبّة بأعمدة ورديّة', 896, 1280],
  ['8.jpeg', 'stages', 'ورديّ بتفاصيل ذهبية', 1280, 854],
  ['talia/26.webp', 'spaces', 'ممر بين الشموع والخضرة', 1126, 1280],
  ['14.jpeg', 'details', 'تفاصيل الطاولة والورد', 1280, 854],
  ['talia/38.webp', 'details', 'تدرّجات الورد والشموع', 898, 1280],
  ['WhatsApp Image 2026-11-18 at 11.49.20 AM.jpeg', 'stages', 'الضوء والورد في مشهد واحد', 866, 1280],
  ['talia/19.webp', 'stages', 'مدخل بستائر مزهرة', 1280, 882],
  ['WhatsApp Image 2026-11-18 at 11.49.21 AM.jpeg', 'details', 'الشموع والورد الوردي', 888, 1280],
  ['talia/01.webp', 'spaces', 'جلسة حول النافورة', 854, 1280],
  ['WhatsApp Image 2026-11-18 at 11.49.17 AM.jpeg', 'spaces', 'جلسات في الهواء الطلق', 1280, 862],
  ['talia/13.webp', 'stages', 'كوشة بخلفية زهرية', 914, 1280],
  ['24.jpeg', 'spaces', 'ألوان تحت ضوء النهار', 1280, 854],
  ['talia/18.webp', 'stages', 'ركن استقبال بنقوش ورديّة', 854, 1280],
  ['33.jpeg', 'stages', 'مدخل بطابع خاص', 854, 1280],
  ['talia/16.webp', 'details', 'أغصان الورد على ضوء الشموع', 854, 1280],
  ['16.jpeg', 'details', 'تفاصيل بلون الشمس', 1280, 964],
  ['talia/03.webp', 'spaces', 'شاشة تكتب الاسم بالورد', 1280, 854],
  ['WhatsApp Image 2026-11-18 at 11.49.22 AM (1).jpeg', 'spaces', 'تناسق المساحة والتفاصيل', 1280, 882],
  ['talia/09.webp', 'stages', 'أعمدة ترحيب ورديّة', 854, 1280],
  ['WhatsApp Image 2026-11-18 at 11.49.22 AM.jpeg', 'details', 'ورد على ضوء الشموع', 904, 1280],
  ['talia/04.webp', 'details', 'سلة ورد على دانتيل', 876, 1280],
  ['WhatsApp Image 2026-11-18 at 11.49.19 AM (2).jpeg', 'stages', 'أركان تحكي المناسبة', 888, 1280],
  ['talia/28.webp', 'spaces', 'المسرح والشاشة', 868, 1280],
  ['1.jpeg', 'stages', 'استقبال بألوان الورد', 854, 1280],
  ['talia/15.webp', 'stages', 'إطلالة تحت القبّة', 854, 1280],
  ['2.jpeg', 'spaces', 'تنسيق حول المسبح', 1280, 854],
  ['talia/12.webp', 'details', 'فانوس وتوليب', 878, 1280],
  ['11.jpeg', 'details', 'طاولة بين الأشجار', 1280, 854],
  ['talia/36.webp', 'stages', 'ممر الورد المضيء', 854, 1280],
  ['13.jpeg', 'stages', 'كوشة بتفاصيل كلاسيكية', 1280, 850],
  ['talia/33.webp', 'details', 'سلال الخضرة والتوليب', 898, 1280],
  ['18.jpeg', 'stages', 'ركن استقبال أخضر', 1280, 902],
  ['talia/23.webp', 'stages', 'مدخل الحديقة المضيئة', 1280, 866],
  ['19.jpeg', 'spaces', 'أجواء المساء', 960, 1280],
  ['talia/02.webp', 'spaces', 'المسرح من بين الورد', 1280, 854],
  ['20.jpeg', 'details', 'الورد على الطاولة', 900, 1280],
  ['talia/20.webp', 'details', 'مظلة دانتيل بيضاء', 900, 1280],
  ['21.jpeg', 'stages', 'تنسيق هادئ للمشهد الرئيسي', 854, 1280],
  ['talia/32.webp', 'stages', 'جدار الحديقة', 854, 1280],
  ['22.jpeg', 'stages', 'ركن بتدرّجات خضراء', 854, 1280],
  ['talia/21.webp', 'details', 'نافورة بين التوليب', 862, 1280],
  ['23.jpeg', 'spaces', 'جلسة مضيئة', 854, 1280],
  ['talia/14.webp', 'stages', 'القبّة والنافورة', 898, 1280],
  ['25.jpeg', 'stages', 'خلفية بألوان مرحة', 890, 1280],
  ['talia/17.webp', 'details', 'توليب في مزهرية نحاسية', 862, 1280],
  ['26.jpeg', 'stages', 'تفاصيل المدخل', 946, 1280],
  ['talia/08.webp', 'stages', 'خلفية بألوان الغروب', 854, 1280],
  ['27.jpeg', 'details', 'لمسات تراثية', 1170, 879],
  ['talia/31.webp', 'details', 'شموع وكرات خضراء', 904, 1280],
  ['28.jpeg', 'details', 'تنسيق طاولات المساء', 1170, 1041],
  ['talia/11.webp', 'stages', 'لوحة الاستقبال', 876, 1280],
  ['29.jpeg', 'details', 'تجهيزات الضيافة', 882, 1280],
  ['talia/35.webp', 'details', 'لمسات ذهبية', 854, 1280],
  ['30.jpeg', 'stages', 'ورد وألوان', 1280, 854],
  ['talia/10.webp', 'stages', 'تفاصيل ركن الاستقبال', 888, 1280],
  ['31.jpeg', 'spaces', 'تفاصيل استقبال الضيوف', 1280, 784],
  ['talia/22.webp', 'details', 'نحاس ووسائد ورديّة', 854, 1280],
  ['32.jpeg', 'spaces', 'مشهد احتفال داخلي', 964, 1280],
  ['talia/34.webp', 'stages', 'ترحيب بين النخيل', 854, 1280],
  ['3.jpeg', 'stages', 'الورد في مقدّمة المشهد', 1280, 828],
  ['talia/27.webp', 'details', 'إبريق نحاسي وتوليب', 844, 1280],
  ['4.jpeg', 'details', 'ركن من شو قروب', 858, 1280],
  ['talia/37.webp', 'details', 'فانوس كلاسيكي', 854, 1280],
  ['5.jpeg', 'details', 'تقديم بتفاصيل خاصة', 1280, 868],
  ['talia/05.webp', 'details', 'دانتيل ورديّ', 854, 1280],
  ['6.jpeg', 'spaces', 'أجواء حديقة', 1280, 854],
  ['talia/29.webp', 'details', 'شموع على حافة المسرح', 866, 1280],
  ['7.jpeg', 'spaces', 'ألوان وتنسيق', 1280, 854],
  ['talia/07.webp', 'details', 'نحاسيات في الضوء', 854, 1280],
  ['9.jpeg', 'details', 'تفاصيل الورد', 854, 1280],
  ['talia/25.webp', 'details', 'إطار بورد ناعم', 858, 1280],
  ['10.jpeg', 'stages', 'خلفية كلاسيكية', 854, 1280],
  ['talia/24.webp', 'details', 'توقيع شو قروب', 854, 1280],
  ['talia/06.webp', 'details', 'شموع بيضاء على صينية نحاس', 878, 1280],
];
const gallery = document.getElementById('gallery');
const more = document.getElementById('show-more');
const dialog = document.getElementById('lightbox');
const viewer = document.getElementById('lightbox-photo');
let activeFilter = 'all';
let visibleCount = 9;
let activePhoto = 0;
let lastTrigger = null;

function selectedPhotos() {
  return photos.filter(photo => activeFilter === 'all' || photo[1] === activeFilter);
}

// Build gallery content from the curated list without HTML string injection.
function renderGallery() {
  const selected = selectedPhotos();
  gallery.replaceChildren();
  selected.slice(0, visibleCount).forEach((photo, index) => {
    const article = document.createElement('article');
    article.className = 'work';
    const figure = document.createElement('figure');
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'تكبير الصورة: ' + photo[2]);
    const img = document.createElement('img');
    img.src = 'images/' + photo[0];
    img.alt = photo[2];
    img.width = photo[3];
    img.height = photo[4];
    img.loading = 'lazy';
    img.decoding = 'async';
    const zoom = document.createElement('span');
    zoom.className = 'zoom';
    zoom.textContent = '＋';
    zoom.setAttribute('aria-hidden', 'true');
    button.append(img, zoom);
    button.addEventListener('click', () => openPhoto(index, button));
    const caption = document.createElement('figcaption');
    const title = document.createElement('span');
    title.textContent = photo[2];
    const number = document.createElement('small');
    number.textContent = String(index + 1).padStart(2, '0');
    caption.append(title, number);
    figure.append(button, caption);
    article.append(figure);
    gallery.append(article);
  });
  more.hidden = selected.length <= visibleCount;
  document.getElementById('gallery-status').textContent =
    'عرض ' + Math.min(visibleCount, selected.length) + ' من ' + selected.length + ' صورة';
  document.dispatchEvent(new Event('showgroup:gallery-updated'));
}

function updateViewer() {
  const selected = selectedPhotos();
  const photo = selected[activePhoto];
  viewer.src = 'images/' + photo[0];
  viewer.alt = photo[2];
  document.getElementById('lightbox-caption').textContent =
    photo[2] + ' — ' + (activePhoto + 1) + ' / ' + selected.length;
}

function openPhoto(index, trigger) {
  activePhoto = index;
  lastTrigger = trigger;
  updateViewer();
  dialog.showModal();
  document.body.classList.add('modal-open');
}

function stepPhoto(direction) {
  activePhoto = (activePhoto + direction + selectedPhotos().length) % selectedPhotos().length;
  updateViewer();
}

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    visibleCount = 9;
    document.querySelectorAll('[data-filter]').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    renderGallery();
  });
});
more.addEventListener('click', () => {
  const firstNewIndex = Math.min(visibleCount, selectedPhotos().length - 1);
  visibleCount += 12;
  renderGallery();
  gallery.children[firstNewIndex]?.querySelector('button').focus({ preventScroll: true });
});
document.getElementById('close-lightbox').addEventListener('click', () => dialog.close());
document.getElementById('previous-photo').addEventListener('click', () => stepPhoto(-1));
document.getElementById('next-photo').addEventListener('click', () => stepPhoto(1));
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  lastTrigger?.focus({ preventScroll: true });
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    stepPhoto(event.key === 'ArrowLeft' ? 1 : -1);
  }
});

// Keep mobile menu state aligned with its accessible expanded state.
const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
document.getElementById('year').textContent = new Date().getFullYear();
renderGallery();
