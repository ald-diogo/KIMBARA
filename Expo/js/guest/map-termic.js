"use strict";

/* =========================================================
   KIMBARA GEOINTELLIGENCE
   - 6 dimensões · Filtros · Pesquisa · GPS · Google Maps
   - 4 modos: pontos, heatmap, coroplético e combinado
   - Fonte: Times New Roman
========================================================= */

const GEOJSON_PROVINCIAS_URL =
  "https://raw.githubusercontent.com/sam190890/AGL-_DPA2025_SM/main/Angola_Provincias_v2.geojson";

const LAYER_META = {
  educacao:      { label: "Educação",      color: "#22c55e", icon: "fa-graduation-cap", page: "../../admin/services/education.html" },
  saude:         { label: "Saúde",         color: "#ef4444", icon: "fa-hospital",       page: "../../admin/services/health.html" },
  infraestrutura:{ label: "Infraestrutura",color: "#f59e0b", icon: "fa-road",           page: "../../admin/services/infrastructure.html" },
  tecnologia:    { label: "Tecnologia",    color: "#a78bfa", icon: "fa-microchip",      page: "../../admin/services/technology.html" },
  seguranca:     { label: "Segurança",     color: "#06b6d4", icon: "fa-shield-halved",  page: "../../admin/services/security.html" },
  agricultura:   { label: "Agricultura",   color: "#84cc16", icon: "fa-seedling",       page: "../../admin/services/agriculture.html" }
};

const LAYER_NAMES = Object.keys(LAYER_META);

const PROVINCIAS = [
  { id: "cabinda", nome: "Cabinda", capital: "Cabinda", lat: -5.55, lng: 12.20, municipios: ["Cabinda","Belize","Buco-Zau","Cacongo"] },
  { id: "zaire", nome: "Zaire", capital: "M'banza-Kongo", lat: -6.27, lng: 14.24, municipios: ["M'banza-Kongo","Soyo","Nzeto","Cuimba","Nóqui","Tomboco"] },
  { id: "uige", nome: "Uíge", capital: "Uíge", lat: -7.61, lng: 15.06, municipios: ["Uíge","Negage","Damba","Mucaba","Bungo","Puri","Quimbele","Sanza Pombo"] },
  { id: "bengo", nome: "Bengo", capital: "Caxito", lat: -8.58, lng: 13.66, municipios: ["Caxito","Ambriz","Dande","Nambuangongo","Pango Aluquém"] },
  { id: "luanda", nome: "Luanda", capital: "Luanda", lat: -8.84, lng: 13.23, municipios: ["Luanda","Cacuaco","Viana","Belas","Cazenga","Kilamba Kiaxi","Talatona","Ingombota"] },
  { id: "icolo", nome: "Icolo e Bengo", capital: "Catete", lat: -9.13, lng: 13.69, municipios: ["Catete","Cabo Ledo","Calumbo","Quissama","Cabiri","Bom Jesus","Sequele"] },
  { id: "cuanza-norte", nome: "Cuanza Norte", capital: "N'dalatando", lat: -9.30, lng: 14.91, municipios: ["N'dalatando","Ambaca","Banga","Bolongongo","Cambambe","Cazengo","Golungo Alto","Gonguembo","Lucala","Quiculungo","Samba Caju"] },
  { id: "cuanza-sul", nome: "Cuanza Sul", capital: "Sumbe", lat: -11.20, lng: 13.85, municipios: ["Sumbe","Porto Amboim","Amboim","Cassongue","Cela","Conda","Ebo","Libolo","Mussende","Quibala","Quilenda","Seles"] },
  { id: "malanje", nome: "Malanje", capital: "Malanje", lat: -9.54, lng: 16.34, municipios: ["Malanje","Cacuso","Calandula","Cambundi-Catembo","Cangandala","Caombo","Cuaba Nzoji","Cunda-Dia-Baze","Kiwaba Nzoji","Luquembo","Marimba","Massango","Mucari","Quela","Quirima"] },
  { id: "lunda-norte", nome: "Lunda Norte", capital: "Dundo", lat: -7.38, lng: 20.82, municipios: ["Dundo","Cambulo","Capenda-Camulemba","Caungula","Chitato","Cuango","Cuilo","Lóvua","Lubalo","Lucapa","Xá-Muteba"] },
  { id: "lunda-sul", nome: "Lunda Sul", capital: "Saurimo", lat: -9.66, lng: 20.39, municipios: ["Saurimo","Cacolo","Dala","Muconda"] },
  { id: "moxico", nome: "Moxico", capital: "Luena", lat: -11.78, lng: 19.92, municipios: ["Luena","Alto Zambeze","Bundas","Camanongue","Léua","Luau","Luchazes","Lumeje"] },
  { id: "moxico-leste", nome: "Moxico Leste", capital: "Cazombo", lat: -11.90, lng: 22.90, municipios: ["Cazombo","Cameia","Lumbala N'guimbo","Nana Candundo"] },
  { id: "benguela", nome: "Benguela", capital: "Benguela", lat: -12.58, lng: 13.40, municipios: ["Benguela","Lobito","Baía Farta","Balombo","Bocoio","Caimbambo","Catumbela","Chongorói","Cubal","Ganda"] },
  { id: "huambo", nome: "Huambo", capital: "Huambo", lat: -12.78, lng: 15.74, municipios: ["Huambo","Bailundo","Caála","Catchiungo","Ekunha","Londuimbali","Longonjo","Mungo","Tchicala-Tcholoanga","Tchindjenje","Ucuma"] },
  { id: "bie", nome: "Bié", capital: "Cuíto", lat: -12.38, lng: 16.94, municipios: ["Cuíto","Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Nharea"] },
  { id: "huila", nome: "Huíla", capital: "Lubango", lat: -14.92, lng: 13.49, municipios: ["Lubango","Cacula","Caluquembe","Chiange","Chibia","Chicomba","Chipindo","Cuvango","Humpata","Jamba","Kuvango","Matala","Quilengues","Quipungo"] },
  { id: "namibe", nome: "Namibe", capital: "Moçâmedes", lat: -15.20, lng: 12.15, municipios: ["Moçâmedes","Bibala","Camucuio","Tômbua","Virei"] },
  { id: "cunene", nome: "Cunene", capital: "Ondjiva", lat: -17.07, lng: 15.73, municipios: ["Ondjiva","Cahama","Cuanhama","Curoca","Cuvelai","Namacunde"] },
  { id: "cubango", nome: "Cubango", capital: "Menongue", lat: -14.66, lng: 17.69, municipios: ["Menongue","Cuchi","Cuito Cuanavale","Dirico","Nancova"] },
  { id: "cuando", nome: "Cuando", capital: "Mavinga", lat: -15.80, lng: 20.35, municipios: ["Mavinga","Rivungo","Calai"] }
];

let ALL_POINTS = [];
let activeLayers = new Set(LAYER_NAMES);
let currentProv = "", currentMuni = "", viewMode = "combined";
let map, baseLayers = {}, currentBase = null, heatLayer = null, provinceLayer = null, markerLayers = {};
let userMarker = null, geojsonData = null, toastTimer = null;

function init() {
  map = L.map("map", {
    center: [-12.5, 17.5],
    zoom: 5,
    minZoom: 4,
    maxZoom: 18,
    zoomControl: true,
    preferCanvas: true
  });

  baseLayers = {
    dark: L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd", maxZoom: 20,
      attribution: '&copy; OpenStreetMap &copy; CARTO'
    }),
    streets: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; OpenStreetMap contributors'
    }),
    topo: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      maxZoom: 17, attribution: 'Map data: &copy; OpenStreetMap, SRTM | Style: &copy; OpenTopoMap'
    }),
    satellite: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 19, attribution: 'Tiles &copy; Esri'
    })
  };

  setBaseLayer("dark");
  LAYER_NAMES.forEach(k => markerLayers[k] = L.layerGroup().addTo(map));

  fillProvinceSelect();
  renderLayers();
  bindEvents();
  loadProvinceBoundaries();
  updateInterface();
  showToast("KIMBARA GEOINTELLIGENCE iniciado.");
}

function bindEvents() {
  document.getElementById("provSelect").addEventListener("change", onProvChange);
  document.getElementById("muniSelect").addEventListener("change", onMuniChange);
  document.getElementById("dataFile").addEventListener("change", importDataFile);
}

function fillProvinceSelect() {
  const s = document.getElementById("provSelect");
  PROVINCIAS.forEach(p => {
    const o = document.createElement("option");
    o.value = p.id;
    o.textContent = p.nome + " — " + p.capital;
    s.appendChild(o);
  });
}

function renderLayers() {
  const host = document.getElementById("layers");
  host.innerHTML = "";
  LAYER_NAMES.forEach(k => {
    const m = LAYER_META[k];
    const row = document.createElement("div");
    row.className = "layer active";
    row.id = "layer-" + k;
    row.innerHTML = `
      <div class="layer-left">
        <div class="layer-icon" style="background:\( {m.color}22;color: \){m.color}">
          <i class="fa-solid ${m.icon}"></i>
        </div>
        <div>
          <div class="layer-name">${m.label}</div>
          <div class="layer-count" id="cnt-${k}">0 registos</div>
        </div>
      </div>
      <input class="form-check-input" type="checkbox" id="chk-${k}" checked aria-label="Activar ${m.label}">
    `;
    row.addEventListener("click", e => { if (e.target.tagName !== "INPUT") toggleLayer(k); });
    row.querySelector("input").addEventListener("change", e => toggleLayer(k, e.target.checked));
    host.appendChild(row);
  });
}

function setBaseLayer(key) {
  if (currentBase) map.removeLayer(currentBase);
  currentBase = baseLayers[key] || baseLayers.dark;
  currentBase.addTo(map);
  const selector = document.getElementById("baseMode");
  if (selector && selector.value !== key) selector.value = key;
}

function loadProvinceBoundaries() {
  fetch(GEOJSON_PROVINCIAS_URL)
    .then(r => { if (!r.ok) throw new Error("Não foi possível obter o GeoJSON"); return r.json(); })
    .then(data => {
      geojsonData = data;
      provinceLayer = L.geoJSON(data, {
        style: feature => provinceStyle(feature),
        onEachFeature: (feature, layer) => bindProvinceFeature(feature, layer)
      }).addTo(map);
      try { map.fitBounds(provinceLayer.getBounds(), { padding: [25, 25] }); } catch (e) {}
      showToast("Limites provinciais carregados.");
    })
    .catch(err => {
      console.warn(err);
      showToast("Limites GeoJSON indisponíveis. Verifica a ligação.");
    });
}

function getFeatureName(f) {
  const p = f?.properties || {};
  return String(p.PROVINCIA || p.provincia || p.name || p.NAME_1 || p.shapeName || p.NAME || "Província");
}

function featureProvinceId(f) {
  const n = normal(getFeatureName(f));
  const found = PROVINCIAS.find(p => normal(p.nome) === n || n.includes(normal(p.nome)) || normal(p.nome).includes(n));
  return found?.id || "";
}

function provinceValue(id) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return 0.18 + (h % 78) / 100;
}

function provinceStyle(feature) {
  const id = featureProvinceId(feature);
  const value = provinceValue(id || getFeatureName(feature));
  const selected = !currentProv || id === currentProv;
  const show = currentProv ? selected : true;
  return {
    color: currentProv && selected ? "#ffffff" : "#7e9ab8",
    weight: currentProv && selected ? 3 : 1.2,
    opacity: show ? 0.95 : 0.45,
    fillColor: heatColor(value),
    fillOpacity: (viewMode === "choropleth" || viewMode === "combined") ? (show ? 0.58 : 0.10) : 0.10
  };
}

function bindProvinceFeature(feature, layer) {
  const name = getFeatureName(feature);
  const id = featureProvinceId(feature);
  layer.bindPopup(`
    <div class="popup-title">${escapeHtml(name)}</div>
    <div class="popup-meta">Área provincial · Indicador demonstrativo</div>
    <p style="margin:7px 0">A selecção desta área permite explorar os registos disponíveis.</p>
    <a class="popup-btn" href="#" onclick="selectProvinceFromMap('${id}');return false">Explorar província</a>
  `);
  layer.on({
    mouseover: e => e.target.setStyle({ weight: 3, color: "#fff", fillOpacity: .72 }),
    mouseout: e => provinceLayer?.resetStyle(e.target),
    click: () => { if (id) selectProvinceFromMap(id); }
  });
}

function selectProvinceFromMap(id) {
  if (!id) return;
  document.getElementById("provSelect").value = id;
  onProvChange();
}

function heatColor(v) {
  return v > .78 ? "#ef4444" : v > .58 ? "#f97316" : v > .38 ? "#eab308" : "#22c55e";
}

function normal(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function setViewMode(mode) {
  viewMode = mode;
  const notes = {
    points: "Apresenta apenas registos georreferenciados carregados no sistema.",
    heat: "Mostra a concentração dos registos existentes. Sem registos, não inventa calor.",
    choropleth: "Preenche os polígonos provinciais com intensidade ilustrativa.",
    combined: "Combina áreas territoriais, mapa térmico e pontos interactivos."
  };
  document.getElementById("modeNote").textContent = notes[mode] || notes.combined;
  redrawTerritory();
  renderMarkers();
  updateInterface();
}

function redrawTerritory() {
  if (!provinceLayer) return;
  provinceLayer.setStyle(f => provinceStyle(f));
}

function renderMarkers() {
  LAYER_NAMES.forEach(k => markerLayers[k].clearLayers());
  if (heatLayer) { map.removeLayer(heatLayer); heatLayer = null; }

  let visible = 0;
  const heat = [];

  ALL_POINTS.forEach(p => {
    if (!activeLayers.has(p.layer)) return;
    if (currentProv && p.provincia !== currentProv) return;
    if (currentMuni && p.municipio !== currentMuni) return;
    if (!Number.isFinite(+p.lat) || !Number.isFinite(+p.lng)) return;

    const color = LAYER_META[p.layer].color;
    const marker = L.circleMarker([+p.lat, +p.lng], {
      radius: 8, color: "#fff", weight: 1.5, fillColor: color, fillOpacity: .95
    });
    marker.bindPopup(pointPopup(p));
    markerLayers[p.layer].addLayer(marker);
    heat.push([+p.lat, +p.lng, Math.max(.1, Math.min(1, Number(p.intensity) || .6))]);
    visible++;
  });

  const showPoints = viewMode === "points" || viewMode === "combined";
  LAYER_NAMES.forEach(k => {
    if (showPoints && activeLayers.has(k)) markerLayers[k].addTo(map);
    else map.removeLayer(markerLayers[k]);
  });

  if ((viewMode === "heat" || viewMode === "combined") && heat.length) {
    heatLayer = L.heatLayer(heat, {
      radius: 34, blur: 25, maxZoom: 12,
      gradient: { .2: "#22c55e", .4: "#eab308", .65: "#f97316", 1: "#ef4444" }
    });
    heatLayer.addTo(map);
  }

  document.getElementById("statVisible").textContent = visible;
}

function pointPopup(p) {
  const meta = LAYER_META[p.layer] || LAYER_META.educacao;
  const title = escapeHtml(p.nome || "Registo KIMBARA");
  const muni = escapeHtml(p.municipio || "—");
  const prov = escapeHtml(p.provinciaNome || "—");
  const desc = escapeHtml(p.descricao || "Registo georreferenciado.");
  return `
    <div class="popup-title">${title}</div>
    <div class="popup-meta">${muni} · ${prov}</div>
    <p style="margin:7px 0">${desc}</p>
    <span style="color:${meta.color}">● ${meta.label}</span><br>
    <a class="popup-btn" href="${meta.page}">Abrir página ${meta.label}</a>
    <button class="popup-btn secondary" onclick="navigateTo(\( {+p.lat}, \){+p.lng})">Rotas / Google Maps</button>
  `;
}

function updateInterface() {
  LAYER_NAMES.forEach(k => {
    const n = ALL_POINTS.filter(p =>
      p.layer === k &&
      (!currentProv || p.provincia === currentProv) &&
      (!currentMuni || p.municipio === currentMuni)
    ).length;
    const el = document.getElementById("cnt-" + k);
    if (el) el.textContent = n + " registos";
  });
  document.getElementById("statLayers").textContent = activeLayers.size;
  const p = PROVINCIAS.find(x => x.id === currentProv);
  document.getElementById("statProv").textContent = currentMuni || p?.nome || "Angola";
  redrawTerritory();
}

function toggleLayer(k, force) {
  const on = force === undefined ? !activeLayers.has(k) : force;
  if (on) activeLayers.add(k); else activeLayers.delete(k);
  document.getElementById("chk-" + k).checked = on;
  document.getElementById("layer-" + k).classList.toggle("active", on);
  renderMarkers();
  updateInterface();
}

function toggleAllLayers() {
  const all = activeLayers.size === LAYER_NAMES.length;
  LAYER_NAMES.forEach(k => toggleLayer(k, !all));
}

function onProvChange() {
  currentProv = document.getElementById("provSelect").value;
  currentMuni = "";
  const muni = document.getElementById("muniSelect");
  muni.innerHTML = '<option value="">Todos os municípios</option>';
  muni.disabled = !currentProv;

  if (currentProv) {
    const p = PROVINCIAS.find(x => x.id === currentProv);
    if (p) {
      p.municipios.forEach(m => {
        const o = document.createElement("option");
        o.value = m;
        o.textContent = m;
        muni.appendChild(o);
      });
      map.flyTo([p.lat, p.lng], 8, { duration: 1.1 });
      fillMuniDrawer(p);
    }
  } else {
    map.flyTo([-12.5, 17.5], 5, { duration: 1.1 });
  }
  renderMarkers();
  updateInterface();
}

function onMuniChange() {
  currentMuni = document.getElementById("muniSelect").value;
  if (currentMuni) {
    const p = PROVINCIAS.find(x => x.id === currentProv);
    if (p) map.flyTo([p.lat, p.lng], 10, { duration: .8 });
  }
  renderMarkers();
  updateInterface();
}

function fillMuniDrawer(p) {
  document.getElementById("drawerTitle").textContent = "Municípios — " + p.nome;
  const host = document.getElementById("muniList");
  host.innerHTML = "";
  p.municipios.forEach(m => {
    const n = ALL_POINTS.filter(x => x.provincia === p.id && x.municipio === m).length;
    const row = document.createElement("div");
    row.className = "muni-item";
    row.innerHTML = `<span>\( {escapeHtml(m)}</span><small> \){n} registos</small>`;
    row.onclick = () => {
      document.getElementById("muniSelect").value = m;
      onMuniChange();
      closeMuniDrawer();
    };
    host.appendChild(row);
  });
}

function openMuniDrawer() {
  if (!currentProv) { showToast("Selecciona primeiro uma província."); return; }
  document.getElementById("muniDrawer").classList.add("open");
}

function closeMuniDrawer() {
  document.getElementById("muniDrawer").classList.remove("open");
}

function resetView() {
  document.getElementById("provSelect").value = "";
  document.getElementById("muniSelect").innerHTML = '<option value="">Todos os municípios</option>';
  onProvChange();
  map.setView([-12.5, 17.5], 5);
}

function locateUser() {
  if (!navigator.geolocation) {
    showToast("Este navegador não suporta GPS.");
    return;
  }
  showToast("A solicitar autorização de localização…");
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    if (userMarker) map.removeLayer(userMarker);
    userMarker = L.circleMarker([latitude, longitude], {
      radius: 9, color: "#fff", weight: 2, fillColor: "#3b82f6", fillOpacity: 1
    }).addTo(map).bindPopup("A sua localização partilhada com autorização.").openPopup();
    map.flyTo([latitude, longitude], 13);
    showToast("Localização obtida.");
  }, () => showToast("Não foi possível obter a localização. Verifica a permissão GPS."), {
    enableHighAccuracy: true, timeout: 12000
  });
}

/* ===== INTEGRAÇÃO GOOGLE MAPS ===== */
function navigateTo(lat, lng) {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(lat + "," + lng)}&travelmode=driving`;
  window.open(url, "_blank", "noopener");
}

function openGoogleMapView() {
  const center = map.getCenter();
  const z = map.getZoom();
  const url = `https://www.google.com/maps/@\( {center.lat}, \){center.lng},${Math.max(5, z + 1)}z`;
  window.open(url, "_blank", "noopener");
}

function openGoogleSearch() {
  const q = document.getElementById("searchInput").value.trim() || "Angola";
  window.open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q), "_blank", "noopener");
}

function handleSearch(e) {
  if (e.key !== "Enter") return;
  const q = document.getElementById("searchInput").value.trim();
  if (!q) return;
  const n = normal(q);

  const prov = PROVINCIAS.find(p => normal(p.nome).includes(n) || normal(p.capital).includes(n));
  if (prov) {
    document.getElementById("provSelect").value = prov.id;
    onProvChange();
    showToast("Província: " + prov.nome);
    return;
  }

  for (const p of PROVINCIAS) {
    const m = p.municipios.find(x => normal(x).includes(n));
    if (m) {
      document.getElementById("provSelect").value = p.id;
      onProvChange();
      document.getElementById("muniSelect").value = m;
      onMuniChange();
      showToast("Município: " + m);
      return;
    }
  }

  const pt = ALL_POINTS.find(p => normal(p.nome).includes(n));
  if (pt) {
    map.flyTo([pt.lat, pt.lng], 13);
    renderMarkers();
    showToast("Registo localizado: " + pt.nome);
    return;
  }

  openGoogleSearch();
  showToast("Sem correspondência local. Pesquisa encaminhada para Google Maps.");
}

function importDataFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const raw = JSON.parse(reader.result);
      let records = Array.isArray(raw) ? raw : (raw.features || raw.points || raw.registos || []);
      if (raw.type === "FeatureCollection") {
        records = raw.features.map((f, i) => ({
          id: f.id || i + 1,
          nome: f.properties?.nome || f.properties?.name || "Registo GeoJSON",
          layer: f.properties?.layer || f.properties?.dimensao || "educacao",
          lat: f.geometry?.coordinates?.[1],
          lng: f.geometry?.coordinates?.[0],
          provincia: f.properties?.provinciaId || "",
          provinciaNome: f.properties?.provincia || "",
          municipio: f.properties?.municipio || "",
          descricao: f.properties?.descricao || "Importado de GeoJSON",
          intensity: f.properties?.intensity || .6
        }));
      }
      const valid = records.map((p, i) => normalizePoint(p, i)).filter(Boolean);
      ALL_POINTS = valid;
      renderMarkers();
      updateInterface();
      showToast(valid.length + " registos válidos importados.");
    } catch (err) {
      console.error(err);
      showToast("Ficheiro inválido. Usa JSON ou GeoJSON válido.");
    }
    event.target.value = "";
  };
  reader.readAsText(file, "UTF-8");
}

function normalizePoint(p, i) {
  const layer = String(p.layer || p.camada || p.dimensao || "educacao").toLowerCase();
  const lat = Number(p.lat ?? p.latitude);
  const lng = Number(p.lng ?? p.lon ?? p.longitude);
  if (!LAYER_META[layer] || !Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  const provName = p.provinciaNome || p.provincia || "";
  const prov = PROVINCIAS.find(x => x.id === p.provincia || normal(x.nome) === normal(provName));
  return {
    id: p.id || i + 1,
    layer,
    nome: p.nome || p.name || "Registo KIMBARA",
    lat, lng,
    provincia: prov?.id || p.provincia || "",
    provinciaNome: prov?.nome || provName,
    municipio: p.municipio || "",
    descricao: p.descricao || p.description || "",
    intensity: Number(p.intensity) || .6
  };
}

function toggleFullscreen() {
  const el = document.querySelector(".map-wrap");
  if (!document.fullscreenElement) el.requestFullscreen?.();
  else document.exitFullscreen?.();
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.style.display = "none", 3500);
}

document.addEventListener("DOMContentLoaded", init);

/* API pública opcional */
window.KIMBARA_MAP = {
  setPoints(points) {
    ALL_POINTS = (points || []).map(normalizePoint).filter(Boolean);
    renderMarkers();
    updateInterface();
  },
  getPoints() { return ALL_POINTS.slice(); },
  setMode(mode) {
    document.getElementById("viewMode").value = mode;
    setViewMode(mode);
  },
  focusProvince(id) { selectProvinceFromMap(id); },
  navigateTo
};
