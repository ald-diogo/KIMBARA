// ============================================================
// KIMBARA Agriculture Intelligence — Código Corrigido
// Nova Divisão Político-Administrativa de Angola (Lei 14/24)
// 21 Províncias · 326 Municípios · 378 Comunas
// ============================================================

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// --- Armazenamento local ---
const LS = {
  g(k, d) {
    try { const v = localStorage.getItem('kb_' + k); return v === null ? d : JSON.parse(v); }
    catch(e) { return d; }
  },
  s(k, v) {
    try { localStorage.setItem('kb_' + k, JSON.stringify(v)); } catch(e) {}
  }
};

// --- Escape HTML ---
const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));

// --- Traduções ---
const T = {
  pt: {
    sb:'Pesquisar província, município, instituição...',
    hp:'Sistema Integrado de Monitorização Agrícola, Hídrica e Resiliência Climática.',
    b1:'Registar necessidade', b2:'💡 Sugestões de melhoria',
    k1:'Províncias', k2:'Municípios no filtro', k3:'Camadas ativas',
    k4:'Necessidades registadas', k5:'Projetos em execução', k6:'Water Access Index',
    f1:'Província', f2:'Município', f3:'Categoria de necessidade',
    ly:'Camadas do mapa', t1:'Water Intelligence', t2:'Climate & Drought',
    t3:'Infrastructure Planner', t4:'Agricultural Operations', t5:'Radar & Resiliência',
    in:'Instituições e fontes de referência'
  },
  en: {
    sb:'Search province, municipality, institution...',
    hp:'Integrated System for Agricultural and Water Monitoring and Climate Resilience.',
    b1:'Report a need', b2:'💡 Improvement ideas',
    k1:'Provinces', k2:'Municipalities in filter', k3:'Active layers',
    k4:'Registered needs', k5:'Projects in progress', k6:'Water Access Index',
    f1:'Province', f2:'Municipality', f3:'Need category',
    ly:'Map layers', t1:'Water Intelligence', t2:'Climate & Drought',
    t3:'Infrastructure Planner', t4:'Agricultural Operations', t5:'Radar & Resilience',
    in:'Reference institutions and sources'
  }
};

// ============================================================
// NOVA DIVISÃO POLÍTICO-ADMINISTRATIVA (Lei 14/24)
// 21 Províncias · 326 Municípios
// Fontes: Lei n.º 14/24, INE Censo 2024, MAT
// ============================================================

// Províncias com coordenadas aproximadas das capitais
// [nome, capital, lat, lng]
const PR = [
  ["Bengo", "Caxito", -8.58, 13.66],
  ["Benguela", "Benguela", -12.58, 13.41],
  ["Bié", "Cuíto", -12.38, 16.94],
  ["Cabinda", "Cabinda", -5.55, 12.20],
  ["Cuando", "Mavinga", -15.80, 20.35],
  ["Cubango", "Menongue", -14.66, 17.69],
  ["Cuanza Norte", "N'dalatando", -9.30, 14.91],
  ["Cuanza Sul", "Sumbe", -11.20, 13.84],
  ["Cunene", "Ondjiva", -17.07, 15.73],
  ["Huambo", "Huambo", -12.78, 15.74],
  ["Huíla", "Lubango", -14.92, 13.49],
  ["Icolo e Bengo", "Catete", -9.10, 13.70],
  ["Luanda", "Luanda", -8.84, 13.23],
  ["Lunda Norte", "Dundo", -7.37, 20.82],
  ["Lunda Sul", "Saurimo", -9.66, 20.39],
  ["Malanje", "Malanje", -9.54, 16.34],
  ["Moxico", "Luena", -11.78, 19.92],
  ["Moxico Leste", "Cazombo", -11.90, 22.92],
  ["Namibe", "Moçâmedes", -15.20, 12.15],
  ["Uíge", "Uíge", -7.61, 15.06],
  ["Zaire", "M'banza Congo", -6.27, 14.25]
];

// Municípios por província (dados oficiais parciais — completar com MAT/INE)
// Fontes: Portal MAT, INE Censo 2024, governo.gov.ao
const MU = {
  "Cunene": ["Cahama","Cuanhama","Curoca","Cuvelai","Namacunde","Ombadja"],
  "Namibe": ["Bibala","Camucuio","Moçâmedes","Tômbwa","Virei"],
  "Huíla": ["Caconda","Cacula","Caluquembe","Chibia","Chicomba","Chipindo","Cuvango","Gambos","Humpata","Jamba","Lubango","Matala","Quilengues","Quipungo"],
  "Icolo e Bengo": ["Catete","Quiçama","Calumbo","Cabiri","Cabo Ledo","Bom Jesus","Sequele"],
  "Moxico Leste": ["Cazombo","Luacano","Cameia","Luau","Nana Candundo","Macondo","Caianda","Lôvua do Zambeze","Lago Dilolo"],
  "Cuando": ["Cuito Cuanavale","Dirico","Mavinga","Rivungo","Xipundo","Dima","Luiana","Mucusso","Luengue"],
  "Cubango": ["Menongue","Cuchi","Calai","Nancova","Cuangar","Savate","Caiundo","Longa","Cutato","Chinguanja","Mavengue"]
};

// Províncias FRESAN (resiliência climática no sul)
const FRESAN = ["Cunene","Huíla","Namibe"];

// Barragens de referência (coordenadas aproximadas)
const DAMS = [
  ["Barragem de Matala (ref.)", -14.73, 15.03],
  ["Barragem de Calueque (ref.)", -17.27, 14.53],
  ["Barragem de Capanda (ref.)", -9.77, 15.45],
  ["Barragem de Cambambe (ref.)", -9.75, 14.48],
  ["Barragem de Gove (ref.)", -13.50, 14.50]
];

// Categorias de necessidade com ícones e cores
const CATS = [
  { nome:"Falta de água", icone:"💧", cor:"#0e5f86" },
  { nome:"Seca", icone:"☀️", cor:"#b9741f" },
  { nome:"Agricultura", icone:"🌱", cor:"#1f7d52" },
  { nome:"Irrigação", icone:"🚿", cor:"#0e5f86" },
  { nome:"Infraestruturas hídricas", icone:"🏗️", cor:"#566a62" },
  { nome:"Pecuária", icone:"🐄", cor:"#b9741f" },
  { nome:"Produção alimentar", icone:"🌾", cor:"#1f7d52" },
  { nome:"Infraestrutura agrícola", icone:"🔧", cor:"#566a62" },
  { nome:"Desastres climáticos", icone:"⚠️", cor:"#d6342c" }
];

// Tipos de infraestrutura hídrica
const INF = [
  { nome:"Chafarizes", desc:"Abastecimento comunitário", icone:"🚰" },
  { nome:"Furos de água", desc:"Captação de águas subterrâneas", icone:"🔩" },
  { nome:"Poços e cacimbas", desc:"Abastecimento local", icone:"🕳️" },
  { nome:"Barragens", desc:"Armazenamento e distribuição", icone:"🏗️" },
  { nome:"Reservatórios", desc:"Armazenamento de água", icone:"🛢️" },
  { nome:"Cisternas", desc:"Aproveitamento e armazenamento de água", icone:"🧊" },
  { nome:"Nascentes", desc:"Identificação de fontes naturais", icone:"💧" },
  { nome:"Rios e cursos de água", desc:"Referências hidrográficas", icone:"🌊" },
  { nome:"Sistemas de bombagem", desc:"Distribuição de água", icone:"⚙️" },
  { nome:"Sistemas de irrigação", desc:"Abastecimento de terrenos agrícolas", icone:"🚿" },
  { nome:"Captação pluvial", desc:"Aproveitamento da água da chuva", icone:"🌧️" }
];

// Estados de necessidade
const ST = ["Proposto","Em avaliação","Aprovado","Em execução","Concluído","Em manutenção","Suspenso"];
const PG = [10,25,45,70,100,100,15];

// Instituições de referência
const INS = [
  { id:'fao', n:'FAO', f:'Organização das Nações Unidas para a Alimentação e a Agricultura',
    u:'https://www.fao.org/angola',
    d:'Agência da ONU fundada em 1945, com sede em Roma. Trabalha em segurança alimentar, agricultura e resiliência rural; documentou intervenções de armazenamento de água em comunidades afetadas pela seca no sul de Angola.',
    k:'informação agrícola, segurança alimentar e resiliência.' },
  { id:'nasa', n:'NASA', f:'Agência espacial dos Estados Unidos',
    u:'https://www.earthdata.nasa.gov',
    d:'Criada em 1958. Disponibiliza dados abertos de observação da Terra, incluindo precipitação, vegetação e humidade do solo obtidos por satélite.',
    k:'observação da Terra e dados ambientais.' },
  { id:'cop', n:'Copernicus', f:'Programa europeu de observação da Terra',
    u:'https://www.copernicus.eu',
    d:'Programa da União Europeia que opera os satélites Sentinel e serviços de monitorização ambiental e climática.',
    k:'monitorização ambiental, climática e índices de vegetação.' },
  { id:'bm', n:'Banco Mundial', f:'World Bank Group',
    u:'https://www.worldbank.org/en/country/angola',
    d:'Instituição financeira internacional criada em 1944. Destaca a importância de sistemas descentralizados de água, irrigação, armazenamento e reutilização para a resiliência agrícola.',
    k:'referências sobre água, irrigação e resiliência.' },
  { id:'inrh', n:'INRH', f:'Instituto Nacional de Recursos Hídricos (Angola)',
    d:'Entidade angolana ligada à informação e gestão dos recursos hídricos.',
    k:'registos de infraestruturas e dados hidrológicos.' },
  { id:'ida', n:'IDA', f:'Instituto de Desenvolvimento Agrário (Angola)',
    d:'Entidade angolana ligada à informação e ao apoio ao desenvolvimento agrícola.',
    k:'registo de produtores, cooperativas e assistência técnica.' }
];

// Sugestões de melhoria
const SG = [
  { done:false, icone:"💧", titulo:"Water Access Index",
    desc:"Indicador por comunidade que combina população, distância, disponibilidade, funcionamento e qualidade. Já existe uma versão de demonstração no Planner." },
  { done:false, icone:"🌱", titulo:"Agricultural Resilience Index",
    desc:"Resiliência agrícola a partir de água, precipitação, solo, produção e acessibilidade." },
  { done:true, icone:"🗺️", titulo:"Smart Water Infrastructure Planner",
    desc:"Sugere locais a estudar para chafarizes, furos, reservatórios e irrigação, sempre com validação técnica posterior." },
  { done:true, icone:"⚠️", titulo:"Climate Early Warning",
    desc:"Alertas de défice de precipitação e condições adversas, com impacto estimado na agricultura." },
  { done:false, icone:"🔧", titulo:"Water Infrastructure Maintenance",
    desc:"Avarias, entidade responsável e histórico de intervenções: uma infraestrutura avariada não resolve o problema." },
  { done:false, icone:"📱", titulo:"Reporte por SMS ou USSD",
    desc:"Comunidades sem internet também precisam de comunicar necessidades; a plataforma deve aceitar registos offline." },
  { done:false, icone:"🚰", titulo:"Água potável separada de água para irrigação",
    desc:"Cada fonte com finalidade e data da última análise de qualidade." },
  { done:false, icone:"📊", titulo:"Fonte e ano em cada número",
    desc:"Cada indicador mostra de onde vem (Censo 2024, INAMET, satélite) e quando foi atualizado." },
  { done:false, icone:"🔒", titulo:"Privacidade dos produtores",
    desc:"Coordenadas de explorações arredondadas e permissões por perfil; nada sensível no localStorage." },
  { done:false, icone:"💧", titulo:"KIMBARA Water for Life",
    desc:"Uma necessidade de água gera, sem duplicar registos, pedidos em Agricultura, Saúde e Assistência Comunitária." }
];

// Níveis de seca
const LV = ["Normal","Atenção","Alerta","Crítico"];
const LC = ["#2e9e5b","#d9a400","#e0711f","#d6342c"];
const LD = [
  "Condições dentro dos padrões de referência",
  "Redução da precipitação ou disponibilidade de água",
  "Défice hídrico significativo identificado",
  "Condições severas que exigem avaliação e resposta prioritária"
];

// ============================================================
// ESTADO GLOBAL
// ============================================================
let P = Object.assign(
  { theme:'light', lang:'pt', view:'road', prov:'', notif:true, lay:{cap:1,dam:1,rep:1} },
  LS.g('prefs', {})
);
let R = LS.g('reports', []);
let N = JSON.parse(localStorage.getItem('kb_notif') || 'null') || [
  { id:1, text:'Satélite e clima ainda não ligados: configure Copernicus, NASA e INAMET para ativar alertas.', read:false },
  { id:2, text:'Sem registos de infraestruturas carregados: use "Registar necessidade".', read:false }
];
let lastClick = null;
let wai = null;
let radarChart = null;
let map = null;
let mapLayers = { cap:[], dam:[], rep:[] };
let rep = [];
let carouselIndex = 0;
let carouselTimer = null;

// ============================================================
// FUNÇÕES AUXILIARES
// ============================================================
function save() { LS.s('prefs', P); }
function saveReports() { LS.s('reports', R); }

function toast(t) {
  const e = $('#ts');
  e.textContent = t;
  e.style.display = 'block';
  clearTimeout(toast.t);
  toast.t = setTimeout(() => e.style.display = 'none', 2800);
}

function kv(id, v) {
  const e = $('#' + id);
  if (!e) return;
  if (typeof v != 'number') { e.textContent = v; return; }
  const a = e.dataset.v || 0;
  e.dataset.v = v;
  const s = performance.now();
  (function f(t) {
    const p = Math.min(1, (t - s) / 500);
    e.textContent = Math.round(a + (v - a) * p);
    if (p < 1) requestAnimationFrame(f);
  })(s);
}

function modal(t, b) {
  $('#mt').textContent = t;
  $('#mb').innerHTML = b;
  $('#md').classList.add('on');
  $('#mc').focus();
}
const closeM = () => $('#md').classList.remove('on');
$('#mc').onclick = closeM;
$('#md').onclick = e => { if (e.target.id == 'md') closeM(); };
document.addEventListener('keydown', e => {
  if (e.key == 'Escape') {
    closeM();
    $$('.drop').forEach(d => d.classList.remove('on'));
  }
});

// ============================================================
// TEMA E IDIOMA
// ============================================================
function applyTheme() {
  document.documentElement.dataset.theme = P.theme;
  if (radarChart) updateRadar();
}

function applyLang() {
  $$('[data-t]').forEach(e => {
    if (T[P.lang][e.dataset.t] !== undefined)
      e.textContent = T[P.lang][e.dataset.t];
  });
  $$('[data-ph]').forEach(e => {
    e.placeholder = T[P.lang][e.dataset.ph];
  });
  document.documentElement.lang = P.lang;
  $('#lang').value = P.lang;
  const fp0 = $('#fp').options[0];
  if (fp0) fp0.text = P.lang == 'pt' ? 'Angola — todas as províncias' : 'Angola — all provinces';
  const fa0 = $('#fa').options[0];
  if (fa0) fa0.text = P.lang == 'pt' ? 'Todas as categorias' : 'All categories';
}

$('#thm').onclick = () => {
  P.theme = P.theme == 'dark' ? 'light' : 'dark';
  applyTheme(); save();
};
$('#lang').onchange = e => {
  P.lang = e.target.value;
  applyLang(); save();
};

// ============================================================
// FILTROS
// ============================================================
function initFilters() {
  $('#fp').innerHTML = '<option value="">...</option>' +
    PR.map(p => `<option value="${esc(p[0])}">${esc(p[0])}</option>`).join('');
  $('#fa').innerHTML = '<option value="">Todas</option>' +
    CATS.map(c => `<option value="${esc(c.nome)}">${c.icone} ${esc(c.nome)}</option>`).join('');
  fillMun();
}

function fillMun() {
  const prov = $('#fp').value;
  const m = MU[prov];
  if (!prov) {
    $('#fm').innerHTML = '<option value="">—</option>';
  } else if (m) {
    $('#fm').innerHTML = '<option value="">Todos os municípios</option>' +
      m.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
  } else {
    $('#fm').innerHTML = '<option value="">Por carregar da base administrativa oficial</option>';
  }
}

function selectProv(n, fly) {
  $('#fp').value = n;
  P.prov = n;
  save();
  fillMun();
  updPanel();
  renderAll();
  if (fly && n) {
    const p = PR.find(x => x[0] == n);
    if (p && map) map.flyTo([p[2], p[3]], 7);
  } else if (fly && map) {
    map.flyTo([-12.3, 17.5], 5);
  }
}

$('#fp').onchange = e => selectProv(e.target.value, true);
$('#fm').onchange = updPanel;
$('#fa').onchange = renderAll;

function updPanel() {
  const n = $('#fp').value;
  const pi = $('#pi');
  if (!n) {
    pi.innerHTML = '<p style="font-size:14px;color:var(--mu)">Clique no mapa ou escolha uma província: os filtros são preenchidos automaticamente.</p>';
    return;
  }
  const p = PR.find(x => x[0] == n);
  const c = R.filter(r => r.prov == n).length;
  const m = $('#fm').value;
  pi.innerHTML =
    `<h3 style="margin:0">${esc(n)}</h3>` +
    `<p style="font-size:14px">Capital: ${esc(p[1])}` +
    (m ? '<br>Município: ' + esc(m) : '') +
    `<br>Necessidades: <b>${c}</b></p>` +
    `<button class="btn o" onclick="provModal('${esc(n)}')">Ver detalhe</button>`;
}

function provModal(n) {
  const p = PR.find(x => x[0] == n);
  const m = MU[n];
  const html =
    `<p><b>Capital (referência):</b> ${esc(p[1])} — ${p[2]}, ${p[3]}</p>` +
    `<p><b>Municípios:</b> ${m ? m.join(', ') + '.<br><small>Validar com a divisão administrativa vigente.</small>' : 'ainda não carregados; ligar o GeoJSON oficial da divisão administrativa.'}</p>` +
    (FRESAN.includes(n) ? '<p>Província abrangida pelo programa FRESAN (resiliência climática e segurança alimentar).</p>' : '');
  modal(n, html);
}

// ============================================================
// MAPA
// ============================================================
function initMap() {
  if (map) return;
  map = L.map('map').setView([-12.3, 17.5], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© OpenStreetMap'
  }).addTo(map);
  map.on('click', e => {
    // Encontrar província mais próxima
    let best = null, bestD = Infinity;
    PR.forEach(p => {
      const d = Math.hypot(e.latlng.lat - p[2], e.latlng.lng - p[3]);
      if (d < bestD) { bestD = d; best = p; }
    });
    if (best) selectProv(best[0], false);
  });
  renderMapLayers();
}

function renderMapLayers() {
  if (!map) return;
  // Limpar camadas antigas
  ['cap','dam','rep'].forEach(k => {
    mapLayers[k].forEach(l => map.removeLayer(l));
    mapLayers[k] = [];
  });

  // Capitais provinciais
  if (P.lay.cap) {
    PR.forEach(p => {
      const m = L.circleMarker([p[2], p[3]], {
        radius: 6, fillColor: '#1f7d52', color: '#fff', weight: 2, fillOpacity: 0.9
      }).addTo(map).bindPopup(`<b>${esc(p[0])}</b><br>Capital: ${esc(p[1])}`);
      mapLayers.cap.push(m);
    });
  }

  // Barragens
  if (P.lay.dam) {
    DAMS.forEach(d => {
      const m = L.circleMarker([d[1], d[2]], {
        radius: 5, fillColor: '#0e5f86', color: '#fff', weight: 2, fillOpacity: 0.9
      }).addTo(map).bindPopup(`<b>${esc(d[0])}</b>`);
      mapLayers.dam.push(m);
    });
  }

  // Necessidades registadas
  if (P.lay.rep) {
    R.forEach(r => {
      if (r.lat && r.lng) {
        const m = L.circleMarker([r.lat, r.lng], {
          radius: 4, fillColor: '#d6342c', color: '#fff', weight: 1, fillOpacity: 0.8
        }).addTo(map).bindPopup(`<b>${esc(r.cat || 'Necessidade')}</b><br>${esc(r.prov || '')}`);
        mapLayers.rep.push(m);
      }
    });
  }
}

$('#l-cap').onchange = e => { P.lay.cap = e.target.checked ? 1 : 0; save(); renderMapLayers(); };
$('#l-dam').onchange = e => { P.lay.dam = e.target.checked ? 1 : 0; save(); renderMapLayers(); };
$('#l-rep').onchange = e => { P.lay.rep = e.target.checked ? 1 : 0; save(); renderMapLayers(); };

$('#vw').onclick = () => {
  // Alternar entre satélite e mapa (simulado com troca de tiles)
  if (!map) return;
  P.view = P.view == 'road' ? 'sat' : 'road';
  save();
  toast(P.view == 'sat' ? 'Vista satélite (simulada)' : 'Vista mapa');
};

// ============================================================
// RENDER GERAL
// ============================================================
function renderAll() {
  renderKPIs();
  renderWaterTypes();
  renderOps();
  renderIns();
  renderSuggestions();
  updateRadar();
  updateDrought();
  updateWAI();
}

function renderKPIs() {
  const provCount = PR.length;
  const munCount = Object.values(MU).reduce((a, b) => a + b.length, 0) || Object.keys(MU).length;
  const activeLayers = Object.values(P.lay).filter(Boolean).length;
  const repCount = R.length;
  const inProgress = R.filter(r => r.estado == 'Em execução').length;
  kv('k1', provCount);
  kv('k2', munCount);
  kv('k3', activeLayers);
  kv('k4', repCount);
  kv('k5', inProgress);
  kv('k6', wai !== null ? Math.round(wai) : '—');
}

function renderWaterTypes() {
  const el = $('#waterTypes');
  if (!el) return;
  el.innerHTML = INF.map(t =>
    `<button onclick="waterTypeModal('${esc(t.nome)}')">
      <span style="font-size:24px">${t.icone}</span>
      <b>${esc(t.nome)}</b>
      <small>${esc(t.desc)}</small>
    </button>`
  ).join('');
}

function waterTypeModal(nome) {
  const t = INF.find(x => x.nome == nome);
  if (!t) return;
  const campos = [
    'Finalidade (consumo humano / irrigação / ambos)',
    'Localização (província, município, coordenadas)',
    'Capacidade (m³/dia)',
    'Estado (operacional / manutenção / avariada)',
    'Entidade responsável',
    'Data da última análise de qualidade',
    'População beneficiada',
    'Distância à comunidade mais próxima'
  ];
  modal(t.nome,
    `<p><b>${t.icone} ${esc(t.desc)}</b></p>` +
    `<p>Campos que o KIMBARA exige para este tipo de infraestrutura:</p>` +
    `<ul>${campos.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` +
    `<p><small>Estes campos alimentam o Water Access Index e o Radar de Resiliência.</small></p>`
  );
}

// ============================================================
// PLANEJADOR — WATER ACCESS INDEX
// ============================================================
function updateWAI() {
  const pop = +$('#a-pop').value || 0;
  const lpd = +$('#a-lpd').value || 20;
  const gdo = +$('#a-gdo').value || 0;
  const ha = +$('#a-ha').value || 0;
  const mpd = +$('#a-mpd').value || 40;
  const dis = +$('#a-dis').value || 0;
  const cap = +$('#a-cap').value || 0;
  const est = +$('#a-est').value || 0;

  // Necessidade diária total (m³)
  const needHuman = (pop * lpd) / 1000;
  const needLivestock = (gdo * 40) / 1000;
  const needIrrigation = (ha * mpd);
  const needTotal = needHuman + needLivestock + needIrrigation;

  // Capacidade efetiva (m³/dia)
  const effectiveCap = cap * est;

  // Cobertura (0–100)
  const coverage = needTotal > 0 ? Math.min(100, (effectiveCap / needTotal) * 100) : 0;

  // Índice de distância (0–100, quanto mais perto melhor)
  const distScore = Math.max(0, 100 - dis * 8);

  // Estado da infraestrutura (0–100)
  const estScore = est * 100;

  // WAI composto
  const waiVal = Math.round((coverage * 0.5 + distScore * 0.25 + estScore * 0.25));
  wai = waiVal;

  const el = $('#wai');
  if (el) {
    el.textContent = waiVal;
    el.style.background = waiVal >= 70 ? 'var(--ok)' : waiVal >= 40 ? 'var(--warn)' : 'var(--crit)';
  }

  // Barras de progresso
  const wsv = $('#wsv');
  if (wsv) {
    wsv.innerHTML = `
      <div class="it"><span>Necessidade total: <b>${needTotal.toFixed(1)}</b> m³/dia</span>
        <div class="bar"><i style="width:${Math.min(100, needTotal)}%"></i></div></div>
      <div class="it"><span>Capacidade efetiva: <b>${effectiveCap.toFixed(1)}</b> m³/dia</span>
        <div class="bar"><i style="width:${Math.min(100, effectiveCap)}%"></i></div></div>
      <div class="it"><span>Cobertura: <b>${coverage.toFixed(0)}</b>%</span>
        <div class="bar"><i style="width:${coverage}%"></i></div></div>
      <div class="it"><span>Distância: <b>${dis.toFixed(1)}</b> km</span>
        <div class="bar"><i style="width:${distScore}%"></i></div></div>
    `;
  }

  // Recomendações
  const wsg = $('#wsg');
  if (wsg) {
    let html = '';
    if (coverage < 50) html += '<li>⚠️ Capacidade insuficiente: considerar novo furo, reservatório ou sistema de irrigação.</li>';
    if (dis > 5) html += '<li>⚠️ Distância elevada: estudar ponto de água mais próximo ou sistema de distribuição.</li>';
    if (est < 1) html += '<li>⚠️ Infraestrutura avariada ou inexistente: reabilitação prioritária.</li>';
    if (ha > 0 && needIrrigation > effectiveCap) html += '<li>⚠️ Necessidade de irrigação excede capacidade: avaliar eficiência ou fonte adicional.</li>';
    if (!html) html = '<li>✅ Indicadores dentro dos parâmetros considerados adequados.</li>';
    wsg.innerHTML = html;
  }

  renderKPIs();
  updateRadar();
}

// Eventos do planejador
['a-pop','a-lpd','a-gdo','a-ha','a-mpd','a-dis','a-cap','a-est'].forEach(id => {
  const el = $('#' + id);
  if (el) el.oninput = updateWAI;
});

$('#wrep').onclick = () => {
  const prov = $('#fp').value || 'Não especificada';
  const mun = $('#fm').value || '';
  const cat = 'Falta de água';
  const r = {
    id: Date.now(),
    prov, mun, cat,
    estado: 'Proposto',
    wai: wai,
    data: new Date().toISOString(),
    lat: null, lng: null
  };
  R.push(r);
  saveReports();
  renderKPIs();
  renderOps();
  renderMapLayers();
  toast('Necessidade registada: ' + prov + (mun ? ' / ' + mun : ''));
};

// ============================================================
// SECA
// ============================================================
function updateDrought() {
  const p = +$('#sp').value;
  const n = +$('#sn').value;
  const r = +$('#sr').value;

  // Pontuação composta (0–100, quanto maior pior)
  let score = 0;
  if (p < 50) score += 30;
  else if (p < 80) score += 15;
  if (n < -0.15) score += 30;
  else if (n < 0) score += 15;
  if (r < 30) score += 30;
  else if (r < 60) score += 15;

  let level, idx;
  if (score >= 70) { level = 3; idx = 'Crítico'; }
  else if (score >= 45) { level = 2; idx = 'Alerta'; }
  else if (score >= 20) { level = 1; idx = 'Atenção'; }
  else { level = 0; idx = 'Normal'; }

  const ds = $('#ds');
  if (ds) {
    ds.textContent = idx;
    ds.style.background = LC[level];
  }
  const dn = $('#dn');
  if (dn) dn.textContent = LD[level];

  // Tabela de indicadores
  const dt = $('#dt');
  if (dt) {
    dt.innerHTML = `
      <tr><th>Indicador</th><th>Valor</th><th>Estado</th></tr>
      <tr><td>Precipitação</td><td>${p}%</td><td>${p < 70 ? '🔴' : p < 90 ? '🟡' : '🟢'}</td></tr>
      <tr><td>NDVI</td><td>${n.toFixed(2)}</td><td>${n < -0.1 ? '🔴' : n < 0 ? '🟡' : '🟢'}</td></tr>
      <tr><td>Reservatórios</td><td>${r}%</td><td>${r < 40 ? '🔴' : r < 70 ? '🟡' : '🟢'}</td></tr>
    `;
  }

  // Actualizar valores visíveis
  const vp = $('#vp'); if (vp) vp.textContent = p;
  const vn = $('#vn'); if (vn) vn.textContent = n.toFixed(2);
  const vr = $('#vr'); if (vr) vr.textContent = r;

  updateRadar();
}

['sp','sn','sr'].forEach(id => {
  const el = $('#' + id);
  if (el) el.oninput = updateDrought;
});

// ============================================================
// OPERAÇÕES AGRÍCOLAS
// ============================================================
function renderOps() {
  const el = $('#ops');
  if (!el) return;
  if (R.length === 0) {
    el.innerHTML = '<p style="color:var(--mu)">Sem necessidades registadas. Use o Planejador ou o botão "Registar necessidade".</p>';
    return;
  }
  el.innerHTML = R.map((r, i) => {
    const cat = CATS.find(c => c.nome == r.cat);
    const icone = cat ? cat.icone : '📋';
    const cor = cat ? cat.cor : 'var(--mu)';
    const estadoIdx = ST.indexOf(r.estado) || 0;
    const pg = PG[estadoIdx] || 0;
    return `<div class="card" style="margin-bottom:10px;padding:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <span><span style="font-size:20px">${icone}</span> <b>${esc(r.cat || 'Necessidade')}</b>
          <span class="tag">${esc(r.prov || '')}${r.mun ? ' / ' + esc(r.mun) : ''}</span></span>
        <span>
          <select onchange="changeEstado(${i},this.value)" style="width:auto;padding:4px 8px">
            ${ST.map(s => `<option ${s == r.estado ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </span>
      </div>
      <div class="bar"><i style="width:${pg}%"></i></div>
      <small style="color:var(--mu)">Progresso: ${pg}%${r.wai ? ' · WAI: ' + r.wai : ''}</small>
    </div>`;
  }).join('');
}

function changeEstado(i, v) {
  if (R[i]) {
    R[i].estado = v;
    saveReports();
    renderOps();
    renderKPIs();
  }
}

$('#exp').onclick = () => {
  if (R.length === 0) { toast('Sem dados para exportar'); return; }
  const header = 'id,provincia,municipio,categoria,estado,wai,data\n';
  const rows = R.map(r =>
    `${r.id},"${r.prov}","${r.mun || ''}","${r.cat}","${r.estado}",${r.wai || ''},${r.data}`
  ).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'kimbara_necessidades.csv';
  a.click();
  toast('CSV exportado');
};

// ============================================================
// RADAR CHART — RESILIÊNCIA TERRITORIAL
// ============================================================
function initRadar() {
  const canvas = $('#radarChart');
  if (!canvas || radarChart) return;
  const ctx = canvas.getContext('2d');
  radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Água', 'Seca', 'Irrigação', 'Infraestrutura', 'Distância', 'Produção'],
      datasets: [{
        label: 'Resiliência',
        data: [0, 0, 0, 0, 0, 0],
        backgroundColor: 'rgba(31,125,82,0.15)',
        borderColor: '#1f7d52',
        borderWidth: 2,
        pointBackgroundColor: '#1f7d52',
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          min: 0, max: 100,
          ticks: { stepSize: 20, backdropColor: 'transparent' },
          pointLabels: { font: { size: 12 } },
          grid: { color: 'rgba(86,106,98,0.2)' }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function updateRadar() {
  if (!radarChart) return;

  // Água: WAI
  const agua = wai !== null ? wai : 0;

  // Seca: inverso do score de seca (0–100, quanto maior melhor)
  const p = +$('#sp').value || 100;
  const n = +$('#sn').value || 0;
  const r = +$('#sr').value || 70;
  let secaScore = 0;
  if (p < 50) secaScore += 30;
  else if (p < 80) secaScore += 15;
  if (n < -0.15) secaScore += 30;
  else if (n < 0) secaScore += 15;
  if (r < 30) secaScore += 30;
  else if (r < 60) secaScore += 15;
  const seca = Math.max(0, 100 - secaScore);

  // Irrigação: cobertura
  const ha = +$('#a-ha').value || 0;
  const mpd = +$('#a-mpd').value || 40;
  const cap = +$('#a-cap').value || 0;
  const est = +$('#a-est').value || 0;
  const needIrr = ha * mpd;
  const effCap = cap * est;
  const irrig = needIrr > 0 ? Math.min(100, (effCap / needIrr) * 100) : 100;

  // Infraestrutura: estado
  const infra = est * 100;

  // Distância: proximidade
  const dis = +$('#a-dis').value || 0;
  const dist = Math.max(0, 100 - dis * 8);

  // Produção: composto água + irrigação + seca
  const producao = Math.round((agua * 0.4 + irrig * 0.3 + seca * 0.3));

  radarChart.data.datasets[0].data = [
    Math.round(agua),
    Math.round(seca),
    Math.round(irrig),
    Math.round(infra),
    Math.round(dist),
    producao
  ];
  radarChart.update();

  // Estatísticas
  const stats = $('#radarStats');
  if (stats) {
    const vals = radarChart.data.datasets[0].data;
    const media = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    stats.innerHTML = `
      <span class="stat-chip">Média: <b>${media}</b></span>
      <span class="stat-chip">Água: <b>${vals[0]}</b></span>
      <span class="stat-chip">Seca: <b>${vals[1]}</b></span>
      <span class="stat-chip">Irrigação: <b>${vals[2]}</b></span>
    `;
  }

  const note = $('#radarNote');
  if (note) {
    const vals = radarChart.data.datasets[0].data;
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    note.textContent = `Os indicadores variam entre ${min} e ${max}. Ajuste os controles do Planejador e da Seca para actualizar.`;
  }
}

$('#radarRefresh').onclick = () => { updateWAI(); updateDrought(); updateRadar(); toast('Radar actualizado'); };

// ============================================================
// INSTITUIÇÕES
// ============================================================
function renderIns() {
  const el = $('#ins');
  if (!el) return;
  el.innerHTML = INS.map(i =>
    `<button onclick="insModal('${i.id}')">
      <div class="bdg">${esc(i.n.substring(0, 2).toUpperCase())}</div>
      <b>${esc(i.n)}</b>
      <small style="display:block;color:var(--mu);font-size:13px;margin-top:4px">${esc(i.f)}</small>
    </button>`
  ).join('');
}

function insModal(id) {
  const i = INS.find(x => x.id == id);
  if (!i) return;
  modal(i.n,
    `<p><b>${esc(i.f)}</b></p>` +
    `<p>${esc(i.d)}</p>` +
    `<p><b>Palavras-chave:</b> ${esc(i.k)}</p>` +
    (i.u ? `<p><a href="${esc(i.u)}" target="_blank" rel="noopener">${esc(i.u)}</a></p>` : '')
  );
}

// ============================================================
// CARROSSEL DE SUGESTÕES
// ============================================================
function renderSuggestions() {
  const track = $('#sugTrack');
  const nav = $('#sugNav');
  const list = $('#sugList');
  if (!track || !nav || !list) return;

  // Carrossel
  track.innerHTML = SG.map(s =>
    `<div>
      <div class="sg-check">
        <span>${s.icone}</span>
        <div>
          <b>${esc(s.titulo)} ${s.done ? '✅' : '⬜'}</b>
          <small>${esc(s.desc)}</small>
        </div>
      </div>
    </div>`
  ).join('');

  // Navegação
  nav.innerHTML = SG.map((_, i) =>
    `<button class="${i == carouselIndex ? 'on' : ''}" onclick="goCarousel(${i})" aria-label="Slide ${i + 1}"></button>`
  ).join('');

  // Lista completa
  list.innerHTML = SG.map(s =>
    `<div class="sg-check">
      <span>${s.icone}</span>
      <div>
        <b>${esc(s.titulo)} ${s.done ? '✅' : '⬜'}</b>
        <small>${esc(s.desc)}</small>
      </div>
    </div>`
  ).join('');

  updateCarousel();
}

function goCarousel(i) {
  carouselIndex = Math.max(0, Math.min(SG.length - 1, i));
  updateCarousel();
}

function updateCarousel() {
  const track = $('#sugTrack');
  if (!track) return;
  track.style.transform = `translateX(-${carouselIndex * 100}%)`;
  $$('#sugNav button').forEach((b, i) => b.classList.toggle('on', i == carouselIndex));
}

$('#sugPrev').onclick = () => {
  carouselIndex = (carouselIndex - 1 + SG.length) % SG.length;
  updateCarousel();
};
$('#sugNext').onclick = () => {
  carouselIndex = (carouselIndex + 1) % SG.length;
  updateCarousel();
};

// Auto-play
function startCarousel() {
  if (carouselTimer) clearInterval(carouselTimer);
  carouselTimer = setInterval(() => {
    carouselIndex = (carouselIndex + 1) % SG.length;
    updateCarousel();
  }, 6000);
}

// ============================================================
// PESQUISA GLOBAL
// ============================================================
$('#q').oninput = e => {
  const q = e.target.value.toLowerCase().trim();
  const qr = $('#qr');
  if (!q) { qr.classList.remove('on'); return; }

  const results = [];
  PR.forEach(p => {
    if (p[0].toLowerCase().includes(q) || p[1].toLowerCase().includes(q)) {
      results.push({ tipo: 'Província', nome: p[0], extra: p[1], prov: p[0] });
    }
  });
  Object.entries(MU).forEach(([prov, muns]) => {
    muns.forEach(m => {
      if (m.toLowerCase().includes(q)) {
        results.push({ tipo: 'Município', nome: m, extra: prov, prov });
      }
    });
  });
  INS.forEach(i => {
    if (i.n.toLowerCase().includes(q) || i.f.toLowerCase().includes(q)) {
      results.push({ tipo: 'Instituição', nome: i.n, extra: i.f, ins: i.id });
    }
  });

  if (results.length === 0) {
    qr.innerHTML = '<div style="color:var(--mu)">Sem resultados</div>';
  } else {
    qr.innerHTML = results.slice(0, 10).map(r =>
      `<div onclick="searchSelect('${esc(r.tipo)}','${esc(r.nome)}','${esc(r.prov || '')}','${esc(r.ins || '')}')">
        <b>${esc(r.nome)}</b> <span style="color:var(--mu);font-size:13px">${esc(r.tipo)} · ${esc(r.extra)}</span>
      </div>`
    ).join('');
  }
  qr.classList.add('on');
};

function searchSelect(tipo, nome, prov, ins) {
  $('#qr').classList.remove('on');
  $('#q').value = '';
  if (tipo == 'Província') {
    selectProv(nome, true);
  } else if (tipo == 'Município') {
    selectProv(prov, true);
    setTimeout(() => { $('#fm').value = nome; updPanel(); }, 300);
  } else if (tipo == 'Instituição') {
    insModal(ins);
  }
}

// Fechar dropdown ao clicar fora
document.addEventListener('click', e => {
  if (!e.target.closest('.srch')) $('#qr').classList.remove('on');
  if (!e.target.closest('.acts')) $('#nd').classList.remove('on');
});

// ============================================================
// NOTIFICAÇÕES
// ============================================================
$('#bell').onclick = () => {
  const nd = $('#nd');
  const unread = N.filter(n => !n.read).length;
  if (unread === 0) {
    nd.innerHTML = '<div style="padding:14px;color:var(--mu)">Sem notificações novas</div>';
  } else {
    nd.innerHTML = N.map(n =>
      `<div style="padding:10px 14px;border-bottom:1px solid var(--bd);cursor:pointer" onclick="markRead(${n.id})">
        <b>${n.read ? '✅' : '🔔'}</b> ${esc(n.text)}
      </div>`
    ).join('');
  }
  nd.classList.toggle('on');
};

function markRead(id) {
  const n = N.find(x => x.id == id);
  if (n) n.read = true;
  localStorage.setItem('kb_notif', JSON.stringify(N));
  const unread = N.filter(x => !x.read).length;
  $('#nb').textContent = unread;
  $('#nb').style.display = unread > 0 ? 'inline' : 'none';
  $('#nd').classList.remove('on');
}

// ============================================================
// TABS
// ============================================================
$$('.tabs button').forEach(b => {
  b.onclick = () => {
    $$('.tabs button').forEach(x => x.classList.remove('on'));
    $$('.pane').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    const p = $('#p-' + b.dataset.p);
    if (p) p.classList.add('on');
    if (b.dataset.p == 'r') updateRadar();
  };
});

// ============================================================
// INICIALIZAÇÃO
// ============================================================
function init() {
  // Tema
  applyTheme();
  // Idioma
  applyLang();
  // Filtros
  initFilters();
  // Mapa
  initMap();
  // Radar
  initRadar();
  // Render
  renderAll();
  // Carrossel
  startCarousel();
  // Notificações
  const unread = N.filter(n => !n.read).length;
  const nb = $('#nb');
  if (nb) {
    nb.textContent = unread;
    nb.style.display = unread > 0 ? 'inline' : 'none';
  }
  // Actualizar WAI e seca iniciais
  updateWAI();
  updateDrought();
  // Preencher select de província se guardado
  if (P.prov) {
    $('#fp').value = P.prov;
    fillMun();
  }
}

// Aguardar DOM
if (document.readyState == 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
