/* ============================================================
   1. DADOS BASE (Angola — 18 províncias + municípios exemplo)
   ============================================================ */
const PROVINCIAS = {
  "Luanda":       ["Viana","Cazenga","Cacuaco","Belas","Talatona"],
  "Huíla":        ["Lubango","Matala","Mapunda","Caconda"],
  "Benguela":     ["Benguela","Lobito","Catumbela","Cubal"],
  "Huambo":       ["Huambo","Caála","Ekunha"],
  "Bié":          ["Kuito","Camacupa","Cuemba"],
  "Malanje":      ["Malanje","Cacuso","Calandula"],
  "Namibe":       ["Moçâmedes","Tômbua","Virei"],
  "Cunene":       ["Ondjiva","Cahama","Xangongo"],
  "Cuando Cubango":["Menongue","Cuito Cuanavale","Mavinga"],
  "Moxico":       ["Luena","Camanongue","Luau"],
  "Lunda Norte":  ["Dundo","Lucapa","Cuango"],
  "Lunda Sul":    ["Saurimo","Cacolo","Dala"],
  "Uíge":         ["Uíge","Negage","Sanza Pombo"],
  "Zaire":        ["M'banza-Kongo","Soyo","N'zeto"],
  "Bengo":        ["Caxito","Dande","Ambriz"],
  "Cuanza Norte": ["N'dalatando","Cambambe","Golungo Alto"],
  "Cuanza Sul":   ["Sumbe","Porto Amboim","Gabela"],
  "Cabinda":      ["Cabinda","Cacongo","Buco-Zau"]
};

/* Ocorrências simuladas (coordenadas aproximadas) */
const OCORRENCIAS = [
  {id:"OC-1001", tipo:"criminalidade", prov:"Luanda",  mun:"Viana",   lat:-9.05, lng:13.37, data:"2024-11-18", status:"recebida"},
  {id:"OC-1002", tipo:"urbana",        prov:"Luanda",  mun:"Cazenga", lat:-8.83, lng:13.29, data:"2024-11-17", status:"verificacao"},
  {id:"OC-1003", tipo:"rodoviaria",    prov:"Benguela",mun:"Lobito",  lat:-12.36,lng:13.54, data:"2024-11-16", status:"confirmada"},
  {id:"OC-1004", tipo:"violencia",     prov:"Huíla",   mun:"Lubango", lat:-14.92,lng:13.49, data:"2024-11-15", status:"encaminhada"},
  {id:"OC-1005", tipo:"civil",         prov:"Huambo",  mun:"Huambo",  lat:-12.77,lng:15.74, data:"2024-11-14", status:"resolvida"},
  {id:"OC-1006", tipo:"social",        prov:"Cabinda", mun:"Cabinda", lat:-5.55, lng:12.20, data:"2024-11-13", status:"recebida"},
  {id:"OC-1007", tipo:"criminalidade", prov:"Zaire",   mun:"Soyo",    lat:-6.13, lng:12.37, data:"2024-11-12", status:"verificacao"},
  {id:"OC-1008", tipo:"urbana",        prov:"Bié",     mun:"Kuito",   lat:-12.38,lng:16.94, data:"2024-11-11", status:"confirmada"},
  {id:"OC-1009", tipo:"rodoviaria",    prov:"Namibe",  mun:"Moçâmedes",lat:-15.19,lng:12.15,data:"2024-11-10", status:"encaminhada"},
  {id:"OC-1010", tipo:"civil",         prov:"Cunene",  mun:"Ondjiva", lat:-17.07,lng:15.73, data:"2024-11-09", status:"resolvida"},
  {id:"OC-1011", tipo:"violencia",     prov:"Lunda Sul",mun:"Saurimo",lat:-9.66, lng:20.39, data:"2024-11-08", status:"recebida"},
  {id:"OC-1012", tipo:"criminalidade", prov:"Malanje", mun:"Malanje", lat:-9.54, lng:16.34, data:"2024-11-07", status:"verificacao"},
  {id:"OC-1013", tipo:"social",        prov:"Uíge",    mun:"Uíge",    lat:-7.62, lng:15.06, data:"2024-11-06", status:"confirmada"},
  {id:"OC-1014", tipo:"urbana",        prov:"Luanda",  mun:"Cacuaco", lat:-8.78, lng:13.35, data:"2024-11-05", status:"encaminhada"},
  {id:"OC-1015", tipo:"rodoviaria",    prov:"Cuanza Sul",mun:"Sumbe", lat:-11.20,lng:13.84, data:"2024-11-04", status:"resolvida"}
];

/* Postos / serviços (para camadas do mapa) */
const POSTOS = [
  {tipo:"police",   nome:"Esquadra Viana",       prov:"Luanda",  lat:-9.06, lng:13.38},
  {tipo:"police",   nome:"8.ª Esquadra Mapunda", prov:"Huíla",   lat:-14.95,lng:13.52},
  {tipo:"police",   nome:"Posto Lobito",         prov:"Benguela",lat:-12.35,lng:13.55},
  {tipo:"police",   nome:"Posto Kuito",          prov:"Bié",     lat:-12.39,lng:16.95},
  {tipo:"fire",     nome:"Bombeiros Viana",      prov:"Luanda",  lat:-9.04, lng:13.36},
  {tipo:"fire",     nome:"Bombeiros Lubango",    prov:"Huíla",   lat:-14.91,lng:13.48},
  {tipo:"hospital", nome:"Hospital Viana",       prov:"Luanda",  lat:-9.07, lng:13.39},
  {tipo:"hospital", nome:"Hospital Huambo",      prov:"Huambo",  lat:-12.76,lng:15.75},
  {tipo:"light",    nome:"Iluminação Viana",     prov:"Luanda",  lat:-9.05, lng:13.34},
  {tipo:"light",    nome:"Iluminação Lobito",    prov:"Benguela",lat:-12.37,lng:13.53},
  {tipo:"community",nome:"Protecção Comunitária",prov:"Huíla",   lat:-14.93,lng:13.50},
  {tipo:"community",nome:"Rede Comunitária",     prov:"Cabinda", lat:-5.56, lng:12.21}
];

/* ============================================================
   2. TRADUÇÕES (PT / EN) — sistema completo
   ============================================================ */
const I18N = {
  pt: {
    search_placeholder:"Pesquisar ocorrências, postos...",
    notif1:"<strong>Nova ocorrência</strong><br><small>Iluminação pública — Viana, Luanda · há 12 min</small>",
    notif2:"<strong>Esquadra actualizada</strong><br><small>8.ª Esquadra Mapunda (Huíla) verificada · há 1h</small>",
    notif3:"<strong>Relatório mensal</strong><br><small>Análise territorial de Novembro disponível</small>",
    filters_title:"Filtros Territoriais",
    country:"País",
    province:"Província",
    all_provinces:"Todas as províncias",
    municipality:"Município",
    select_municipality:"Seleccionar município",
    category:"Categoria de ocorrência",
    all_categories:"Todas",
    cat_criminalidade:"Criminalidade e segurança pública",
    cat_violencia:"Violência e protecção",
    cat_rodoviaria:"Segurança rodoviária",
    cat_urbana:"Segurança urbana",
    cat_social:"Protecção social",
    cat_civil:"Protecção civil",
    period:"Período",
    period_30:"Últimos 30 dias",
    period_90:"Últimos 90 dias",
    period_365:"Último ano",
    period_all:"Todo o histórico",
    map_layers:"Camadas do Mapa",
    layer_police:"Postos policiais",
    layer_fire:"Bombeiros",
    layer_hospital:"Emergência médica",
    layer_incidents:"Ocorrências",
    layer_density:"Incidência territorial",
    layer_light:"Iluminação pública",
    layer_community:"Protecção comunitária",
    btn_report:"Registar ocorrência",
    btn_territorial:"Relatório territorial",
    kpi_occurrences:"Ocorrências registadas",
    kpi_occ_trend:"8% vs mês anterior",
    kpi_areas:"Áreas com incidência",
    kpi_areas_trend:"3 áreas menos",
    kpi_posts:"Postos de protecção",
    kpi_posts_trend:"+12 novas unidades",
    kpi_emergency:"Serviços de emergência",
    kpi_emergency_trend:"Cobertura em 18 províncias",
    kpi_lighting:"Necessidades de iluminação",
    kpi_lighting_trend:"14 novas comunicações",
    kpi_followed:"Ocorrências acompanhadas",
    kpi_followed_trend:"Taxa de resolução 68%",
    map_title:"Security GIS — Inteligência Territorial",
    btn_angola:"Angola",
    map_note:"<i class='fas fa-info-circle'></i> Dados públicos agregados com atraso temporal. Posições exactas de vítimas e operações sensíveis não são exibidas.",
    analytics_title:"Análise por categoria",
    trend_title:"Evolução temporal",
    carousel_title:"Destaques territoriais",
    slide1_title:"Operação Kimbara",
    slide1_text:"Reforço do patrulhamento em zonas de maior incidência.",
    slide2_title:"Iluminação pública",
    slide2_text:"89 novas necessidades comunicadas nas últimas semanas.",
    slide3_title:"Protecção comunitária",
    slide3_text:"Redes locais activas em 18 províncias.",
    table_title:"Ocorrências recentes",
    th_id:"ID", th_type:"Tipo", th_location:"Localização",
    th_date:"Data", th_status:"Estado",
    suggestions_title:"Sugestões de melhoria",
    sug1_title:"Reforçar iluminação em Viana",
    sug1_text:"Foram comunicadas 14 novas necessidades de iluminação na província de Luanda, concentradas no município de Viana.",
    sug2_title:"Actualizar dados da 8.ª Esquadra",
    sug2_text:"A esquadra de Mapunda (Huíla) foi verificada recentemente; recomenda-se sincronização dos efectivos.",
    sug3_title:"Expandir protecção comunitária",
    sug3_text:"As redes comunitárias têm reduzido ocorrências em zonas periurbanas; avaliar expansão para novos municípios.",
    modal_report_title:"Registar ocorrência",
    form_type:"Tipo de ocorrência",
    form_province:"Província",
    form_municipality:"Município",
    form_description:"Descrição",
    form_desc_placeholder:"Descreva a ocorrência...",
    btn_cancel:"Cancelar", btn_save:"Guardar", btn_close:"Fechar", btn_print:"Imprimir",
    modal_territorial_title:"Relatório territorial",
    status_recebida:"Recebida", status_verificacao:"Em verificação",
    status_confirmada:"Confirmada", status_encaminhada:"Encaminhada",
    status_resolvida:"Resolvida",
    toast_saved:"Ocorrência registada com sucesso.",
    toast_layer:"Camada actualizada.",
    toast_lang:"Idioma alterado para Português.",
    report_no_data:"Sem dados para o filtro seleccionado.",
    report_summary:"Resumo territorial",
    report_total:"Total de ocorrências",
    report_by_cat:"Por categoria",
    report_by_prov:"Por província",
    count_label:"ocorrência(s) visível(is)",
    tip_title:"Zonas de maior incidência",
    tip_text:"Concentre patrulhamento nas províncias com mais ocorrências.",
    saved_local:"Guardado localmente.",
    radar_title:"Distribuição por categoria (radar)"
  },
  en: {
    search_placeholder:"Search occurrences, stations...",
    notif1:"<strong>New occurrence</strong><br><small>Public lighting — Viana, Luanda · 12 min ago</small>",
    notif2:"<strong>Station updated</strong><br><small>8th Mapunda Station (Huíla) verified · 1h ago</small>",
    notif3:"<strong>Monthly report</strong><br><small>November territorial analysis available</small>",
    filters_title:"Territorial Filters",
    country:"Country",
    province:"Province",
    all_provinces:"All provinces",
    municipality:"Municipality",
    select_municipality:"Select municipality",
    category:"Occurrence category",
    all_categories:"All",
    cat_criminalidade:"Crime and public safety",
    cat_violencia:"Violence and protection",
    cat_rodoviaria:"Road safety",
    cat_urbana:"Urban safety",
    cat_social:"Social protection",
    cat_civil:"Civil protection",
    period:"Period",
    period_30:"Last 30 days",
    period_90:"Last 90 days",
    period_365:"Last year",
    period_all:"All history",
    map_layers:"Map Layers",
    layer_police:"Police stations",
    layer_fire:"Firefighters",
    layer_hospital:"Medical emergency",
    layer_incidents:"Occurrences",
    layer_density:"Territorial incidence",
    layer_light:"Public lighting",
    layer_community:"Community protection",
    btn_report:"Report occurrence",
    btn_territorial:"Territorial report",
    kpi_occurrences:"Recorded occurrences",
    kpi_occ_trend:"8% vs previous month",
    kpi_areas:"Areas with incidence",
    kpi_areas_trend:"3 fewer areas",
    kpi_posts:"Protection posts",
    kpi_posts_trend:"+12 new units",
    kpi_emergency:"Emergency services",
    kpi_emergency_trend:"Coverage in 18 provinces",
    kpi_lighting:"Lighting needs",
    kpi_lighting_trend:"14 new reports",
    kpi_followed:"Followed occurrences",
    kpi_followed_trend:"68% resolution rate",
    map_title:"Security GIS — Territorial Intelligence",
    btn_angola:"Angola",
    map_note:"<i class='fas fa-info-circle'></i> Public data aggregated with time delay. Exact victim positions and sensitive operations are not shown.",
    analytics_title:"Analysis by category",
    trend_title:"Temporal evolution",
    carousel_title:"Territorial highlights",
    slide1_title:"Operation Kimbara",
    slide1_text:"Reinforced patrolling in higher-incidence areas.",
    slide2_title:"Public lighting",
    slide2_text:"89 new needs reported in recent weeks.",
    slide3_title:"Community protection",
    slide3_text:"Local networks active in 18 provinces.",
    table_title:"Recent occurrences",
    th_id:"ID", th_type:"Type", th_location:"Location",
    th_date:"Date", th_status:"Status",
    suggestions_title:"Improvement suggestions",
    sug1_title:"Reinforce lighting in Viana",
    sug1_text:"14 new lighting needs were reported in Luanda province, concentrated in Viana municipality.",
    sug2_title:"Update 8th Station data",
    sug2_text:"Mapunda station (Huíla) was recently verified; staff synchronisation is recommended.",
    sug3_title:"Expand community protection",
    sug3_text:"Community networks have reduced occurrences in peri-urban areas; evaluate expansion to new municipalities.",
    modal_report_title:"Report occurrence",
    form_type:"Occurrence type",
    form_province:"Province",
    form_municipality:"Municipality",
    form_description:"Description",
    form_desc_placeholder:"Describe the occurrence...",
    btn_cancel:"Cancel", btn_save:"Save", btn_close:"Close", btn_print:"Print",
    modal_territorial_title:"Territorial report",
    status_recebida:"Received", status_verificacao:"Under verification",
    status_confirmada:"Confirmed", status_encaminhada:"Forwarded",
    status_resolvida:"Resolved",
    toast_saved:"Occurrence saved successfully.",
    toast_layer:"Layer updated.",
    toast_lang:"Language changed to English.",
    report_no_data:"No data for the selected filter.",
    report_summary:"Territorial summary",
    report_total:"Total occurrences",
    report_by_cat:"By category",
    report_by_prov:"By province",
    count_label:"visible occurrence(s)",
    tip_title:"Highest incidence zones",
    tip_text:"Focus patrolling on provinces with more occurrences.",
    saved_local:"Saved locally.",
    radar_title:"Category distribution (radar)"
  }
};

let currentLang = localStorage.getItem("kimbara_lang") || "pt";
function t(key){ return (I18N[currentLang] && I18N[currentLang][key]) || key; }

/* ============================================================
   3. ESTADO GLOBAL
   ============================================================ */
let mapa, camadas = {}, marcadoresOcorrencias = null, graficoCat, graficoTempo, graficoRadar;
let ocorrencias = OCORRENCIAS.slice();
let filtros = {provincia:"", municipio:"", categoria:"", periodo:"30", busca:""};

/* ============================================================
   4. APLICAR TRADUÇÕES (agora inclui selects, gráficos, mapa)
   ============================================================ */
function applyTranslations(){
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if(val) el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key = el.getAttribute("data-i18n-placeholder");
    const val = t(key);
    if(val) el.setAttribute("placeholder", val);
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{
    const key = el.getAttribute("data-i18n-html");
    const val = t(key);
    if(val) el.innerHTML = val;
  });

  /* Traduzir <option> dentro dos selects de filtro e do formulário */
  document.querySelectorAll("select option[data-i18n]").forEach(opt=>{
    const key = opt.getAttribute("data-i18n");
    const val = t(key);
    if(val) opt.textContent = val;
  });

  /* Re-renderizar tudo o que é dinâmico */
  const lista = filteredOccurrences();
  updateKpis(lista);
  renderTable(lista);
  renderCharts(lista);
  updateMapIncidents(lista);
  updateMapPopupLabels();

  if(document.getElementById("modalTerritorial").classList.contains("active")){
    buildTerritorialReport();
  }
}

/* Atualiza os popups dos marcadores fixos com o idioma atual */
function updateMapPopupLabels(){
  if(!mapa || !camadas.police) return;
  // Reconstruir camadas fixas com o idioma atual
  rebuildStaticLayers();
}

function rebuildStaticLayers(){
  if(!mapa) return;
  const grupos = ["police","fire","hospital","light","community","density"];
  grupos.forEach(key=>{
    if(camadas[key]) camadas[key].clearLayers();
  });

  POSTOS.forEach(p=>{
    const icone = iconePorTipo(p.tipo);
    const m = L.marker([p.lat, p.lng], {icon: icone})
      .bindPopup(`<strong>${p.nome}</strong><br>${p.prov}`);
    if(camadas[p.tipo]) camadas[p.tipo].addLayer(m);
  });

  // Densidade por província
  Object.keys(PROVINCIAS).forEach(prov=>{
    const coord = coordenadaProvincia(prov);
    if(coord){
      const c = L.circle([coord.lat, coord.lng], {
        radius: 60000,
        color: "#dc3545",
        fillColor: "#dc3545",
        fillOpacity: 0.12
      }).bindPopup(`<strong>${prov}</strong><br>${t("layer_density")}`);
      camadas.density.addLayer(c);
    }
  });

  // Re-adicionar ao mapa apenas as camadas cujo checkbox está ligado
  Object.keys(camadas).forEach(key=>{
    const id = checkboxIdParaCamada(key);
    const cb = document.getElementById(id);
    if(cb && cb.checked){
      if(!mapa.hasLayer(camadas[key])) camadas[key].addTo(mapa);
    } else {
      if(mapa.hasLayer(camadas[key])) mapa.removeLayer(camadas[key]);
    }
  });
}

/* ============================================================
   5. INICIALIZAÇÃO DO MAPA + CAMADAS
   ============================================================ */
function initMap(){
  mapa = L.map("map", {zoomControl:true, attributionControl:true}).setView([-12.5, 17.5], 6);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap"
  }).addTo(mapa);

  camadas.police    = L.layerGroup();
  camadas.fire      = L.layerGroup();
  camadas.hospital  = L.layerGroup();
  camadas.incidents = L.layerGroup();
  camadas.density   = L.layerGroup();
  camadas.light     = L.layerGroup();
  camadas.community = L.layerGroup();

  /* Preencher camadas fixas com dados */
  rebuildStaticLayers();

  /* Ocorrências iniciais */
  updateMapIncidents(filteredOccurrences());

  /* Ligar checkboxes */
  Object.keys(camadas).forEach(key=>{
    const id = checkboxIdParaCamada(key);
    const cb = document.getElementById(id);
    if(!cb) return;
    cb.addEventListener("change", ()=>{
      if(cb.checked){
        if(!mapa.hasLayer(camadas[key])) camadas[key].addTo(mapa);
      } else {
        if(mapa.hasLayer(camadas[key])) mapa.removeLayer(camadas[key]);
      }
      showToast(t("toast_layer"));
    });
  });

  setTimeout(()=>mapa.invalidateSize(), 300);
}

function checkboxIdParaCamada(key){
  return {
    police:"layerPolice", fire:"layerFire", hospital:"layerHospital",
    incidents:"layerIncidents", density:"layerDensity",
    light:"layerLight", community:"layerCommunity"
  }[key];
}

function iconePorTipo(tipo){
  const cores = {
    police:"#0d6efd", fire:"#dc3545", hospital:"#198754",
    light:"#ffc107", community:"#20c997"
  };
  const icones = {
    police:"fa-shield-halved", fire:"fa-fire", hospital:"fa-kit-medical",
    light:"fa-lightbulb", community:"fa-people-group"
  };
  const cor = cores[tipo] || "#0d6efd";
  const ico = icones[tipo] || "fa-location-dot";
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="background:${cor};width:28px;height:28px;border-radius:50%;
            display:flex;align-items:center;justify-content:center;color:#fff;
            box-shadow:0 2px 8px rgba(0,0,0,.3);font-size:.8rem;">
            <i class="fas ${ico}"></i></div>`,
    iconSize: [28,28],
    iconAnchor: [14,14]
  });
}

function coordenadaProvincia(prov){
  const c = {
    "Luanda":{lat:-8.9,lng:13.3}, "Huíla":{lat:-14.9,lng:13.5},
    "Benguela":{lat:-12.4,lng:13.5}, "Huambo":{lat:-12.8,lng:15.7},
    "Bié":{lat:-12.4,lng:16.9}, "Malanje":{lat:-9.5,lng:16.3},
    "Namibe":{lat:-15.2,lng:12.1}, "Cunene":{lat:-17.1,lng:15.7},
    "Cuando Cubango":{lat:-15.0,lng:19.0}, "Moxico":{lat:-11.8,lng:19.9},
    "Lunda Norte":{lat:-7.4,lng:20.5}, "Lunda Sul":{lat:-9.7,lng:20.4},
    "Uíge":{lat:-7.6,lng:15.1}, "Zaire":{lat:-6.1,lng:12.4},
    "Bengo":{lat:-8.6,lng:13.7}, "Cuanza Norte":{lat:-9.3,lng:14.9},
    "Cuanza Sul":{lat:-11.2,lng:13.8}, "Cabinda":{lat:-5.5,lng:12.2}
  };
  return c[prov];
}

/* Actualiza marcadores de ocorrências no mapa */
function updateMapIncidents(lista){
  if(!camadas.incidents) return;
  camadas.incidents.clearLayers();
  lista.forEach(o=>{
    const m = L.marker([o.lat, o.lng], {icon: iconePorTipo("police")})
      .bindPopup(`<strong>${o.id}</strong><br>${t("cat_"+o.tipo)}<br>${o.mun}, ${o.prov}<br>${o.data}`);
    camadas.incidents.addLayer(m);
  });
  /* Garantir que a camada está no mapa se o checkbox estiver ligado */
  const cb = document.getElementById("layerIncidents");
  if(cb && cb.checked && !mapa.hasLayer(camadas.incidents)){
    camadas.incidents.addTo(mapa);
  }
}

/* ============================================================
   6. FILTROS TERRITORIAIS EM CASCATA
   ============================================================ */
function initFilters(){
  const selProv = document.getElementById("filterProvincia");
  Object.keys(PROVINCIAS).forEach(p=>{
    const opt = document.createElement("option");
    opt.value = p; opt.textContent = p;
    selProv.appendChild(opt);
  });

  selProv.addEventListener("change", ()=>{
    const prov = selProv.value;
    filtros.provincia = prov;
    const selMun = document.getElementById("filterMunicipio");
    selMun.innerHTML = `<option value="">${t("select_municipality")}</option>`;
    if(prov){
      selMun.disabled = false;
      PROVINCIAS[prov].forEach(m=>{
        const opt = document.createElement("option");
        opt.value = m; opt.textContent = m;
        selMun.appendChild(opt);
      });
    } else {
      selMun.disabled = true;
    }
    filtros.municipio = "";
    refreshAll();
  });

  document.getElementById("filterMunicipio").addEventListener("change", e=>{
    filtros.municipio = e.target.value;
    refreshAll();
  });

  document.getElementById("filterCategoria").addEventListener("change", e=>{
    filtros.categoria = e.target.value;
    refreshAll();
  });

  document.getElementById("filterPeriodo").addEventListener("change", e=>{
    filtros.periodo = e.target.value;
    refreshAll();
  });

  document.getElementById("globalSearch").addEventListener("input", e=>{
    filtros.busca = e.target.value.toLowerCase();
    refreshAll();
  });
}

function filteredOccurrences(){
  const agora = new Date();
  return ocorrencias.filter(o=>{
    if(filtros.provincia && o.prov !== filtros.provincia) return false;
    if(filtros.municipio && o.mun !== filtros.municipio) return false;
    if(filtros.categoria && o.tipo !== filtros.categoria) return false;
    if(filtros.periodo !== "all"){
      const dias = parseInt(filtros.periodo, 10);
      const d = new Date(o.data);
      const diff = (agora - d) / (1000*60*60*24);
      if(diff > dias) return false;
    }
    if(filtros.busca){
      const txt = (o.id + " " + o.tipo + " " + o.prov + " " + o.mun).toLowerCase();
      if(!txt.includes(filtros.busca)) return false;
    }
    return true;
  });
}

function refreshAll(){
  const lista = filteredOccurrences();
  updateKpis(lista);
  renderTable(lista);
  renderCharts(lista);
  updateMapIncidents(lista);
  if(document.getElementById("modalTerritorial").classList.contains("active")){
    buildTerritorialReport();
  }
}

/* ============================================================
   7. KPIs
   ============================================================ */
function updateKpis(lista){
  document.getElementById("kpiOcorrencias").textContent = lista.length;
  document.getElementById("kpiAreas").textContent = new Set(lista.map(o=>o.prov)).size;
  document.getElementById("kpiPostos").textContent = POSTOS.filter(p=>p.tipo==="police").length;
  document.getElementById("kpiEmergencia").textContent =
    POSTOS.filter(p=>p.tipo==="fire" || p.tipo==="hospital").length;
  document.getElementById("kpiIluminacao").textContent =
    POSTOS.filter(p=>p.tipo==="light").length;
  document.getElementById("kpiAcompanhadas").textContent =
    lista.filter(o=>["confirmada","encaminhada","resolvida"].includes(o.status)).length;
}

/* ============================================================
   8. TABELA
   ============================================================ */
function renderTable(lista){
  const tbody = document.getElementById("occurrencesBody");
  if(!tbody) return;
  const listaFinal = lista || filteredOccurrences();
  tbody.innerHTML = "";
  if(listaFinal.length === 0){
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-secondary);">${t("report_no_data")}</td></tr>`;
  } else {
    listaFinal.forEach(o=>{
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${o.id}</td>
        <td>${t("cat_"+o.tipo)}</td>
        <td>${o.mun}, ${o.prov}</td>
        <td>${o.data}</td>
        <td><span class="status status-${o.status}">${t("status_"+o.status)}</span></td>
      `;
      tbody.appendChild(tr);
    });
  }
  const cnt = document.getElementById("tableCount");
  if(cnt) cnt.textContent = `${listaFinal.length} ${t("count_label")}`;
}

/* ============================================================
   9. GRÁFICOS (Chart.js)
   ============================================================ */
function initCharts(){
  const ctx1 = document.getElementById("chartCategoria").getContext("2d");
  graficoCat = new Chart(ctx1, {
    type:"bar",
    data:{
      labels:[],
      datasets:[{
        label:t("kpi_occurrences"),
        data:[],
        backgroundColor:["#0d6efd","#dc3545","#fd7e14","#6f42c1","#20c997","#198754"],
        borderRadius:6
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{y:{beginAtZero:true, ticks:{precision:0}}}
    }
  });

  const ctx2 = document.getElementById("chartTempo").getContext("2d");
  graficoTempo = new Chart(ctx2, {
    type:"line",
    data:{
      labels:[],
      datasets:[{
        label:t("kpi_occurrences"),
        data:[],
        borderColor:"#0d6efd",
        backgroundColor:"rgba(13,110,253,.15)",
        fill:true, tension:.35, pointRadius:4
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      scales:{y:{beginAtZero:true, ticks:{precision:0}}}
    }
  });
}

function renderCharts(lista){
  if(!graficoCat || !graficoTempo) return;
  const cats = ["criminalidade","violencia","rodoviaria","urbana","social","civil"];
  graficoCat.data.labels = cats.map(c=>t("cat_"+c));
  graficoCat.data.datasets[0].data = cats.map(c=>lista.filter(o=>o.tipo===c).length);
  graficoCat.data.datasets[0].label = t("kpi_occurrences");
  graficoCat.update();

  const porData = {};
  lista.forEach(o=>{ porData[o.data] = (porData[o.data]||0)+1; });
  const datas = Object.keys(porData).sort();
  graficoTempo.data.labels = datas;
  graficoTempo.data.datasets[0].data = datas.map(d=>porData[d]);
  graficoTempo.data.datasets[0].label = t("kpi_occurrences");
  graficoTempo.update();
}

/* ============================================================
   10. CARROSSEL
   ============================================================ */
let carouselIdx = 0;
function initCarousel(){
  const track = document.getElementById("carouselTrack");
  const slides = track.children.length;
  const dots = document.getElementById("carouselDots");
  for(let i=0;i<slides;i++){
    const d = document.createElement("div");
    d.className = "dot" + (i===0?" active":"");
    d.addEventListener("click", ()=>goSlide(i));
    dots.appendChild(d);
  }
  document.getElementById("carouselPrev").addEventListener("click", ()=>goSlide(carouselIdx-1));
  document.getElementById("carouselNext").addEventListener("click", ()=>goSlide(carouselIdx+1));
  setInterval(()=>goSlide(carouselIdx+1), 6000);
}
function goSlide(i){
  const track = document.getElementById("carouselTrack");
  const slides = track.children.length;
  carouselIdx = (i + slides) % slides;
  track.style.transform = `translateX(-${carouselIdx*100}%)`;
  document.querySelectorAll(".dot").forEach((d,idx)=>{
    d.classList.toggle("active", idx===carouselIdx);
  });
}

/* ============================================================
   11. MODAIS + FORMULÁRIOS
   ============================================================ */
function initModals(){
  document.querySelectorAll("[data-close]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      document.getElementById(btn.getAttribute("data-close")).classList.remove("active");
    });
  });
  document.querySelectorAll(".modal-overlay").forEach(ov=>{
    ov.addEventListener("click", e=>{
      if(e.target === ov) ov.classList.remove("active");
    });
  });

  document.getElementById("btnReport").addEventListener("click", ()=>{
    const selProv = document.getElementById("formProvincia");
    selProv.innerHTML = "";
    Object.keys(PROVINCIAS).forEach(p=>{
      const o = document.createElement("option");
      o.value = p; o.textContent = p; selProv.appendChild(o);
    });
    fillFormMunicipios();
    document.getElementById("modalReport").classList.add("active");
  });

  document.getElementById("formProvincia").addEventListener("change", fillFormMunicipios);

  document.getElementById("btnSubmitReport").addEventListener("click", ()=>{
    const tipo = document.getElementById("formTipo").value;
    const prov = document.getElementById("formProvincia").value;
    const mun  = document.getElementById("formMunicipio").value;
    const desc = document.getElementById("formDescricao").value.trim();
    if(!mun){ showToast(t("select_municipality")); return; }

    const coord = coordenadaProvincia(prov) || {lat:-12.5,lng:17.5};
    const nova = {
      id: "OC-" + (1000 + ocorrencias.length + 1),
      tipo, prov, mun,
      lat: coord.lat + (Math.random()-0.5)*0.3,
      lng: coord.lng + (Math.random()-0.5)*0.3,
      data: new Date().toISOString().slice(0,10),
      status: "recebida"
    };
    ocorrencias.unshift(nova);
    document.getElementById("modalReport").classList.remove("active");
    document.getElementById("formDescricao").value = "";
    refreshAll();
    showToast(t("toast_saved"));
  });

  document.getElementById("btnReportTerritorial").addEventListener("click", ()=>{
    buildTerritorialReport();
    document.getElementById("modalTerritorial").classList.add("active");
    setTimeout(()=>{
      if(graficoRadar) graficoRadar.resize();
    }, 150);
  });
  document.getElementById("btnPrintTerritorial").addEventListener("click", ()=>{
    window.print();
  });
}

function fillFormMunicipios(){
  const prov = document.getElementById("formProvincia").value;
  const sel = document.getElementById("formMunicipio");
  sel.innerHTML = "";
  (PROVINCIAS[prov]||[]).forEach(m=>{
    const o = document.createElement("option");
    o.value = m; o.textContent = m; sel.appendChild(o);
  });
}

/* ============================================================
   12. RELATÓRIO TERRITORIAL + RADAR CHART
   ============================================================ */
function buildTerritorialReport(){
  const lista = filteredOccurrences();
  const body = document.getElementById("territorialBody");
  if(lista.length === 0){
    body.innerHTML = `<p style="color:var(--text-secondary);">${t("report_no_data")}</p>`;
    if(graficoRadar){ graficoRadar.destroy(); graficoRadar = null; }
    return;
  }
  const porCat = {};
  lista.forEach(o=>{ porCat[o.tipo] = (porCat[o.tipo]||0)+1; });
  const porProv = {};
  lista.forEach(o=>{ porProv[o.prov] = (porProv[o.prov]||0)+1; });

  let html = `
    <h4 style="margin-bottom:8px;">${t("report_summary")}</h4>
    <p style="margin-bottom:1rem;"><strong>${t("report_total")}:</strong> ${lista.length}</p>

    <h4 style="margin-bottom:8px;">${t("radar_title")}</h4>
    <div class="radar-container"><canvas id="radarTerritorial"></canvas></div>

    <h4 style="margin-bottom:8px;">${t("report_by_cat")}</h4>
    <table style="margin-bottom:1rem;">
      <tbody>
        ${Object.keys(porCat).map(c=>`<tr><td>${t("cat_"+c)}</td><td style="text-align:right;">${porCat[c]}</td></tr>`).join("")}
      </tbody>
    </table>
    <h4 style="margin-bottom:8px;">${t("report_by_prov")}</h4>
    <table>
      <tbody>
        ${Object.keys(porProv).map(p=>`<tr><td>${p}</td><td style="text-align:right;">${porProv[p]}</td></tr>`).join("")}
      </tbody>
    </table>
  `;
  body.innerHTML = html;

  /* Renderizar radar */
  const cats = ["criminalidade","violencia","rodoviaria","urbana","social","civil"];
  const dados = cats.map(c=> porCat[c] || 0);
  const ctx = document.getElementById("radarTerritorial").getContext("2d");

  if(graficoRadar){ graficoRadar.destroy(); graficoRadar = null; }

  graficoRadar = new Chart(ctx, {
    type:"radar",
    data:{
      labels: cats.map(c=>t("cat_"+c)),
      datasets:[{
        label: t("report_total"),
        data: dados,
        backgroundColor:"rgba(13,110,253,.2)",
        borderColor:"#0d6efd",
        borderWidth:2,
        pointBackgroundColor:"#0d6efd",
        pointBorderColor:"#fff",
        pointRadius:4
      }]
    },
    options:{
      responsive:true,
      maintainAspectRatio:false,
      scales:{
        r:{
          beginAtZero:true,
          ticks:{ precision:0 },
          pointLabels:{ font:{ size:11 } }
        }
      },
      plugins:{
        legend:{ display:false }
      }
    }
  });
}

/* ============================================================
   13. NOTIFICAÇÕES, TEMA, IDIOMA, MENU
   ============================================================ */
function initHeader(){
  const notifBtn = document.getElementById("notifBtn");
  const notifDd = document.getElementById("notifDropdown");
  notifBtn.addEventListener("click", e=>{
    e.stopPropagation();
    notifDd.classList.toggle("active");
  });
  document.addEventListener("click", ()=>{
    notifDd.classList.remove("active");
  });
  notifDd.addEventListener("click", e=>e.stopPropagation());
  document.querySelectorAll(".notif-item").forEach(n=>{
    n.addEventListener("click", ()=> n.classList.remove("unread"));
  });

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  function applyTheme(dark){
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    themeIcon.className = dark ? "fas fa-sun" : "fas fa-moon";
    localStorage.setItem("kimbara_theme", dark ? "dark" : "light");
  }
  const savedTheme = localStorage.getItem("kimbara_theme");
  applyTheme(savedTheme === "dark");
  themeToggle.addEventListener("click", ()=>{
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    applyTheme(!isDark);
  });

  const langSelect = document.getElementById("langSelect");
  langSelect.value = currentLang;
  langSelect.addEventListener("change", e=>{
    currentLang = e.target.value;
    localStorage.setItem("kimbara_lang", currentLang);
    applyTranslations();
    showToast(t("toast_lang"));
  });

  document.getElementById("menuToggle").addEventListener("click", ()=>{
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("btnResetMap").addEventListener("click", ()=>{
    if(mapa) mapa.setView([-12.5,17.5], 6);
  });

  document.getElementById("settingsBtn").addEventListener("click", ()=>{
    showToast("KIMBARA • v1.0");
  });
}

/* ============================================================
   14. TOAST
   ============================================================ */
let toastTimer;
function showToast(msg){
  const tEl = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = msg;
  tEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>tEl.classList.remove("show"), 3000);
}

/* ============================================================
   15. ARRANQUE
   ============================================================ */
document.addEventListener("DOMContentLoaded", ()=>{
  initMap();
  initFilters();
  initCharts();
  initCarousel();
  initModals();
  initHeader();
  applyTranslations();
  refreshAll();
});
