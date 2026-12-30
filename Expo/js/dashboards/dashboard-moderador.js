/* ===================== I18N ===================== */
const I18N = {
  pt:{
    logo_sub:"Moderador de Conteúdos", role_moderador:"Moderador",
    nav_painel:"Painel de moderação", nav_fila:"Fila de revisão", nav_sinalizadas:"Comunicações sinalizadas",
    nav_suspeitos:"Conteúdos suspeitos", nav_duplicados:"Duplicados", nav_denuncias:"Denúncias",
    nav_historico:"Histórico de decisões", nav_relatorios:"Relatórios", nav_regras:"Regras de moderação",
    nav_provincias:"Províncias e Municípios", menu_perfil:"Perfil",
    search_ph:"Pesquisar no módulo...", conn_online:"Ligado ao núcleo KIMBARA",
    hero_sub:"Bem-vindo ao KIMBARA — valide, sinalize, corrija a qualidade e encaminhe casos que exigem análise.",
    card_pendentes:"Pendentes de revisão", card_analise:"Em análise", card_validados:"Validados",
    card_rejeitados:"Rejeitados", card_encaminhados:"Encaminhados", card_aguarda:"Aguardam revisão adicional",
    fila_titulo:"Fila de revisão", col_ref:"Referência", col_tipo:"Tipo", col_data:"Data", col_motivo:"Motivo",
    col_estado:"Estado", col_resp:"Responsável",
    nexa_disponivel:"Disponível", nexa_intro:"Assistente de moderação. Pode resumir motivos, identificar campos em falta, comparar duplicados e explicar regras.",
    nexa_note:"A NEXA não rejeita automaticamente casos de assistência. Casos relevantes são revistos por uma pessoa.",
    tips_titulo:"Boas práticas", tip1:"Valide apenas com fundamento registado.", tip2:"Preserve a rastreabilidade do conteúdo original.", tip3:"Encaminhe casos que exijam análise superior.",
    footer_privacy:"Privacidade e Proteção de Dados", footer_terms:"Termos de Utilização", footer_contact:"Fale Connosco",
    voice_toggle:"Voz", mode_text:"Texto", mode_audio:"Áudio", chat_ph:"Escreva...", nexa_gallery:"Galeria de Avatares da NEXA",
    upload_avatar:"Carregar", profile_title:"Perfil", profile_name:"Nome", profile_gallery:"Galeria", remove_avatar:"Remover",
    change_password:"Alterar senha", logout:"Terminar sessão", cancel:"Cancelar", save:"Guardar", notifications:"Notificações",
    rel_radar1:"Distribuição por Estado", rel_radar2:"Qualidade da Moderação", rel_radar3:"Distribuição por Província", rel_radar4:"Tempo de Resolução",
    reset_charts:"Reinicializar Dados Simulados", prov_titulo:"Províncias de Angola",
    saudacao_madrugada:"Boa madrugada", saudacao_dia:"Bom dia", saudacao_tarde:"Boa tarde", saudacao_noite:"Boa noite"
  },
  en:{
    logo_sub:"Content Moderator", role_moderador:"Moderator",
    nav_painel:"Moderation Dashboard", nav_fila:"Review Queue", nav_sinalizadas:"Flagged Communications",
    nav_suspeitos:"Suspicious Content", nav_duplicados:"Duplicates", nav_denuncias:"Reports",
    nav_historico:"Decision History", nav_relatorios:"Reports", nav_regras:"Moderation Rules",
    nav_provincias:"Provinces and Municipalities", menu_perfil:"Profile",
    search_ph:"Search in module...", conn_online:"Connected to KIMBARA core",
    hero_sub:"Welcome to KIMBARA — validate, flag, correct quality and forward cases that require analysis.",
    card_pendentes:"Pending review", card_analise:"Under analysis", card_validados:"Validated",
    card_rejeitados:"Rejected", card_encaminhados:"Forwarded", card_aguarda:"Awaiting further review",
    fila_titulo:"Review Queue", col_ref:"Reference", col_tipo:"Type", col_data:"Date", col_motivo:"Reason",
    col_estado:"Status", col_resp:"Reviewer",
    nexa_disponivel:"Available", nexa_intro:"Moderation assistant. Can summarize reasons, identify missing fields, compare duplicates and explain rules.",
    nexa_note:"NEXA does not automatically reject assistance cases. Relevant cases are reviewed by a person.",
    tips_titulo:"Best practices", tip1:"Validate only with recorded grounds.", tip2:"Preserve traceability of original content.", tip3:"Forward cases requiring higher analysis.",
    footer_privacy:"Privacy and Data Protection", footer_terms:"Terms of Use", footer_contact:"Contact Us",
    voice_toggle:"Voice", mode_text:"Text", mode_audio:"Audio", chat_ph:"Type...", nexa_gallery:"NEXA Avatar Gallery",
    upload_avatar:"Upload", profile_title:"Profile", profile_name:"Name", profile_gallery:"Gallery", remove_avatar:"Remove",
    change_password:"Change password", logout:"Log out", cancel:"Cancel", save:"Save", notifications:"Notifications",
    rel_radar1:"Distribution by Status", rel_radar2:"Moderation Quality", rel_radar3:"Distribution by Province", rel_radar4:"Resolution Time",
    reset_charts:"Reset Simulated Data", prov_titulo:"Angola Provinces",
    saudacao_madrugada:"Good early morning", saudacao_dia:"Good morning", saudacao_tarde:"Good afternoon", saudacao_noite:"Good evening"
  },
  fr:{
    logo_sub:"Modérateur de Contenu", role_moderador:"Modérateur",
    nav_painel:"Tableau de modération", nav_fila:"File de révision", nav_sinalizadas:"Communications signalées",
    nav_suspeitos:"Contenus suspects", nav_duplicados:"Doublons", nav_denuncias:"Signalements",
    nav_historico:"Historique des décisions", nav_relatorios:"Rapports", nav_regras:"Règles de modération",
    nav_provincias:"Provinces et Municipalités", menu_perfil:"Profil",
    search_ph:"Rechercher dans le module...", conn_online:"Connecté au noyau KIMBARA",
    hero_sub:"Bienvenue à KIMBARA — validez, signalez, corrigez la qualité et transmettez les cas nécessitant une analyse.",
    card_pendentes:"En attente de révision", card_analise:"En analyse", card_validados:"Validés",
    card_rejeitados:"Rejetés", card_encaminhados:"Transmis", card_aguarda:"En attente de révision supplémentaire",
    fila_titulo:"File de révision", col_ref:"Référence", col_tipo:"Type", col_data:"Date", col_motivo:"Motif",
    col_estado:"Statut", col_resp:"Responsable",
    nexa_disponivel:"Disponible", nexa_intro:"Assistant de modération. Peut résumer les motifs, identifier les champs manquants, comparer les doublons et expliquer les règles.",
    nexa_note:"NEXA ne rejette pas automatiquement les cas d'assistance. Les cas pertinents sont examinés par une personne.",
    tips_titulo:"Bonnes pratiques", tip1:"Validez uniquement avec un fondement enregistré.", tip2:"Préservez la traçabilité du contenu original.", tip3:"Transmettez les cas nécessitant une analyse supérieure.",
    footer_privacy:"Confidentialité et Protection des Données", footer_terms:"Conditions d'Utilisation", footer_contact:"Contactez-nous",
    voice_toggle:"Voix", mode_text:"Texte", mode_audio:"Audio", chat_ph:"Écrire...", nexa_gallery:"Galerie d'Avatars NEXA",
    upload_avatar:"Télécharger", profile_title:"Profil", profile_name:"Nom", profile_gallery:"Galerie", remove_avatar:"Supprimer",
    change_password:"Changer le mot de passe", logout:"Déconnexion", cancel:"Annuler", save:"Enregistrer", notifications:"Notifications",
    rel_radar1:"Répartition par Statut", rel_radar2:"Qualité de la Modération", rel_radar3:"Répartition par Province", rel_radar4:"Temps de Résolution",
    reset_charts:"Réinitialiser les Données Simulées", prov_titulo:"Provinces d'Angola",
    saudacao_madrugada:"Bon petit matin", saudacao_dia:"Bonjour", saudacao_tarde:"Bon après-midi", saudacao_noite:"Bonsoir"
  },
  es:{
    logo_sub:"Moderador de Contenido", role_moderador:"Moderador",
    nav_painel:"Panel de moderación", nav_fila:"Cola de revisión", nav_sinalizadas:"Comunicaciones señaladas",
    nav_suspeitos:"Contenidos sospechosos", nav_duplicados:"Duplicados", nav_denuncias:"Denuncias",
    nav_historico:"Historial de decisiones", nav_relatorios:"Informes", nav_regras:"Reglas de moderación",
    nav_provincias:"Provincias y Municipios", menu_perfil:"Perfil",
    search_ph:"Buscar en el módulo...", conn_online:"Conectado al núcleo KIMBARA",
    hero_sub:"Bienvenido a KIMBARA — valide, señale, corrija la calidad y derive casos que requieren análisis.",
    card_pendentes:"Pendientes de revisión", card_analise:"En análisis", card_validados:"Validados",
    card_rejeitados:"Rechazados", card_encaminhados:"Derivados", card_aguarda:"En espera de revisión adicional",
    fila_titulo:"Cola de revisión", col_ref:"Referencia", col_tipo:"Tipo", col_data:"Fecha", col_motivo:"Motivo",
    col_estado:"Estado", col_resp:"Responsable",
    nexa_disponivel:"Disponible", nexa_intro:"Asistente de moderación. Puede resumir motivos, identificar campos faltantes, comparar duplicados y explicar reglas.",
    nexa_note:"NEXA no rechaza automáticamente los casos de asistencia. Los casos relevantes son revisados por una persona.",
    tips_titulo:"Buenas prácticas", tip1:"Valide solo con fundamento registrado.", tip2:"Preserve la trazabilidad del contenido original.", tip3:"Derive casos que requieran análisis superior.",
    footer_privacy:"Privacidad y Protección de Datos", footer_terms:"Términos de Uso", footer_contact:"Contáctenos",
    voice_toggle:"Voz", mode_text:"Texto", mode_audio:"Audio", chat_ph:"Escriba...", nexa_gallery:"Galería de Avatares NEXA",
    upload_avatar:"Subir", profile_title:"Perfil", profile_name:"Nombre", profile_gallery:"Galería", remove_avatar:"Eliminar",
    change_password:"Cambiar contraseña", logout:"Cerrar sesión", cancel:"Cancelar", save:"Guardar", notifications:"Notificaciones",
    rel_radar1:"Distribución por Estado", rel_radar2:"Calidad de la Moderación", rel_radar3:"Distribución por Provincia", rel_radar4:"Tiempo de Resolución",
    reset_charts:"Reiniciar Datos Simulados", prov_titulo:"Provincias de Angola",
    saudacao_madrugada:"Buenas madrugadas", saudacao_dia:"Buenos días", saudacao_tarde:"Buenas tardes", saudacao_noite:"Buenas noches"
  },
  kmb:{
    logo_sub:"Mukandu wa Mikanda", role_moderador:"Mukandu",
    nav_painel:"Kitala kya Mukandu", nav_fila:"Mpangu ya Kulonga", nav_sinalizadas:"Mikanda ya Kusoneka",
    nav_suspeitos:"Mikanda ya Kukwa", nav_duplicados:"Mikanda ya Kukatuka", nav_denuncias:"Miseka",
    nav_historico:"Mvutukilu ya Mikanda", nav_relatorios:"Milonga", nav_regras:"Mijila ya Mukandu",
    nav_provincias:"Mbanza ni Misanda", menu_perfil:"Mukanda wa Muntu",
    search_ph:"Sosa mu kifu...", conn_online:"Kukwata ku KIMBARA",
    hero_sub:"Mukwetu mu KIMBARA — longa, soneka, lungisa ni tuma mikanda ya kulonga.",
    card_pendentes:"Ya Kulonga", card_analise:"Mu Kulonga", card_validados:"Ya Longwa",
    card_rejeitados:"Ya Kanwa", card_encaminhados:"Ya Tumwa", card_aguarda:"Ya Kulonga Kwá",
    fila_titulo:"Mpangu ya Kulonga", col_ref:"Ngombe", col_tipo:"Kifu", col_data:"Ntangu", col_motivo:"Kibanga",
    col_estado:"Kizumba", col_resp:"Mukandu",
    nexa_disponivel:"Izi", nexa_intro:"Nlongi wa Mukandu. I longa kibanga, sosa mifu ya kukonda, kukatuka ni kulonga mijila.",
    nexa_note:"NEXA ki kanwa mikanda ya kusundula. Mikanda ya kulonga i longwa ni muntu.",
    tips_titulo:"Mijila ya kulonga", tip1:"Longa ni kibanga ya kusoneka.", tip2:"Bika mvutukilu ya kifu.", tip3:"Tuma mikanda ya kulonga kwá.",
    footer_privacy:"Nkindo ni Kulunda Mikanda", footer_terms:"Mijila ya Kusadila", footer_contact:"Sola ni Etu",
    voice_toggle:"Mazu", mode_text:"Mikanda", mode_audio:"Mazu", chat_ph:"Soneka...", nexa_gallery:"Galeria ya NEXA",
    upload_avatar:"Tuma", profile_title:"Mukanda", profile_name:"Dizina", profile_gallery:"Galeria", remove_avatar:"Katula",
    change_password:"Alulula mfundo", logout:"Kutuka", cancel:"Kukatula", save:"Bika", notifications:"Miseka",
    rel_radar1:"Kukatuka mu Kizumba", rel_radar2:"Kulunga kwa Mukandu", rel_radar3:"Kukatuka mu Mbanza", rel_radar4:"Ntangu ya Kulonga",
    reset_charts:"Alulula Mikanda", prov_titulo:"Mbanza za Angola",
    saudacao_madrugada:"Madi ye kubuka", saudacao_dia:"Madi ye ntangu", saudacao_tarde:"Madi ye kati", saudacao_noite:"Madi ye mpinda"
  },
  umb:{
    logo_sub:"Olondjandu wa Okulonga", role_moderador:"Olondjandu",
    nav_painel:"Epangu ly Okulonga", nav_fila:"Olondjandu wa Okulonga", nav_sinalizadas:"Ondaka y Okusoneka",
    nav_suspeitos:"Ondaka y Okukwa", nav_duplicados:"Ondaka y Okukatuka", nav_denuncias:"Ondaka y Okulandula",
    nav_historico:"Ombutukilu y Okulonga", nav_relatorios:"Ombilipili", nav_regras:"Olondjila y Okulonga",
    nav_provincias:"Ombonza ni Ovisanda", menu_perfil:"Eseke ly Omuntu",
    search_ph:"Sosa mu kifu...", conn_online:"Okukwata ku KIMBARA",
    hero_sub:"Ombonde mu KIMBARA — olonga, soneka, lungisa ni tuma olondaka ya okulonga.",
    card_pendentes:"Y Okulonga", card_analise:"Mu Okulonga", card_validados:"Y Olongwa",
    card_rejeitados:"Y Okanwa", card_encaminhados:"Y Otumwa", card_aguarda:"Y Okulonga Kwa",
    fila_titulo:"Olondjandu wa Okulonga", col_ref:"Onjimbo", col_tipo:"Eseke", col_data:"Okalunga", col_motivo:"Esimbu",
    col_estado:"Ekipunda", col_resp:"Olondjandu",
    nexa_disponivel:"Izi", nexa_intro:"Onlongi wa Okulonga. Olonga esimbu, sosa ovifu, kukatuka ni okulonga olondjila.",
    nexa_note:"NEXA ka kanwa olondaka ya okusundula. Olondaka ya okulonga olongwa ni omuntu.",
    tips_titulo:"Olondjila y okulonga", tip1:"Longa ni esimbu ly okusoneka.", tip2:"Teka ombutukilu y ondaka.", tip3:"Tuma olondaka ya okulonga kwa.",
    footer_privacy:"Eseke ni Okulunda Ondaka", footer_terms:"Olondjila y Okusadila", footer_contact:"Sola ni Etu",
    voice_toggle:"Ondaka", mode_text:"Ondaka", mode_audio:"Ondaka", chat_ph:"Soneka...", nexa_gallery:"Galeria ya NEXA",
    upload_avatar:"Tuma", profile_title:"Eseke", profile_name:"Dizina", profile_gallery:"Galeria", remove_avatar:"Katula",
    change_password:"Alulula mfundo", logout:"Kutuka", cancel:"Kukatula", save:"Beka", notifications:"Ombilipili",
    rel_radar1:"Kukatuka mu Ekipunda", rel_radar2:"Okulunga kwa Okulonga", rel_radar3:"Kukatuka mu Ombonza", rel_radar4:"Okalunga ka Okulonga",
    reset_charts:"Alulula Ondaka", prov_titulo:"Ombonza za Angola",
    saudacao_madrugada:"Madi ye kubuka", saudacao_dia:"Madi ye ntangu", saudacao_tarde:"Madi ye kati", saudacao_noite:"Madi ye mpinda"
  },
  tch:{
    logo_sub:"Mukandu wa Mikanda", role_moderador:"Mukandu",
    nav_painel:"Kitala kya Mukandu", nav_fila:"Mpangu ya Kulonga", nav_sinalizadas:"Mikanda ya Kusoneka",
    nav_suspeitos:"Mikanda ya Kukwa", nav_duplicados:"Mikanda ya Kukatuka", nav_denuncias:"Miseka",
    nav_historico:"Mvutukilu ya Mikanda", nav_relatorios:"Milonga", nav_regras:"Mijila ya Mukandu",
    nav_provincias:"Mbanza ni Misanda", menu_perfil:"Mukanda wa Muntu",
    search_ph:"Sosa mu kifu...", conn_online:"Kukwata ku KIMBARA",
    hero_sub:"Mukwetu mu KIMBARA — longa, soneka, lungisa ni tuma mikanda ya kulonga.",
    card_pendentes:"Ya Kulonga", card_analise:"Mu Kulonga", card_validados:"Ya Longwa",
    card_rejeitados:"Ya Kanwa", card_encaminhados:"Ya Tumwa", card_aguarda:"Ya Kulonga Kwá",
    fila_titulo:"Mpangu ya Kulonga", col_ref:"Ngombe", col_tipo:"Kifu", col_data:"Ntangu", col_motivo:"Kibanga",
    col_estado:"Kizumba", col_resp:"Mukandu",
    nexa_disponivel:"Izi", nexa_intro:"Nlongi wa Mukandu. I longa kibanga, sosa mifu ya kukonda, kukatuka ni kulonga mijila.",
    nexa_note:"NEXA ki kanwa mikanda ya kusundula. Mikanda ya kulonga i longwa ni muntu.",
    tips_titulo:"Mijila ya kulonga", tip1:"Longa ni kibanga ya kusoneka.", tip2:"Bika mvutukilu ya kifu.", tip3:"Tuma mikanda ya kulonga kwá.",
    footer_privacy:"Nkindo ni Kulunda Mikanda", footer_terms:"Mijila ya Kusadila", footer_contact:"Sola ni Etu",
    voice_toggle:"Mazu", mode_text:"Mikanda", mode_audio:"Mazu", chat_ph:"Soneka...", nexa_gallery:"Galeria ya NEXA",
    upload_avatar:"Tuma", profile_title:"Mukanda", profile_name:"Dizina", profile_gallery:"Galeria", remove_avatar:"Katula",
    change_password:"Alulula mfundo", logout:"Kutuka", cancel:"Kukatula", save:"Bika", notifications:"Miseka",
    rel_radar1:"Kukatuka mu Kizumba", rel_radar2:"Kulunga kwa Mukandu", rel_radar3:"Kukatuka mu Mbanza", rel_radar4:"Ntangu ya Kulonga",
    reset_charts:"Alulula Mikanda", prov_titulo:"Mbanza za Angola",
    saudacao_madrugada:"Madi ye kubuka", saudacao_dia:"Madi ye ntangu", saudacao_tarde:"Madi ye kati", saudacao_noite:"Madi ye mpinda"
  }
};
let currentLang = 'pt';
function applyLang(lang){
  currentLang = lang;
  const t = I18N[lang] || I18N.pt;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.getAttribute('data-i18n');
    if(t[k]) el.textContent = t[k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    const k = el.getAttribute('data-i18n-ph');
    if(t[k]) el.placeholder = t[k];
  });
  updateGreeting();
}
/* ===================== GREETING ===================== */
function updateGreeting(){
  const h = new Date().getHours();
  const t = I18N[currentLang] || I18N.pt;
  let key = 'saudacao_tarde';
  if(h>=0 && h<6) key='saudacao_madrugada';
  else if(h>=6 && h<12) key='saudacao_dia';
  else if(h>=12 && h<18) key='saudacao_tarde';
  else key='saudacao_noite';
  const name = localStorage.getItem('kim_name') || 'Moderador';
  document.getElementById('greeting').textContent = `${t[key]}, ${name}.`;
}
/* ===================== THEME ===================== */
function toggleTheme(){
  const b = document.body;
  const dark = b.getAttribute('data-theme')==='dark';
  b.setAttribute('data-theme', dark?'light':'dark');
  document.getElementById('themeBtn').innerHTML = dark?'<i class="fa-solid fa-moon"></i>':'<i class="fa-solid fa-sun"></i>';
  localStorage.setItem('kim_theme', dark?'light':'dark');
}
if(localStorage.getItem('kim_theme')==='dark'){ document.body.setAttribute('data-theme','dark'); }
/* ===================== SIDEBAR ===================== */
document.getElementById('collapseBtn').onclick = ()=>{
  document.getElementById('sidebar').classList.toggle('collapsed');
  document.getElementById('mainContent').classList.toggle('expanded');
};
document.getElementById('hamburgerBtn').onclick = ()=>{
  document.getElementById('sidebar').classList.toggle('mobile-open');
  document.getElementById('sidebarOverlay').classList.toggle('visible');
};
document.getElementById('sidebarOverlay').onclick = ()=>{
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sidebarOverlay').classList.remove('visible');
};
document.querySelectorAll('#sideNav .nav-link').forEach(link=>{
  link.onclick = ()=>{
    document.querySelectorAll('#sideNav .nav-link').forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
    const tab = link.getAttribute('data-tab');
    document.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('active'));
    document.getElementById('tab-'+tab).classList.add('active');
    if(tab==='provincias') initMap();
    if(tab==='relatorios') initCharts();
    if(window.innerWidth<992){ document.getElementById('sidebar').classList.remove('mobile-open'); document.getElementById('sidebarOverlay').classList.remove('visible'); }
  };
});
/* ===================== DATA ===================== */
const FILA_DATA = [
  {ref:'KIM-001', tipo:'Assistência', data:'2025-01-10', motivo:'Inconsistência de dados', estado:'pendente', resp:'—'},
  {ref:'KIM-002', tipo:'Denúncia', data:'2025-01-11', motivo:'Duplicado suspeito', estado:'analise', resp:'Moderador'},
  {ref:'KIM-003', tipo:'Comunicação', data:'2025-01-12', motivo:'Campo em falta', estado:'pendente', resp:'—'},
  {ref:'KIM-004', tipo:'Assistência', data:'2025-01-13', motivo:'Localização inválida', estado:'aguarda', resp:'Moderador'},
  {ref:'KIM-005', tipo:'Denúncia', data:'2025-01-14', motivo:'Conteúdo sensível', estado:'analise', resp:'Moderador'},
  {ref:'KIM-006', tipo:'Comunicação', data:'2025-01-15', motivo:'Suspeita de fraude', estado:'pendente', resp:'—'}
];
const HISTORICO = [];
function renderFila(){
  const tbody = document.getElementById('filaBody');
  const tbody2 = document.getElementById('filaBody2');
  const badge = {pendente:'status-pendente', analise:'status-analise', validado:'status-validado', rejeitado:'status-rejeitado', encaminhado:'status-encaminhado', aguarda:'status-aguarda'};
  const html = FILA_DATA.map((r,i)=>`
    <tr>
      <td>${r.ref}</td><td>${r.tipo}</td><td>${r.data}</td><td>${r.motivo}</td>
      <td><span class="status-badge ${badge[r.estado]||''}">${r.estado}</span></td>
      <td>${r.resp}</td>
      <td>
        <button class="action-btn btn-validar" onclick="decidir(${i},'validado')">Validar</button>
        <button class="action-btn btn-esclarecer" onclick="decidir(${i},'analise')">Esclarecer</button>
        <button class="action-btn btn-sinalizar" onclick="decidir(${i},'aguarda')">Sinalizar</button>
        <button class="action-btn btn-duplicado" onclick="decidir(${i},'duplicado')">Duplicado</button>
        <button class="action-btn btn-rejeitar" onclick="decidir(${i},'rejeitado')">Rejeitar</button>
        <button class="action-btn btn-encaminhar" onclick="decidir(${i},'encaminhado')">Encaminhar</button>
      </td>
    </tr>`).join('');
  tbody.innerHTML = html;
  tbody2.innerHTML = html;
}
function decidir(i, estado){
  FILA_DATA[i].estado = estado;
  FILA_DATA[i].resp = localStorage.getItem('kim_name') || 'Moderador';
  HISTORICO.push({ref:FILA_DATA[i].ref, estado, data:new Date().toISOString()});
  renderFila(); renderHistorico();
}
function renderHistorico(){
  document.getElementById('historicoList').innerHTML = HISTORICO.length? HISTORICO.map(h=>`<div class="regra-item"><strong>${h.ref}</strong> → ${h.estado} <small>${h.data}</small></div>`).join('') : '<p class="text-muted">Sem decisões registadas.</p>';
}
/* ===================== REGRAS ===================== */
const REGRAS = [
  'Validar apenas com fundamento registado.',
  'Preserve a rastreabilidade do conteúdo original.',
  'Encaminhe casos que exijam análise superior.',
  'A NEXA não rejeita automaticamente casos de assistência.',
  'Todas as decisões devem ser registadas para auditoria.'
];
function renderRegras(){
  document.getElementById('regrasList').innerHTML = REGRAS.map(r=>`<div class="regra-item"><i class="fa-solid fa-check text-success me-1"></i>${r}</div>`).join('');
}
/* ===================== PROVINCIAS + MAP ===================== */
const PROVINCIAS = [
  {nome:'Bengo', lat:-8.7, lng:13.6}, {nome:'Benguela', lat:-12.5, lng:13.4},
  {nome:'Bié', lat:-12.5, lng:17.5}, {nome:'Cabinda', lat:-5.0, lng:12.2},
  {nome:'Cuando Cubango', lat:-16.0, lng:19.0}, {nome:'Cuanza Norte', lat:-9.3, lng:14.8},
  {nome:'Cuanza Sul', lat:-11.2, lng:14.5}, {nome:'Cunene', lat:-16.5, lng:15.5},
  {nome:'Huambo', lat:-12.8, lng:15.7}, {nome:'Huíla', lat:-15.0, lng:13.5},
  {nome:'Luanda', lat:-8.84, lng:13.23}, {nome:'Lunda Norte', lat:-8.0, lng:19.5},
  {nome:'Lunda Sul', lat:-10.0, lng:20.5}, {nome:'Malanje', lat:-9.5, lng:16.5},
  {nome:'Moxico', lat:-13.0, lng:21.5}, {nome:'Namibe', lat:-15.2, lng:12.2},
  {nome:'Uíge', lat:-7.6, lng:15.0}, {nome:'Zaire', lat:-6.5, lng:13.0}
];
let map, markers = [];
function initMap(){
  if(map) return;
  map = L.map('map').setView([-11.2, 17.8], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(map);
  PROVINCIAS.forEach(p=>{
    const m = L.marker([p.lat,p.lng]).addTo(map).bindPopup(`<strong>${p.nome}</strong>`);
    markers.push(m);
  });
  const list = document.getElementById('provinciaList');
  list.innerHTML = PROVINCIAS.map((p,i)=>`<div class="provincia-item" onclick="focusProvincia(${i})">${p.nome}</div>`).join('');
}
function focusProvincia(i){
  const p = PROVINCIAS[i];
  map.setView([p.lat,p.lng], 8);
  markers[i].openPopup();
  document.getElementById('mapInfo').textContent = `Província: ${p.nome} — Jurisdição atualizada.`;
  document.querySelectorAll('.provincia-item').forEach((el,idx)=>el.classList.toggle('active', idx===i));
}
/* ===================== RADAR CHARTS ===================== */
let charts = {};
const CHART_DATA = {
  radarEstado:{labels:['Pendentes','Em análise','Validados','Rejeitados','Encaminhados','Aguarda'],data:[6,4,12,3,5,2]},
  radarQualidade:{labels:['Precisão','Rastreabilidade','Fundamento','Rapidez','Conformidade','Auditoria'],data:[80,90,75,70,85,95]},
  radarProvincia:{labels:['Luanda','Benguela','Huíla','Huambo','Bié','Moxico'],data:[12,8,6,5,4,3]},
  radarTempo:{labels:['<1h','1-4h','4-12h','12-24h','1-3d','>3d'],data:[10,15,12,8,5,2]}
};
function initCharts(){
  Object.keys(CHART_DATA).forEach(id=>{
    if(charts[id]) charts[id].destroy();
    const ctx = document.getElementById(id);
    if(!ctx) return;
    charts[id] = new Chart(ctx, {
      type:'radar',
      data:{labels:CHART_DATA[id].labels,datasets:[{label:id,data:CHART_DATA[id].data,backgroundColor:'rgba(59,130,246,0.25)',borderColor:'#3b82f6',borderWidth:2,pointBackgroundColor:'#3b82f6'}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{beginAtZero:true,grid:{color:'rgba(148,163,184,0.3)'},angleLines:{color:'rgba(148,163,184,0.3)'},pointLabels:{color:'#64748b',font:{size:11}}}}}
    });
  });
}
function resetCharts(){
  CHART_DATA.radarEstado.data = [Math.floor(Math.random()*15),Math.floor(Math.random()*10),Math.floor(Math.random()*20),Math.floor(Math.random()*8),Math.floor(Math.random()*10),Math.floor(Math.random()*5)];
  CHART_DATA.radarQualidade.data = [Math.floor(Math.random()*100),Math.floor(Math.random()*100),Math.floor(Math.random()*100),Math.floor(Math.random()*100),Math.floor(Math.random()*100),Math.floor(Math.random()*100)];
  CHART_DATA.radarProvincia.data = [Math.floor(Math.random()*15),Math.floor(Math.random()*12),Math.floor(Math.random()*10),Math.floor(Math.random()*8),Math.floor(Math.random()*6),Math.floor(Math.random()*4)];
  CHART_DATA.radarTempo.data = [Math.floor(Math.random()*15),Math.floor(Math.random()*20),Math.floor(Math.random()*18),Math.floor(Math.random()*12),Math.floor(Math.random()*10),Math.floor(Math.random()*6)];
  initCharts();
}
/* ===================== PROFILE ===================== */
const AVATAR_GALLERY = [
  'https://api.dicebear.com/7.x/bottts/svg?seed=KIMBARA-NEXA&backgroundColor=3b82f6',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana&backgroundColor=b6e3f4',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Bruno&backgroundColor=c0aede',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Carla&backgroundColor=ffdfbf',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Diogo&backgroundColor=d1d4f9',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Eva&backgroundColor=ffd5dc'
];
function openProfileModal(){
  const m = new bootstrap.Modal(document.getElementById('profileModal'));
  const gallery = document.getElementById('userGallery');
  gallery.innerHTML = AVATAR_GALLERY.map(u=>`<img src="${u}" class="avatar-choice" onclick="selectUserAvatar('${u}')">`).join('');
  document.getElementById('profileName').value = localStorage.getItem('kim_name') || 'Moderador';
  document.getElementById('profilePreview').src = localStorage.getItem('kim_avatar') || document.getElementById('topAvatar').src;
  m.show();
}
function selectUserAvatar(url){
  document.getElementById('profilePreview').src = url;
  document.querySelectorAll('#userGallery .avatar-choice').forEach(el=>el.classList.toggle('selected', el.src===url));
}
document.getElementById('userUpload').onchange = function(e){
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ev=>{ document.getElementById('profilePreview').src = ev.target.result; };
  reader.readAsDataURL(file);
};
function removeAvatar(){
  const def = 'https://ui-avatars.com/api/?name=Moderador&background=2563eb&color=fff';
  document.getElementById('profilePreview').src = def;
}
function saveProfile(){
  const name = document.getElementById('profileName').value || 'Moderador';
  const img = document.getElementById('profilePreview').src;
  localStorage.setItem('kim_name', name);
  localStorage.setItem('kim_avatar', img);
  document.getElementById('topAvatar').src = img;
  document.getElementById('sidebarAvatar').src = img;
  document.getElementById('sidebarUserName').textContent = name;
  updateGreeting();
  bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
}
/* ===================== NEXA CHAT ===================== */
const NEXA_AVATARS = AVATAR_GALLERY;
let nexaVoiceOn = true;
function initNexaGallery(){
  const g = document.getElementById('nexaGallery');
  g.innerHTML = NEXA_AVATARS.map(u=>`<img src="${u}" class="avatar-choice" onclick="selectNexaAvatar('${u}')">`).join('');
  const saved = localStorage.getItem('kim_nexa_avatar') || NEXA_AVATARS[0];
  selectNexaAvatar(saved);
}
function selectNexaAvatar(url){
  localStorage.setItem('kim_nexa_avatar', url);
  document.getElementById('nexaAvatarSmall').src = url;
  document.getElementById('nexaAvatarModal').src = url;
  document.querySelectorAll('#nexaGallery .avatar-choice').forEach(el=>el.classList.toggle('selected', el.src===url));
}
document.getElementById('nexaUpload').onchange = function(e){
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ev=>{ selectNexaAvatar(ev.target.result); };
  reader.readAsDataURL(file);
};
function addMsg(text, who){
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg '+(who==='bot'?'bot':'user');
  const av = who==='bot' ? document.getElementById('nexaAvatarModal').src : document.getElementById('topAvatar').src;
  div.innerHTML = `<img class="mini-avatar" src="${av}"><div class="bubble">${text}</div>`;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}
function speak(text){
  if(!nexaVoiceOn || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = currentLang==='pt'?'pt-PT':'pt-PT';
  u.rate = parseFloat(document.getElementById('voiceRate').value) || 1;
  u.volume = parseFloat(document.getElementById('voiceVolume').value) || 1;
  const voices = window.speechSynthesis.getVoices();
  const fem = voices.find(v=>v.lang.startsWith('pt') && /female|maria|inês|helena/i.test(v.name)) || voices.find(v=>v.lang.startsWith('pt'));
  if(fem) u.voice = fem;
  window.speechSynthesis.speak(u);
}
function toggleVoice(){ nexaVoiceOn = !nexaVoiceOn; }
function nexaReply(userText){
  const resp = `NEXA: Com base na sua pergunta — "${userText}" — posso resumir o motivo da sinalização, identificar campos em falta, comparar duplicados ou explicar as regras de moderação. Não rejeito automaticamente casos de assistência.`;
  addMsg(resp, 'bot');
  if(document.getElementById('responseMode').value==='audio') speak(resp);
}
document.getElementById('sendBtn').onclick = ()=>{
  const inp = document.getElementById('chatInput');
  if(!inp.value.trim()) return;
  addMsg(inp.value, 'user');
  nexaReply(inp.value);
  inp.value = '';
};
document.getElementById('chatInput').addEventListener('keypress', e=>{
  if(e.key==='Enter') document.getElementById('sendBtn').click();
});
/* MIC */
let recognition = null;
document.getElementById('micBtn').onclick = function(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ alert('Reconhecimento de voz não suportado.'); return; }
  if(recognition){ recognition.stop(); recognition=null; this.classList.remove('listening'); return; }
  recognition = new SR();
  recognition.lang = 'pt-PT';
  recognition.onresult = e=>{
    const t = e.results[0][0].transcript;
    document.getElementById('chatInput').value = t;
    document.getElementById('sendBtn').click();
  };
  recognition.onend = ()=>{ recognition=null; document.getElementById('micBtn').classList.remove('listening'); };
  recognition.start();
  this.classList.add('listening');
};
/* ===================== NOTIF ===================== */
const NOTIFS = [
  'Novo caso pendente na fila de revisão.',
  'NEXA detetou possível duplicado.',
  'Relatório semanal disponível.'
];
function openNotif(){
  document.getElementById('notifList').innerHTML = NOTIFS.map(n=>`<div class="notif-item"><i class="fa-solid fa-bell me-2"></i>${n}</div>`).join('');
  new bootstrap.Modal(document.getElementById('notifModal')).show();
  document.getElementById('notifBadge').style.display='none';
}
/* ===================== INIT ===================== */
window.onload = ()=>{
  applyLang('pt');
  renderFila();
  renderRegras();
  renderHistorico();
  initNexaGallery();
  document.getElementById('langSelect').onchange = e=>applyLang(e.target.value);
  document.getElementById('themeBtn').onclick = toggleTheme;
  document.getElementById('notifBtn').onclick = openNotif;
  document.getElementById('topAvatar').src = localStorage.getItem('kim_avatar') || document.getElementById('topAvatar').src;
  document.getElementById('sidebarAvatar').src = localStorage.getItem('kim_avatar') || document.getElementById('sidebarAvatar').src;
  document.getElementById('sidebarUserName').textContent = localStorage.getItem('kim_name') || 'Moderador';
  updateGreeting();
  addMsg('Olá! Sou a NEXA. Como posso ajudar na moderação?', 'bot');
  if('speechSynthesis' in window) window.speechSynthesis.getVoices();
};
/* ===================== DOWNLOAD WORD ===================== */
function downloadWord(){
  const html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>KIMBARA</title></head><body><pre>'+document.documentElement.outerHTML.replace(/</g,'&lt;')+'</pre></body></html>';
  const blob = new Blob(['\ufeff', html], {type:'application/msword'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'KIMBARA_MODERADOR.doc';
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
