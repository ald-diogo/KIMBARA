// ============================================================
// KIMBARA EARLY WARNING INTELLIGENCE ENGINE — NÚCLEO INTERNO
// ============================================================

// 21 Províncias de Angola (Lei 14/24, vigente desde 1 Jan 2025)
const PROVINCIAS = [
  { nome: "Bengo", capital: "Caxito", municipios: ["Ambriz","Bula Atumba","Dande","Dembos","Nambuangongo","Pango Aluquém"] },
  { nome: "Benguela", capital: "Benguela", municipios: ["Baía Farta","Balombo","Benguela","Bocoio","Caimbambo","Catumbela","Chongoroi","Cubal","Ganda","Lobito"] },
  { nome: "Bié", capital: "Kuito", municipios: ["Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Kuito","Nharea"] },
  { nome: "Cabinda", capital: "Cabinda", municipios: ["Belize","Buco-Zau","Cabinda","Cacongo"] },
  { nome: "Cuando", capital: "Mavinga", municipios: ["Calai","Cuangar","Cuchi","Cuito Cuanavale","Dirico","Longa","Mavinga","Menongue","Nancova","Rivungo"] },
  { nome: "Cuanza Norte", capital: "Ndalatando", municipios: ["Ambaca","Banga","Bolongongo","Cambambe","Cazengo","Golungo Alto","Lucala","Ngomguembo","Quiculungo","Samba Cajú"] },
  { nome: "Cuanza Sul", capital: "Sumbe", municipios: ["Amboim","Cassongue","Conda","Ebo","Libolo","Mussende","Porto Amboim","Quibala","Quilenda","Sumbe","Seles","Waku-Kungo"] },
  { nome: "Cunene", capital: "Onjiva", municipios: ["Cuanhama","Cahama","Curoca","Cuvelai","Namacunde","Ombadja"] },
  { nome: "Huambo", capital: "Huambo", municipios: ["Bailundo","Caála","Cachiungo","Ekunha","Huambo","Londuimbale","Longonjo","Mungo","Tchicala-Tcholohanga","Chinjenge","Ucuma"] },
  { nome: "Huíla", capital: "Lubango", municipios: ["Caconda","Cacula","Caluquembe","Chiange","Chibia","Chicomba","Chipindo","Cuvango","Humpata","Jamba","Kuvango","Lubango","Matala","Quilengues","Quipungo"] },
  { nome: "Icolo e Bengo", capital: "Catete", municipios: ["Catete","Cacuaco","Icolo e Bengo","Quiçama"] },
  { nome: "Luanda", capital: "Luanda", municipios: ["Belas","Cacuaco","Cazenga","Kilamba Kiaxi","Luanda","Talatona","Viana"] },
  { nome: "Lunda Norte", capital: "Dundo", municipios: ["Cambulo","Capenda Camulemba","Caungula","Chitato","Cuango","Cuilo","Lóvua","Lubalo","Lucapa","Xá-Muteba"] },
  { nome: "Lunda Sul", capital: "Saurimo", municipios: ["Cacolo","Dala","Muconda","Saurimo"] },
  { nome: "Malanje", capital: "Malanje", municipios: ["Cacuso","Calandula","Cambundi-Catembo","Cangandala","Cahombo","Cunda-Dia-Base","Kiwamba","Nzoji","Luquembo","Malanje","Marimba","Massango","Caculama-Mutari","Quela","Quirima"] },
  { nome: "Moxico", capital: "Luena", municipios: ["Alto Zambeze","Bundas","Camanongue","Cameia","Léua","Luau","Lucano","Luchazes","Moxico"] },
  { nome: "Moxico Leste", capital: "Cazombo", municipios: ["Alto Zambeze","Bundas","Camanongue","Cameia","Léua","Luau","Lucano","Luchazes","Moxico Leste"] },
  { nome: "Namibe", capital: "Moçâmedes", municipios: ["Bibala","Camulo","Namibe","Tômbua","Virei"] },
  { nome: "Uíge", capital: "Uíge", municipios: ["Alto Cauale","Ambuila","Bembe","Buengas","Bungo","Damba","Mucaba","Macocola","Maquela do Zombo","Negage","Puri","Quimbele","Quitexe","Sanza Pombo","Songo","Uíge"] },
  { nome: "Zaire", capital: "M'Banza Congo", municipios: ["Cuimba","M'Banza Congo","Noqui","N'Zeto","Soyo","Tomboco"] }
];

const CAPITAL_COORDS = {
  "Bengo": { lat: -8.58, lng: 13.66 },
  "Benguela": { lat: -12.58, lng: 13.41 },
  "Bié": { lat: -12.39, lng: 16.94 },
  "Cabinda": { lat: -5.55, lng: 12.20 },
  "Cuando": { lat: -15.79, lng: 19.78 },
  "Cuanza Norte": { lat: -9.30, lng: 14.91 },
  "Cuanza Sul": { lat: -11.20, lng: 13.84 },
  "Cunene": { lat: -16.10, lng: 15.73 },
  "Huambo": { lat: -12.78, lng: 15.74 },
  "Huíla": { lat: -14.92, lng: 13.49 },
  "Icolo e Bengo": { lat: -9.10, lng: 13.70 },
  "Luanda": { lat: -8.84, lng: 13.23 },
  "Lunda Norte": { lat: -7.38, lng: 20.83 },
  "Lunda Sul": { lat: -9.66, lng: 20.39 },
  "Malanje": { lat: -9.54, lng: 16.34 },
  "Moxico": { lat: -11.78, lng: 19.91 },
  "Moxico Leste": { lat: -11.90, lng: 22.00 },
  "Namibe": { lat: -15.19, lng: 12.15 },
  "Uíge": { lat: -7.61, lng: 15.06 },
  "Zaire": { lat: -6.27, lng: 14.24 }
};

let map;
let markers = [];
let heatmapLayer = null;
let infoWindow;
let allAlerts = [];
let filteredAlerts = [];
let currentCategory = "all";
let geocoder;
let searchBox;

// ============================================================
// MOTOR DE INTELIGÊNCIA — FUNÇÕES INTERNAS
// ============================================================

function buildMonitoringPoints() {
  const points = [];
  const now = new Date();
  const estados = ["Previsto", "Confirmado", "Por verificar", "Descartado"];
  const categorias = ["Meteorológico", "Hidrológico", "Geológico", "Sanitário", "Antrópico"];

  PROVINCIAS.forEach((prov, idx) => {
    const capCoord = CAPITAL_COORDS[prov.nome] || { lat: -12, lng: 17 };
    const numPoints = Math.min(prov.municipios.length, 2);
    for (let i = 0; i < numPoints; i++) {
      const muni = prov.municipios[i];
      const lat = capCoord.lat + (i * 0.35) - 0.15;
      const lng = capCoord.lng + (i * 0.45) - 0.20;

      const riskScore = Math.round(30 + (prov.municipios.length * 2) + (idx % 5) * 8 + (i * 12));
      const confidenceScore = Math.round(55 + (idx % 4) * 10 + (i * 5));
      const freshness = Math.round(70 + (idx % 3) * 10);

      let severity = "low";
      if (riskScore >= 75) severity = "high";
      else if (riskScore >= 50) severity = "medium";

      const estado = estados[(idx + i) % estados.length];
      const categoria = categorias[(idx + i) % categorias.length];

      points.push({
        id: `${prov.nome}-${muni}-${i}`,
        provincia: prov.nome,
        municipio: muni,
        lat: lat,
        lng: lng,
        riskScore: Math.min(100, riskScore),
        confidenceScore: Math.min(100, confidenceScore),
        freshness: Math.min(100, freshness),
        severity: severity,
        estado: estado,
        categoria: categoria,
        timestamp: new Date(now.getTime() - (idx * 3600000 * 3 + i * 1800000)),
        descricao: `Ponto de monitorização em ${muni}, ${prov.nome}. Estado: ${estado}.`
      });
    }
  });

  return points;
}

function updateStats() {
  const total = filteredAlerts.length;
  const high = filteredAlerts.filter(a => a.severity === "high").length;
  const medium = filteredAlerts.filter(a => a.severity === "medium").length;
  const low = filteredAlerts.filter(a => a.severity === "low").length;

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statHigh").textContent = high;
  document.getElementById("statMedium").textContent = medium;
  document.getElementById("statLow").textContent = low;
  document.getElementById("statTotalSub").textContent =
    total > 0 ? `${filteredAlerts.filter(a => a.estado === "Confirmado").length} confirmados` : "Sem dados";

  document.getElementById("pointCount").textContent = total;
  document.getElementById("lastUpdate").textContent = new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });

  const avgConf = total > 0
    ? Math.round(filteredAlerts.reduce((s, a) => s + a.confidenceScore, 0) / total)
    : 0;
  document.getElementById("avgConfidence").textContent = total > 0 ? avgConf + "%" : "—";
}

function renderAlerts() {
  const container = document.getElementById("alertList");
  if (filteredAlerts.length === 0) {
    container.innerHTML = '<div class="text-muted" style="font-size:0.75rem;">Nenhum alerta para os filtros selecionados.</div>';
    return;
  }

  const sorted = [...filteredAlerts].sort((a, b) => b.riskScore - a.riskScore);

  container.innerHTML = sorted.slice(0, 8).map(a => {
    const sevClass = a.severity === "high" ? "severity-high" : a.severity === "medium" ? "severity-medium" : "severity-low";
    const statusClass = a.estado === "Confirmado" ? "status-confirmado" :
                        a.estado === "Previsto" ? "status-previsto" :
                        a.estado === "Por verificar" ? "status-por-verificar" : "status-descartado";
    return `
      <div class="alert-item ${sevClass}">
        <div class="alert-title">${a.municipio} · ${a.provincia}</div>
        <div class="alert-meta mb-1">
          <span class="status-badge ${statusClass}">${a.estado}</span>
          <span class="ms-2">${a.categoria}</span>
          <span class="ms-2">Risco ${a.riskScore}%</span>
        </div>
        <div style="font-size:0.68rem; color:var(--text-muted);">${a.descricao}</div>
      </div>
    `;
  }).join("");
}

function renderVulnerability() {
  const container = document.getElementById("vulnerabilityList");
  const byProv = {};
  filteredAlerts.forEach(a => {
    if (!byProv[a.provincia]) byProv[a.provincia] = { total: 0, riskSum: 0, high: 0 };
    byProv[a.provincia].total++;
    byProv[a.provincia].riskSum += a.riskScore;
    if (a.severity === "high") byProv[a.provincia].high++;
  });

  const entries = Object.entries(byProv).map(([nome, d]) => ({
    nome,
    avgRisk: Math.round(d.riskSum / d.total),
    total: d.total,
    high: d.high
  })).sort((a, b) => b.avgRisk - a.avgRisk);

  if (entries.length === 0) {
    container.innerHTML = '<div class="text-muted" style="font-size:0.75rem;">Sem dados para o filtro atual.</div>';
    return;
  }

  container.innerHTML = entries.slice(0, 6).map(e => {
    const color = e.avgRisk >= 70 ? "var(--danger)" : e.avgRisk >= 45 ? "var(--warn)" : "var(--ok)";
    return `
      <div class="mb-2">
        <div class="d-flex justify-content-between" style="font-size:0.75rem;">
          <span>${e.nome}</span>
          <span style="color:${color};">${e.avgRisk}%</span>
        </div>
        <div class="vulnerability-bar">
          <div class="fill" style="width:${e.avgRisk}%; background:${color};"></div>
        </div>
        <div style="font-size:0.62rem; color:var(--text-muted); margin-top:0.15rem;">
          ${e.total} ponto(s) · ${e.high} de risco elevado
        </div>
      </div>
    `;
  }).join("");
}

function renderHistory() {
  const container = document.getElementById("historyList");
  if (filteredAlerts.length === 0) {
    container.innerHTML = '<div class="text-muted" style="font-size:0.75rem;">Nenhum registo ainda.</div>';
    return;
  }

  const sorted = [...filteredAlerts].sort((a, b) => b.timestamp - a.timestamp).slice(0, 6);
  container.innerHTML = sorted.map(a => {
    const d = a.timestamp;
    const dateStr = `${d.getDate().toString().padStart(2,"0")}/${(d.getMonth()+1).toString().padStart(2,"0")} ${d.getHours().toString().padStart(2,"0")}:${d.getMinutes().toString().padStart(2,"0")}`;
    const statusClass = a.estado === "Confirmado" ? "status-confirmado" :
                        a.estado === "Previsto" ? "status-previsto" :
                        a.estado === "Por verificar" ? "status-por-verificar" : "status-descartado";
    return `
      <div class="history-item">
        <div>
          <div style="font-size:0.75rem;">${a.municipio}</div>
          <div style="font-size:0.62rem; color:var(--text-muted);">${a.provincia} · ${dateStr}</div>
        </div>
        <span class="status-badge ${statusClass}">${a.estado}</span>
      </div>
    `;
  }).join("");
}

// ============================================================
// FILTRAGEM
// ============================================================

function applyFilters() {
  const prov = document.getElementById("filterProvince").value;
  const muni = document.getElementById("filterMunicipality").value;
  const cat = currentCategory;

  filteredAlerts = allAlerts.filter(a => {
    if (prov && a.provincia !== prov) return false;
    if (muni && a.municipio !== muni) return false;
    if (cat !== "all" && a.categoria !== cat) return false;
    return true;
  });

  updateStats();
  renderAlerts();
  renderVulnerability();
  renderHistory();
  updateMapMarkers();
  updateHeatmap();

  document.getElementById("headerProvince").textContent = prov || "Angola";
}

// ============================================================
// MAPA — GOOGLE MAPS JAVASCRIPT API
// ============================================================

function initMap() {
  geocoder = new google.maps.Geocoder();
  infoWindow = new google.maps.InfoWindow();

  const angolaCenter = { lat: -12.5, lng: 17.5 };

  map = new google.maps.Map(document.getElementById("map"), {
    center: angolaCenter,
    zoom: 6,
    mapTypeId: "roadmap",
    styles: [
      { elementType: "geometry", stylers: [{ color: "#0d1525" }] },
      { elementType: "labels.text.fill", stylers: [{ color: "#8b9bb4" }] },
      { elementType: "labels.text.stroke", stylers: [{ color: "#0a0f1a" }] },
      { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#1a2a44" }] },
      { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ color: "#00e5c3", weight: 1.5 }] },
      { featureType: "road", elementType: "geometry", stylers: [{ color: "#1a2a44" }] },
      { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#8b9bb4" }] },
      { featureType: "water", elementType: "geometry", stylers: [{ color: "#0a1628" }] },
      { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] }
    ]
  });

  const input = document.getElementById("searchInput");
  const angolaBounds = new google.maps.LatLngBounds(
    new google.maps.LatLng(-18.5, 11.5),
    new google.maps.LatLng(-4.0, 24.5)
  );
  searchBox = new google.maps.places.SearchBox(input, { bounds: angolaBounds });

  searchBox.addListener("places_changed", () => {
    const places = searchBox.getPlaces();
    if (!places || places.length === 0) return;
    const bounds = new google.maps.LatLngBounds();
    places.forEach(place => {
      if (!place.geometry || !place.geometry.location) return;
      if (place.geometry.viewport) bounds.union(place.geometry.viewport);
      else bounds.extend(place.geometry.location);
    });
    map.fitBounds(bounds);
  });

  allAlerts = buildMonitoringPoints();
  filteredAlerts = [...allAlerts];

  populateProvinceFilter();
  populateBotFilters();

  updateStats();
  renderAlerts();
  renderVulnerability();
  renderHistory();
  updateMapMarkers();
  updateHeatmap();

  document.getElementById("filterProvince").addEventListener("change", onProvinceChange);
  document.getElementById("filterMunicipality").addEventListener("change", applyFilters);
  document.getElementById("btnResetFilters").addEventListener("click", resetFilters);

  document.querySelectorAll("#categoryChips .category-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#categoryChips .category-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      currentCategory = chip.dataset.cat;
      applyFilters();
    });
  });

  document.getElementById("btnAddPoint").addEventListener("click", () => {
    const prov = document.getElementById("filterProvince").value || "Luanda";
    const muni = document.getElementById("filterMunicipality").value || "Luanda";
    const coord = CAPITAL_COORDS[prov] || { lat: -8.84, lng: 13.23 };

    const newPoint = {
      id: `user-${Date.now()}`,
      provincia: prov,
      municipio: muni,
      lat: coord.lat + (Math.random() - 0.5) * 0.8,
      lng: coord.lng + (Math.random() - 0.5) * 0.8,
      riskScore: Math.round(40 + Math.random() * 50),
      confidenceScore: Math.round(50 + Math.random() * 40),
      freshness: Math.round(60 + Math.random() * 35),
      severity: "medium",
      estado: "Por verificar",
      categoria: "Antrópico",
      timestamp: new Date(),
      descricao: `Ponto registado manualmente em ${muni}, ${prov}.`
    };
    newPoint.severity = newPoint.riskScore >= 75 ? "high" : newPoint.riskScore >= 50 ? "medium" : "low";
    allAlerts.push(newPoint);
    applyFilters();
  });
}

function populateProvinceFilter() {
  const sel = document.getElementById("filterProvince");
  PROVINCIAS.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.nome;
    opt.textContent = p.nome;
    sel.appendChild(opt);
  });
}

function onProvinceChange() {
  const prov = document.getElementById("filterProvince").value;
  const muniSel = document.getElementById("filterMunicipality");
  muniSel.innerHTML = '<option value="">Todos os Municípios</option>';

  if (prov) {
    const provObj = PROVINCIAS.find(p => p.nome === prov);
    if (provObj) {
      provObj.municipios.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        muniSel.appendChild(opt);
      });
      const coord = CAPITAL_COORDS[prov];
      if (coord && map) {
        map.setCenter(coord);
        map.setZoom(9);
      }
    }
  } else if (map) {
    map.setCenter({ lat: -12.5, lng: 17.5 });
    map.setZoom(6);
  }
  applyFilters();
}

function resetFilters() {
  document.getElementById("filterProvince").value = "";
  document.getElementById("filterMunicipality").innerHTML = '<option value="">Todos os Municípios</option>';
  document.querySelectorAll("#categoryChips .category-chip").forEach(c => c.classList.remove("active"));
  document.querySelector('#categoryChips .category-chip[data-cat="all"]').classList.add("active");
  currentCategory = "all";
  if (map) {
    map.setCenter({ lat: -12.5, lng: 17.5 });
    map.setZoom(6);
  }
  applyFilters();
}

function updateMapMarkers() {
  markers.forEach(m => m.setMap(null));
  markers = [];

  filteredAlerts.forEach(a => {
    const color = a.severity === "high" ? "#ff4d6d" : a.severity === "medium" ? "#ffb347" : "#2ecc71";
    const icon = {
      path: google.maps.SymbolPath.CIRCLE,
      scale: a.severity === "high" ? 10 : 8,
      fillColor: color,
      fillOpacity: 0.85,
      strokeColor: "#fff",
      strokeWeight: 1.5
    };

    const marker = new google.maps.Marker({
      position: { lat: a.lat, lng: a.lng },
      map: map,
      icon: icon,
      title: `${a.municipio} · ${a.provincia}`,
      zIndex: a.severity === "high" ? 100 : 50
    });

    const statusClass = a.estado === "Confirmado" ? "status-confirmado" :
                        a.estado === "Previsto" ? "status-previsto" :
                        a.estado === "Por verificar" ? "status-por-verificar" : "status-descartado";

    const content = `
      <div style="font-family:'Times New Roman',Times,serif; color:#e8f0fe; background:#0a0f1a; padding:0.75rem; border-radius:8px; min-width:220px;">
        <h4 style="margin:0 0 0.35rem; font-size:0.95rem; color:#00e5c3;">${a.municipio}</h4>
        <div style="font-size:0.75rem; color:#8b9bb4; margin-bottom:0.5rem;">${a.provincia}</div>
        <div style="font-size:0.78rem; margin-bottom:0.25rem;">
          <span class="status-badge ${statusClass}">${a.estado}</span>
          <span style="margin-left:0.5rem; color:#8b9bb4;">${a.categoria}</span>
        </div>
        <div style="font-size:0.78rem; margin-bottom:0.25rem;">
          <span>Risco: <strong style="color:${color};">${a.riskScore}%</strong></span>
          <span style="margin-left:0.75rem;">Confiança: <strong>${a.confidenceScore}%</strong></span>
        </div>
        <div style="font-size:0.7rem; color:#8b9bb4; margin-top:0.35rem;">${a.descricao}</div>
      </div>
    `;

    marker.addListener("click", () => {
      infoWindow.setContent(content);
      infoWindow.open(map, marker);
    });

    markers.push(marker);
  });
}

function updateHeatmap() {
  if (heatmapLayer) {
    heatmapLayer.setMap(null);
    heatmapLayer = null;
  }
  if (filteredAlerts.length === 0) return;
  try {
    const heatData = filteredAlerts.map(a => ({
      location: new google.maps.LatLng(a.lat, a.lng),
      weight: a.riskScore / 100
    }));
    heatmapLayer = new google.maps.visualization.HeatmapLayer({
      data: heatData,
      map: map,
      radius: 28,
      opacity: 0.55,
      gradient: [
        "rgba(0, 229, 195, 0)",
        "rgba(0, 229, 195, 0.4)",
        "rgba(77, 166, 255, 0.6)",
        "rgba(255, 179, 71, 0.7)",
        "rgba(255, 77, 109, 0.9)"
      ]
    });
  } catch (e) {
    console.warn("Heatmap indisponível:", e.message);
  }
}

// ============================================================
// CHATBOT — CALCULADORA DE RISCO
// ============================================================

function populateBotFilters() {
  const provSel = document.getElementById("botProvince");
  PROVINCIAS.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.nome;
    opt.textContent = p.nome;
    provSel.appendChild(opt);
  });
  provSel.addEventListener("change", () => {
    const prov = provSel.value;
    const muniSel = document.getElementById("botMunicipality");
    muniSel.innerHTML = "";
    const provObj = PROVINCIAS.find(p => p.nome === prov);
    if (provObj) {
      provObj.municipios.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        muniSel.appendChild(opt);
      });
    }
  });
  // Disparar primeiro carregamento
  provSel.dispatchEvent(new Event("change"));
}

function initBot() {
  const panel = document.getElementById("kimbaraPanel");
  const btn = document.getElementById("kimbaraAssistant");
  const close = document.getElementById("botClose");

  btn.addEventListener("click", () => panel.classList.toggle("open"));
  close.addEventListener("click", () => panel.classList.remove("open"));

  // Sliders
  const sliders = [
    { id: "rangeC", val: "valC" },
    { id: "rangeE", val: "valE" },
    { id: "rangeV", val: "valV" },
    { id: "rangeH", val: "valH" }
  ];
  sliders.forEach(s => {
    const el = document.getElementById(s.id);
    const val = document.getElementById(s.val);
    el.addEventListener("input", () => { val.textContent = el.value; });
  });

  document.getElementById("botCalculate").addEventListener("click", () => {
    const prov = document.getElementById("botProvince").value;
    const muni = document.getElementById("botMunicipality").value;
    const cat = document.getElementById("botCategory").value;
    const C = parseInt(document.getElementById("rangeC").value, 10);
    const E = parseInt(document.getElementById("rangeE").value, 10);
    const V = parseInt(document.getElementById("rangeV").value, 10);
    const H = parseInt(document.getElementById("rangeH").value, 10);

    // Fórmula interna: R = 0,30C + 0,25E + 0,25V + 0,20H
    const risk = Math.round(0.30 * C + 0.25 * E + 0.25 * V + 0.20 * H);
    const confidence = Math.round((C + E + V + H) / 4);

    let severity = "Baixo";
    let color = "var(--ok)";
    if (risk >= 75) { severity = "Elevado"; color = "var(--danger)"; }
    else if (risk >= 50) { severity = "Moderado"; color = "var(--warn)"; }

    const result = document.getElementById("botResult");
    result.style.display = "block";
    result.innerHTML = `
      <div class="score-row">
        <span style="color:var(--text-muted);">Território</span>
        <span>${muni}, ${prov}</span>
      </div>
      <div class="score-row">
        <span style="color:var(--text-muted);">Categoria</span>
        <span>${cat}</span>
      </div>
      <hr style="border-color:rgba(255,255,255,0.08); margin:0.4rem 0;">
      <div class="score-row">
        <span style="color:var(--text-muted);">Risk Score</span>
        <span class="score-big" style="color:${color};">${risk}%</span>
      </div>
      <div class="score-row">
        <span style="color:var(--text-muted);">Confiança</span>
        <span style="color:var(--accent);">${confidence}%</span>
      </div>
      <div class="score-row">
        <span style="color:var(--text-muted);">Classificação</span>
        <span class="status-badge" style="background:${color}22; color:${color};">${severity}</span>
      </div>
      <div style="font-size:0.68rem; color:var(--text-muted); margin-top:0.5rem; line-height:1.4;">
        Avaliação preventiva gerada internamente pelo motor KIMBARA. Os valores apresentados são indicativos e devem ser validados com dados de campo.
      </div>
    `;
  });
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================

window.initMap = initMap;

// Fallback se o Google Maps não carregar
setTimeout(() => {
  if (!map) {
    document.getElementById("map").innerHTML = `
      <div style="display:flex; align-items:center; justify-content:center; height:100%; min-height:480px; color:#8b9bb4; font-family:'Times New Roman',Times,serif; text-align:center; padding:2rem;">
        <div>
          <i class="bi bi-map" style="font-size:2.5rem; color:#00e5c3; display:block; margin-bottom:0.75rem;"></i>
          <div style="font-size:0.9rem; margin-bottom:0.5rem;">Mapa indisponível</div>
          <div style="font-size:0.75rem;">Verifique a chave da Google Maps JavaScript API e a ligação à Internet.</div>
        </div>
      </div>
    `;
    if (allAlerts.length === 0) {
      allAlerts = buildMonitoringPoints();
      filteredAlerts = [...allAlerts];
      populateProvinceFilter();
      populateBotFilters();
      updateStats();
      renderAlerts();
      renderVulnerability();
      renderHistory();
    }
  }
}, 4000);

// Inicializar chatbot após DOM pronto
document.addEventListener("DOMContentLoaded", initBot);
