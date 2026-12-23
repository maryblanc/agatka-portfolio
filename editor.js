let cmsData = null;

function setStatus(msg) {
  document.getElementById('cms-status').textContent = msg || '';
}

function resizeImageToDataUrl(file, maxWidth = 1400) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function makeField(labelText, el) {
  const wrap = document.createElement('div');
  wrap.className = 'cms-field';
  const label = document.createElement('label');
  label.textContent = labelText;
  wrap.append(label, el);
  return wrap;
}

function makeInput(value, onInput, type = 'text') {
  const el = type === 'textarea' ? document.createElement('textarea') : document.createElement('input');
  if (type !== 'textarea') el.type = type;
  else el.rows = 3;
  el.value = value || '';
  el.addEventListener('input', (e) => onInput(e.target.value));
  return el;
}

function makeImageControl(labelText, currentValue, onChange) {
  const wrap = document.createElement('div');
  wrap.className = 'cms-field';
  const label = document.createElement('label');
  label.textContent = labelText;

  const row = document.createElement('div');
  row.className = 'img-upload-row';

  const preview = document.createElement('img');
  preview.className = 'img-preview';
  preview.alt = labelText;
  if (currentValue) {
    preview.src = /^(https?:|data:image\/)/i.test(currentValue)
      ? currentValue
      : `./${currentValue.replace(/^\/+/, '')}`;
  } else {
    preview.hidden = true;
  }

  const pathInput = makeInput(currentValue, (val) => {
    onChange(val);
    if (val) {
      preview.hidden = false;
      preview.src = /^(https?:|data:image\/)/i.test(val) ? val : `./${val.replace(/^\/+/, '')}`;
    } else {
      preview.hidden = true;
      preview.removeAttribute('src');
    }
  });
  pathInput.style.flex = '1';

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.style.width = 'auto';
  fileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await resizeImageToDataUrl(file);
    onChange(dataUrl);
    pathInput.value = dataUrl;
    preview.hidden = false;
    preview.src = dataUrl;
    setStatus('Wgrano zdjęcie — kliknij „Zapisz podgląd”');
  });

  row.append(preview, pathInput, fileInput);
  wrap.append(label, row);
  return wrap;
}

function renderProjectsEditor() {
  const list = document.getElementById('projects-editor-list');
  list.innerHTML = '';
  cmsData.projects.forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'project-item';

    const head = document.createElement('div');
    head.className = 'project-item-head';
    const title = document.createElement('h3');
    title.className = 'project-item-title';
    title.textContent = `${proj.year || ''} — ${proj.title || 'Nowy projekt'}`;

    const actions = document.createElement('div');
    actions.className = 'mini-actions';
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'mini-btn is-danger';
    delBtn.textContent = 'Usuń';
    delBtn.addEventListener('click', () => {
      cmsData.projects.splice(idx, 1);
      renderProjectsEditor();
      setStatus('Usunięto projekt');
    });
    actions.appendChild(delBtn);
    head.append(title, actions);

    const grid = document.createElement('div');
    grid.className = 'cms-grid-2';
    grid.append(
      makeField('Tytuł', makeInput(proj.title, (v) => { proj.title = v; title.textContent = `${proj.year} — ${v}`; })),
      makeField('Rok', makeInput(proj.year, (v) => { proj.year = v; title.textContent = `${v} — ${proj.title}`; })),
      makeField('Rola (PL)', makeInput(proj.role_pl, (v) => (proj.role_pl = v))),
      makeField('Rola (EN)', makeInput(proj.role_en, (v) => (proj.role_en = v))),
      makeField('Kontekst (PL)', makeInput(proj.context_pl, (v) => (proj.context_pl = v))),
      makeField('Kontekst (EN)', makeInput(proj.context_en, (v) => (proj.context_en = v))),
      makeField('Opis (PL)', makeInput(proj.description_pl, (v) => (proj.description_pl = v), 'textarea')),
      makeField('Opis (EN)', makeInput(proj.description_en, (v) => (proj.description_en = v), 'textarea')),
      makeField('YouTube URL', makeInput(proj.youtube_url, (v) => (proj.youtube_url = v)))
    );

    card.append(head, grid, makeImageControl('Zdjęcie / Plakat', proj.image, (v) => (proj.image = v)));
    list.appendChild(card);
  });
}

function renderStudiosEditor() {
  const list = document.getElementById('studios-editor-list');
  list.innerHTML = '';
  (cmsData.studios || []).forEach((st) => {
    const card = document.createElement('div');
    card.className = 'project-item';
    const grid = document.createElement('div');
    grid.className = 'cms-grid-2';
    grid.append(
      makeField('Nazwa studia', makeInput(st.name, (v) => (st.name = v))),
      makeField('Lata / Sezony', makeInput(st.years, (v) => (st.years = v))),
      makeField('Rola (PL)', makeInput(st.role_pl, (v) => (st.role_pl = v))),
      makeField('Rola (EN)', makeInput(st.role_en, (v) => (st.role_en = v)))
    );
    card.append(grid, makeImageControl('Oryginalne logo', st.logo, (v) => (st.logo = v)));
    list.appendChild(card);
  });
}

function renderHeroAndAbout() {
  const c = document.getElementById('hero-editor-form');
  c.innerHTML = '';
  const p = cmsData.profile;
  const a = cmsData.about;
  const g = document.createElement('div');
  g.className = 'cms-grid-2';
  g.append(
    makeField('Imię i nazwisko', makeInput(p.name, (v) => (p.name = v))),
    makeField('Wideo główne (YouTube)', makeInput(p.showreel_youtube, (v) => (p.showreel_youtube = v))),
    makeField('Rola (PL)', makeInput(p.tagline_pl, (v) => (p.tagline_pl = v))),
    makeField('Rola (EN)', makeInput(p.tagline_en, (v) => (p.tagline_en = v))),
    makeField('Bio (PL)', makeInput(a.bio_pl, (v) => (a.bio_pl = v), 'textarea')),
    makeField('Bio (EN)', makeInput(a.bio_en, (v) => (a.bio_en = v), 'textarea'))
  );
  c.append(
    g,
    makeImageControl('Zdjęcie główne (Hero)', p.hero_image, (v) => (p.hero_image = v)),
    makeImageControl('Zdjęcie w sekcji O mnie', a.portrait_image, (v) => (a.portrait_image = v))
  );
}

function renderContact() {
  const c = document.getElementById('contact-editor-form');
  c.innerHTML = '';
  const ct = cmsData.contact;
  const g = document.createElement('div');
  g.className = 'cms-grid-2';
  g.append(
    makeField('Email', makeInput(ct.email, (v) => (ct.email = v), 'email')),
    makeField('Instagram (@)', makeInput(ct.instagram_handle, (v) => (ct.instagram_handle = v))),
    makeField('Instagram URL', makeInput(ct.instagram_url, (v) => (ct.instagram_url = v))),
    makeField('YouTube URL', makeInput(ct.youtube_url, (v) => (ct.youtube_url = v)))
  );
  c.appendChild(g);
}

function renderAllEditor() {
  renderProjectsEditor();
  renderStudiosEditor();
  renderHeroAndAbout();
  renderContact();
}

function setupEvents() {
  document.querySelectorAll('.cms-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cms-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
      document.querySelectorAll('.cms-panel').forEach((p) => {
        p.hidden = p.id !== `panel-${tab.dataset.tab}`;
      });
    });
  });

  document.getElementById('add-project-btn').addEventListener('click', () => {
    cmsData.projects.unshift({
      id: `proj-${Date.now()}`,
      year: String(new Date().getFullYear()),
      category: 'stage',
      title: 'Nowy projekt',
      role_pl: 'Tancerka',
      role_en: 'Dancer',
      context_pl: 'Warszawa',
      context_en: 'Warsaw',
      description_pl: '',
      description_en: '',
      image: '',
      youtube_url: '',
    });
    renderProjectsEditor();
    setStatus('Dodano nowy projekt');
  });

  document.getElementById('save-preview-btn').addEventListener('click', () => {
    localStorage.setItem('portfolio_cms_draft', JSON.stringify(cmsData));
    setStatus('Zapisano podgląd na żywo');
  });

  document.getElementById('download-json-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(cmsData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('reset-draft-btn').addEventListener('click', async () => {
    localStorage.removeItem('portfolio_cms_draft');
    const res = await fetch('./data/portfolio.json');
    cmsData = await res.json();
    renderAllEditor();
    setStatus('Przywrócono oryginał');
  });
}

async function init() {
  const draft = localStorage.getItem('portfolio_cms_draft');
  if (draft) {
    cmsData = JSON.parse(draft);
    setStatus('Wczytano podgląd roboczy');
  } else {
    const res = await fetch('./data/portfolio.json');
    cmsData = await res.json();
  }
  setupEvents();
  renderAllEditor();
}

init();
