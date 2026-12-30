/* ============================================================
   KIMBARA SMART SURVEY — Single-file offline implementation
   Inteligência Comunitária | 21 Províncias | Radar | Developer Brain
   ============================================================ */

const state = {
  userName: '',
  currentQ: 0,
  answers: {},
  scores: {
    'Educação': 0,
    'Saúde': 0,
    'Segurança': 0,
    'Infraestrutura': 0,
    'Agricultura': 0,
    'Tecnologia': 0,
    'Assistência comunitária': 0
  },
  location: { province: '', municipality: '', community: '' },
  startedAt: null,
  activeQuestions: []
};

/* ---------- QUESTIONS (base + condicionais) ---------- */
const allQuestions = [
  {
    id: 'q1', dimension: 'Educação',
    title: 'Como avalia a qualidade do ensino na sua comunidade?',
    type: 'scale', max: 5
  },
  {
    id: 'q2', dimension: 'Saúde',
    title: 'Existe um posto de saúde ou hospital acessível na sua área?',
    type: 'single',
    options: ['Sim, a menos de 5 km', 'Sim, a mais de 5 km', 'Não existe', 'Não sei']
  },
  {
    id: 'q3', dimension: 'Segurança',
    title: 'Como se sente em relação à segurança no seu bairro?',
    type: 'scale', max: 5
  },
  {
    id: 'q4', dimension: 'Infraestrutura',
    title: 'Quais dos seguintes problemas de infraestrutura existem na sua comunidade? (seleccione todos os que se aplicam)',
    type: 'multiple',
    options: ['Estradas degradadas', 'Falta de electricidade', 'Falta de água potável', 'Saneamento deficiente', 'Nenhum dos anteriores']
  },
  {
    id: 'q4a', dimension: 'Infraestrutura', conditional: true,
    title: 'Com que frequência a água potável é interrompida?',
    type: 'single',
    options: ['Quase todos os dias', 'Várias vezes por semana', 'Ocasionalmente', 'Raramente'],
    showIf: (answers) => {
      const arr = answers['q4'] || [];
      return arr.includes('Falta de água potável');
    }
  },
  {
    id: 'q4b', dimension: 'Infraestrutura', conditional: true,
    title: 'Qual o impacto das estradas degradadas na circulação da comunidade?',
    type: 'single',
    options: ['Muito elevado', 'Elevado', 'Moderado', 'Baixo'],
    showIf: (answers) => {
      const arr = answers['q4'] || [];
      return arr.includes('Estradas degradadas');
    }
  },
  {
    id: 'q5', dimension: 'Agricultura',
    title: 'A agricultura é uma actividade importante na sua comunidade?',
    type: 'yesno'
  },
  {
    id: 'q5a', dimension: 'Agricultura', conditional: true,
    title: 'Quais as principais dificuldades dos agricultores?',
    type: 'multiple',
    options: ['Falta de água / irrigação', 'Sementes e insumos', 'Acesso a mercados', 'Condições climáticas adversas', 'Outras'],
    showIf: (answers) => answers['q5'] === 'Sim'
  },
  {
    id: 'q6', dimension: 'Tecnologia',
    title: 'Tem acesso regular à Internet no seu local de residência?',
    type: 'single',
    options: ['Sim, diariamente', 'Sim, ocasionalmente', 'Raramente', 'Nunca']
  },
  {
    id: 'q7', dimension: 'Assistência comunitária',
    title: 'Existem programas de assistência comunitária activos na sua zona?',
    type: 'yesno'
  },
  {
    id: 'q7a', dimension: 'Assistência comunitária', conditional: true,
    title: 'Quais necessidades de apoio são mais urgentes na sua comunidade?',
    type: 'multiple',
    options: ['Alimentação', 'Água', 'Habitação', 'Medicamentos / saúde', 'Apoio a idosos ou pessoas com deficiência', 'Educação / material escolar'],
    showIf: (answers) => answers['q7'] === 'Não' || answers['q7'] === 'Sim'
  },
  {
    id: 'q8', dimension: 'Educação',
    title: 'Sugestões ou comentários adicionais (opcional):',
    type: 'text'
  }
];

/* ---------- 21 PROVÍNCIAS (pós-Lei 14/24) + municípios principais ---------- */
const geoData = {
  'Bengo': ['Ambriz', 'Bula Atumba', 'Dande', 'Dembos', 'Nambuangongo', 'Pango Aluquém'],
  'Benguela': ['Baía Farta', 'Balombo', 'Benguela', 'Bocoio', 'Caimbambo', 'Catumbela', 'Chongorói', 'Cubal', 'Ganda', 'Lobito'],
  'Bié': ['Andulo', 'Camacupa', 'Catabola', 'Chinguar', 'Chitembo', 'Cuemba', 'Cunhinga', 'Cuíto', 'Nharea'],
  'Cabinda': ['Belize', 'Buco-Zau', 'Cabinda', 'Cacongo'],
  'Cuando': ['Calai', 'Cuangar', 'Cuchi', 'Cuito Cuanavale', 'Dirico', 'Mavinga', 'Nancova', 'Rivungo'],
  'Cubango': ['Menongue', 'Caiundo', 'Longa', 'Savate', 'Cutato'],
  'Cuanza Norte': ['Ambaca', 'Banga', 'Bolongongo', 'Cambambe', 'Cazengo', 'Golungo Alto', 'Gonguembo', 'Lucala', 'Quiculungo', 'Samba Caju'],
  'Cuanza Sul': ['Amboim', 'Cassongue', 'Cela', 'Conda', 'Ebo', 'Libolo', 'Mussende', 'Porto Amboim', 'Quibala', 'Quilenda', 'Seles', 'Sumbe'],
  'Cunene': ['Cahama', 'Cuanhama', 'Curoca', 'Cuvelai', 'Namacunde', 'Ombadja'],
  'Huambo': ['Bailundo', 'Caála', 'Catchiungo', 'Ekunha', 'Huambo', 'Londuimbale', 'Longonjo', 'Mungo', 'Tchicala-Tcholoanga', 'Tchindjenje', 'Ucuma'],
  'Huíla': ['Caconda', 'Cacula', 'Caluquembe', 'Chiange', 'Chibia', 'Chicomba', 'Chipindo', 'Cuvango', 'Humpata', 'Jamba', 'Lubango', 'Matala', 'Quilengues', 'Quipungo'],
  'Icolo e Bengo': ['Bom Jesus', 'Cabiri', 'Cabo Ledo', 'Calumbo', 'Catete', 'Quiçama', 'Sequele'],
  'Luanda': ['Belas', 'Cacuaco', 'Cazenga', 'Ingombota', 'Kilamba Kiaxi', 'Luanda', 'Talatona', 'Viana'],
  'Lunda Norte': ['Cambulo', 'Capenda-Camulemba', 'Caungula', 'Chitato', 'Cuango', 'Cuílo', 'Lóvua', 'Lubalo', 'Lucapa', 'Xá-Muteba'],
  'Lunda Sul': ['Cacolo', 'Dala', 'Muconda', 'Saurimo'],
  'Malanje': ['Cacuso', 'Calandula', 'Cambundi-Catembo', 'Cangandala', 'Caombo', 'Cuaba Nzoji', 'Cunda-Dia-Baze', 'Luquembo', 'Malanje', 'Marimba', 'Massango', 'Mucari', 'Quela', 'Quirima'],
  'Moxico': ['Alto Zambeze', 'Bundas', 'Camanongue', 'Léua', 'Luau', 'Luacano', 'Luchazes', 'Cameia', 'Luena'],
  'Moxico Leste': ['Cazombo', 'Lumbala Nguimbo', 'Lucusse'],
  'Namibe': ['Bibala', 'Camucuio', 'Moçâmedes', 'Tômbua', 'Virei'],
  'Uíge': ['Alto Cauale', 'Ambuila', 'Bembe', 'Buengas', 'Bungo', 'Damba', 'Macocola', 'Mucaba', 'Negage', 'Puri', 'Quimbele', 'Quitexe', 'Sanza Pombo', 'Songo', 'Uíge', 'Zombo'],
  'Zaire': ['Cuimba', 'Mbanza Congo', 'Nóqui', 'Nezeto', 'Soyo', 'Tomboco']
};

let liveChart = null, finalChart = null, adminChart = null, adminBigChart = null;

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function getName() {
  return state.userName || 'Participante';
}

function personalize(text) {
  return text.replace(/\{nome\}/g, getName());
}

function buildActiveQuestions() {
  state.activeQuestions = allQuestions.filter(q => {
    if (!q.conditional) return true;
    return q.showIf && q.showIf(state.answers);
  });
}

function startSurvey() {
  const name = document.getElementById('userName').value.trim();
  if (!name) {
    alert('Por favor, introduza o seu nome para uma experiência personalizada.');
    return;
  }
  state.userName = name;
  state.startedAt = new Date().toISOString();
  state.currentQ = 0;
  state.answers = {};
  Object.keys(state.scores).forEach(k => state.scores[k] = 0);
  buildActiveQuestions();

  const visits = parseInt(localStorage.getItem('kimbara_visits') || '0') + 1;
  localStorage.setItem('kimbara_visits', visits);

  showScreen('screen-questionnaire');
  renderQuestion();
  initLiveRadar();
}

function renderQuestion() {
  buildActiveQuestions();
  if (state.currentQ >= state.activeQuestions.length) {
    showScreen('screen-location');
    document.querySelectorAll('.name-highlight').forEach(el => el.textContent = getName());
    populateProvinces();
    return;
  }

  const q = state.activeQuestions[state.currentQ];
  const total = state.activeQuestions.length;
  const pct = Math.round((state.currentQ / total) * 100);

  document.getElementById('progress-text').textContent = `Etapa ${state.currentQ + 1} de ${total}`;
  document.getElementById('progress-pct').textContent = pct + '%';
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('q-dimension').textContent = q.dimension;
  document.getElementById('q-counter').textContent = `${state.currentQ + 1} / ${total}`;
  document.getElementById('q-title').textContent = personalize(q.title);

  const note = document.getElementById('conditional-note');
  if (q.conditional) {
    note.style.display = 'block';
    note.textContent = 'Pergunta adicional com base nas suas respostas anteriores.';
  } else {
    note.style.display = 'none';
  }

  const opts = document.getElementById('q-options');
  opts.innerHTML = '';

  if (q.type === 'scale') {
    const row = document.createElement('div');
    row.className = 'd-flex justify-content-center gap-2 flex-wrap';
    for (let i = 1; i <= q.max; i++) {
      const btn = document.createElement('button');
      btn.className = 'scale-btn';
      btn.textContent = i;
      btn.onclick = () => selectScale(i);
      if (state.answers[q.id] === i) btn.classList.add('selected');
      row.appendChild(btn);
    }
    opts.appendChild(row);
    const labels = document.createElement('div');
    labels.className = 'd-flex justify-content-between mt-2 text-muted small';
    labels.innerHTML = `<span>1 – Muito fraco</span><span>${q.max} – Excelente</span>`;
    opts.appendChild(labels);
  }
  else if (q.type === 'single' || q.type === 'yesno') {
    const options = q.type === 'yesno' ? ['Sim', 'Não'] : q.options;
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;
      if (state.answers[q.id] === opt) btn.classList.add('selected');
      btn.onclick = () => selectSingle(opt);
      opts.appendChild(btn);
    });
  }
  else if (q.type === 'multiple') {
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;
      const selected = (state.answers[q.id] || []).includes(opt);
      if (selected) btn.classList.add('selected');
      btn.onclick = () => toggleMultiple(opt);
      opts.appendChild(btn);
    });
  }
  else if (q.type === 'text') {
    const ta = document.createElement('textarea');
    ta.className = 'form-control';
    ta.rows = 4;
    ta.placeholder = 'Escreva aqui...';
    ta.value = state.answers[q.id] || '';
    ta.oninput = (e) => { state.answers[q.id] = e.target.value; };
    opts.appendChild(ta);
  }

  document.getElementById('btn-prev').disabled = state.currentQ === 0;
  document.getElementById('btn-next').textContent =
    state.currentQ === state.activeQuestions.length - 1 ? 'Concluir questionário →' : 'Seguinte →';
}

function selectScale(val) {
  const q = state.activeQuestions[state.currentQ];
  state.answers[q.id] = val;
  state.scores[q.dimension] = Math.round((val / (q.max || 5)) * 100);
  renderQuestion();
  updateLiveRadar();
}

function selectSingle(val) {
  const q = state.activeQuestions[state.currentQ];
  state.answers[q.id] = val;
  let score = 50;
  if (val === 'Sim' || val.startsWith('Sim,')) score = 80;
  else if (val === 'Não' || val === 'Nunca' || val === 'Não existe') score = 20;
  else if (val.includes('ocasionalmente') || val.includes('mais de')) score = 55;
  else if (val === 'Não sei') score = 40;
  else if (val.includes('Quase todos') || val.includes('Muito elevado')) score = 15;
  else if (val.includes('Várias vezes') || val.includes('Elevado')) score = 30;
  state.scores[q.dimension] = score;
  renderQuestion();
  updateLiveRadar();
}

function toggleMultiple(opt) {
  const q = state.activeQuestions[state.currentQ];
  let arr = state.answers[q.id] || [];
  if (arr.includes(opt)) arr = arr.filter(x => x !== opt);
  else arr.push(opt);
  state.answers[q.id] = arr;
  const problems = arr.filter(x => x !== 'Nenhum dos anteriores').length;
  state.scores[q.dimension] = Math.max(10, 100 - problems * 18);
  renderQuestion();
  updateLiveRadar();
}

function prevQuestion() {
  if (state.currentQ > 0) {
    state.currentQ--;
    renderQuestion();
  }
}

function nextQuestion() {
  const q = state.activeQuestions[state.currentQ];
  if (q.type !== 'text' && (state.answers[q.id] === undefined || state.answers[q.id] === null ||
      (Array.isArray(state.answers[q.id]) && state.answers[q.id].length === 0))) {
    if (!confirm('Ainda não respondeu a esta pergunta. Deseja continuar mesmo assim?')) return;
  }
  if (state.currentQ < state.activeQuestions.length - 1) {
    state.currentQ++;
    renderQuestion();
  } else {
    showScreen('screen-location');
    document.querySelectorAll('.name-highlight').forEach(el => el.textContent = getName());
    populateProvinces();
  }
}

function initLiveRadar() {
  const ctx = document.getElementById('radarChartLive').getContext('2d');
  if (liveChart) liveChart.destroy();
  liveChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: Object.keys(state.scores),
      datasets: [{
        label: 'Avaliação actual',
        data: Object.values(state.scores),
        backgroundColor: 'rgba(13,110,253,0.2)',
        borderColor: 'rgb(13,110,253)',
        pointBackgroundColor: 'rgb(13,110,253)',
        borderWidth: 2
      }]
    },
    options: {
      scales: { r: { min: 0, max: 100, ticks: { stepSize: 20 } } },
      plugins: { legend: { display: false } }
    }
  });
}

function updateLiveRadar() {
  if (!liveChart) return;
  liveChart.data.datasets[0].data = Object.values(state.scores);
  liveChart.update();
}

function populateProvinces() {
  const sel = document.getElementById('sel-province');
  sel.innerHTML = '<option value="">— Seleccione —</option>';
  Object.keys(geoData).sort().forEach(p => {
    const opt = document.createElement('option');
    opt.value = p; opt.textContent = p;
    sel.appendChild(opt);
  });
}

function updateMunicipalities() {
  const prov = document.getElementById('sel-province').value;
  const sel = document.getElementById('sel-municipality');
  sel.innerHTML = '';
  if (!prov) {
    sel.disabled = true;
    sel.innerHTML = '<option value="">— Seleccione a província primeiro —</option>';
    document.getElementById('map-coords').textContent = 'Seleccione província e município';
    return;
  }
  sel.disabled = false;
  sel.innerHTML = '<option value="">— Seleccione —</option>';
  (geoData[prov] || []).forEach(m => {
    const opt = document.createElement('option');
    opt.value = m; opt.textContent = m;
    sel.appendChild(opt);
  });
  document.getElementById('map-coords').textContent = prov + ' — seleccione o município';
  sel.onchange = () => {
    const mun = sel.value;
    document.getElementById('map-coords').textContent =
      mun ? `${prov} → ${mun}` : prov + ' — seleccione o município';
  };
}

function saveLocation() {
  const prov = document.getElementById('sel-province').value;
  const mun = document.getElementById('sel-municipality').value;
  if (!prov || !mun) {
    alert('Seleccione a província e o município.');
    return;
  }
  state.location = {
    province: prov,
    municipality: mun,
    community: document.getElementById('input-community').value.trim()
  };
  saveResponse();
  showResults();
}

function showResults() {
  showScreen('screen-results');
  document.getElementById('results-greeting').innerHTML =
    `Aqui está o perfil estatístico de <span class="name-highlight">${getName()}</span>.`;
  const ctx = document.getElementById('radarChartFinal').getContext('2d');
  if (finalChart) finalChart.destroy();
  finalChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: Object.keys(state.scores),
      datasets: [{
        label: 'O seu perfil',
        data: Object.values(state.scores),
        backgroundColor: 'rgba(25,135,84,0.25)',
        borderColor: 'rgb(25,135,84)',
        pointBackgroundColor: 'rgb(25,135,84)',
        borderWidth: 2
      }]
    },
    options: { scales: { r: { min: 0, max: 100, ticks: { stepSize: 20 } } } }
  });
  let html = '<ul class="list-group list-group-flush">';
  Object.entries(state.scores).forEach(([dim, val]) => {
    html += `<li class="list-group-item d-flex justify-content-between">
      <span>\( {dim}</span><strong> \){val}/100</strong></li>`;
  });
  html += '</ul>';
  document.getElementById('results-summary').innerHTML = html;
}

function goToCongrats() {
  showScreen('screen-congrats');
  document.getElementById('congrats-title').textContent = `Parabéns, ${getName()}!`;
  document.getElementById('congrats-msg').innerHTML =
    `Chegaste ao fim do nosso inquérito!<br>
     A tua participação é muito importante. Obrigado por disponibilizares o teu tempo e contribuíres para esta iniciativa.`;
  document.getElementById('giftBox').classList.remove('opened');
  document.getElementById('gift-content').style.display = 'none';
  document.getElementById('gift-hint').style.display = 'block';
}

function openGift() {
  const box = document.getElementById('giftBox');
  if (box.classList.contains('opened')) return;
  box.classList.add('opened');
  document.getElementById('gift-hint').style.display = 'none';
  launchConfetti();
  setTimeout(() => {
    document.getElementById('gift-content').style.display = 'block';
  }, 700);
}

function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const pieces = [];
  const colors = ['#e94560','#0d6efd','#198754','#ffc107','#6610f2','#fd7e14'];
  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8 + Math.random() * 6,
      h: 6 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 2 + Math.random() * 4,
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10
    });
  }
  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      ctx.restore();
      p.y += p.speed;
      p.rot += p.rotSpeed;
      if (p.y > canvas.height) p.y = -20;
    });
    frames++;
    if (frames < 180) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

function saveResponse() {
  const responses = JSON.parse(localStorage.getItem('kimbara_responses') || '[]');
  const entry = {
    id: 'R' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    name: state.userName,
    answers: { ...state.answers },
    scores: { ...state.scores },
    location: { ...state.location },
    startedAt: state.startedAt,
    submittedAt: new Date().toISOString(),
    avgScore: Math.round(Object.values(state.scores).reduce((a,b)=>a+b,0) / Object.keys(state.scores).length),
    status: 'submitted'
  };
  responses.push(entry);
  localStorage.setItem('kimbara_responses', JSON.stringify(responses));
  const completed = parseInt(localStorage.getItem('kimbara_completed') || '0') + 1;
  localStorage.setItem('kimbara_completed', completed);
}

function devLogin() {
  const key = document.getElementById('dev-key').value;
  if (key === 'kimbara2026') {
    showScreen('screen-dev-brain');
    renderDevDashboard();
  } else {
    alert('Chave incorrecta.');
  }
}

function devLogout() {
  document.getElementById('dev-key').value = '';
  showScreen('screen-welcome');
}

function showDevTab(tab) {
  ['dash','radar','responses','community','export','settings'].forEach(t => {
    const el = document.getElementById('dev-tab-' + t);
    if (el) el.style.display = t === tab ? 'block' : 'none';
  });
  document.querySelectorAll('.dev-sidebar .nav-link').forEach(a => a.classList.remove('active'));
  if (event && event.target) event.target.classList.add('active');
  if (tab === 'responses') renderResponsesTable();
  if (tab === 'radar') renderAdminBigRadar();
  if (tab === 'community') renderCommunityInsights();
}

function renderDevDashboard() {
  const responses = JSON.parse(localStorage.getItem('kimbara_responses') || '[]');
  const visits = parseInt(localStorage.getItem('kimbara_visits') || '0');
  const completed = responses.length;
  const incomplete = Math.max(0, visits - completed);
  const rate = visits ? Math.round((completed / visits) * 100) : 0;

  const stats = [
    { label: 'Total de visitantes', value: visits },
    { label: 'Participantes', value: visits },
    { label: 'Concluídos', value: completed },
    { label: 'Incompletos', value: incomplete },
    { label: 'Taxa de conclusão', value: rate + '%' },
    { label: 'Respostas guardadas', value: completed }
  ];
  document.getElementById('dev-stats').innerHTML = stats.map(s => `
    <div class="col-6 col-md-4 col-lg-2">
      <div class="stat-card">
        <div class="value">${s.value}</div>
        <div class="label">${s.label}</div>
      </div>
    </div>`).join('');

  const geoCount = {};
  responses.forEach(r => {
    const p = r.location?.province || 'N/D';
    geoCount[p] = (geoCount[p] || 0) + 1;
  });
  let geoHtml = '<ul class="list-group list-group-flush">';
  Object.entries(geoCount).sort((a,b)=>b[1]-a[1]).forEach(([p,c]) => {
    geoHtml += `<li class="list-group-item d-flex justify-content-between"><span>\( {p}</span><span class="badge bg-primary"> \){c}</span></li>`;
  });
  if (!Object.keys(geoCount).length) geoHtml += '<li class="list-group-item text-muted">Ainda sem dados</li>';
  geoHtml += '</ul>';
  document.getElementById('geo-stats').innerHTML = geoHtml;

  const dims = Object.keys(state.scores);
  const avg = dims.map(d => {
    if (!responses.length) return 0;
    const sum = responses.reduce((acc, r) => acc + (r.scores[d] || 0), 0);
    return Math.round(sum / responses.length);
  });
  const ctx = document.getElementById('radarChartAdmin').getContext('2d');
  if (adminChart) adminChart.destroy();
  adminChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: dims,
      datasets: [{
        label: 'Média colectiva',
        data: avg,
        backgroundColor: 'rgba(233,69,96,0.2)',
        borderColor: 'rgb(233,69,96)',
        borderWidth: 2
      }]
    },
    options: { scales: { r: { min: 0, max: 100 } } }
  });
}

function renderAdminBigRadar() {
  const responses = JSON.parse(localStorage.getItem('kimbara_responses') || '[]');
  const dims = Object.keys(state.scores);
  const avg = dims.map(d => {
    if (!responses.length) return 0;
    return Math.round(responses.reduce((a,r)=>a+(r.scores[d]||0),0) / responses.length);
  });
  const ctx = document.getElementById('radarChartAdminBig').getContext('2d');
  if (adminBigChart) adminBigChart.destroy();
  adminBigChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: dims,
      datasets: [{
        label: 'Média colectiva',
        data: avg,
        backgroundColor: 'rgba(13,110,253,0.25)',
        borderColor: 'rgb(13,110,253)',
        borderWidth: 2
      }]
    },
    options: { scales: { r: { min: 0, max: 100 } } }
  });
}

function renderResponsesTable() {
  const responses = JSON.parse(localStorage.getItem('kimbara_responses') || '[]');
  const tbody = document.querySelector('#responses-table tbody');
  tbody.innerHTML = '';
  if (!responses.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Nenhuma resposta ainda</td></tr>';
    return;
  }
  responses.slice().reverse().forEach((r) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.name}</td>
      <td>${r.location?.province || '—'}</td>
      <td>${r.location?.municipality || '—'}</td>
      <td>${new Date(r.submittedAt).toLocaleString('pt-PT')}</td>
      <td>${r.avgScore}/100</td>`;
    tbody.appendChild(tr);
  });
}

function renderCommunityInsights() {
  const responses = JSON.parse(localStorage.getItem('kimbara_responses') || '[]');
  const el = document.getElementById('community-insights');
  if (!responses.length) {
    el.innerHTML = '<p class="text-muted">Ainda sem dados suficientes.</p>';
    return;
  }
  const dims = Object.keys(state.scores);
  let html = '<ul class="list-group list-group-flush">';
  dims.forEach(d => {
    const avg = Math.round(responses.reduce((a,r)=>a+(r.scores[d]||0),0) / responses.length);
    const flag = avg < 40 ? ' <span class="badge bg-warning text-dark">Requer verificação</span>' : '';
    html += `<li class="list-group-item d-flex justify-content-between align-items-center">
      <span>\( {d}</span><span><strong> \){avg}/100</strong>${flag}</span></li>`;
  });
  html += '</ul>';
  el.innerHTML = html;
}

function exportJSON() {
  const data = localStorage.getItem('kimbara_responses') || '[]';
  const blob = new Blob([data], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'kimbara-responses.json';
  a.click();
}

function exportCSV() {
  const responses = JSON.parse(localStorage.getItem('kimbara_responses') || '[]');
  if (!responses.length) { alert('Sem dados.'); return; }
  const headers = ['id','name','province','municipality','community','avgScore','submittedAt','status'];
  const rows = responses.map(r => [
    r.id, r.name, r.location?.province, r.location?.municipality,
    r.location?.community, r.avgScore, r.submittedAt, r.status || 'submitted'
  ].map(v => `"${(v||'').toString().replace(/"/g,'""')}"`).join(','));
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'kimbara-responses.csv';
  a.click();
}

function clearAllData() {
  if (confirm('Apagar TODAS as respostas e contadores? Esta acção não pode ser desfeita.')) {
    localStorage.removeItem('kimbara_responses');
    localStorage.removeItem('kimbara_visits');
    localStorage.removeItem('kimbara_completed');
    alert('Dados limpos.');
    renderDevDashboard();
  }
}

function restartSurvey() {
  state.userName = '';
  state.currentQ = 0;
  state.answers = {};
  Object.keys(state.scores).forEach(k => state.scores[k] = 0);
  document.getElementById('userName').value = '';
  showScreen('screen-welcome');
}

document.addEventListener('DOMContentLoaded', () => {
  function updateOnlineStatus() {
    const badge = document.getElementById('offlineBadge');
    if (navigator.onLine) {
      badge.textContent = '● Online';
      badge.style.background = '#0d6efd';
    } else {
      badge.textContent = '● Offline Ready';
      badge.style.background = '#198754';
    }
  }
  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  updateOnlineStatus();
});
