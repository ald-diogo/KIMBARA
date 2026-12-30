/* =========================================================
   DADOS: 18 PROVÍNCIAS + MUNICÍPIOS (Angola)
   ========================================================= */
const PROVINCIAS = {
  "Bengo":        { cor:"#e63946", lat:-8.8,  lng:13.6,  municipios:["Caxito","Dande","Ambriz","Nambuangongo","Muxima","Pango Aluquém"] },
  "Benguela":     { cor:"#f4a261", lat:-12.58,lng:13.4,  municipios:["Benguela","Lobito","Catumbela","Cubal","Ganda","Balombo","Bocoio","Caimbambo","Baía Farta","Chongoroi"] },
  "Bié":          { cor:"#2a9d8f", lat:-12.5, lng:17.5,  municipios:["Kuito","Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Nharea"] },
  "Cabinda":      { cor:"#e9c46a", lat:-5.55, lng:12.2,  municipios:["Cabinda","Cacongo","Buco-Zau","Belize"] },
  "Cuando":       { cor:"#8ecae6", lat:-14.5, lng:19.5,  municipios:["Mavinga","Rivungo","Cuito Cuanavale"] },
  "Cuanza Norte": { cor:"#219ebc", lat:-9.3,  lng:14.9,  municipios:["N'dalatando","Ambaca","Banga","Bolongongo","Cambambe","Cazengo","Golungo Alto","Lucala","Quiculungo","Samba Caju"] },
  "Cuanza Sul":   { cor:"#6a4c93", lat:-10.5, lng:14.5,  municipios:["Sumbe","Amboim","Cela","Conda","Ebo","Libolo","Mussende","Quibala","Quilenda","Seles"] },
  "Cunene":       { cor:"#198754", lat:-16.5, lng:15.5,  municipios:["Ondjiva","Cahama","Cuanhama","Curoca","Cuvelai","Namacunde","Ombadja"] },
  "Huambo":       { cor:"#0d6efd", lat:-12.77,lng:15.74, municipios:["Huambo","Bailundo","Caála","Catchiungo","Ekunha","Londuimbali","Longonjo","Mungo","Tchicala Tcholohanga","Tchindjenje","Ukuma"] },
  "Huíla":        { cor:"#fd7e14", lat:-14.9, lng:14.5,  municipios:["Lubango","Caconda","Caluquembe","Chibia","Chicomba","Chipindo","Cuvango","Gambos","Humpata","Jamba","Matala","Quilengues","Quipungo"] },
  "Luanda":       { cor:"#d63384", lat:-8.84, lng:13.23, municipios:["Luanda","Belas","Cacuaco","Cazenga","Icolo e Bengo","Kilamba Kiaxi","Quiçama","Talatona","Viana"] },
  "Lunda Norte":  { cor:"#20c997", lat:-8.5,  lng:19.5,  municipios:["Dundo","Cambulo","Capenda Camulemba","Caungula","Chitato","Cuango","Cuílo","Lubalo","Lucapa","Xá-Muteba"] },
  "Lunda Sul":    { cor:"#6610f2", lat:-9.5,  lng:20.5,  municipios:["Saurimo","Cacolo","Dala","Muconda"] },
  "Malanje":      { cor:"#dc3545", lat:-9.54, lng:16.34, municipios:["Malanje","Cacuso","Calandula","Cambundi-Catembo","Cangandala","Cuaba Nzoji","Kunda-dia-Baze","Luquembo","Marimba","Massango","Mucari","Quela","Quirima"] },
  "Moxico":       { cor:"#ffc107", lat:-13.5, lng:19.5,  municipios:["Luena","Alto Zambeze","Bundas","Camanongue","Cameia","Luau","Léua"] },
  "Namibe":       { cor:"#0b3b5c", lat:-15.2, lng:12.15, municipios:["Moçâmedes","Bibala","Camucuio","Tômbwa","Virei"] },
  "Uíge":         { cor:"#e83e8c", lat:-7.6,  lng:15.0,  municipios:["Uíge","Alto Cauale","Ambuíla","Bembe","Buengas","Bungo","Damba","Mucaba","Negage","Puri","Quimbele","Sanza Pombo","Songo"] },
  "Zaire":        { cor:"#17a2b8", lat:-6.3,  lng:13.5,  municipios:["M'banza Kongo","Cuimba","Nóqui","Soyo","Tomboco","Noqui"] }
};

/* Dados simulados de infraestrutura por província */
const DADOS = {};
Object.keys(PROVINCIAS).forEach((prov, i) => {
  DADOS[prov] = {
    estradas: 120 + ((i*37)%280),
    energia:  30 + ((i*13)%65),
    agua:     25 + ((i*17)%60),
    saude:    40 + ((i*11)%55),
    educacao: 45 + ((i*7)%50),
    municipios: PROVINCIAS[prov].municipios
  };
});

/* =========================================================
   ESTADO
   ========================================================= */
let estado = { provincia:"Todas", municipio:"Todos", sector:"todos" };

/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  popularProvincias();
  popularMunicipios("Todas");
  renderKpis();
  renderRadar();
  renderBarras();
  renderMapa();
  renderTabela();
  initCarrossel();
  bindEventos();
});

/* =========================================================
   POPULAR SELECTS
   ========================================================= */
function popularProvincias() {
  const sel = document.getElementById("selProvincia");
  sel.innerHTML = '<option value="Todas">Todas as províncias</option>';
  Object.keys(PROVINCIAS).sort().forEach(p => {
    const opt = document.createElement("option");
    opt.value = p; opt.textContent = p;
    opt.style.color = PROVINCIAS[p].cor;
    sel.appendChild(opt);
  });
}

function popularMunicipios(prov) {
  const sel = document.getElementById("selMunicipio");
  sel.innerHTML = '<option value="Todos">Todos os municípios</option>';
  let lista = [];
  if (prov === "Todas") {
    Object.values(PROVINCIAS).forEach(p => lista.push(...p.municipios));
  } else {
    lista = PROVINCIAS[prov]?.municipios || [];
  }
  lista.sort().forEach(m => {
    const opt = document.createElement("option");
    opt.value = m; opt.textContent = m;
    sel.appendChild(opt);
  });
}

/* =========================================================
   KPIs
   ========================================================= */
function renderKpis() {
  const grid = document.getElementById("kpiGrid");
  const provs = estado.provincia === "Todas" ? Object.keys(DADOS) : [estado.provincia];
  let estradas=0, energia=0, agua=0, saude=0, educacao=0;
  provs.forEach(p => {
    estradas += DADOS[p].estradas;
    energia  += DADOS[p].energia;
    agua     += DADOS[p].agua;
    saude    += DADOS[p].saude;
    educacao += DADOS[p].educacao;
  });
  const n = provs.length;
  const kpis = [
    { icone:"fa-road", cor:"var(--cor-bengo)", titulo:"Estradas (km)", valor:estradas.toLocaleString("pt-PT"), sub:"Rede monitorizada" },
    { icone:"fa-bolt", cor:"var(--cor-moxico)", titulo:"Energia", valor:(energia/n).toFixed(1)+"%", sub:"Taxa média de eletrificação" },
    { icone:"fa-droplet", cor:"var(--cor-cuando)", titulo:"Água", valor:(agua/n).toFixed(1)+"%", sub:"Cobertura de água potável" },
    { icone:"fa-hospital", cor:"var(--cor-perigo)", titulo:"Saúde", valor:(saude/n).toFixed(1)+"%", sub:"Acesso a unidades sanitárias" },
    { icone:"fa-graduation-cap", cor:"var(--cor-cuanza-sul)", titulo:"Educação", valor:(educacao/n).toFixed(1)+"%", sub:"Cobertura escolar" }
  ];
  grid.innerHTML = kpis.map(k => `
    <div class="card" style="border-left-color:${k.cor}">
      <div class="card-top">
        <h4>${k.titulo}</h4>
        <i class="fa-solid ${k.icone}" style="color:${k.cor}"></i>
      </div>
      <div class="valor">${k.valor}</div>
      <div class="sub">${k.sub}</div>
    </div>`).join("");
}

/* =========================================================
   RADAR CHART
   ========================================================= */
let radarChart, barChart;
function renderRadar() {
  const ctx = document.getElementById("radarChart").getContext("2d");
  const provs = estado.provincia === "Todas"
    ? Object.keys(DADOS).slice(0, 8)
    : [estado.provincia];
  const labels = ["Estradas","Energia","Água","Saúde","Educação"];
  const datasets = provs.map(p => ({
    label: p,
    data: [DADOS[p].estradas/3, DADOS[p].energia, DADOS[p].agua, DADOS[p].saude, DADOS[p].educacao],
    borderColor: PROVINCIAS[p].cor,
    backgroundColor: PROVINCIAS[p].cor + "33",
    pointBackgroundColor: PROVINCIAS[p].cor,
    borderWidth: 2
  }));
  if (radarChart) radarChart.destroy();
  radarChart = new Chart(ctx, {
    type:"radar",
    data:{ labels, datasets },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ position:"bottom", labels:{ boxWidth:12, font:{ size:11 } } } },
      scales:{ r:{ beginAtZero:true, max:100,
        grid:{ color:"rgba(0,0,0,.08)" },
        angleLines:{ color:"rgba(0,0,0,.08)" },
        pointLabels:{ font:{ size:11 } } } }
    }
  });
}

/* =========================================================
   BAR CHART
   ========================================================= */
function renderBarras() {
  const ctx = document.getElementById("barChart").getContext("2d");
  const provs = Object.keys(DADOS);
  const labels = provs;
  const data = provs.map(p => DADOS[p].estradas);
  const cores = provs.map(p => PROVINCIAS[p].cor);
  if (barChart) barChart.destroy();
  barChart = new Chart(ctx, {
    type:"bar",
    data:{ labels,
      datasets:[{ label:"Estradas (km)", data, backgroundColor:cores, borderRadius:6 }] },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ display:false } },
      scales:{ x:{ ticks:{ font:{ size:9 }, maxRotation:60, minRotation:45 } },
        y:{ beginAtZero:true, ticks:{ font:{ size:10 } } } }
    }
  });
}

/* =========================================================
   MAPA LEAFLET
   ========================================================= */
let map;
function renderMapa() {
  if (map) { map.remove(); map = null; }
  map = L.map("map").setView([-11.2, 17.8], 5);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:"© OpenStreetMap", maxZoom:18
  }).addTo(map);
  Object.keys(PROVINCIAS).forEach(p => {
    const info = PROVINCIAS[p];
    const d = DADOS[p];
    const marker = L.circleMarker([info.lat, info.lng], {
      radius: 8 + d.estradas/80,
      fillColor: info.cor, color:"#fff", weight:2, opacity:1, fillOpacity:0.85
    }).addTo(map);
    marker.bindPopup(`
      <div style="font-family:'Times New Roman',serif;min-width:180px">
        <h4 style="margin:0 0 6px;color:${info.cor}">${p}</h4>
        <div><b>Estradas:</b> ${d.estradas} km</div>
        <div><b>Energia:</b> ${d.energia}%</div>
        <div><b>Água:</b> ${d.agua}%</div>
        <div><b>Saúde:</b> ${d.saude}%</div>
        <div><b>Educação:</b> ${d.educacao}%</div>
        <div style="margin-top:6px;font-size:.8rem;color:#666">
          ${info.municipios.length} municípios
        </div>
      </div>`);
  });
}

/* =========================================================
   TABELA JURISDIÇÃO
   ========================================================= */
function renderTabela() {
  const tbody = document.querySelector("#tabelaJurisdicao tbody");
  tbody.innerHTML = "";
  const provs = estado.provincia === "Todas" ? Object.keys(DADOS) : [estado.provincia];
  provs.forEach(p => {
    const d = DADOS[p];
    const munis = estado.municipio === "Todos"
      ? d.municipios
      : d.municipios.filter(m => m === estado.municipio);
    munis.forEach(m => {
      const estadoGeral = d.energia > 60 && d.agua > 60 ? "ok"
        : d.energia > 35 ? "aviso" : "critico";
      const label = estadoGeral === "ok" ? "Bom" : estadoGeral === "aviso" ? "Atenção" : "Crítico";
      tbody.innerHTML += `
        <tr>
          <td><span style="display:inline-block;width:10px;height:10px;border-radius:50%;
              background:${PROVINCIAS[p].cor};margin-right:6px"></span>${p}</td>
          <td>${m}</td>
          <td>${d.estradas} km</td>
          <td>${d.energia}%</td>
          <td>${d.agua}%</td>
          <td><span class="badge ${estadoGeral}">${label}</span></td>
        </tr>`;
    });
  });
  if (!tbody.innerHTML) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:20px;color:#888">
      <i class="fa-solid fa-inbox"></i> Sem resultados para os filtros aplicados.</td></tr>`;
  }
}

/* =========================================================
   CARROSSEL
   ========================================================= */
let carIdx = 0, carTimer;
function initCarrossel() {
  const track = document.getElementById("carouselTrack");
  const slides = track.children.length;
  const dots = document.getElementById("carDots");
  dots.innerHTML = "";
  for (let i = 0; i < slides; i++) {
    const s = document.createElement("span");
    if (i === 0) s.classList.add("active");
    s.addEventListener("click", () => { carIdx = i; atualizarCarrossel(); });
    dots.appendChild(s);
  }
  atualizarCarrossel();
  carTimer = setInterval(() => { carIdx = (carIdx + 1) % slides; atualizarCarrossel(); }, 5000);
  document.getElementById("carPrev").addEventListener("click", () => {
    carIdx = (carIdx - 1 + slides) % slides; atualizarCarrossel();
  });
  document.getElementById("carNext").addEventListener("click", () => {
    carIdx = (carIdx + 1) % slides; atualizarCarrossel();
  });
}
function atualizarCarrossel() {
  const track = document.getElementById("carouselTrack");
  track.style.transform = `translateX(-${carIdx * 100}%)`;
  document.querySelectorAll("#carDots span").forEach((d, i) =>
    d.classList.toggle("active", i === carIdx));
}

/* =========================================================
   EVENTOS
   ========================================================= */
function bindEventos() {
  document.getElementById("selProvincia").addEventListener("change", e => {
    const p = e.target.value;
    popularMunicipios(p);
    estado.provincia = p;
    estado.municipio = "Todos";
  });

  document.getElementById("selMunicipio").addEventListener("change", e => {
    estado.municipio = e.target.value;
  });

  document.getElementById("selSector").addEventListener("change", e => {
    estado.sector = e.target.value;
  });

  document.getElementById("btnAplicar").addEventListener("click", () => {
    renderKpis(); renderRadar(); renderBarras(); renderTabela();
  });

  document.getElementById("btnRadar").addEventListener("click", () => {
    renderRadar(); renderBarras();
  });

  document.getElementById("btnRelatorio").addEventListener("click", () => {
    renderRadar(); renderBarras(); renderTabela();
    document.querySelector(".panel").scrollIntoView({ behavior:"smooth" });
  });

  document.getElementById("btnExport").addEventListener("click", exportar);
  document.getElementById("btnAtualizar").addEventListener("click", () => {
    Object.keys(DADOS).forEach(p => {
      DADOS[p].estradas = Math.round(100 + Math.random()*300);
      DADOS[p].energia  = Math.round(30 + Math.random()*65);
      DADOS[p].agua     = Math.round(25 + Math.random()*60);
      DADOS[p].saude    = Math.round(40 + Math.random()*55);
      DADOS[p].educacao = Math.round(45 + Math.random()*50);
    });
    renderKpis(); renderRadar(); renderBarras(); renderMapa(); renderTabela();
  });
  document.getElementById("btnLimpar").addEventListener("click", () => {
    document.getElementById("selProvincia").value = "Todas";
    popularMunicipios("Todas");
    document.getElementById("selMunicipio").value = "Todos";
    document.getElementById("selSector").value = "todos";
    estado = { provincia:"Todas", municipio:"Todos", sector:"todos" };
    renderKpis(); renderRadar(); renderBarras(); renderTabela();
  });
  document.getElementById("btnLimparTabela").addEventListener("click", () => {
    document.querySelector("#tabelaJurisdicao tbody").innerHTML =
      `<tr><td colspan="6" style="text-align:center;padding:20px;color:#888">
        <i class="fa-solid fa-eraser"></i> Tabela limpa.</td></tr>`;
  });
  document.getElementById("btnCentrar").addEventListener("click", () => {
    map.setView([-11.2, 17.8], 5);
  });
  document.getElementById("btnTema").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const icone = document.querySelector("#btnTema i");
    icone.className = document.body.classList.contains("dark-mode")
      ? "fa-solid fa-sun" : "fa-solid fa-moon";
    // Atualizar cores dos gráficos
    setTimeout(() => { renderRadar(); renderBarras(); }, 100);
  });
}

/* =========================================================
   EXPORTAR RELATÓRIO
   ========================================================= */
function exportar() {
  const provs = estado.provincia === "Todas" ? Object.keys(DADOS) : [estado.provincia];
  const dados = provs.map(p => ({
    provincia: p,
    municipios: DADOS[p].municipios,
    estradas_km: DADOS[p].estradas,
    energia_pct: DADOS[p].energia,
    agua_pct: DADOS[p].agua,
    saude_pct: DADOS[p].saude,
    educacao_pct: DADOS[p].educacao
  }));
  const blob = new Blob([JSON.stringify(dados, null, 2)], { type:"application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `relatorio_kimbara_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
