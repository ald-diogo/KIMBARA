/* ============================================================
   KIMBARA HEALTH INTELLIGENCE — NÚCLEO DE DADOS
   ============================================================ */
const LS = {
  get(k, d) { try { const v = localStorage.getItem('kimbara_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('kimbara_' + k, JSON.stringify(v)); } catch {} }
};

/* Províncias de Angola com coordenadas aproximadas e indicadores */
const PROVINCIAS = [
  { id:'luanda', nome:'Luanda', lat:-8.83, lon:13.23, pop:9051000, unidades:312, leitos:5200, medicos:3100, cobertura:86, mortalidade:38, malaria:120 },
  { id:'bengo', nome:'Bengo', lat:-8.99, lon:13.68, pop:480000, unidades:74, leitos:620, medicos:180, cobertura:58, mortalidade:52, malaria:210 },
  { id:'benguela', nome:'Benguela', lat:-12.58, lon:13.40, pop:2450000, unidades:128, leitos:1450, medicos:520, cobertura:68, mortalidade:44, malaria:180 },
  { id:'bie', nome:'Bié', lat:-12.39, lon:16.94, pop:1740000, unidades:86, leitos:780, medicos:240, cobertura:54, mortalidade:58, malaria:230 },
  { id:'cabinda', nome:'Cabinda', lat:-5.55, lon:12.20, pop:820000, unidades:48, leitos:460, medicos:160, cobertura:64, mortalidade:47, malaria:190 },
  { id:'cuando', nome:'Cuando Cubango', lat:-15.50, lon:18.50, pop:620000, unidades:38, leitos:320, medicos:90, cobertura:42, mortalidade:66, malaria:260 },
  { id:'cunene', nome:'Cunene', lat:-16.20, lon:15.70, pop:1080000, unidades:52, leitos:480, medicos:130, cobertura:46, mortalidade:62, malaria:240 },
  { id:'huambo', nome:'Huambo', lat:-12.77, lon:15.74, pop:2250000, unidades:112, leitos:1180, medicos:410, cobertura:62, mortalidade:50, malaria:200 },
  { id:'huila', nome:'Huíla', lat:-14.92, lon:13.49, pop:2780000, unidades:134, leitos:1420, medicos:480, cobertura:66, mortalidade:48, malaria:170 },
  { id:'lundaN', nome:'Lunda Norte', lat:-8.50, lon:19.80, pop:980000, unidades:44, leitos:390, medicos:110, cobertura:44, mortalidade:64, malaria:250 },
  { id:'lundaS', nome:'Lunda Sul', lat:-9.66, lon:20.39, pop:680000, unidades:36, leitos:300, medicos:85, cobertura:42, mortalidade:66, malaria:255 },
  { id:'malanje', nome:'Malanje', lat:-9.54, lon:16.34, pop:1120000, unidades:64, leitos:560, medicos:170, cobertura:50, mortalidade:58, malaria:225 },
  { id:'moxico', nome:'Moxico', lat:-13.40, lon:19.90, pop:860000, unidades:40, leitos:340, medicos:95, cobertura:40, mortalidade:68, malaria:270 },
  { id:'namibe', nome:'Namibe', lat:-15.19, lon:12.15, pop:560000, unidades:42, leitos:380, medicos:120, cobertura:52, mortalidade:55, malaria:160 },
  { id:'uige', nome:'Uíge', lat:-7.61, lon:15.05, pop:1720000, unidades:72, leitos:640, medicos:200, cobertura:52, mortalidade:60, malaria:235 },
  { id:'zaire', nome:'Zaire', lat:-6.27, lon:14.24, pop:680000, unidades:46, leitos:400, medicos:125, cobertura:50, mortalidade:58, malaria:220 },
  { id:'cuanzaN', nome:'Cuanza Norte', lat:-9.30, lon:14.91, pop:520000, unidades:44, leitos:380, medicos:115, cobertura:54, mortalidade:56, malaria:215 },
  { id:'cuanzaS', nome:'Cuanza Sul', lat:-10.50, lon:14.50, pop:2180000, unidades:98, leitos:940, medicos:310, cobertura:58, mortalidade:54, malaria:205 }
];

/* Unidades sanitárias (amostra relevante) */
const UNIDADES = [
  { id:'u1', nome:'Hospital Central de Luanda', prov:'luanda', tipo:'Hospital Central', lat:-8.815, lon:13.235, camas:850, medicos:420, estado:'v1', tel:'+244 222 000 001', servicos:['Urgência','Cirurgia','Pediatria','Maternidade','UCI'] },
  { id:'u2', nome:'Hospital Josina Machel', prov:'luanda', tipo:'Hospital Provincial', lat:-8.825, lon:13.245, camas:520, medicos:210, estado:'v1', tel:'+244 222 000 002', servicos:['Maternidade','Pediatria','Cirurgia'] },
  { id:'u3', nome:'Centro de Saúde da Maianga', prov:'luanda', tipo:'Centro de Saúde', lat:-8.840, lon:13.230, camas:60, medicos:35, estado:'v2', tel:'+244 222 000 003', servicos:['Consulta','Vacinação','Maternidade'] },
  { id:'u4', nome:'Hospital Provincial do Bengo', prov:'bengo', tipo:'Hospital Provincial', lat:-8.990, lon:13.680, camas:180, medicos:64, estado:'v2', tel:'+244 222 000 004', servicos:['Urgência','Consulta','Maternidade'] },
  { id:'u5', nome:'Hospital Central do Huambo', prov:'huambo', tipo:'Hospital Central', lat:-12.770, lon:15.740, camas:460, medicos:180, estado:'v1', tel:'+244 222 000 005', servicos:['Urgência','Cirurgia','Pediatria'] },
  { id:'u6', nome:'Hospital Provincial da Huíla', prov:'huila', tipo:'Hospital Provincial', lat:-14.920, lon:13.490, camas:380, medicos:140, estado:'v1', tel:'+244 222 000 006', servicos:['Urgência','Maternidade','Consulta'] },
  { id:'u7', nome:'Centro de Saúde do Lubango', prov:'huila', tipo:'Centro de Saúde', lat:-14.910, lon:13.500, camas:40, medicos:22, estado:'v2', tel:'+244 222 000 007', servicos:['Consulta','Vacinação'] },
  { id:'u8', nome:'Hospital Provincial de Benguela', prov:'benguela', tipo:'Hospital Provincial', lat:-12.580, lon:13.400, camas:300, medicos:110, estado:'v2', tel:'+244 222 000 008', servicos:['Urgência','Pediatria','Maternidade'] },
  { id:'u9', nome:'Hospital do Cuando Cubango', prov:'cuando', tipo:'Hospital Provincial', lat:-15.500, lon:18.500, camas:120, medicos:38, estado:'v3', tel:'+244 222 000 009', servicos:['Urgência','Consulta'] },
  { id:'u10', nome:'Hospital do Moxico', prov:'moxico', tipo:'Hospital Provincial', lat:-13.400, lon:19.900, camas:140, medicos:42, estado:'v3', tel:'+244 222 000 010', servicos:['Urgência','Consulta'] },
  { id:'u11', nome:'Centro de Saúde do Cazenga', prov:'luanda', tipo:'Centro de Saúde', lat:-8.830, lon:13.290, camas:50, medicos:28, estado:'v2', tel:'+244 222 000 011', servicos:['Consulta','Vacinação'] },
  { id:'u12', nome:'Hospital Provincial do Uíge', prov:'uige', tipo:'Hospital Provincial', lat:-7.610, lon:15.050, camas:200, medicos:70, estado:'v2', tel:'+244 222 000 012', servicos:['Urgência','Maternidade'] },
  { id:'u13', nome:'Hospital Provincial do Zaire', prov:'zaire', tipo:'Hospital Provincial', lat:-6.270, lon:14.240, camas:150, medicos:48, estado:'v3', tel:'+244 222 000 013', servicos:['Urgência','Consulta'] },
  { id:'u14', nome:'Hospital Provincial do Cunene', prov:'cunene', tipo:'Hospital Provincial', lat:-16.200, lon:15.700, camas:130, medicos:40, estado:'v3', tel:'+244 222 000 014', servicos:['Urgência','Consulta'] },
  { id:'u15', nome:'Hospital Provincial da Lunda Norte', prov:'lundaN', tipo:'Hospital Provincial', lat:-8.500, lon:19.800, camas:110, medicos:32, estado:'v3', tel:'+244 222 000 015', servicos:['Urgência','Consulta'] }
];

/* Indicadores de desempenho para radar (0-100) */
const RADAR_DIM = [
  { key:'cobertura', label:'Cobertura Vacinal', val:68 },
  { key:'acesso', label:'Acesso a Cuidados', val:56 },
  { key:'qualidade', label:'Qualidade Assistencial', val:52 },
  { key:'recursos', label:'Recursos Humanos', val:44 },
  { key:'medicamentos', label:'Disponibilidade de Medicamentos', val:58 },
  { key:'infra', label:'Infraestruturas', val:48 },
  { key:'emergencia', label:'Resposta a Emergências', val:40 }
];

/* Sugestões de melhoria por horizonte */
const ROADMAP = {
  now: [
    { badge:'Imediato', titulo:'Reforço de urgências provinciais', desc:'Distribuir kits de emergência e turnos médicos nas províncias com cobertura < 50%.' },
    { badge:'Imediato', titulo:'Campanha de vacinação móvel', desc:'Brigadas móveis nas zonas rurais do Cuando Cubango, Moxico e Lunda Sul.' },
    { badge:'Imediato', titulo:'Stock mínimo de medicamentos', desc:'Definir stock mínimo de 30 dias em todos os centros de saúde.' }
  ],
  mid: [
    { badge:'Curto prazo', titulo:'Telemedicina provincial', desc:'Ligar hospitais provinciais aos centros de saúde via teleconsulta.' },
    { badge:'Curto prazo', titulo:'Formação de técnicos de saúde', desc:'Programa de formação contínua em maternidade e pediatria.' },
    { badge:'Curto prazo', titulo:'Digitalização de registos', desc:'Implementar registo eletrónico de utentes em 100% das unidades.' }
  ],
  long: [
    { badge:'Médio prazo', titulo:'Rede de ambulâncias integrada', desc:'Centro de coordenação nacional de emergências médicas.' },
    { badge:'Médio prazo', titulo:'Hospitais de referência regionais', desc:'Criar 5 hospitais de referência com UCI e cirurgia avançada.' },
    { badge:'Médio prazo', titulo:'Observatório de saúde pública', desc:'Plataforma de dados em tempo real com alertas epidémicos.' }
  ]
};

/* Instituições com imagens */
const INSTITUICOES = [
  { nome:'Hospital Central de Luanda', loc:'Luanda', desc:'Maior hospital de referência nacional, com serviços de urgência, cirurgia e UCI.', img:'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=80', src:'Foto ilustrativa — Unsplash' },
  { nome:'Hospital Josina Machel', loc:'Luanda', desc:'Hospital provincial com foco em maternidade e pediatria.', img:'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80', src:'Foto ilustrativa — Unsplash' },
  { nome:'Hospital Central do Huambo', loc:'Huambo', desc:'Referência para a região centro, com serviços de urgência e cirurgia.', img:'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80', src:'Foto ilustrativa — Unsplash' },
  { nome:'Hospital Provincial da Huíla', loc:'Lubango', desc:'Atendimento provincial com maternidade e consulta externa.', img:'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&q=80', src:'Foto ilustrativa — Unsplash' }
];

/* ============================================================
   ESTADO GLOBAL
   ============================================================ */
const state = {
  lang: LS.get('lang', 'pt'),
  theme: LS.get('theme', 'light'),
  filtroProv: 'all',
  filtroTipo: 'all',
  filtroEstado: 'all',
  camadas: { unidades:true, provincias:true, calor:false },
  zoom: 1,
  provSel: null,
  rtTab: 'table',
  rtIdx: 0,
  impTab: 'now',
  needs: LS.get('needs', []),
  notifs: LS.get('notifs', []),
  perfil: LS.get('perfil', { nome:'António', cargo:'Gestor de Saúde', email:'antonio@kimbara.ao' })
};

const I18N = {
  pt: {
    sub:'Plataforma de inteligência sanitária — Angola (dados 2025–2026)',
    ov:'VISÃO GERAL', fl:'FILTROS', mp:'MAPA INTERATIVO DE UNIDADES SANITÁRIAS',
    an:'ANÁLISE POR PROVÍNCIA', nd:'NECESSIDADES DE ASSISTÊNCIA', ex:'INDICADORES DE DESEMPENHO',
    rt:'🗺️ RELATÓRIO TERRITORIAL POR PROVÍNCIA', rd:'📊 RADAR DE DESEMPENHO DO SISTEMA DE SAÚDE',
    ft:'KIMBARA Health Intelligence — Protótipo de demonstração. Dados agregados de fontes oficiais e modelação própria. Não substitui aconselhamento médico.',
    prov:'Província', tipo:'Tipo de unidade', estado:'Estado', todas:'Todas', todos:'Todos',
    kp1:'Unidades sanitárias', kp2:'Leitos disponíveis', kp3:'Médicos registados', kp4:'Cobertura média',
    export:'Exportar', tabela:'Tabela', grafico:'Gráfico',
    report:'Reportar desatualização', fechar:'Fechar', submeter:'Submeter pedido',
    necessidades:'Necessidades registadas', notifs:'Notificações', perfil:'Perfil',
    config:'Configurações', tema:'Tema escuro', idioma:'Idioma',
    mapa:'Mapa', sat:'Satélite', calor:'Calor', provincias:'Províncias', unidades:'Unidades',
    lupa:'Zoom +', lupaOut:'Zoom −', reset:'Reset', legenda:'Legenda',
    cobertura:'Cobertura', mortalidade:'Mortalidade infantil (‰)', malaria:'Casos de malária /10mil',
    leitosPor:'Leitos por 10mil hab.', medicosPor:'Médicos por 10mil hab.',
    semDados:'Selecione uma unidade no mapa ou na pesquisa para ver detalhes.',
    precisaProv:'Escolha uma província para ver o relatório territorial.'
  },
  en: {
    sub:'Health intelligence platform — Angola (2025–2026 data)',
    ov:'OVERVIEW', fl:'FILTERS', mp:'INTERACTIVE HEALTH FACILITIES MAP',
    an:'ANALYSIS BY PROVINCE', nd:'ASSISTANCE NEEDS', ex:'PERFORMANCE INDICATORS',
    rt:'🗺️ TERRITORIAL REPORT BY PROVINCE', rd:'📊 HEALTH SYSTEM PERFORMANCE RADAR',
    ft:'KIMBARA Health Intelligence — Demo prototype. Aggregated data from official sources and own modelling. Does not replace medical advice.',
    prov:'Province', tipo:'Facility type', estado:'Status', todas:'All', todos:'All',
    kp1:'Health facilities', kp2:'Available beds', kp3:'Registered doctors', kp4:'Average coverage',
    export:'Export', tabela:'Table', grafico:'Chart',
    report:'Report outdated info', fechar:'Close', submeter:'Submit request',
    necessidades:'Registered needs', notifs:'Notifications', perfil:'Profile',
    config:'Settings', tema:'Dark theme', idioma:'Language',
    mapa:'Map', sat:'Satellite', calor:'Heat', provincias:'Provinces', unidades:'Facilities',
    lupa:'Zoom +', lupaOut:'Zoom −', reset:'Reset', legenda:'Legend',
    cobertura:'Coverage', mortalidade:'Infant mortality (‰)', malaria:'Malaria cases /10k',
    leitosPor:'Beds per 10k pop.', medicosPor:'Doctors per 10k pop.',
    semDados:'Select a facility on the map or search to see details.',
    precisaProv:'Choose a province to view the territorial report.'
  }
};
const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || k;

/* ============================================================
   HELPERS
   ============================================================ */
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const fmt = (n) => new Intl.NumberFormat(state.lang === 'pt' ? 'pt-PT' : 'en-US').format(Math.round(n));
const provById = (id) => PROVINCIAS.find(p => p.id === id);
const unitById = (id) => UNIDADES.find(u => u.id === id);

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('on'), 2600);
}
function badgeEstado(e) {
  const map = { v1:'Operacional', v2:'Parcial', v3:'Crítico' };
  return `<span class="bd ${e}">${map[e] || e}</span>`;
}
function classCobertura(v) { return v >= 70 ? 'v1' : v >= 55 ? 'v2' : 'v3'; }

/* ============================================================
   TEMA + IDIOMA
   ============================================================ */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
  LS.set('theme', state.theme);
}
function applyLang() {
  document.documentElement.lang = state.lang;
  $('#q').placeholder = state.lang === 'pt' ? 'Pesquisar unidades sanitárias…' : 'Search health facilities…';
  LS.set('lang', state.lang);
  renderAll();
}

/* ============================================================
   KPI + FILTROS + ANÁLISE
   ============================================================ */
function filteredUnits() {
  return UNIDADES.filter(u => {
    if (state.filtroProv !== 'all' && u.prov !== state.filtroProv) return false;
    if (state.filtroTipo !== 'all' && u.tipo !== state.filtroTipo) return false;
    if (state.filtroEstado !== 'all' && u.estado !== state.filtroEstado) return false;
    return true;
  });
}
function filteredProvs() {
  return PROVINCIAS.filter(p => state.filtroProv === 'all' || p.id === state.filtroProv);
}

function renderKPIs() {
  const provs = filteredProvs();
  const units = filteredUnits();
  const totalUnidades = provs.reduce((s,p)=>s+p.unidades,0);
  const totalLeitos = provs.reduce((s,p)=>s+p.leitos,0);
  const totalMedicos = provs.reduce((s,p)=>s+p.medicos,0);
  const cobMedia = provs.length ? provs.reduce((s,p)=>s+p.cobertura,0)/provs.length : 0;

  $('#kp').innerHTML = `
    <div class="c k"><b>${fmt(totalUnidades)}</b><span>${t('kp1')}</span><p>${provs.length} ${t('prov')}${provs.length!==1?'s':''}</p><div class="trend up">▲ +2,4% vs. período anterior</div></div>
    <div class="c k"><b>${fmt(totalLeitos)}</b><span>${t('kp2')}</span><p>${fmt(totalLeitos/ (provs.reduce((s,p)=>s+p.pop,0)/10000))} ${t('leitosPor')}</p><div class="trend up">▲ +1,8%</div></div>
    <div class="c k"><b>${fmt(totalMedicos)}</b><span>${t('kp3')}</span><p>${fmt(totalMedicos/ (provs.reduce((s,p)=>s+p.pop,0)/10000))} ${t('medicosPor')}</p><div class="trend up">▲ +0,9%</div></div>
    <div class="c k"><b>${cobMedia.toFixed(1)}%</b><span>${t('kp4')}</span><p>${t('cobertura')} vacinal / acesso</p><div class="trend up">▲ +3,1 p.p.</div></div>
  `;
}

function renderFiltros() {
  const provOpts = [`<option value="all">${t('todas')}</option>`]
    .concat(PROVINCIAS.map(p => `<option value="${p.id}" ${state.filtroProv===p.id?'selected':''}>${p.nome}</option>`)).join('');
  const tipos = [...new Set(UNIDADES.map(u=>u.tipo))];
  const tipoOpts = [`<option value="all">${t('todos')}</option>`]
    .concat(tipos.map(x => `<option value="${x}" ${state.filtroTipo===x?'selected':''}>${x}</option>`)).join('');
  const estadoOpts = [`<option value="all">${t('todos')}</option>`,
    `<option value="v1" ${state.filtroEstado==='v1'?'selected':''}>Operacional</option>`,
    `<option value="v2" ${state.filtroEstado==='v2'?'selected':''}>Parcial</option>`,
    `<option value="v3" ${state.filtroEstado==='v3'?'selected':''}>Crítico</option>`].join('');

  $('#fl').innerHTML = `
    <div><label>${t('prov')}</label><select id="f-prov">${provOpts}</select></div>
    <div><label>${t('tipo')}</label><select id="f-tipo">${tipoOpts}</select></div>
    <div><label>${t('estado')}</label><select id="f-estado">${estadoOpts}</select></div>
    <div style="display:flex;align-items:flex-end"><button class="btn btn-ac" id="f-reset" style="width:100%">Reset</button></div>
  `;
  $('#f-prov').onchange = e => { state.filtroProv = e.target.value; renderAll(); };
  $('#f-tipo').onchange = e => { state.filtroTipo = e.target.value; renderAll(); };
  $('#f-estado').onchange = e => { state.filtroEstado = e.target.value; renderAll(); };
  $('#f-reset').onclick = () => { state.filtroProv='all'; state.filtroTipo='all'; state.filtroEstado='all'; renderAll(); };
}

function renderAnalise() {
  const provs = filteredProvs();
  const el = $('#an');
  if (!provs.length) { el.innerHTML = `<div class="em">${t('precisaProv')}</div>`; return; }

  const maxCob = Math.max(...PROVINCIAS.map(p=>p.cobertura));
  el.innerHTML = provs.map(p => `
    <div class="c">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h3 style="margin:0">${p.nome}</h3>
        <span class="bd ${classCobertura(p.cobertura)}">${p.cobertura}%</span>
      </div>
      <div class="bar"><span>${t('cobertura')}</span><i style="width:${(p.cobertura/maxCob)*100}%"></i><b>${p.cobertura}%</b></div>
      <div class="bar"><span>${t('mortalidade')}</span><i style="width:${p.mortalidade}%;background:var(--bad)"></i><b>${p.mortalidade}</b></div>
      <div class="bar"><span>${t('malaria')}</span><i style="width:${Math.min(100,p.malaria/3)}%;background:var(--wn)"></i><b>${p.malaria}</b></div>
      <dl>
        <dt>População</dt><dd>${fmt(p.pop)}</dd>
        <dt>Unidades</dt><dd>${fmt(p.unidades)}</dd>
        <dt>Leitos</dt><dd>${fmt(p.leitos)}</dd>
        <dt>Médicos</dt><dd>${fmt(p.medicos)}</dd>
      </dl>
    </div>
  `).join('');
}

/* ============================================================
   MAPA SVG INTERATIVO
   ============================================================ */
function renderMapa() {
  const map = $('#map');
  if (!map) return;
  const provs = filteredProvs();
  const units = filteredUnits();

  // Limites geográficos de Angola
  const lonMin = 11.5, lonMax = 24.5, latMin = -18.5, latMax = -4.0;
  const W = 1000, H = 600;
  const sx = (lon) => ((lon - lonMin) / (lonMax - lonMin)) * W;
  const sy = (lat) => ((latMax - lat) / (latMax - latMin)) * H;

  let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">`;
  // grid
  svg += `<g class="gl">`;
  for (let lon = 12; lon <= 24; lon += 2) {
    const x = sx(lon);
    svg += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/><text x="${x+3}" y="14">${lon}°E</text>`;
  }
  for (let lat = -18; lat <= -4; lat += 2) {
    const y = sy(lat);
    svg += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/><text x="4" y="${y-3}">${lat}°</text>`;
  }
  svg += `</g>`;

  // províncias (pontos grandes)
  if (state.camadas.provincias) {
    provs.forEach(p => {
      const x = sx(p.lon), y = sy(p.lat);
      const r = 14 + (p.cobertura / 100) * 18;
      const col = p.cobertura >= 70 ? 'var(--ok)' : p.cobertura >= 55 ? 'var(--wn)' : 'var(--bad)';
      svg += `<g class="pv" data-prov="${p.id}">
        <circle cx="${x}" cy="${y}" r="${r}" fill="${col}" fill-opacity="0.18" stroke="${col}" stroke-width="2"/>
        <text x="${x}" y="${y + r + 12}" text-anchor="middle">${p.nome}</text>
      </g>`;
    });
  }

  // unidades
  if (state.camadas.unidades) {
    units.forEach(u => {
      const x = sx(u.lon), y = sy(u.lat);
      svg += `<g class="pv" data-unit="${u.id}">
        <circle cx="${x}" cy="${y}" r="7" fill="var(--ac)" stroke="#fff" stroke-width="1.5"/>
        <text x="${x+10}" y="${y+4}">${u.nome.split(' ')[0]}</text>
      </g>`;
    });
  }

  // calor (simulado)
  if (state.camadas.calor) {
    provs.forEach(p => {
      const x = sx(p.lon), y = sy(p.lat);
      const r = 30 + (p.malaria / 10) * 20;
      svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--bad)" fill-opacity="0.10"/>`;
    });
  }

  svg += `</svg>`;
  map.innerHTML = svg + `<div class="map-toolbar">
    <button id="mz-in" title="${t('lupa')}">+</button>
    <button id="mz-out" title="${t('lupaOut')}">−</button>
    <button id="mz-rst" title="${t('reset')}">⌂</button>
  </div>`;

  // eventos
  map.querySelectorAll('[data-unit]').forEach(el => {
    el.addEventListener('click', () => openUnitModal(el.dataset.unit));
  });
  map.querySelectorAll('[data-prov]').forEach(el => {
    el.addEventListener('click', () => {
      state.filtroProv = el.dataset.prov;
      state.rtIdx = 0;
      renderAll();
      toast(`Província: ${provById(el.dataset.prov).nome}`);
    });
  });

  $('#mz-in').onclick = () => { state.zoom = Math.min(3, state.zoom + 0.2); applyZoom(); };
  $('#mz-out').onclick = () => { state.zoom = Math.max(0.6, state.zoom - 0.2); applyZoom(); };
  $('#mz-rst').onclick = () => { state.zoom = 1; applyZoom(); };
  applyZoom();
}
function applyZoom() {
  const svg = $('#map svg');
  if (!svg) return;
  svg.style.transform = `scale(${state.zoom})`;
  svg.style.transformOrigin = 'center center';
}

function renderCamadas() {
  const el = $('#ly');
  if (!el) return;
  const items = [
    { k:'unidades', label:t('unidades'), icon:'🏥' },
    { k:'provincias', label:t('provincias'), icon:'🗺️' },
    { k:'calor', label:t('calor'), icon:'🔥' }
  ];
  el.innerHTML = items.map(i => `
    <span class="chip ${state.camadas[i.k]?'on':'off'}" data-cam="${i.k}">
      <span class="dot" style="background:var(--ac)">${i.icon}</span>${i.label}
    </span>
  `).join('');
  el.querySelectorAll('.chip').forEach(c => {
    c.onclick = () => {
      state.camadas[c.dataset.cam] = !state.camadas[c.dataset.cam];
      renderCamadas(); renderMapa();
    };
  });
}

function renderMapaDetalhe() {
  const el = $('#cd');
  if (!el) return;
  const provs = filteredProvs();
  el.innerHTML = `
    <h3>${t('legenda')}</h3>
    <div class="pr"><span class="dot" style="background:var(--ok)">●</span><div><b>Cobertura ≥ 70%</b><div class="mu" style="font-size:12px">Boa cobertura sanitária</div></div></div>
    <div class="pr"><span class="dot" style="background:var(--wn)">●</span><div><b>Cobertura 55–69%</b><div class="mu" style="font-size:12px">Cobertura intermédia</div></div></div>
    <div class="pr"><span class="dot" style="background:var(--bad)">●</span><div><b>Cobertura &lt; 55%</b><div class="mu" style="font-size:12px">Prioridade de intervenção</div></div></div>
    <hr style="border:none;border-top:1px solid var(--bd);margin:12px 0">
    <h3>${t('prov')} (${provs.length})</h3>
    ${provs.slice(0,8).map(p => `
      <div class="stat-row">
        <span>${p.nome}</span>
        <span class="bd ${classCobertura(p.cobertura)}">${p.cobertura}%</span>
      </div>
    `).join('')}
    ${provs.length>8?`<div class="mu" style="font-size:12px;margin-top:6px">+${provs.length-8} províncias…</div>`:''}
  `;
}

/* ============================================================
   GAP ANALYSIS
   ============================================================ */
function renderGap() {
  const el = $('#gp');
  if (!el) return;
  const provs = [...PROVINCIAS].sort((a,b)=>a.cobertura - b.cobertura);
  const piores = provs.slice(0,6);
  const maxUnid = Math.max(...PROVINCIAS.map(p=>p.unidades));

  el.innerHTML = `
    <div class="c">
      <h3>🔴 Províncias com maior lacuna de cobertura</h3>
      ${piores.map(p => `
        <div class="bar"><span>${p.nome}</span><i style="width:${(p.cobertura/maxUnid)*100}%;background:var(--bad)"></i><b>${p.cobertura}%</b></div>
      `).join('')}
      <div class="sug" style="margin-top:12px"><b>Prioridade:</b> reforçar equipas móveis e centros de saúde nas províncias com cobertura inferior a 55%.</div>
    </div>
    <div class="c">
      <h3>🏗️ Infraestrutura e recursos humanos</h3>
      ${provs.slice(0,6).map(p => `
        <div class="stat-row"><span>${p.nome}</span>
          <span class="mu" style="font-size:12px">${p.unidades} unidades · ${p.medicos} médicos</span>
        </div>
      `).join('')}
      <div class="sug" style="margin-top:12px"><b>Recomendação:</b> criar 5 hospitais de referência regionais e programa de fixação de médicos nas províncias do leste e sul.</div>
    </div>
  `;
}

/* ============================================================
   NECESSIDADES
   ============================================================ */
function renderNecessidades() {
  const el = $('#nd');
  if (!el) return;
  const needs = state.needs;
  const byCat = {};
  needs.forEach(n => { byCat[n.cat] = (byCat[n.cat]||0)+1; });
  const catLabels = { med:'Assistência médica', mat:'Materno-infantil', farm:'Medicamentos', ment:'Saúde mental', com:'Comunitária', urg:'Emergência', infra:'Infraestruturas', eq:'Equipamentos' };

  el.innerHTML = `
    <div class="c">
      <h3>${t('necessidades')} (${needs.length})</h3>
      ${needs.length ? needs.slice(-8).reverse().map(n => `
        <div class="stat-row">
          <div><b>${catLabels[n.cat]||n.cat}</b> · ${provById(n.prov)?.nome||n.prov}<div class="mu" style="font-size:12px">${n.desc||'—'}</div></div>
          <span class="bd ${n.prio==='alta'?'v3':n.prio==='media'?'v2':'v1'}">${n.prio}</span>
        </div>
      `).join('') : `<div class="em">Ainda não há necessidades registadas. Use o botão abaixo para registar.</div>`}
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-ac" id="open-need">+ Registar necessidade</button>
        <button class="btn" id="clear-needs">Limpar</button>
      </div>
    </div>
    <div class="c">
      <h3>Distribuição por categoria</h3>
      ${Object.keys(catLabels).map(k => {
        const v = byCat[k]||0;
        const max = Math.max(1,...Object.values(byCat));
        return `<div class="bar"><span>${catLabels[k]}</span><i style="width:${(v/max)*100}%"></i><b>${v}</b></div>`;
      }).join('')}
    </div>
  `;
  const btn = $('#open-need');
  if (btn) btn.onclick = () => openNeedModal();
  const clr = $('#clear-needs');
  if (clr) clr.onclick = () => { state.needs = []; LS.set('needs', []); renderNecessidades(); toast('Necessidades limpas'); };
}

/* ============================================================
   INDICADORES (EX)
   ============================================================ */
function renderIndicadores() {
  const el = $('#ex');
  if (!el) return;
  const provs = filteredProvs();
  const top = [...provs].sort((a,b)=>b.cobertura-a.cobertura).slice(0,5);
  el.innerHTML = `
    <div class="c">
      <h3>Melhores coberturas</h3>
      ${top.map((p,i)=>`<div class="stat-row"><span>${i+1}. ${p.nome}</span><span class="bd v1">${p.cobertura}%</span></div>`).join('')}
    </div>
    <div class="c">
      <h3>Mortalidade infantil (‰)</h3>
      ${[...provs].sort((a,b)=>b.mortalidade-a.mortalidade).slice(0,5).map(p=>`<div class="stat-row"><span>${p.nome}</span><span class="bd ${p.mortalidade>60?'v3':p.mortalidade>50?'v2':'v1'}">${p.mortalidade}</span></div>`).join('')}
    </div>
    <div class="c">
      <h3>Malária (casos/10mil)</h3>
      ${[...provs].sort((a,b)=>b.malaria-a.malaria).slice(0,5).map(p=>`<div class="stat-row"><span>${p.nome}</span><span class="bd v2">${p.malaria}</span></div>`).join('')}
    </div>
  `;
}

/* ============================================================
   RELATÓRIO TERRITORIAL
   ============================================================ */
function renderRelatorioTerritorial() {
  const body = $('#rt-body');
  if (!body) return;
  const provs = filteredProvs().slice().sort((a,b)=>a.cobertura-b.cobertura);

  if (state.rtTab === 'table') {
    body.innerHTML = `
      <div style="overflow:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead><tr style="border-bottom:1px solid var(--bd);text-align:left">
            <th style="padding:8px">Província</th><th>População</th><th>Unidades</th><th>Leitos</th><th>Médicos</th><th>Cobertura</th><th>Mortalidade</th><th>Malária</th>
          </tr></thead>
          <tbody>
            ${provs.map(p => `
              <tr style="border-bottom:1px solid var(--bd)">
                <td style="padding:8px;font-weight:600">${p.nome}</td>
                <td>${fmt(p.pop)}</td><td>${fmt(p.unidades)}</td><td>${fmt(p.leitos)}</td><td>${fmt(p.medicos)}</td>
                <td><span class="bd ${classCobertura(p.cobertura)}">${p.cobertura}%</span></td>
                <td>${p.mortalidade}</td><td>${p.malaria}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="sug" style="margin-top:12px"><b>Resumo:</b> ${provs.length} províncias analisadas · cobertura média ${(provs.reduce((s,p)=>s+p.cobertura,0)/provs.length).toFixed(1)}% · ${provs.filter(p=>p.cobertura<55).length} províncias em prioridade crítica.</div>
    `;
  } else if (state.rtTab === 'chart') {
    body.innerHTML = `<div style="height:320px"><canvas id="rtChart"></canvas></div>`;
    const ctx = document.getElementById('rtChart');
    if (ctx) {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: provs.map(p=>p.nome),
          datasets: [
            { label: t('cobertura'), data: provs.map(p=>p.cobertura), backgroundColor:'rgba(10,122,102,.65)', borderRadius:6 },
            { label: t('mortalidade'), data: provs.map(p=>p.mortalidade), backgroundColor:'rgba(192,57,43,.55)', borderRadius:6 },
            { label: 'Malária/10', data: provs.map(p=>p.malaria/10), backgroundColor:'rgba(183,121,31,.55)', borderRadius:6 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: getComputedStyle(document.documentElement).getPropertyValue('--tx') } } },
          scales: {
            x: { ticks: { color: getComputedStyle(document.documentElement).getPropertyValue('--mu'), font:{size:10} }, grid:{display:false} },
            y: { ticks: { color: getComputedStyle(document.documentElement).getPropertyValue('--mu') }, grid:{color:'rgba(128,128,128,.15)'} }
          }
        }
      });
    }
  } else {
    body.innerHTML = `
      <div class="sug"><b>Exportação:</b> gere um ficheiro CSV com os indicadores territoriais filtrados.</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button class="btn btn-ac" id="exp-csv">⬇ Exportar CSV</button>
        <button class="btn" id="exp-json">⬇ Exportar JSON</button>
        <button class="btn" id="exp-print">🖨 Imprimir relatório</button>
      </div>
    `;
    $('#exp-csv').onclick = () => exportCSV(provs);
    $('#exp-json').onclick = () => exportJSON(provs);
    $('#exp-print').onclick = () => window.print();
  }
}
function exportCSV(provs) {
  const headers = ['Provincia','Populacao','Unidades','Leitos','Medicos','Cobertura','Mortalidade','Malaria'];
  const rows = provs.map(p => [p.nome,p.pop,p.unidades,p.leitos,p.medicos,p.cobertura,p.mortalidade,p.malaria]);
  const csv = [headers.join(';'), ...rows.map(r=>r.join(';'))].join('\n');
  download('kimbara_relatorio_territorial.csv', csv, 'text/csv;charset=utf-8;');
}
function exportJSON(provs) {
  download('kimbara_relatorio_territorial.json', JSON.stringify(provs, null, 2), 'application/json');
}
function download(name, content, type) {
  const blob = new Blob(['\ufeff'+content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Ficheiro exportado: ' + name);
}

/* ============================================================
   RADAR CHART
   ============================================================ */
let radarChart = null;
function renderRadar() {
  const ctx = document.getElementById('radarChart');
  if (!ctx) return;
  if (radarChart) radarChart.destroy();
  const tx = getComputedStyle(document.documentElement).getPropertyValue('--tx').trim();
  const mu = getComputedStyle(document.documentElement).getPropertyValue('--mu').trim();
  const ac = getComputedStyle(document.documentElement).getPropertyValue('--ac').trim();

  radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: RADAR_DIM.map(d=>d.label),
      datasets: [{
        label: 'Índice de desempenho',
        data: RADAR_DIM.map(d=>d.val),
        fill: true,
        backgroundColor: 'rgba(10,122,102,.22)',
        borderColor: ac,
        pointBackgroundColor: ac,
        pointBorderColor: '#fff',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: tx } } },
      scales: {
        r: {
          min: 0, max: 100,
          ticks: { color: mu, backdropColor: 'transparent', stepSize: 20 },
          grid: { color: 'rgba(128,128,128,.18)' },
          angleLines: { color: 'rgba(128,128,128,.18)' },
          pointLabels: { color: tx, font: { size: 11 } }
        }
      }
    }
  });
}

/* ============================================================
   INSTITUIÇÕES
   ============================================================ */
function renderInstituicoes() {
  const el = $('#instGrid');
  if (!el) return;
  el.innerHTML = INSTITUICOES.map(i => `
    <div class="inst-card">
      <img src="${i.img}" alt="${i.nome}" loading="lazy" onerror="this.style.display='none'">
      <div class="inst-body">
        <h4>${i.nome}</h4>
        <div class="loc">📍 ${i.loc}</div>
        <div class="desc">${i.desc}</div>
        <div class="src">${i.src}</div>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   ROADMAP / SUGESTÕES
   ============================================================ */
function renderImprove() {
  const tabs = $('#imp-tabs');
  if (tabs) {
    tabs.querySelectorAll('.tab').forEach(b => {
      b.classList.toggle('on', b.dataset.t === state.impTab);
      b.onclick = () => { state.impTab = b.dataset.t; renderImprove(); };
    });
  }
  const body = $('#imp-body');
  if (!body) return;
  const items = ROADMAP[state.impTab] || [];
  body.innerHTML = `<div class="carousel" id="imp-carousel">${items.map(it => `
    <div class="carousel-item">
      <div class="badge">${it.badge}</div>
      <h4>${it.titulo}</h4>
      <p>${it.desc}</p>
    </div>
  `).join('')}</div>`;

  const prev = $('#car-prev'), next = $('#car-next');
  const car = $('#imp-carousel');
  if (prev && next && car) {
    prev.onclick = () => car.scrollBy({ left: -320, behavior: 'smooth' });
    next.onclick = () => car.scrollBy({ left: 320, behavior: 'smooth' });
  }
}

/* ============================================================
   MODAL UNIDADE
   ============================================================ */
function openUnitModal(id) {
  const u = unitById(id);
  if (!u) return;
  const p = provById(u.prov);
  $('#mu-title').textContent = u.nome;
  $('#mu-body').innerHTML = `
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px">
      ${badgeEstado(u.estado)}
      <span class="bd v4">${u.tipo}</span>
      <span class="bd v4">📍 ${p?.nome || u.prov}</span>
    </div>
    <dl>
      <dt>Coordenadas</dt><dd>${u.lat.toFixed(3)}, ${u.lon.toFixed(3)}</dd>
      <dt>Camas</dt><dd>${fmt(u.camas)}</dd>
      <dt>Médicos</dt><dd>${fmt(u.medicos)}</dd>
      <dt>Telefone</dt><dd>${u.tel}</dd>
    </dl>
    <h3 style="margin-top:10px">Serviços</h3>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
      ${u.servicos.map(s=>`<span class="bd v4">${s}</span>`).join('')}
    </div>
    <div class="sug" style="margin-top:12px"><b>Nota:</b> dados de demonstração. Reporte se encontrar informação desatualizada.</div>
  `;
  $('#m-unit').classList.add('on');
  const rep = $('#mu-report');
  if (rep) rep.onclick = () => {
    addNotif('Pedido de atualização registado para ' + u.nome);
    toast('Obrigado! Reporte enviado.');
    $('#m-unit').classList.remove('on');
  };
}

/* ============================================================
   MODAL NECESSIDADE
   ============================================================ */
function openNeedModal() {
  const sel = $('#n-prov');
  sel.innerHTML = PROVINCIAS.map(p => `<option value="${p.id}">${p.nome}</option>`).join('');
  $('#m-need').classList.add('on');
}
function submitNeed() {
  const need = {
    cat: $('#n-cat').value,
    prov: $('#n-prov').value,
    desc: $('#n-desc').value.trim(),
    prio: $('#n-prio').value,
    at: new Date().toISOString()
  };
  if (!need.desc) { toast('Descreva a necessidade.'); return; }
  state.needs.push(need);
  LS.set('needs', state.needs);
  addNotif('Nova necessidade registada: ' + need.cat + ' — ' + (provById(need.prov)?.nome||need.prov));
  $('#m-need').classList.remove('on');
  $('#n-desc').value = '';
  renderNecessidades();
  toast('Pedido submetido com sucesso.');
}

/* ============================================================
   NOTIFICAÇÕES + PERFIL
   ============================================================ */
function addNotif(msg) {
  state.notifs.unshift({ msg, at: new Date().toISOString(), read:false });
  state.notifs = state.notifs.slice(0, 20);
  LS.set('notifs', state.notifs);
  renderNotifs();
}
function renderNotifs() {
  const pn = $('#pn');
  if (!pn) return;
  pn.innerHTML = `
    <h4>${t('notifs')}</h4>
    ${state.notifs.length ? state.notifs.map(n=>`<div style="padding:6px 0;border-bottom:1px solid var(--bd);font-size:13px">${n.msg}<div class="mu" style="font-size:11px">${new Date(n.at).toLocaleString()}</div></div>`).join('') : `<div class="mu" style="font-size:12px">Sem notificações.</div>`}
  `;
}
function renderPerfil() {
  const pu = $('#pu');
  if (!pu) return;
  const p = state.perfil;
  pu.innerHTML = `
    <h4>${t('perfil')}</h4>
    <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px">
      <div class="dot" style="width:38px;height:38px;font-size:16px;background:var(--ac)">${(p.nome||'A')[0]}</div>
      <div><b>${p.nome}</b><div class="mu" style="font-size:12px">${p.cargo}</div></div>
    </div>
    <div class="mu" style="font-size:12px">${p.email}</div>
    <button class="btn btn-sm" id="logout" style="margin-top:10px;width:100%">Sair</button>
  `;
  const lo = $('#logout');
  if (lo) lo.onclick = () => { toast('Sessão terminada (demo).'); $('#pu').classList.remove('on'); };
}

/* ============================================================
   CONFIGURAÇÕES
   ============================================================ */
function renderSettings() {
  const set = $('#set');
  if (!set) return;
  set.innerHTML = `
    <h3>${t('config')}</h3>
    <div class="chk"><input type="checkbox" id="s-theme" ${state.theme==='dark'?'checked':''}><label class="inline" for="s-theme">${t('tema')}</label></div>
    <label>${t('idioma')}</label>
    <select id="s-lang"><option value="pt" ${state.lang==='pt'?'selected':''}>Português</option><option value="en" ${state.lang==='en'?'selected':''}>English</option></select>
    <label>Notificações</label>
    <div class="chk"><input type="checkbox" id="s-notif" checked><label class="inline" for="s-notif">Ativar notificações</label></div>
    <label>Camadas do mapa</label>
    <div class="chk"><input type="checkbox" id="s-cam-u" ${state.camadas.unidades?'checked':''}><label class="inline" for="s-cam-u">${t('unidades')}</label></div>
    <div class="chk"><input type="checkbox" id="s-cam-p" ${state.camadas.provincias?'checked':''}><label class="inline" for="s-cam-p">${t('provincias')}</label></div>
    <div class="chk"><input type="checkbox" id="s-cam-c" ${state.camadas.calor?'checked':''}><label class="inline" for="s-cam-c">${t('calor')}</label></div>
    <hr style="border:none;border-top:1px solid var(--bd);margin:14px 0">
    <button class="btn" id="s-reset" style="width:100%">Repor dados da aplicação</button>
    <p class="mu" style="font-size:11px;margin-top:12px">KIMBARA Health Intelligence · v1.0</p>
  `;
  $('#s-theme').onchange = e => { state.theme = e.target.checked ? 'dark' : 'light'; applyTheme(); renderRadar(); };
  $('#s-lang').onchange = e => { state.lang = e.target.value; applyLang(); };
  $('#s-cam-u').onchange = e => { state.camadas.unidades = e.target.checked; renderCamadas(); renderMapa(); };
  $('#s-cam-p').onchange = e => { state.camadas.provincias = e.target.checked; renderCamadas(); renderMapa(); };
  $('#s-cam-c').onchange = e => { state.camadas.calor = e.target.checked; renderCamadas(); renderMapa(); };
  $('#s-reset').onclick = () => {
    if (confirm('Repor todos os dados locais?')) {
      Object.keys(localStorage).filter(k=>k.startsWith('kimbara_')).forEach(k=>localStorage.removeItem(k));
      location.reload();
    }
  };
}

/* ============================================================
   PESQUISA
   ============================================================ */
function initSearch() {
  const inp = $('#q'), sr = $('#sr');
  inp.addEventListener('input', () => {
    const q = inp.value.trim().toLowerCase();
    if (!q) { sr.style.display = 'none'; return; }
    const res = UNIDADES.filter(u =>
      u.nome.toLowerCase().includes(q) ||
      (provById(u.prov)?.nome||'').toLowerCase().includes(q) ||
      u.tipo.toLowerCase().includes(q)
    ).slice(0, 8);
    sr.innerHTML = res.length
      ? res.map(u => `<div data-id="${u.id}"><b>${u.nome}</b><div class="mu">${u.tipo} · ${provById(u.prov)?.nome||u.prov}</div></div>`).join('')
      : `<div class="mu">Sem resultados.</div>`;
    sr.style.display = 'block';
    sr.querySelectorAll('[data-id]').forEach(d => d.onclick = () => {
      openUnitModal(d.dataset.id);
      sr.style.display = 'none'; inp.value = '';
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.sw')) sr.style.display = 'none'; });
}

/* ============================================================
   HEADER POPUPS
   ============================================================ */
function initHeader() {
  $('#bn').onclick = () => {
    $('#pn').classList.toggle('on');
    $('#pu').classList.remove('on');
    renderNotifs();
  };
  $('#bu').onclick = () => {
    $('#pu').classList.toggle('on');
    $('#pn').classList.remove('on');
    renderPerfil();
  };
  $('#bt').onclick = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; applyTheme(); renderRadar(); };
  $('#bl').value = state.lang;
  $('#bl').onchange = e => { state.lang = e.target.value; applyLang(); };
  $('#bs').onclick = () => { $('#set').classList.toggle('on'); renderSettings(); };
  document.addEventListener('click', e => {
    if (!e.target.closest('.ib')) { $('#pn').classList.remove('on'); $('#pu').classList.remove('on'); }
    if (!e.target.closest('#set') && !e.target.closest('#bs')) $('#set').classList.remove('on');
  });
}

/* ============================================================
   MODAIS (fecho global)
   ============================================================ */
function initModais() {
  $$('[data-close]').forEach(b => b.onclick = () => b.closest('.modal-bg').classList.remove('on'));
  $$('.modal-bg').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.remove('on'); }));
  $('#n-submit').onclick = submitNeed;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal-bg').forEach(m=>m.classList.remove('on')); });
}

/* ============================================================
   TABS RELATÓRIO TERRITORIAL
   ============================================================ */
function initRtTabs() {
  $$('#rt-tabs .tab').forEach(b => {
    b.onclick = () => {
      state.rtTab = b.dataset.rt;
      $$('#rt-tabs .tab').forEach(x=>x.classList.toggle('on', x===b));
      renderRelatorioTerritorial();
    };
  });
  $('#rt-prev').onclick = () => { state.rtIdx = (state.rtIdx - 1 + 3) % 3; cycleRt(); };
  $('#rt-next').onclick = () => { state.rtIdx = (state.rtIdx + 1) % 3; cycleRt(); };
}
function cycleRt() {
  const tabs = ['table','chart','export'];
  state.rtTab = tabs[state.rtIdx];
  $$('#rt-tabs .tab').forEach(x=>x.classList.toggle('on', x.dataset.rt===state.rtTab));
  renderRelatorioTerritorial();
}

/* ============================================================
   RENDER ALL
   ============================================================ */
function renderAll() {
  $('#sub').textContent = t('sub');
  $('#h-ov').textContent = t('ov');
  $('#h-fl').textContent = t('fl');
  $('#h-mp').textContent = t('mp');
  $('#h-an').textContent = t('an');
  $('#h-nd').textContent = t('nd');
  $('#h-ex').textContent = t('ex');
  $('#h-rt').textContent = t('rt');
  $('#h-rd').textContent = t('rd');
  $('#ft').innerHTML = t('ft');

  renderKPIs();
  renderFiltros();
  renderCamadas();
  renderMapa();
  renderMapaDetalhe();
  renderAnalise();
  renderGap();
  renderNecessidades();
  renderIndicadores();
  renderRelatorioTerritorial();
  renderRadar();
  renderInstituicoes();
  renderImprove();
  renderNotifs();
  renderPerfil();
}

/* ============================================================
   BOOT
   ============================================================ */
function init() {
  applyTheme();
  initHeader();
  initSearch();
  initModais();
  initRtTabs();
  renderAll();
  $('#bl').value = state.lang;
  renderSettings();

  // notificação de boas-vindas
  if (!state.notifs.length) {
    addNotif('Bem-vindo à KIMBARA Health Intelligence.');
  }
  // botão rápido para abrir modal de necessidade
  document.addEventListener('click', e => {
    if (e.target && e.target.id === 'open-need') openNeedModal();
  });
}
document.addEventListener('DOMContentLoaded', init);
