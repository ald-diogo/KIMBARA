// ========== DATA ==========
const provinces = [
  "Bengo","Benguela","Bié","Cabinda","Cuando Cubango","Cuanza Norte","Cuanza Sul",
  "Cunene","Huambo","Huíla","Icolo e Bengo","Luanda","Lunda Norte","Lunda Sul",
  "Malanje","Moxico","Moxico Leste","Namibe","Uíge","Zaire","Cuando"
];

const municipalities = {
  "Luanda": ["Belas","Cacuaco","Cazenga","Ícolo e Bengo","Luanda","Kilamba Kiaxi","Quiçama","Talatona","Viana"],
  "Huambo": ["Bailundo","Caála","Catchiungo","Ekunha","Huambo","Londuimbali","Longonjo","Mungo","Tchicala-Tcholoanga","Ucuma"],
  "Huíla": ["Caconda","Cacula","Caluquembe","Chiange","Chibia","Chicomba","Chipindo","Cuvango","Humpata","Jamba","Lubango","Matala","Quilengues","Quipungo"],
  "Benguela": ["Baía Farta","Balombo","Benguela","Bocoio","Caimbambo","Catumbela","Chongorói","Cubal","Ganda","Lobito"],
  "Bié": ["Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Kuito","Nharea"],
  "Uíge": ["Alto Cauale","Ambuila","Bembe","Buengas","Bungo","Damba","Macocola","Mucaba","Negage","Puri","Quimbele","Quitexe","Sanza Pombo","Songo","Uíge","Zombo"],
  "Malanje": ["Cacuso","Calandula","Cambundi-Catembo","Cangandala","Caombo","Cuaba Nzoji","Cunda-Dia-Baze","Luquembo","Malanje","Marimba","Massango","Mucari","Quela","Quirima"]
};

const institutions = [
  {
    id: 1, name: "Universidade Agostinho Neto", level: "higher", nature: "public",
    province: "Luanda", municipality: "Luanda",
    address: "Campus Universitário, Luanda", students: 25000, teachers: 1200, rooms: 180,
    status: "Em funcionamento", lat: -8.9147, lng: 13.2343,
    img: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80",
    desc: "Principal universidade pública de Angola. Oferece formação em múltiplas áreas científicas e humanas."
  },
  {
    id: 2, name: "Escola Primária do Kilamba", level: "primary", nature: "public",
    province: "Luanda", municipality: "Kilamba Kiaxi",
    address: "Centralidade do Kilamba", students: 1850, teachers: 42, rooms: 28,
    status: "Em funcionamento", lat: -8.998, lng: 13.276,
    img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
    desc: "Escola primária de referência na centralidade do Kilamba com boa infraestrutura."
  },
  {
    id: 3, name: "Universidade Católica de Angola", level: "higher", nature: "private",
    province: "Luanda", municipality: "Luanda",
    address: "Rua Comandante Gika, Luanda", students: 8500, teachers: 380, rooms: 95,
    status: "Em funcionamento", lat: -8.8383, lng: 13.2344,
    img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80",
    desc: "Instituição de ensino superior privada de referência, com forte componente de ciências sociais e economia."
  },
  {
    id: 4, name: "Instituto Médio Politécnico de Benguela", level: "sec2", nature: "public",
    province: "Benguela", municipality: "Benguela",
    address: "Benguela", students: 2100, teachers: 95, rooms: 42,
    status: "Em funcionamento", lat: -12.5763, lng: 13.4055,
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
    desc: "Formação técnica e profissional no II ciclo do ensino secundário."
  },
  {
    id: 5, name: "Escola do Ensino Primário de Huambo", level: "primary", nature: "public",
    province: "Huambo", municipality: "Huambo",
    address: "Huambo Centro", students: 1420, teachers: 31, rooms: 18,
    status: "Em funcionamento", lat: -12.7761, lng: 15.7392,
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    desc: "Uma das maiores escolas primárias da província do Huambo."
  },
  {
    id: 6, name: "Universidade José Eduardo dos Santos", level: "higher", nature: "public",
    province: "Huambo", municipality: "Huambo",
    address: "Huambo", students: 6200, teachers: 290, rooms: 70,
    status: "Em funcionamento", lat: -12.767, lng: 15.734,
    img: "https://images.unsplash.com/photo-1498243691581-b145c3f54a9b?w=600&q=80",
    desc: "Universidade pública com foco em ciências, engenharias e educação."
  },
  {
    id: 7, name: "Centro Infantil da Maianga", level: "pre", nature: "public",
    province: "Luanda", municipality: "Luanda",
    address: "Maianga, Luanda", students: 320, teachers: 18, rooms: 12,
    status: "Em funcionamento", lat: -8.828, lng: 13.234,
    img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80",
    desc: "Educação pré-escolar pública com oferta de iniciação."
  },
  {
    id: 8, name: "Escola Secundária do Lubango", level: "sec1", nature: "public",
    province: "Huíla", municipality: "Lubango",
    address: "Lubango", students: 1680, teachers: 58, rooms: 32,
    status: "Em funcionamento", lat: -14.9177, lng: 13.4925,
    img: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&q=80",
    desc: "I ciclo do ensino secundário com elevada procura."
  },
  {
    id: 9, name: "Instituto Superior de Ciências da Educação — Huambo", level: "higher", nature: "public",
    province: "Huambo", municipality: "Huambo",
    address: "Huambo", students: 4100, teachers: 210, rooms: 55,
    status: "Em funcionamento", lat: -12.78, lng: 15.74,
    img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80",
    desc: "ISCED Huambo — formação de professores e ciências da educação."
  },
  {
    id: 10, name: "Escola Primária Rural de Catchiungo", level: "primary", nature: "public",
    province: "Huambo", municipality: "Catchiungo",
    address: "Catchiungo", students: 680, teachers: 12, rooms: 8,
    status: "Capacidade insuficiente", lat: -12.56, lng: 15.25,
    img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",
    desc: "Escola rural com elevada densidade de alunos e necessidade de expansão."
  }
];

const priorities = [
  { level: "high", title: "Moxico Leste — Baixa cobertura secundária", desc: "Taxa de alfabetização \~40%. Distância elevada às escolas de I/II ciclo. Prioridade alta para novas instituições." },
  { level: "high", title: "Cuando — Acesso limitado", desc: "População dispersa, poucas escolas definitivas. Necessidade de centros de iniciação e primário." },
  { level: "med", title: "Huíla rural — Rácio aluno/professor elevado", desc: "Municípios com mais de 50 alunos por professor. Reforço de quadro docente e salas." },
  { level: "med", title: "Bié — Transição primário → secundário", desc: "Gargalo na passagem para o I ciclo. Expansão de escolas secundárias recomendada." },
  { level: "low", title: "Uíge — Monitorização contínua", desc: "Cobertura razoável, mas procura crescente. Acompanhar evolução da população em idade escolar." }
];

const eaciData = [
  { name: "Moxico Leste", score: 28, factors: "Alfabetização baixa, poucas escolas, distância elevada" },
  { name: "Cuando", score: 32, factors: "Cobertura insuficiente, população dispersa" },
  { name: "Lunda Norte", score: 41, factors: "Poucas escolas públicas, necessidade de expansão" },
  { name: "Namibe", score: 48, factors: "Número reduzido de instituições, área extensa" },
  { name: "Cunene", score: 52, factors: "Salas ao ar livre, desafios de infraestrutura" },
  { name: "Huambo", score: 68, factors: "Boa rede, mas pressão em municípios rurais" },
  { name: "Benguela", score: 72, factors: "Rede consolidada, melhorias em qualidade" },
  { name: "Luanda", score: 81, factors: "Alta densidade de instituições, desigualdades intra-urbanas" }
];

// ========== STATE ==========
let map, markersLayer, currentLayer = "all";
let chartProv, chartLevel, chartPop, chartLit;

// ========== INIT ==========
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("kimbara-theme") || "light";
  setTheme(savedTheme);
  document.getElementById("sTheme").value = savedTheme;

  const provSel = document.getElementById("fProvince");
  const pProv = document.getElementById("pProvince");
  provinces.forEach(p => {
    provSel.innerHTML += `<option value="\( {p}"> \){p}</option>`;
    pProv.innerHTML += `<option value="\( {p}"> \){p}</option>`;
  });

  renderPriorities();
  renderInstitutions();
  initMap();
  initCharts();
  renderEACI();

  document.querySelectorAll(".layer-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".layer-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      currentLayer = chip.dataset.layer;
      updateMapMarkers();
    });
  });

  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", (e) => {
      if (item.getAttribute("onclick")) return;
      document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
      item.classList.add("active");
    });
  });

  if (window.innerWidth < 900) {
    document.getElementById("btnMenu").style.display = "grid";
  }
  window.addEventListener("resize", () => {
    document.getElementById("btnMenu").style.display = window.innerWidth < 900 ? "grid" : "none";
  });

  document.getElementById("globalSearch").addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = institutions.filter(i =>
      i.name.toLowerCase().includes(q) ||
      i.province.toLowerCase().includes(q) ||
      i.municipality.toLowerCase().includes(q)
    );
    renderInstitutions(filtered);
  });
});

// ========== THEME ==========
function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t === "dark" ? "dark" : "light");
  localStorage.setItem("kimbara-theme", t);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  setTheme(cur === "dark" ? "light" : "dark");
  document.getElementById("sTheme").value = cur === "dark" ? "light" : "dark";
}
function cycleLang() {
  const labels = ["PT", "EN", "FR"];
  const el = document.getElementById("langLabel");
  const idx = (labels.indexOf(el.textContent) + 1) % labels.length;
  el.textContent = labels[idx];
  toast("Idioma: " + labels[idx] + " (interface demo)");
}
function saveSettings() {
  localStorage.setItem("kimbara-theme", document.getElementById("sTheme").value);
  setTheme(document.getElementById("sTheme").value);
  closeModal("modalSettings");
  toast("Preferências guardadas");
}

// ========== FILTERS ==========
function onProvinceChange() {
  const prov = document.getElementById("fProvince").value;
  const munSel = document.getElementById("fMunicipality");
  munSel.innerHTML = '<option value="">Todos os municípios</option>';
  if (prov && municipalities[prov]) {
    municipalities[prov].forEach(m => {
      munSel.innerHTML += `<option value="\( {m}"> \){m}</option>`;
    });
  }
  applyFilters();
}
function onMunicipalityChange() { applyFilters(); }
function applyFilters() {
  const prov = document.getElementById("fProvince").value;
  const mun = document.getElementById("fMunicipality").value;
  const level = document.getElementById("fLevel").value;
  let filtered = institutions.filter(i => {
    if (prov && i.province !== prov) return false;
    if (mun && i.municipality !== mun) return false;
    if (level && i.level !== level) return false;
    return true;
  });
  renderInstitutions(filtered);
  updateMapMarkers(filtered);
  toast(`Filtros aplicados · ${filtered.length} instituições`);
}

// ========== RENDER ==========
function renderPriorities() {
  const el = document.getElementById("priorityList");
  el.innerHTML = priorities.map(p => `
    <div class="priority-item">
      <div class="priority-dot ${p.level}"></div>
      <div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>
    </div>
  `).join("");
}

function renderInstitutions(list = institutions) {
  const grid = document.getElementById("instGrid");
  const levelBadge = { pre: "badge pre", primary: "badge primary", sec1: "badge secondary", sec2: "badge secondary", higher: "badge higher", prof: "badge primary" };
  const levelLabel = { pre: "Pré-escolar", primary: "Primário", sec1: "Sec. I Ciclo", sec2: "Sec. II Ciclo", higher: "Superior", prof: "Profissional" };
  const natureBadge = { public: "badge public", private: "badge private" };
  const natureLabel = { public: "Pública", private: "Privada" };

  grid.innerHTML = list.map(i => `
    <div class="inst-card" onclick="openInst(${i.id})">
      <img src="\( {i.img}" alt=" \){i.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80'" />
      <div class="body">
        <span class="\( {levelBadge[i.level] || 'badge'}"> \){levelLabel[i.level] || i.level}</span>
        <span class="\( {natureBadge[i.nature] || 'badge'}"> \){natureLabel[i.nature] || i.nature}</span>
        <h3>${i.name}</h3>
        <div class="meta">${i.province} · ${i.municipality}</div>
        <div class="meta" style="margin-top:.35rem">${i.students.toLocaleString("pt")} alunos · ${i.teachers} professores</div>
      </div>
    </div>
  `).join("");
}

function renderEACI() {
  const el = document.getElementById("eaciList");
  el.innerHTML = eaciData.map(e => {
    const color = e.score < 40 ? "var(--danger)" : e.score < 60 ? "var(--warning)" : "var(--accent)";
    return `
      <div style="margin-bottom:1rem">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${e.name}</strong>
          <span style="font-weight:700;color:\( {color}"> \){e.score}/100</span>
        </div>
        <div class="eaci-bar"><div class="eaci-fill" style="width:\( {e.score}%;background: \){color}"></div></div>
        <div style="font-size:.78rem;color:var(--text-muted);margin-top:.25rem">${e.factors}</div>
      </div>
    `;
  }).join("");
}

// ========== MAP ==========
function initMap() {
  map = L.map("map").setView([-12.5, 17.5], 5);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);
  markersLayer = L.layerGroup().addTo(map);
  updateMapMarkers();
}

function updateMapMarkers(list = institutions) {
  markersLayer.clearLayers();
  const colors = {
    pre: "#10b981", primary: "#3b82f6", sec1: "#f59e0b", sec2: "#f59e0b",
    higher: "#ec4899", need: "#ef4444", project: "#8b5cf6"
  };
  list.forEach(i => {
    if (currentLayer !== "all" && currentLayer !== "need" && currentLayer !== "project") {
      if (currentLayer === "secondary" && !["sec1","sec2"].includes(i.level)) return;
      if (currentLayer !== "secondary" && i.level !== currentLayer) return;
    }
    if (currentLayer === "need" && i.status !== "Capacidade insuficiente") return;
    if (currentLayer === "project") return;

    const color = colors[i.level] || "#0ea5e9";
    const marker = L.circleMarker([i.lat, i.lng], {
      radius: 9, fillColor: color, color: "#fff", weight: 2, fillOpacity: 0.9
    });
    marker.bindPopup(`
      <strong>${i.name}</strong><br/>
      ${i.province} · ${i.municipality}<br/>
      <button onclick="openInst(${i.id})" style="margin-top:6px;padding:4px 10px;border-radius:6px;background:#0ea5e9;color:#fff;border:none;cursor:pointer;font-size:12px">Ver detalhes</button>
    `);
    marker.on("click", () => openInst(i.id));
    markersLayer.addLayer(marker);
  });
}

function resetMap() {
  map.setView([-12.5, 17.5], 5);
}

// ========== CHARTS ==========
function initCharts() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const textColor = isDark ? "#94a3b8" : "#64748b";

  chartProv = new Chart(document.getElementById("chartProv"), {
    type: "bar",
    data: {
      labels: ["Luanda","Huíla","Benguela","Huambo","Bié","Uíge","Malanje","Cuanza Sul"],
      datasets: [{
        label: "Escolas (aprox.)",
        data: [4256, 1573, 963, 915, 904, 784, 557, 482],
        backgroundColor: "rgba(14,165,233,0.75)",
        borderRadius: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { color: textColor }, grid: { color: "rgba(148,163,184,0.15)" } },
        x: { ticks: { color: textColor }, grid: { display: false } }
      }
    }
  });

  chartLevel = new Chart(document.getElementById("chartLevel"), {
    type: "doughnut",
    data: {
      labels: ["Pré-escolar","Primário","I Ciclo Sec.","II Ciclo Sec.","Superior"],
      datasets: [{
        data: [8, 52, 18, 12, 10],
        backgroundColor: ["#10b981","#3b82f6","#f59e0b","#f97316","#ec4899"],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "bottom", labels: { color: textColor, boxWidth: 12 } } }
    }
  });

  chartPop = new Chart(document.getElementById("chartPop"), {
    type: "bar",
    data: {
      labels: ["Pré-escolar","Primário","Secundário","Superior"],
      datasets: [
        { label: "Pop. idade escolar (est.)", data: [3.5, 6.2, 5.0, 3.3], backgroundColor: "rgba(14,165,233,0.5)", borderRadius: 4 },
        { label: "Matriculados (aprox.)", data: [0.8, 5.4, 2.6, 0.32], backgroundColor: "rgba(16,185,129,0.7)", borderRadius: 4 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: textColor } } },
      scales: {
        y: { beginAtZero: true, ticks: { color: textColor }, grid: { color: "rgba(148,163,184,0.15)" }, title: { display: true, text: "Milhões", color: textColor } },
        x: { ticks: { color: textColor }, grid: { display: false } }
      }
    }
  });

  chartLit = new Chart(document.getElementById("chartLit"), {
    type: "bar",
    data: {
      labels: ["Luanda","Icolo e Bengo","Zaire","Cabinda","Bengo","Huambo","Huíla","Moxico Leste"],
      datasets: [{
        label: "Alfabetização 15+ (%)",
        data: [94.4, 89.5, 84.6, 84.0, 80, 72, 70, 40.4],
        backgroundColor: "rgba(139,92,246,0.75)",
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: "y",
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, max: 100, ticks: { color: textColor }, grid: { color: "rgba(148,163,184,0.15)" } },
        y: { ticks: { color: textColor }, grid: { display: false } }
      }
    }
  });
}

// ========== MODALS ==========
function openModal(id) {
  document.getElementById(id).classList.add("open");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}
document.querySelectorAll(".modal-overlay").forEach(ov => {
  ov.addEventListener("click", (e) => { if (e.target === ov) ov.classList.remove("open"); });
});

function openInst(id) {
  const i = institutions.find(x => x.id === id);
  if (!i) return;
  document.getElementById("modalInstTitle").textContent = i.name;
  const levelLabel = { pre: "Pré-escolar", primary: "Primário", sec1: "Secundário I Ciclo", sec2: "Secundário II Ciclo", higher: "Ensino Superior" };
  document.getElementById("modalInstBody").innerHTML = `
    <img src="\( {i.img}" alt=" \){i.name}" style="width:100%;height:200px;object-fit:cover;border-radius:12px;margin-bottom:1rem" onerror="this.src='https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80'" />
    <p style="font-size:.9rem;color:var(--text-muted);margin-bottom:1rem">${i.desc}</p>
    <div class="detail-grid">
      <div class="detail-item"><div class="lbl">Nível</div><div class="val">${levelLabel[i.level] || i.level}</div></div>
      <div class="detail-item"><div class="lbl">Natureza</div><div class="val">${i.nature === "public" ? "Pública" : "Privada"}</div></div>
      <div class="detail-item"><div class="lbl">Província</div><div class="val">${i.province}</div></div>
      <div class="detail-item"><div class="lbl">Município</div><div class="val">${i.municipality}</div></div>
      <div class="detail-item"><div class="lbl">Alunos</div><div class="val">${i.students.toLocaleString("pt")}</div></div>
      <div class="detail-item"><div class="lbl">Professores</div><div class="val">${i.teachers}</div></div>
      <div class="detail-item"><div class="lbl">Salas de aula</div><div class="val">${i.rooms}</div></div>
      <div class="detail-item"><div class="lbl">Estado</div><div class="val">${i.status}</div></div>
    </div>
    <p style="font-size:.8rem;margin-top:1rem;color:var(--text-muted)">Endereço: ${i.address} · Coordenadas: ${i.lat.toFixed(4)}, ${i.lng.toFixed(4)}</p>
  `;
  openModal("modalInst");
}

function submitPlanner() {
  const name = document.getElementById("pName").value.trim();
  if (!name) { toast("Indique o nome da instituição"); return; }
  closeModal("modalPlanner");
  toast("Proposta submetida para análise · " + name);
  document.getElementById("pName").value = "";
}

function toast(msg) {
  const t = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = msg;
  t.classList.add("show", "success");
  setTimeout(() => t.classList.remove("show"), 3200);
}
