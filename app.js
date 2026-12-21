const UI_STRINGS = {
  pl: {
    theme_bar_label: 'Wersje wyglądu:',
    theme_street: '01 · Kinetic Bento (Burgund)',
    theme_retro: '02 · Analog Zine (Sepia 35mm)',
    theme_mono: '03 · Czarno-biały (B&W)',
    hero_badge_right: 'SCENA · RUCH · KAMERA',
    nav_work: 'Projekty',
    nav_about: 'O mnie',
    nav_cv: 'Doświadczenie',
    nav_contact: 'Kontakt',
    hero_cta_work: 'Zobacz projekty ↓',
    stat_stage_kicker: '01 // SCENA STADIONOWA',
    stat_stage_sub: 'PGE Narodowy · Stadion Śląski',
    stat_music_kicker: '02 // MUZYKALNOŚĆ',
    stat_music_title: 'Szkoła muzyczna',
    stat_music_sub: 'Skrzypce · Śpiew · Rytm',
    stat_set_kicker: '03 // GOTOWA NA PLAN',
    stat_set_title: 'Angielski C2 & Kat. B',
    stat_set_sub: 'Liceum w USA · Poznań / WAW',
    work_eyebrow: '01 // PORTFOLIO',
    work_title: 'Wybrane projekty',
    filter_all: 'Wszystkie',
    filter_stage: 'Scena & Koncerty',
    filter_original: 'Autorskie & Wideo',
    filter_training: 'Formacje & Studia',
    about_eyebrow: '02 // O MNIE',
    about_title: 'Od muzyki na scenę',
    cv_eyebrow: '03 // CV',
    cv_title: 'Doświadczenie',
    collab_title: 'Wybrane współprace',
    collab_artists: 'Artyści',
    collab_studios: 'Studia & Formacje',
    collab_venues: 'Sceny & Lokacje',
    contact_eyebrow: '04 // BOOKING',
    contact_title: 'Porozmawiajmy o projekcie',
    copy_email: 'Kopiuj',
    copied_email: 'Skopiowano!',
    form_name: 'Imię / Nazwa',
    form_email: 'E-mail',
    form_message: 'Wiadomość',
    form_submit: 'Wyślij wiadomość',
    form_mailto_note: 'Otwieram program pocztowy z gotową wiadomością.',
    form_sent: 'Dziękujemy! Wiadomość została wysłana.',
    form_error: 'Nie udało się wysłać formularza. Napisz proszę bezpośrednio na e-mail powyżej.',
    footer_cms: 'Panel CMS',
    back_to_top: 'Do góry ↑',
    watch_on_yt: 'Obejrzyj na YouTube ↗',
    open_link: 'Zobacz link ↗',
    placeholder_note_hero: 'Zdjęcie główne',
    placeholder_note_about: 'Portret',
    placeholder_hint: 'Panel CMS',
  },
  en: {
    theme_bar_label: 'Look preview:',
    theme_street: '01 · Kinetic Bento (Burgundy)',
    theme_retro: '02 · Analog Zine (Sepia 35mm)',
    theme_mono: '03 · Black & White (B&W)',
    hero_badge_right: 'STAGE · MOVEMENT · CAMERA',
    nav_work: 'Work',
    nav_about: 'About',
    nav_cv: 'Credits',
    nav_contact: 'Contact',
    hero_cta_work: 'Selected Work ↓',
    stat_stage_kicker: '01 // STADIUM STAGE',
    stat_stage_sub: 'PGE Narodowy · Silesian Stadium',
    stat_music_kicker: '02 // MUSIC BACKGROUND',
    stat_music_title: 'Music School',
    stat_music_sub: 'Violin · Vocals · Timing',
    stat_set_kicker: '03 // SET-READY',
    stat_set_title: 'Bilingual EN & Driver',
    stat_set_sub: 'US High School · Poznań / WAW',
    work_eyebrow: '01 // PORTFOLIO',
    work_title: 'Selected Works',
    filter_all: 'All',
    filter_stage: 'Stage & Concerts',
    filter_original: 'Original & Video',
    filter_training: 'Collectives & Studios',
    about_eyebrow: '02 // ABOUT',
    about_title: 'Rooted in music, built for the stage',
    cv_eyebrow: '03 // CREDITS',
    cv_title: 'Experience',
    collab_title: 'Worked With',
    collab_artists: 'Artists',
    collab_studios: 'Studios & Collectives',
    collab_venues: 'Venues & Locations',
    contact_eyebrow: '04 // BOOKING',
    contact_title: 'Get in touch',
    copy_email: 'Copy',
    copied_email: 'Copied!',
    form_name: 'Name',
    form_email: 'Email',
    form_message: 'Message',
    form_submit: 'Send Message',
    form_mailto_note: 'Opening your email app with the pre-filled message.',
    form_sent: 'Thank you! Your message has been sent.',
    form_error: 'Could not send form. Please write directly to the email above.',
    footer_cms: 'CMS Editor',
    back_to_top: 'Back to top ↑',
    watch_on_yt: 'Watch on YouTube ↗',
    open_link: 'Open link ↗',
    placeholder_note_hero: 'Main Portrait',
    placeholder_note_about: 'Editorial Portrait',
    placeholder_hint: 'CMS Editor',
  },
};

const VALID_THEMES = ['street', 'retro', 'mono'];

function getInitialTheme() {
  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  if (urlTheme && VALID_THEMES.includes(urlTheme)) return urlTheme;
  const saved = localStorage.getItem('portfolio_theme');
  if (saved && VALID_THEMES.includes(saved)) return saved;
  return 'street';
}

let state = {
  lang: localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'pl',
  theme: getInitialTheme(),
  filter: 'all',
  data: null,
};

function applyTheme(theme) {
  state.theme = VALID_THEMES.includes(theme) ? theme : 'street';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('portfolio_theme', state.theme);
  const url = new URL(window.location.href);
  url.searchParams.set('theme', state.theme);
  window.history.replaceState({}, '', url);
  document.querySelectorAll('.theme-pill').forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.themeTarget === state.theme);
  });
}

function resolveAssetPath(path) {
  if (!path) return '';
  if (/^(https?:|data:image\/)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return `./${clean}`;
}

function extractYouTubeId(url) {
  if (!url) return '';
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return match ? match[1] : '';
}

function pick(obj, key) {
  const localized = obj[`${key}_${state.lang}`];
  if (localized !== undefined) return localized;
  return obj[key] ?? '';
}

function createPlaceholder(title, subtitle, kicker, note) {
  const box = document.createElement('div');
  box.className = 'editorial-placeholder';

  const top = document.createElement('div');
  top.className = 'placeholder-top';
  const k = document.createElement('span');
  k.textContent = kicker || 'PORTFOLIO';
  const y = document.createElement('span');
  y.textContent = state.data?.profile?.monogram || 'AB';
  top.append(k, y);

  const center = document.createElement('div');
  center.className = 'placeholder-center';
  const mono = document.createElement('div');
  mono.className = 'placeholder-monogram';
  mono.textContent = title || 'AB';
  const sub = document.createElement('div');
  sub.className = 'placeholder-sub';
  sub.textContent = subtitle || '';
  center.append(mono, sub);

  const bottom = document.createElement('div');
  bottom.className = 'placeholder-bottom';
  const b1 = document.createElement('span');
  b1.textContent = note || '';
  const b2 = document.createElement('span');
  b2.textContent = UI_STRINGS[state.lang].placeholder_hint;
  bottom.append(b1, b2);

  box.append(top, center, bottom);
  return box;
}

function renderMediaSlot(container, imagePath, altText, fallbackMeta, ytFallbackId = '') {
  container.innerHTML = '';
  const resolved = resolveAssetPath(imagePath);
  if (resolved) {
    const img = document.createElement('img');
    img.src = resolved;
    img.alt = altText;
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      if (ytFallbackId && !img.dataset.triedHq) {
        img.dataset.triedHq = '1';
        img.classList.add('is-letterboxed');
        img.src = `https://i.ytimg.com/vi/${ytFallbackId}/hqdefault.jpg`;
        return;
      }
      container.innerHTML = '';
      container.appendChild(
        createPlaceholder(fallbackMeta.title, fallbackMeta.subtitle, fallbackMeta.kicker, fallbackMeta.note)
      );
    });
    container.appendChild(img);
  } else {
    container.appendChild(
      createPlaceholder(fallbackMeta.title, fallbackMeta.subtitle, fallbackMeta.kicker, fallbackMeta.note)
    );
  }
}

function getBentoSpanClass(index, total) {
  if (total === 1) return 'span-6';
  if (total === 2) return 'span-3';
  if (total >= 7) {
    if (index === 0) return 'span-4';
    if (index >= 5) return 'span-3';
  }
  return '';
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
  const dict = UI_STRINGS[state.lang];
  document.getElementById('brand-name').textContent = p.name;
  document.getElementById('footer-name').textContent = p.name;
  document.getElementById('hero-name').textContent = p.name;
  document.getElementById('hero-location').textContent = pick(p, 'location');
  document.getElementById('hero-tagline').textContent = pick(p, 'tagline');
  document.getElementById('hero-statement').textContent = pick(p, 'statement');
  document.getElementById('hero-reel-label').textContent = pick(p, 'showreel_label');
  document.getElementById('hero-caption').textContent = pick(p, 'hero_caption');

  renderMediaSlot(
    document.getElementById('hero-media-slot'),
    p.hero_image,
    p.name,
    {
      title: p.monogram || 'AB',
      subtitle: pick(p, 'tagline'),
      kicker: pick(p, 'location'),
      note: dict.placeholder_note_hero,
    }
  );
}

function renderWorks() {
  const grid = document.getElementById('works-grid');
  grid.innerHTML = '';
  const items = state.data.projects.filter(
    (item) => state.filter === 'all' || item.category === state.filter
  );

  items.forEach((proj, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    const spanClass = getBentoSpanClass(idx, items.length);
    card.className = spanClass ? `work-card ${spanClass}` : 'work-card';
    card.addEventListener('click', () => openProjectModal(proj));

    const thumb = document.createElement('div');
    thumb.className = proj.image_fit === 'contain' ? 'work-thumb is-contain' : 'work-thumb';

    const ytId = extractYouTubeId(proj.youtube_url);
    const imgSrc = proj.image
      ? resolveAssetPath(proj.image)
      : ytId
        ? `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`
        : '';

    renderMediaSlot(
      thumb,
      imgSrc,
      proj.title,
      {
        title: proj.title,
        subtitle: pick(proj, 'subtitle'),
        kicker: proj.year,
        note: pick(proj, 'context'),
      },
      proj.image ? '' : ytId
    );

    if (ytId) {
      const badge = document.createElement('span');
      badge.className = 'work-badge';
      badge.textContent = 'REC ● VIDEO';
      thumb.appendChild(badge);
    }

    const body = document.createElement('div');
    body.className = 'work-meta-body';

    const kicker = document.createElement('span');
    kicker.className = 'work-kicker';
    kicker.textContent = `${proj.year} // ${pick(proj, 'context')}`;

    const title = document.createElement('h3');
    title.className = 'work-title';
    title.textContent = proj.title;

    const sub = document.createElement('p');
    sub.className = 'work-subtitle';
    sub.textContent = pick(proj, 'subtitle');

    const role = document.createElement('div');
    role.className = 'work-role';
    role.textContent = pick(proj, 'role');

    body.append(kicker, title, sub, role);
    card.append(thumb, body);
    grid.appendChild(card);
  });
}

function renderAboutAndCV() {
  const a = state.data.about;
  const p = state.data.profile;
  const dict = UI_STRINGS[state.lang];

  renderMediaSlot(
    document.getElementById('about-media-slot'),
    a.portrait_image,
    p.name,
    {
      title: p.name,
      subtitle: pick(p, 'location'),
      kicker: 'BIO // CV',
      note: dict.placeholder_note_about,
    }
  );

  document.getElementById('about-lead').textContent = pick(a, 'lead');

  const bodyEl = document.getElementById('about-body');
  bodyEl.innerHTML = '';
  pick(a, 'body')
    .split(/\n\s*\n/)
    .forEach((paragraph) => {
      const pEl = document.createElement('p');
      pEl.textContent = paragraph.trim();
      bodyEl.appendChild(pEl);
    });

  const factsEl = document.getElementById('casting-facts');
  factsEl.innerHTML = '';
  a.casting_facts.forEach((fact) => {
    const cell = document.createElement('div');
    cell.className = 'fact-cell';
    const label = document.createElement('div');
    label.className = 'fact-label';
    label.textContent = pick(fact, 'label');
    const val = document.createElement('div');
    val.className = 'fact-value';
    val.textContent = pick(fact, 'value');
    cell.append(label, val);
    factsEl.appendChild(cell);
  });

  const skillsEl = document.getElementById('skills-grid');
  skillsEl.innerHTML = '';
  state.data.skills.forEach((skill) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    const t = document.createElement('h3');
    t.className = 'skill-title';
    t.textContent = pick(skill, 'title');
    const d = document.createElement('p');
    d.className = 'skill-detail';
    d.textContent = pick(skill, 'detail');
    card.append(t, d);
    skillsEl.appendChild(card);
  });

  const logosStrip = document.getElementById('logos-strip');
  if (logosStrip) {
    logosStrip.innerHTML = '';
    const badges = [
      { wordmark: 'Dawid Podsiadło', sub: 'Obrotowy Tour 2026', italic: false },
      { wordmark: 'Twój, Dawid', sub: 'Live Stage', italic: true },
      { wordmark: 'BAZA · Legion', sub: 'Warszawa', italic: false },
      { wordmark: 'DANCE.LAB', sub: 'Poznań · Instructor', italic: false },
      { wordmark: 'Czeba Się Wyluzować', sub: 'Poznań', italic: true },
      { wordmark: 'Closed Training Group', sub: 'Seasons 4–6', italic: false },
    ];
    badges.forEach((b) => {
      const tile = document.createElement('div');
      tile.className = 'logo-tile';
      const w = document.createElement('div');
      w.className = b.italic ? 'logo-wordmark is-italic' : 'logo-wordmark';
      w.textContent = b.wordmark;
      const s = document.createElement('div');
      s.className = 'logo-sub';
      s.textContent = b.sub;
      tile.append(w, s);
      logosStrip.appendChild(tile);
    });
  }

  const collabEl = document.getElementById('collab-grid');
  collabEl.innerHTML = '';
  const c = state.data.collaborations;
  const cols = [
    { title: dict.collab_artists, items: pick(c, 'artists') },
    { title: dict.collab_studios, items: pick(c, 'studios') },
    { title: dict.collab_venues, items: pick(c, 'venues') },
  ];
  cols.forEach((col) => {
    const wrap = document.createElement('div');
    wrap.className = 'collab-col';
    const h = document.createElement('h4');
    h.textContent = col.title;
    const ul = document.createElement('ul');
    ul.className = 'collab-list';
    col.items.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    wrap.append(h, ul);
    collabEl.appendChild(wrap);
  });
}

function renderContact() {
  const ct = state.data.contact;
  document.getElementById('contact-note').textContent = pick(ct, 'note');

  const emailLink = document.getElementById('contact-email-link');
  emailLink.textContent = ct.email;
  emailLink.href = `mailto:${ct.email}`;

  const igLink = document.getElementById('contact-ig-link');
  igLink.textContent = ct.instagram_handle;
  igLink.href = ct.instagram_url;

  const ytLink = document.getElementById('contact-yt-link');
  ytLink.textContent = ct.youtube_handle;
  ytLink.href = ct.youtube_url;

  document.getElementById('footer-ig').href = ct.instagram_url;
  document.getElementById('footer-yt').href = ct.youtube_url;
  document.getElementById('footer-year').textContent = String(new Date().getFullYear());
}

function openProjectModal(proj) {
  const modal = document.getElementById('project-modal');
  const media = document.getElementById('modal-media');
  const dict = UI_STRINGS[state.lang];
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
  } else {
    renderMediaSlot(media, proj.image, proj.title, {
      title: proj.title,
      subtitle: pick(proj, 'subtitle'),
      kicker: proj.year,
      note: pick(proj, 'context'),
    });
  }

  document.getElementById('modal-bar-label').textContent = `${proj.year} // ${proj.title}`;
  document.getElementById('modal-meta').textContent = `${proj.year} // ${pick(proj, 'context')}`;
  document.getElementById('modal-title').textContent = proj.title;
  document.getElementById('modal-role').textContent = pick(proj, 'role');
  document.getElementById('modal-desc').textContent = pick(proj, 'description');
  document.getElementById('modal-credits').textContent = pick(proj, 'credits');

  const actions = document.getElementById('modal-actions');
  actions.innerHTML = '';
  if (proj.youtube_url) {
    const ytBtn = document.createElement('a');
    ytBtn.href = proj.youtube_url;
    ytBtn.target = '_blank';
    ytBtn.rel = 'noopener noreferrer';
    ytBtn.className = 'btn btn-crimson';
    ytBtn.textContent = dict.watch_on_yt;
    actions.appendChild(ytBtn);
  } else if (proj.external_url) {
    const extBtn = document.createElement('a');
    extBtn.href = proj.external_url;
    extBtn.target = '_blank';
    extBtn.rel = 'noopener noreferrer';
    extBtn.className = 'btn btn-crimson';
    extBtn.textContent = dict.open_link;
    actions.appendChild(extBtn);
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  modal.hidden = true;
  document.getElementById('modal-media').innerHTML = '';
  document.body.style.overflow = '';
}

function renderAll() {
  renderStaticI18n();
  renderHero();
  renderWorks();
  renderAboutAndCV();
  renderContact();
}

function setupEvents() {
  document.querySelectorAll('.theme-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      applyTheme(pill.dataset.themeTarget);
    });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem('portfolio_lang', state.lang);
      renderAll();
    });
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) =>
        b.classList.toggle('is-active', b === btn)
      );
      renderWorks();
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
    const goldwing = state.data.projects.find((p) => p.youtube_url) || state.data.projects[0];
    if (goldwing) openProjectModal(goldwing);
  });

  document.getElementById('modal-close').addEventListener('click', closeProjectModal);
  document.getElementById('project-modal').addEventListener('click', (e) => {
    if (e.target.id === 'project-modal') closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('project-modal').hidden) {
      closeProjectModal();
    }
  });

  document.getElementById('copy-email-btn').addEventListener('click', async () => {
    const email = state.data.contact.email;
    const btn = document.getElementById('copy-email-btn');
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = UI_STRINGS[state.lang].copied_email;
      setTimeout(() => {
        btn.textContent = UI_STRINGS[state.lang].copy_email;
      }, 1800);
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
    const formData = new FormData(form);

    if (!endpoint) {
      const name = String(formData.get('name') || '');
      const sender = String(formData.get('email') || '');
      const msg = String(formData.get('message') || '');
      const subject = encodeURIComponent(`Portfolio Inquiry — ${name}`);
      const body = encodeURIComponent(`From: ${name} (${sender})\n\n${msg}`);
      status.textContent = dict.form_mailto_note;
      window.location.href = `mailto:${state.data.contact.email}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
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
      const banner = document.getElementById('draft-banner');
      if (banner) banner.hidden = false;
    } else {
      const res = await fetch('./data/portfolio.json');
      state.data = await res.json();
    }
    setupEvents();
    applyTheme(state.theme);
    renderAll();
  } catch (err) {
    console.error('Failed to load portfolio data:', err);
  }
}

init();
