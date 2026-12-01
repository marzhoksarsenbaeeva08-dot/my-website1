// Мобильді мәзір
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

function closeMenu() {
  menu.classList.remove('open');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// Скролл кезінде көлеңке және белсенді сілтеме
const links = [...menu.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));

function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 10);
  const y = window.scrollY + 120;
  let current = 0;
  sections.forEach((s, i) => { if (s.offsetTop <= y) current = i; });
  links.forEach((a, i) => a.classList.toggle('active', i === current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Элементтердің пайда болуы
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Санауыш анимациясы
function countUp(el) {
  const target = +el.dataset.count;
  const start = performance.now();
  const dur = 1400;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
document.querySelectorAll('[data-count]').forEach(countUp);

// Диаграмма бағандары
const bars = document.getElementById('bars');
const barObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    bars.querySelectorAll('.bar').forEach(b => {
      b.querySelector('i').style.width = (+b.dataset.v / 700 * 100) + '%';
    });
    barObs.disconnect();
  }
}, { threshold: 0.3 });
barObs.observe(bars);

// Технология қойындылары
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('on'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('on'));
    tab.classList.add('on');
    document.getElementById(tab.dataset.tab).classList.add('on');
  });
});

// Глицерин үлгілері (нақты нәтиже жоқ, тек жоспар)
const sampleText = {
  '0': 'А үлгісі: 2 г пектин + 100 мл су, глицеринсіз. Бақылау үлгісі ретінде қарастырылады.',
  '0.5': 'B үлгісі: 2 г пектин + 100 мл су + 0,5 г глицерин. Бастапқы тәжірибелік рецептура.',
  '1': 'C үлгісі: 2 г пектин + 100 мл су + 1 г глицерин. Глицерині көп құрам.'
};
const out = document.getElementById('sample-out');
function showSample(g) {
  out.innerHTML = '<div class="drop"></div><div><p>' + sampleText[g] + '</p>' +
    '<ul><li>Қалыңдығы: өлшенеді</li><li>Иілгіштігі: тексеріледі</li><li>Беріктігі: салыстырылады</li></ul></div>';
}
document.querySelectorAll('.sample').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.sample').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    showSample(btn.dataset.g);
  });
});
showSample('0');
