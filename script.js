/* ==========================================================
   NEXORA Digital Solutions - script.js
   EDIT HERE: the PROJECTS array below is where you add real
   images, URLs and descriptions for each portfolio project.
   ========================================================== */

/* ---------- PORTFOLIO DATA ---------- */
const CATEGORIES = {
  business: 'Business & Corporate',
  service: 'Service Websites',
  landing: 'Landing Pages',
  ecommerce: 'Ecommerce / WooCommerce',
  hotel: 'Hotel Websites',
  listing: 'Listing & Directory',
  figma: 'Figma to WordPress'
};

/* For each project:
   image: DEFAULT is images/<project-name>.jpg (e.g. images/wildlife-care.jpg). Just save your screenshot
          with that name in the images folder, or set image: 'images/other-name.jpg'. If the file is
          missing, a clean "Screenshot coming soon" placeholder is shown.
   url: live link ('' = shown as "Link not available yet", not clickable)
   description: short text ('' = hidden) */
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const PROJECTS = [
  { name: 'Wildlife Care', url: 'https://www.wildlifecareinc.com/', cats: ['business'], image: 'images/Business Website images/Wildlife Care INC Responsive Website Showcase.png' },
  { name: 'FBL Clinical Research', url: 'https://fblclinregconsultingllc.com/', cats: ['business', 'ecommerce'], image: 'images/Business Website images/FBL ClinWriters Responsive Website Showcase.png' },
  { name: 'The North Scout Group', url: 'https://thenorthscoutgroup.com/', cats: ['business'], image: 'images/Business Website images/The North Scout Website Showcase.png' },
  { name: 'Bolieu Immobilier', url: 'https://pink-narwhal-819639.hostingersite.com/', cats: ['figma'], image: 'images/figma website image/Bolieu Immobilier Responsive Showcase.png' },
  { name: 'Parade Hotel', url: 'https://paradehotel.wpenginepowered.com/menu/', cats: ['hotel'], image: 'images/hotel wesbite images/Parade Hotel Waterfront Event Mockup.png' },
  { name: 'AP Pool & Spa', url: 'https://appoolspanantucket.com/', cats: ['service', 'landing'], image: 'images/landing page website images/AP Pool & Spa Website Showcase.png' },
  { name: 'Mason HR & Payroll', url: 'https://www.masonworkforce.com/', cats: ['landing'], image: 'images/landing page website images/Mason HR & Payroll UI Showcase.png' },
  { name: 'Exclusive Prime Realty', url: 'https://exclusiveprimerealty.com/', cats: ['listing'], image: 'images/listing wesbite images/Exclusive Prime Realty Showcase.png' },
  { name: 'Ocean Modern', url: 'https://oceanmodern.com/', cats: ['business', 'listing'], image: 'images/listing wesbite images/Ocean Modern Website Showcase.png' },
  { name: 'Alpha Plumbing', url: 'https://acesgaragedoorofdanville.com/', cats: ['service'], image: 'images/service website images/Alpha Plumbing Website Showcase.png' },
  { name: 'California Home Buyers', url: 'https://californiahomebuyers.com/', cats: ['service'], image: 'images/service website images/CaliforniaHomeBuyers Website Showcase.png' },
  { name: 'Great Homecare', url: 'https://xk8.8a2.mytemp.website/', cats: ['service'], image: 'images/service website images/Great Homecare Website Design Mockup.png' },
  { name: 'Clover Restaurant POS', url: 'https://www.clover.com/', cats: ['ecommerce'], image: 'images/woocommerce and ecommerce wesbite images/Clover Restaurant POS Showcase.png' },
  { name: 'The Dog Wash Company', url: 'https://thedogwashcompany.co.uk/', cats: ['figma', 'ecommerce'], image: 'images/woocommerce and ecommerce wesbite images/The Dog Wash Company Website Showcase.png' }
];

/* ---------- OTHER CONTENT ---------- */
const ICONS = {
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  wp: '<circle cx="12" cy="12" r="9"/><path d="M7 8l3 9 2-6 2 6 3-9"/>',
  cart: '<path d="M3 4h2l2 11h10l2-8H7"/><circle cx="9" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
  food: '<path d="M6 3v8M10 3v8M6 7h4M8 11v10M17 3c-2 2-2 6 0 8v10"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  rocket: '<path d="M5 19c0-3 2-5 4-5l-1-4c3-5 7-6 11-6 0 4-1 8-6 11l-4-1c0 2-2 4-4 5z"/><circle cx="15" cy="9" r="1.2"/>',
  dash: '<rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/>',
  bug: '<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M12 8V5M5 12h3M16 12h3M5 18l3-2M19 18l-3-2M9 4l1.5 2M15 4l-1.5 2"/>',
  brush: '<path d="M4 20c3 0 5-1 5-4l7-9 2 2-9 7c-3 0-3 2-5 4z"/><path d="M15 6l3-3 3 3-3 3"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  store: '<path d="M4 9l2-5h12l2 5M4 9v11h16V9M4 9h16M10 20v-6h4v6"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  design: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  mobile: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  tools: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4zM17.5 6.5h.01"/>'
};

const SERVICES = [
  ['globe', 'Business Website Development', 'Professional websites that present your business clearly.'],
  ['wp', 'WordPress Development', 'Flexible, easy-to-manage WordPress websites.'],
  ['cart', 'WooCommerce & Ecommerce', 'Online stores that are simple to run and easy to shop.'],
  ['food', 'Restaurant Websites', 'Menus, information and a clear way for guests to find you.'],
  ['cal', 'Booking Websites', 'Let customers book appointments or stays online.'],
  ['rocket', 'Landing Page Development', 'Focused pages built to turn visitors into enquiries.'],
  ['dash', 'Custom Dashboard Development', 'Tailored dashboards for managing your data and tasks.'],
  ['bug', 'Website Bug Fixing', 'We find and fix broken layouts, errors and slow pages.'],
  ['brush', 'Theme Customization', 'Adapt an existing theme to match your brand.'],
  ['plug', 'Plugin Development', 'Custom plugins that add exactly the features you need.'],
  ['search', 'SEO Optimization', 'Clean structure and on-page SEO to help you get found.'],
  ['store', 'Marketplace Website Development', 'Multi-vendor and listing style websites.'],
  ['server', 'Hosting Solutions', 'Reliable hosting setup and website deployment.']
];

const WHY = [
  ['design', 'Modern Design', 'Clean, current layouts that reflect your brand and build trust with visitors.'],
  ['mobile', 'Responsive Development', 'Every page is built to look and work well on phones, tablets and desktops.'],
  ['code', 'Clean Code', 'Organised, readable code that is easy to maintain, update and extend.'],
  ['bolt', 'Performance Optimization', 'Lightweight pages and optimised assets for fast loading and smooth browsing.'],
  ['chat', 'Reliable Communication', 'Clear updates and honest timelines from the first call to launch.'],
  ['tools', 'Custom Solutions', 'Built around your needs and goals, not a one-size-fits-all template.']
];

const STEPS = [
  ['search', 'Discovery & Planning', 'We learn about your business, goals and audience, then plan the scope.'],
  ['design', 'Design & Strategy', 'We shape the look, structure and user journey of your website.'],
  ['code', 'Development', 'We build your website with clean, responsive and maintainable code.'],
  ['check', 'Testing & Optimization', 'We test across devices and browsers and improve speed and quality.'],
  ['rocket', 'Launch & Support', 'We go live and stay available for updates and support.']
];
const ABOUT = [
  ['globe', 'Professional website development', 'Planned, built and tested with care.'],
  ['tools', 'Custom digital solutions', 'Built around what your business needs.'],
  ['dash', 'Business-focused approach', 'Every decision supports your goals.'],
  ['mobile', 'Modern, responsive experiences', 'Great on every screen size.'],
  ['bolt', 'Quality and performance', 'Clean code and fast loading pages.']
];
const SOCIAL = [['linkedin', 'LinkedIn'], ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['github', 'GitHub']];
const DEV = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
const WOO = '<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M6 2h36a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H28l4 6-10-6H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z" fill="#7f54b3"/><text x="24" y="17" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Arial,sans-serif">Woo</text></svg>';
const SEO = '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:#0b8f84;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 12l2-2 2 2 3-3"/></svg>';
const TECH = [
  { n: 'HTML', img: 'html5/html5-original' }, { n: 'CSS', img: 'css3/css3-original' },
  { n: 'JavaScript', img: 'javascript/javascript-original' }, { n: 'WordPress', img: 'wordpress/wordpress-plain' },
  { n: 'PHP', img: 'php/php-original' }, { n: 'WooCommerce', svg: WOO },
  { n: 'MySQL', img: 'mysql/mysql-original' }, { n: 'SEO', svg: SEO }
];


/* ---------- HELPERS ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = n => `<span class="icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg></span>`;
const initials = n => n.split(' ').filter(w => w.length > 1 || /\w/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const hue = n => [...n].reduce((a, c) => a + c.charCodeAt(0), 0) % 60 + 190; // blue to cyan range

/* ---------- RENDER STATIC SECTIONS ---------- */
$('#servicesGrid').innerHTML = SERVICES.map(([i, t, d]) =>
  `<article class="card glass reveal">${icon(i)}<h3>${t}</h3><p>${d}</p></article>`).join('');
$('#whyGrid').innerHTML = WHY.map(([i, t, d]) =>
  `<article class="card glass reveal">${icon(i)}<h3>${t}</h3><p>${d}</p></article>`).join('');
$('#aboutList').innerHTML = ABOUT.map(([i, t, d]) =>
  `<li class="reveal">${icon(i)}<strong>${t}</strong><span>${d}</span></li>`).join('');
$('#stepsList').innerHTML = STEPS.map(([i, t, d], n) =>
  `<li class="reveal"><span class="t-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[i]}</svg></span><span class="t-step">Step ${n + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('');
$('#techList').innerHTML = TECH.map(t =>
  `<li class="glass reveal"><span class="tl">${t.svg || `<img src="${DEV}${t.img}.svg" alt="" width="34" height="34" loading="lazy">`}</span>${t.n}</li>`).join('');
// If a logo cannot load (for example offline), hide its tile; the text label stays
$$('.tl img').forEach(i => i.addEventListener('error', () => { i.parentElement.hidden = true; }));
const socialHtml = SOCIAL.map(([k, l]) =>
  `<li><a href="#" aria-label="${l} (placeholder link)"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg></a></li>`).join('');
$('#footSocial').innerHTML = socialHtml;
$('#contactSocial').innerHTML = socialHtml;

/* ---------- PORTFOLIO ---------- */
const PLACEHOLDER = '<div class="ph" aria-hidden="true"><i></i><i></i><i></i></div><small>Screenshot coming soon</small>';
const INITIAL_PROJECT_COUNT = 8;
let activeProjectFilter = 'all';
let showAllProjects = false;

function projectCard(p) {
  const inner = `<img src="${esc(p.image)}" alt="${esc(p.name)} website screenshot" width="1280" height="800" loading="lazy" decoding="async">`;
  const content = `<div class="shot"><div class="frame-bar" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="shot-img">${inner}</div></div>
    <div class="pfoot"><h3>${esc(p.name)}</h3></div>`;
  const attrs = `class="project glass${p.url ? ' project-clickable' : ''}" data-cats="${p.cats.join(' ')}"`;
  return p.url
    ? `<a ${attrs} href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(p.name)} project in a new tab">${content}</a>`
    : `<article ${attrs}>${content}</article>`;
}

$('#projectsGrid').innerHTML = PROJECTS.map(projectCard).join('');

// If an image file is missing or the path is wrong, show the placeholder.
$$('.shot-img img').forEach(img => img.addEventListener('error', () => {
  console.info('No screenshot yet for:', img.getAttribute('src'));
  img.parentElement.innerHTML = PLACEHOLDER;
}));

const filterBox = $('#filters');
filterBox.innerHTML = Object.entries(CATEGORIES)
  .map(([k, v]) => `<button type="button" data-filter="${k}" aria-pressed="false">${v}</button>`).join('');

const projectsGrid = $('#projectsGrid');
const viewMoreWrap = document.createElement('div');
viewMoreWrap.className = 'projects-more-wrap';
viewMoreWrap.innerHTML = '<button type="button" class="btn btn-ghost" id="viewMoreProjects">View More Projects</button>';
projectsGrid.insertAdjacentElement('afterend', viewMoreWrap);

function updateProjectsView() {
  const cards = $$('.project', projectsGrid);
  const filtered = cards.filter(card =>
    activeProjectFilter === 'all' || card.dataset.cats.split(' ').includes(activeProjectFilter)
  );
  cards.forEach(card => {
    const matches = activeProjectFilter === 'all' || card.dataset.cats.split(' ').includes(activeProjectFilter);
    const index = filtered.indexOf(card);
    card.hidden = !matches || (!showAllProjects && index >= INITIAL_PROJECT_COUNT);
  });
  viewMoreWrap.hidden = activeProjectFilter !== 'all' || filtered.length <= INITIAL_PROJECT_COUNT || showAllProjects;
}
updateProjectsView();

filterBox.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', filterBox).forEach(x => x.setAttribute('aria-pressed', x === b));
  activeProjectFilter = b.dataset.filter;
  showAllProjects = false;
  updateProjectsView();
});
$('#viewMoreProjects').addEventListener('click', () => {
  showAllProjects = true;
  updateProjectsView();
});
/* ---------- NAV: scroll state, mobile menu, active link ---------- */
const nav = $('#nav'), menu = $('#menu'), btn = $('#menuBtn'), toTop = $('#toTop');
const setMenu = open => {
  menu.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 20);
  toTop.classList.toggle('show', scrollY > 600);
}, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

const links = $$('.menu a:not(.btn)');
const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const navObs = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => { const on = a.getAttribute('href') === '#' + en.target.id; a.classList.toggle('active', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  }), { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => navObs.observe(s));

  /* ---------- SCROLL REVEAL ---------- */
  const revObs = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => revObs.observe(el));
} else {
  $$('.reveal').forEach(el => el.classList.add('in'));
}

/* ---------- CONTACT FORM (front-end validation only) ---------- */
const form = $('#contactForm'), note = $('#formNote');
// Accessibility: link each field to its error message
$$('input:not(.hp):not([type=hidden]),textarea', form).forEach(f => f.setAttribute('aria-describedby', 'e-' + f.name));
$$('.err', form).forEach(e => e.setAttribute('aria-live', 'polite'));

const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name (at least 2 characters).',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email address.',
  message: v => v.trim().length >= 10 || 'Enter a message (at least 10 characters).'
};
function check(field) {
  const res = rules[field.name](field.value);
  const ok = res === true;
  field.classList.toggle('invalid', !ok);
  field.setAttribute('aria-invalid', !ok);
  $('#e-' + field.name).textContent = ok ? '' : res;
  return ok;
}
$$('input,textarea', form).forEach(f => {
  f.addEventListener('blur', () => check(f));
  f.addEventListener('input', () => f.classList.contains('invalid') && check(f));
});
/* ---------- CONTACT FORM SUBMISSION (FormSubmit email delivery) ----------
   First-time setup: FormSubmit sends a confirmation email to the recipient.
   Open that email and activate the form once; then submissions are delivered. */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/abdullahkhalid1602@gmail.com';

form.addEventListener('submit', async e => {
  e.preventDefault();
  const fields = $$('input:not(.hp):not([type=hidden]),textarea', form);
  const valid = fields.map(check).every(Boolean);
  note.classList.remove('ok');
  if (!valid) {
    note.textContent = 'Please fix the highlighted fields.';
    fields.find(f => f.classList.contains('invalid')).focus();
    return;
  }
  if ($('.hp', form).value) return;
  const btn = $('button[type=submit]', form);
  btn.disabled = true; note.textContent = 'Sending your message...';
  try {
    const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    const data = await r.json();
    if (!r.ok || data.success !== 'true') throw new Error(data.message || 'Submission failed');
    form.reset(); note.classList.add('ok'); note.textContent = 'Thank you! Your message has been sent successfully.';
  } catch (err) {
    note.textContent = 'Message could not be sent. Please email abdullahkhalid1602@gmail.com directly.';
  }
  btn.disabled = false;
});

/* ---------- HERO: subtle pointer parallax (desktop only, skipped for reduced motion) ---------- */
const heroVis = $('.hero-visual');
if (heroVis && matchMedia('(hover:hover) and (min-width:1001px) and (prefers-reduced-motion:no-preference)').matches) {
  $('.hero').addEventListener('pointermove', e => {
    const x = (e.clientX / innerWidth - .5) * 14, y = (e.clientY / innerHeight - .5) * 10;
    heroVis.style.setProperty('--px', x.toFixed(1) + 'px'); heroVis.style.setProperty('--py', y.toFixed(1) + 'px');
  }, { passive: true });
}

/* ---------- FOOTER YEAR ---------- */
$('#year').textContent = new Date().getFullYear();
