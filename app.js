const UI_STRINGS = {
  pl: {
    bar_theme: 'Styl:',
    theme_cinema: '01 · Burgund',
    theme_vhs: '02 · VHS',
    theme_mono: '03 · B&W',
    bar_logo: 'Logo:',
    bar_compare_logos: 'Porównaj 3 loga',
    logo_sheet_title: 'Propozycje logo (styl NO4 / Kuba Jankowiak)',
    nav_work: 'Projekty',
    nav_studios: 'Studia',
    nav_gallery: 'Zdjęcia',
    nav_about: 'O mnie',
    nav_contact: 'Kontakt',
    work_title: 'Wybrane projekty',
    studios_title: 'Studia i grupy',
    gallery_title: 'Zdjęcia',
    filter_all: 'Wszystkie',
    filter_stage: 'Scena & Ruch',
    filter_editorial: 'Editorial',
    filter_casting: 'Casting',
    about_title: 'O mnie',
    contact_title: 'Kontakt',
    copy_email: 'Kopiuj',
    copied_email: 'Skopiowano',
    form_name: 'Imię / Nazwa',
    form_email: 'E-mail',
    form_message: 'Wiadomość',
    form_submit: 'Wyślij',
    form_mailto_note: 'Otwieram program pocztowy.',
    form_sent: 'Wiadomość została wysłana.',
    form_error: 'Nie udało się wysłać formularza. Napisz bezpośrednio na e-mail.',
    footer_cms: 'Panel CMS',
    back_to_top: '↑',
    watch_on_yt: 'Obejrzyj na YouTube ↗',
    select_logo: 'Ustaw w nagłówku',
    selected_logo: 'Aktywne',
  },
  en: {
    bar_theme: 'Theme:',
    theme_cinema: '01 · Burgundy',
    theme_vhs: '02 · VHS',
    theme_mono: '03 · B&W',
    bar_logo: 'Logo:',
    bar_compare_logos: 'Compare 3 logos',
    logo_sheet_title: 'Logo Proposals (NO4 / Kuba Jankowiak style)',
    nav_work: 'Work',
    nav_studios: 'Studios',
    nav_gallery: 'Photos',
    nav_about: 'About',
    nav_contact: 'Contact',
    work_title: 'Selected Work',
    studios_title: 'Studios & Groups',
    gallery_title: 'Photos',
    filter_all: 'All',
    filter_stage: 'Stage & Motion',
    filter_editorial: 'Editorial',
    filter_casting: 'Casting',
    about_title: 'About',
    contact_title: 'Contact',
    copy_email: 'Copy',
    copied_email: 'Copied',
    form_name: 'Name',
    form_email: 'Email',
    form_message: 'Message',
    form_submit: 'Send',
    form_mailto_note: 'Opening your email app.',
    form_sent: 'Message sent.',
    form_error: 'Could not send form. Please write directly to the email.',
    footer_cms: 'CMS Editor',
    back_to_top: '↑',
    watch_on_yt: 'Watch on YouTube ↗',
    select_logo: 'Use in header',
    selected_logo: 'Active',
  },
};

const LOGO_SPECS = [
  {
    id: 'cut-a',
    title_pl: 'A · Cut A (Geometryczne A)',
    title_en: 'A · Cut A (Geometric A)',
    desc_pl: 'Czyste, mocne A z jednym skośnym cięciem — od razu czytelne jako Agatka, z ruchem w jednym geście.',
    desc_en: 'Bold modernist A with a single diagonal cut — immediately legible with a subtle motion slant.',
    viewBox: '0 0 36 32',
    shapes: [
      { tag: 'path', fill: 'currentColor', d: 'M18 2 L32 30 H24.8 L18 15.2 L11.2 30 H4 Z' },
      { tag: 'path', cls: 'logo-accent', d: 'M12 22.8 L24 18.8 V24 L12 28 Z' },
    ],
  },
  {
    id: 'block-ab',
    title_pl: 'B · Block AB (Zwarty monogram)',
    title_en: 'B · Block AB (Solid Monogram)',
    desc_pl: 'Dwie ciężkie bryły A i B na jednej siatce plus punkt akcentowy — styl modernistycznego stempla.',
    desc_en: 'Tight geometric A and B locked onto one Swiss grid with a crisp accent square.',
    viewBox: '0 0 52 32',
    shapes: [
      { tag: 'path', fill: 'currentColor', fillRule: 'evenodd', d: 'M2 29 L11.5 3 H19.2 V29 H13.6 V23.4 H8.2 L6.2 29 Z M10 18.6 H13.6 V10.8 Z' },
      { tag: 'path', fill: 'currentColor', fillRule: 'evenodd', d: 'M22 3 H33.4 C39 3 42 5.9 42 9.8 C42 12.6 40.3 14.5 37.6 15.1 C41 15.8 43.4 18.2 43.4 21.8 C43.4 26.3 40.1 29 33.8 29 H22 Z M27.5 7.9 V13.1 H32.6 C35 13.1 36.2 12.1 36.2 10.5 C36.2 8.9 35 7.9 32.6 7.9 Z M27.5 17.8 V24.1 H33.4 C36 24.1 37.5 22.9 37.5 21 C37.5 19.1 36 17.8 33.4 17.8 Z' },
      { tag: 'rect', cls: 'logo-accent', x: '45.5', y: '23.5', width: '5', height: '5.5' },
    ],
  },
  {
    id: 'sign-ab',
    title_pl: 'C · A/B Sign (Znak jak NO4)',
    title_en: 'C · A/B Sign (NO4-style Mark)',
    desc_pl: 'Minimalistyczny typograficzny zapis A/B w ostrym narożnym kadrze — najbliżej czystej formy NO4.',
    desc_en: 'Minimal typographic A/B inside an open crop bracket — closest to classic NO4 signage.',
    viewBox: '0 0 58 32',
    shapes: [
      { tag: 'path', fill: 'currentColor', d: 'M1 10 V1 H10 V3.4 H3.4 V10 Z' },
      { tag: 'path', fill: 'currentColor', d: 'M57 22 V31 H48 V28.6 H54.6 V22 Z' },
      { tag: 'path', fill: 'currentColor', fillRule: 'evenodd', d: 'M9 24.5 L15.5 7.5 H20.2 L26.7 24.5 H22 L20.7 20.6 H14.8 L13.5 24.5 Z M16 17.1 H19.5 L17.8 11.7 Z' },
      { tag: 'path', cls: 'logo-accent', d: 'M27.2 25.5 L33.5 6.5 H37 L30.7 25.5 Z' },
      { tag: 'path', fill: 'currentColor', fillRule: 'evenodd', d: 'M37.5 7.5 H45.8 C49.6 7.5 51.8 9.4 51.8 12.1 C51.8 14 50.6 15.2 48.8 15.6 C51.1 16.1 52.6 17.7 52.6 20 C52.6 23 50.3 24.5 46 24.5 H37.5 Z M41.5 10.8 V14.4 H45.2 C46.8 14.4 47.6 13.7 47.6 12.6 C47.6 11.5 46.8 10.8 45.2 10.8 Z M41.5 17.4 V21.2 H45.6 C47.5 21.2 48.4 20.4 48.4 19.3 C48.4 18.1 47.5 17.4 45.6 17.4 Z' },
    ],
  },
];

const VALID_THEMES = ['cinema', 'vhs', 'mono'];
const VALID_LOGOS = ['cut-a', 'block-ab', 'sign-ab'];

function getInitialParam(name, validList, fallback) {
  const fromUrl = new URLSearchParams(window.location.search).get(name);
  if (fromUrl && validList.includes(fromUrl)) return fromUrl;
  const saved = localStorage.getItem(`portfolio_${name}`);
  if (saved && validList.includes(saved)) return saved;
  return fallback;
}

const state = {
  lang: localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'pl',
  theme: getInitialParam('theme', VALID_THEMES, 'cinema'),
  logo: getInitialParam('logo', VALID_LOGOS, 'cut-a'),
  galleryFilter: 'all',
  data: null,
};

function resolveAssetPath(path) {
  if (!path) return '';
  if (/^(https?:|data:image\/)/i.test(path)) return path;
  return `./${path.replace(/^\/+/, '')}`;
}

function extractYouTubeId(url) {
  if (!url) return '';
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return match ? match[1] : '';
}

function pick(obj, key) {
  const loc = obj[`${key}_${state.lang}`];
  return loc !== undefined ? loc : (obj[key] ?? '');
}

function createLogoSvg(logoId) {
  const spec = LOGO_SPECS.find((s) => s.id === logoId) || LOGO_SPECS[0];
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', spec.viewBox);
  svg.setAttribute('aria-hidden', 'true');
  spec.shapes.forEach((shape) => {
    const el = document.createElementNS(ns, shape.tag);
    if (shape.fill) el.setAttribute('fill', shape.fill);
    if (shape.fillRule) el.setAttribute('fill-rule', shape.fillRule);
    if (shape.cls) el.setAttribute('class', shape.cls);
    if (shape.d) el.setAttribute('d', shape.d);
    if (shape.x) el.setAttribute('x', shape.x);
    if (shape.y) el.setAttribute('y', shape.y);
    if (shape.width) el.setAttribute('width', shape.width);
    if (shape.height) el.setAttribute('height', shape.height);
    svg.appendChild(el);
  });
  return svg;
}

function applyTheme(theme) {
  state.theme = VALID_THEMES.includes(theme) ? theme : 'cinema';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('portfolio_theme', state.theme);
  const url = new URL(window.location.href);
  url.searchParams.set('theme', state.theme);
  window.history.replaceState({}, '', url);
  document.querySelectorAll('[data-theme-target]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.themeTarget === state.theme);
  });
}

function applyLogo(logoId) {
  state.logo = VALID_LOGOS.includes(logoId) ? logoId : 'cut-a';
  document.documentElement.setAttribute('data-logo', state.logo);
  localStorage.setItem('portfolio_logo', state.logo);
  const url = new URL(window.location.href);
  url.searchParams.set('logo', state.logo);
  window.history.replaceState({}, '', url);

  const host = document.getElementById('brand-logo-host');
  host.innerHTML = '';
  host.appendChild(createLogoSvg(state.logo));

  document.querySelectorAll('[data-logo-target]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.logoTarget === state.logo);
  });
}

function renderStaticI18n() {
  const dict = UI_STRINGS[state.lang];
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === state.lang);
  });
}

function renderHero() {
  const p = state.data.profile;
  document.getElementById('brand-name').textContent = p.name;
  document.getElementById('footer-name').textContent = p.name;

  const heroTitle = document.getElementById('hero-name');
  const parts = String(p.name || 'Agatka Blandzi').trim().split(/\s+/);
  heroTitle.innerHTML = '';
  parts.forEach((word) => {
    const outer = document.createElement('span');
    outer.className = 'reveal-line';
    const inner = document.createElement('span');
    inner.textContent = word;
    outer.appendChild(inner);
    heroTitle.appendChild(outer);
  });

  document.getElementById('hero-location').textContent = pick(p, 'location');
  document.getElementById('hero-tagline').textContent = pick(p, 'tagline');
  document.getElementById('hero-reel-label').textContent = pick(p, 'showreel_label');

  const slot = document.getElementById('hero-media-slot');
  slot.innerHTML = '';
  if (p.hero_image) {
    const img = document.createElement('img');
    img.src = resolveAssetPath(p.hero_image);
    img.alt = p.name;
    slot.appendChild(img);
  }
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = '';
  const items = state.data.projects || [];
  document.getElementById('work-counter').textContent = String(items.length).padStart(2, '0');

  items.forEach((proj, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = idx === 0 ? 'project-card is-lead reveal-on-scroll' : 'project-card reveal-on-scroll';
    card.addEventListener('click', () => openProjectModal(proj));

    const media = document.createElement('div');
    media.className = proj.image_fit === 'contain' ? 'project-media is-contain' : 'project-media';

    const ytId = extractYouTubeId(proj.youtube_url);
    const src = proj.image
      ? resolveAssetPath(proj.image)
      : ytId
        ? `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`
        : '';

    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = proj.title;
      img.loading = idx === 0 ? 'eager' : 'lazy';
      img.addEventListener('error', () => {
        if (ytId && !img.dataset.triedHq) {
          img.dataset.triedHq = '1';
          img.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
        }
      });
      media.appendChild(img);
    }

    if (ytId) {
      const tag = document.createElement('span');
      tag.className = 'video-tag';
      tag.textContent = '▶ Video';
      media.appendChild(tag);
    }

    const top = document.createElement('div');
    top.className = 'project-top-line';

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = proj.title;

    const year = document.createElement('span');
    year.className = 'project-year';
    year.textContent = proj.year;

    top.append(title, year);

    const sub = document.createElement('p');
    sub.className = 'project-sub';
    sub.textContent = `${pick(proj, 'role')} · ${pick(proj, 'context')}`;

    card.append(media, top, sub);
    grid.appendChild(card);
  });
}

function renderStudios() {
  const grid = document.getElementById('studios-grid');
  grid.innerHTML = '';
  (state.data.studios || []).forEach((st) => {
    const card = document.createElement('div');
    card.className = 'studio-item reveal-on-scroll';

    const stage = document.createElement('div');
    stage.className = 'studio-logo-stage';
    if (st.logo) {
      const img = document.createElement('img');
      img.className = 'studio-logo-img';
      img.src = resolveAssetPath(st.logo);
      img.alt = st.name;
      img.dataset.surface = st.logo_surface || 'dark';
      img.loading = 'lazy';
      stage.appendChild(img);
    }

    const meta = document.createElement('div');
    meta.className = 'studio-meta';

    const name = document.createElement('h3');
    name.className = 'studio-name';
    name.textContent = st.name;

    const role = document.createElement('p');
    role.className = 'studio-role';
    role.textContent = pick(st, 'role');

    const sub = document.createElement('p');
    sub.className = 'studio-sub';
    sub.textContent = `${pick(st, 'city')} · ${st.years}`;

    meta.append(name, role, sub);
    card.append(stage, meta);
    grid.appendChild(card);
  });
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';
  const items = (state.data.gallery || []).filter(
    (g) => state.galleryFilter === 'all' || g.tag === state.galleryFilter
  );

  items.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isLandscape =
      item.src.includes('twoj-dawid-live') ||
      item.src.includes('twoj-dawid-clip');
    btn.className = isLandscape ? 'gallery-item is-wide' : 'gallery-item';
    btn.addEventListener('click', () => openLightbox(item, idx, items.length));

    const img = document.createElement('img');
    img.src = resolveAssetPath(item.src);
    img.alt = pick(item, 'caption') || state.data.profile.name;
    img.loading = 'lazy';
    if (item.src.includes('dance-led-2')) {
      img.style.objectPosition = '68% center';
    }

    const frameId = document.createElement('span');
    frameId.className = 'gallery-frame-id';
    frameId.textContent = `#${String(idx + 1).padStart(2, '0')}`;

    btn.append(img, frameId);
    grid.appendChild(btn);
  });
}

function renderAbout() {
  const a = state.data.about;
  const slot = document.getElementById('about-media-slot');
  slot.innerHTML = '';
  if (a.portrait_image) {
    const img = document.createElement('img');
    img.src = resolveAssetPath(a.portrait_image);
    img.alt = state.data.profile.name;
    img.loading = 'lazy';
    slot.appendChild(img);
  }

  const bioEl = document.getElementById('about-bio');
  bioEl.style.whiteSpace = 'pre-line';
  bioEl.textContent = pick(a, 'bio');

  const list = document.getElementById('facts-list');
  list.innerHTML = '';
  (a.facts || []).forEach((f) => {
    const row = document.createElement('div');
    row.className = 'fact-row';
    const dt = document.createElement('dt');
    dt.textContent = pick(f, 'label');
    const dd = document.createElement('dd');
    dd.textContent = pick(f, 'value');
    row.append(dt, dd);
    list.appendChild(row);
  });
}

function renderContact() {
  const ct = state.data.contact;
  const email = document.getElementById('contact-email-link');
  email.textContent = ct.email;
  email.href = `mailto:${ct.email}`;

  const ig = document.getElementById('contact-ig-link');
  ig.textContent = ct.instagram_handle;
  ig.href = ct.instagram_url;

  const yt = document.getElementById('contact-yt-link');
  yt.textContent = ct.youtube_handle;
  yt.href = ct.youtube_url;

  document.getElementById('footer-ig').href = ct.instagram_url;
  document.getElementById('footer-yt').href = ct.youtube_url;
  document.getElementById('footer-year').textContent = String(new Date().getFullYear());
}

function renderLogoSheet() {
  const grid = document.getElementById('logo-sheet-grid');
  const dict = UI_STRINGS[state.lang];
  grid.innerHTML = '';

  LOGO_SPECS.forEach((spec) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = spec.id === state.logo ? 'logo-option-card is-selected' : 'logo-option-card';
    card.addEventListener('click', () => {
      applyLogo(spec.id);
      renderLogoSheet();
    });

    const darkBox = document.createElement('div');
    darkBox.className = 'logo-specimen-dark';
    darkBox.appendChild(createLogoSvg(spec.id));

    const lightBox = document.createElement('div');
    lightBox.className = 'logo-specimen-light';
    lightBox.appendChild(createLogoSvg(spec.id));

    const title = document.createElement('h4');
    title.className = 'logo-option-title';
    title.textContent = pick(spec, 'title');

    const desc = document.createElement('p');
    desc.className = 'logo-option-desc';
    desc.textContent = pick(spec, 'desc');

    const badge = document.createElement('span');
    badge.className = 'btn btn-ghost';
    badge.style.padding = '0.45rem 0.9rem';
    badge.style.fontSize = '0.68rem';
    badge.textContent = spec.id === state.logo ? dict.selected_logo : dict.select_logo;

    card.append(darkBox, lightBox, title, desc, badge);
    grid.appendChild(card);
  });
}

function openProjectModal(proj) {
  const modal = document.getElementById('project-modal');
  const media = document.getElementById('modal-media');
  media.innerHTML = '';

  const ytId = extractYouTubeId(proj.youtube_url);
  if (ytId) {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${ytId}?rel=0`;
    iframe.title = proj.title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    media.appendChild(iframe);
  } else if (proj.image) {
    const img = document.createElement('img');
    img.src = resolveAssetPath(proj.image);
    img.alt = proj.title;
    media.appendChild(img);
  }

  document.getElementById('modal-bar-label').textContent = `${proj.year} · ${proj.title}`;
  document.getElementById('modal-title').textContent = proj.title;
  document.getElementById('modal-meta').textContent = `${pick(proj, 'role')} · ${pick(proj, 'context')}`;
  document.getElementById('modal-desc').textContent = pick(proj, 'description');

  const actions = document.getElementById('modal-actions');
  actions.innerHTML = '';
  if (proj.youtube_url) {
    const a = document.createElement('a');
    a.href = proj.youtube_url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'btn btn-primary';
    a.textContent = UI_STRINGS[state.lang].watch_on_yt;
    actions.appendChild(a);
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function openLightbox(item, idx, total) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  img.src = resolveAssetPath(item.src);
  img.alt = state.data.profile.name;
  document.getElementById('lightbox-caption').textContent =
    `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.getElementById('project-modal').hidden = true;
  document.getElementById('modal-media').innerHTML = '';
  document.getElementById('lightbox-modal').hidden = true;
  document.getElementById('logo-sheet-modal').hidden = true;
  document.body.style.overflow = '';
}

function renderAll() {
  renderStaticI18n();
  renderHero();
  renderProjects();
  renderStudios();
  renderGallery();
  renderAbout();
  renderContact();
  setupScrollDynamics();
}

let revealObserver = null;
let scrollDynamicsBound = false;

function updateScrollDynamics() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const y = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progressEl = document.getElementById('scroll-progress');
  if (progressEl) {
    progressEl.style.width = `${(y / maxScroll) * 100}%`;
  }
  if (reduced) return;

  const driftEl = document.getElementById('drift-track');
  if (driftEl) {
    driftEl.style.transform = `translate3d(${-(y * 0.24) % 640}px, 0, 0)`;
  }

  const heroPhoto = document.getElementById('hero-media-slot');
  if (heroPhoto) {
    const heroProgress = Math.min(1, y / 600);
    heroPhoto.style.transform = `translate3d(0, ${(heroProgress * 30).toFixed(1)}px, 0) scale(${(1 + heroProgress * 0.055).toFixed(4)})`;
  }

  const vh = window.innerHeight;
  const center = vh * 0.5;
  document.querySelectorAll('#gallery-grid .gallery-item').forEach((card) => {
    const rect = card.getBoundingClientRect();
    const cardCenter = rect.top + rect.height * 0.5;
    const dist = Math.min(1, Math.abs(cardCenter - center) / (vh * 0.72));
    const scale = 1.03 - dist * 0.1;
    const opacity = 1 - dist * 0.22;
    card.style.transform = `scale(${scale.toFixed(4)})`;
    card.style.opacity = opacity.toFixed(3);
  });
}

function setupScrollDynamics() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal-on-scroll').forEach((el) => revealObserver.observe(el));

  if (!scrollDynamicsBound) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateScrollDynamics();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateScrollDynamics, { passive: true });
    scrollDynamicsBound = true;
  }
  updateScrollDynamics();
}

function setupEvents() {
  document.querySelectorAll('[data-theme-target]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeTarget));
  });

  document.querySelectorAll('[data-logo-target]').forEach((btn) => {
    btn.addEventListener('click', () => applyLogo(btn.dataset.logoTarget));
  });

  document.getElementById('open-logo-sheet-btn').addEventListener('click', () => {
    renderLogoSheet();
    document.getElementById('logo-sheet-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem('portfolio_lang', state.lang);
      renderAll();
    });
  });

  document.querySelectorAll('[data-gallery-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.galleryFilter = btn.dataset.galleryFilter;
      document.querySelectorAll('[data-gallery-filter]').forEach((b) =>
        b.classList.toggle('is-active', b === btn)
      );
      renderGallery();
      updateScrollDynamics();
    });
  });

  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  menuToggle.addEventListener('click', () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('hero-reel-btn').addEventListener('click', () => {
    const videoProj = state.data.projects.find((p) => p.youtube_url) || state.data.projects[0];
    if (videoProj) openProjectModal(videoProj);
  });

  ['modal-close', 'lightbox-close', 'logo-sheet-close'].forEach((id) => {
    document.getElementById(id).addEventListener('click', closeAllModals);
  });

  ['project-modal', 'lightbox-modal', 'logo-sheet-modal'].forEach((id) => {
    document.getElementById(id).addEventListener('click', (e) => {
      if (e.target.id === id) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  document.getElementById('copy-email-btn').addEventListener('click', async () => {
    const email = state.data.contact.email;
    const btn = document.getElementById('copy-email-btn');
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = UI_STRINGS[state.lang].copied_email;
      setTimeout(() => {
        btn.textContent = UI_STRINGS[state.lang].copy_email;
      }, 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const status = document.getElementById('form-status');
    const dict = UI_STRINGS[state.lang];
    const endpoint = state.data.contact.formspree_endpoint;
    const fd = new FormData(form);

    if (!endpoint) {
      const name = String(fd.get('name') || '');
      const sender = String(fd.get('email') || '');
      const msg = String(fd.get('message') || '');
      status.textContent = dict.form_mailto_note;
      window.location.href = `mailto:${state.data.contact.email}?subject=${encodeURIComponent(`Portfolio — ${name}`)}&body=${encodeURIComponent(`Od: ${name} (${sender})\n\n${msg}`)}`;
      return;
    }

    try {
      const res = await fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (res.ok) {
        status.textContent = dict.form_sent;
        form.reset();
      } else {
        status.textContent = dict.form_error;
      }
    } catch {
      status.textContent = dict.form_error;
    }
  });
}

async function init() {
  try {
    const draftRaw = localStorage.getItem('portfolio_cms_draft');
    const clearBtn = document.getElementById('clear-draft-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        localStorage.removeItem('portfolio_cms_draft');
        window.location.reload();
      });
    }

    if (draftRaw) {
      state.data = JSON.parse(draftRaw);
      document.getElementById('draft-banner').hidden = false;
    } else {
      const res = await fetch('./data/portfolio.json', { cache: 'no-cache' });
      state.data = await res.json();
    }

    setupEvents();
    applyTheme(state.theme);
    applyLogo(state.logo);
    renderAll();
  } catch (err) {
    console.error('Failed to load portfolio data:', err);
  }
}

init();
