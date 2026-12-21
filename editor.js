let cmsData = null;

function setStatus(msg) {
  const el = document.getElementById('cms-status');
  el.textContent = msg || '';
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
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function makeField(labelText, inputEl) {
  const wrap = document.createElement('div');
  wrap.className = 'cms-field';
  const label = document.createElement('label');
  label.textContent = labelText;
  wrap.append(label, inputEl);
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
  pathInput.placeholder = 'assets/uploads/zdjecie.jpg lub wgraj plik obok';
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
    setStatus('Wgrano zdjęcie — kliknij „Zapisz podgląd na żywo”');
  });

  row.append(preview, pathInput, fileInput);
  wrap.append(label, row);
  return wrap;
}

function renderHeroForm() {
  const container = document.getElementById('hero-editor-form');
  container.innerHTML = '';
  const p = cmsData.profile;

  const g1 = document.createElement('div');
  g1.className = 'cms-grid-2';
  g1.append(
    makeField('Imię i nazwisko', makeInput(p.name, (v) => (p.name = v))),
    makeField('Link do wideo głównego (YouTube)', makeInput(p.showreel_youtube, (v) => (p.showreel_youtube = v))),
    makeField('Podtytuł (PL)', makeInput(p.tagline_pl, (v) => (p.tagline_pl = v))),
    makeField('Podtytuł (EN)', makeInput(p.tagline_en, (v) => (p.tagline_en = v))),
    makeField('Miasta (PL)', makeInput(p.location_pl, (v) => (p.location_pl = v))),
    makeField('Miasta (EN)', makeInput(p.location_en, (v) => (p.location_en = v))),
    makeField('Hasło główne (PL)', makeInput(p.statement_pl, (v) => (p.statement_pl = v))),
    makeField('Hasło główne (EN)', makeInput(p.statement_en, (v) => (p.statement_en = v)))
  );

  container.append(
    g1,
    makeImageControl('Zdjęcie główne (Hero)', p.hero_image, (v) => (p.hero_image = v)),
    makeImageControl('Zdjęcie portretowe (sekcja O mnie)', cmsData.about.portrait_image, (v) => (cmsData.about.portrait_image = v))
  );
}

function renderAboutForm() {
  const container = document.getElementById('about-editor-form');
  container.innerHTML = '';
  const a = cmsData.about;

  const g = document.createElement('div');
  g.className = 'cms-grid-2';
  g.append(
    makeField('Wstęp (PL)', makeInput(a.lead_pl, (v) => (a.lead_pl = v), 'textarea')),
    makeField('Wstęp (EN)', makeInput(a.lead_en, (v) => (a.lead_en = v), 'textarea')),
    makeField('Pełny opis (PL)', makeInput(a.body_pl, (v) => (a.body_pl = v), 'textarea')),
    makeField('Pełny opis (EN)', makeInput(a.body_en, (v) => (a.body_en = v), 'textarea'))
  );
  container.appendChild(g);
}

function renderContactForm() {
  const container = document.getElementById('contact-editor-form');
  container.innerHTML = '';
  const ct = cmsData.contact;

  const g = document.createElement('div');
  g.className = 'cms-grid-2';
  g.append(
    makeField('E-mail kontaktowy', makeInput(ct.email, (v) => (ct.email = v), 'email')),
    makeField('Instagram (@)', makeInput(ct.instagram_handle, (v) => (ct.instagram_handle = v))),
    makeField('Link do Instagrama', makeInput(ct.instagram_url, (v) => (ct.instagram_url = v))),
    makeField('Link do YouTube', makeInput(ct.youtube_url, (v) => (ct.youtube_url = v))),
    makeField('Tekst zachęty (PL)', makeInput(ct.note_pl, (v) => (ct.note_pl = v), 'textarea')),
    makeField('Tekst zachęty (EN)', makeInput(ct.note_en, (v) => (ct.note_en = v), 'textarea'))
  );
  container.appendChild(g);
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
    title.textContent = `${proj.year || 'Rok'} — ${proj.title || 'Nowy projekt'}`;

    const actions = document.createElement('div');
    actions.className = 'mini-actions';

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = 'mini-btn';
    upBtn.textContent = '↑ Wyżej';
    upBtn.disabled = idx === 0;
    upBtn.addEventListener('click', () => {
      [cmsData.projects[idx - 1], cmsData.projects[idx]] = [cmsData.projects[idx], cmsData.projects[idx - 1]];
      renderProjectsEditor();
    });

    const downBtn = document.createElement('button');
    downBtn.type = 'button';
    downBtn.className = 'mini-btn';
    downBtn.textContent = '↓ Niżej';
    downBtn.disabled = idx === cmsData.projects.length - 1;
    downBtn.addEventListener('click', () => {
      [cmsData.projects[idx + 1], cmsData.projects[idx]] = [cmsData.projects[idx], cmsData.projects[idx + 1]];
      renderProjectsEditor();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'mini-btn is-danger';
    delBtn.textContent = 'Usuń';
    delBtn.addEventListener('click', () => {
      cmsData.projects.splice(idx, 1);
      renderProjectsEditor();
      setStatus('Usunięto projekt — pamiętaj o zapisie');
    });

    actions.append(upBtn, downBtn, delBtn);
    head.append(title, actions);

    const catSelect = document.createElement('select');
    [
      ['stage', 'Scena & Koncerty'],
      ['original', 'Autorskie & Wideo'],
      ['training', 'Formacje & Studia'],
    ].forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      catSelect.appendChild(opt);
    });
    catSelect.value = proj.category || 'stage';
    catSelect.addEventListener('change', (e) => (proj.category = e.target.value));

    const grid = document.createElement('div');
    grid.className = 'cms-grid-2';
    grid.append(
      makeField('Tytuł projektu', makeInput(proj.title, (v) => {
        proj.title = v;
        title.textContent = `${proj.year || 'Rok'} — ${v || 'Nowy projekt'}`;
      })),
      makeField('Rok / Sezon', makeInput(proj.year, (v) => {
        proj.year = v;
        title.textContent = `${v || 'Rok'} — ${proj.title || 'Nowy projekt'}`;
      })),
      makeField('Kategoria', catSelect),
      makeField('Link do YouTube (opcjonalnie)', makeInput(proj.youtube_url, (v) => (proj.youtube_url = v))),
      makeField('Podtytuł (PL)', makeInput(proj.subtitle_pl, (v) => (proj.subtitle_pl = v))),
      makeField('Podtytuł (EN)', makeInput(proj.subtitle_en, (v) => (proj.subtitle_en = v))),
      makeField('Rola (PL)', makeInput(proj.role_pl, (v) => (proj.role_pl = v))),
      makeField('Rola (EN)', makeInput(proj.role_en, (v) => (proj.role_en = v))),
      makeField('Miejsce / Kontekst (PL)', makeInput(proj.context_pl, (v) => (proj.context_pl = v))),
      makeField('Miejsce / Kontekst (EN)', makeInput(proj.context_en, (v) => (proj.context_en = v))),
      makeField('Opis (PL)', makeInput(proj.description_pl, (v) => (proj.description_pl = v), 'textarea')),
      makeField('Opis (EN)', makeInput(proj.description_en, (v) => (proj.description_en = v), 'textarea'))
    );

    card.append(
      head,
      grid,
      makeImageControl('Zdjęcie / Okładka projektu', proj.image, (v) => (proj.image = v))
    );
    list.appendChild(card);
  });
}

function renderAllEditor() {
  renderProjectsEditor();
  renderHeroForm();
  renderAboutForm();
  renderContactForm();
}

function setupEditorEvents() {
  document.querySelectorAll('.cms-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.cms-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
      document.querySelectorAll('.cms-panel').forEach((p) => {
        p.hidden = p.id !== `panel-${target}`;
      });
    });
  });

  document.getElementById('add-project-btn').addEventListener('click', () => {
    cmsData.projects.unshift({
      id: `project-${Date.now()}`,
      featured: true,
      year: String(new Date().getFullYear()),
      category: 'stage',
      title: 'Nowy projekt',
      subtitle_pl: 'Opis krótki',
      subtitle_en: 'Short subtitle',
      role_pl: 'Tancerka',
      role_en: 'Dancer',
      context_pl: 'Warszawa',
      context_en: 'Warsaw',
      description_pl: '',
      description_en: '',
      credits_pl: '',
      credits_en: '',
      image: '',
      youtube_url: '',
      external_url: '',
    });
    renderProjectsEditor();
    setStatus('Dodano nowy projekt na górze listy');
  });

  document.getElementById('save-preview-btn').addEventListener('click', () => {
    localStorage.setItem('portfolio_cms_draft', JSON.stringify(cmsData));
    setStatus('Zapisano podgląd na żywo! Kliknij „Otwórz stronę”, aby zobaczyć zmiany.');
  });

  document.getElementById('download-json-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(cmsData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Pobrano plik portfolio.json');
  });

  document.getElementById('reset-draft-btn').addEventListener('click', async () => {
    localStorage.removeItem('portfolio_cms_draft');
    const res = await fetch('./data/portfolio.json');
    cmsData = await res.json();
    renderAllEditor();
    setStatus('Przywrócono zapisaną wersję z pliku data/portfolio.json');
  });
}

async function initEditor() {
  const draft = localStorage.getItem('portfolio_cms_draft');
  if (draft) {
    cmsData = JSON.parse(draft);
    setStatus('Wczytano lokalny podgląd roboczy');
  } else {
    const res = await fetch('./data/portfolio.json');
    cmsData = await res.json();
  }
  setupEditorEvents();
  renderAllEditor();
}

initEditor();
