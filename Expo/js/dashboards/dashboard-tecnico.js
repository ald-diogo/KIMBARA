/* ============================================================
   KIMBARA — Operational & Team Center
   Módulo independente, todas as funcionalidades em um ficheiro
   ============================================================ */

/* ---------------- i18n ---------------- */
const I18N = {
  pt: {
    brand_sub:"Centro Operacional & de Equipas", role_operator:"Operador Institucional", verified:"Verificado",
    nav_operations:"Centro de operações", nav_assigned:"Ocorrências atribuídas", nav_ongoing:"Operações em curso",
    nav_teams:"Equipas mobilizadas", nav_routes:"Rotas de apoio à busca", nav_map:"Mapa operacional",
    nav_comm:"Comunicação operacional", nav_results:"Registo de resultados", nav_incidents:"Incidentes",
    nav_reports:"Relatórios", nav_history:"Histórico",
    search_ph:"Pesquisar no módulo...", conn_online:"Ligado ao núcleo KIMBARA", conn_offline:"Sem ligação ao núcleo",
    hero_welcome:"Bem-vindo ao KIMBARA — Centro Operacional e de Equipas.",
    hero_desc:"Este dashboard representa a instituição que recebe, analisa e gere as comunicações encaminhadas para a sua responsabilidade.",
    tag_institution:"Instituição", tag_ops:"Operações", tag_angola:"Angola",
    card_active:"Operações activas", card_pending:"Operações pendentes", card_teams:"Equipas mobilizadas",
    card_done:"Intervenções concluídas", card_confirm:"A aguardar confirmação", card_attention:"Exigem atenção",
    sec_queue:"Fila operacional", sec_flow:"Fluxo operacional",
    th_ref:"Referência", th_title:"Título", th_province:"Província", th_municipality:"Município",
    th_status:"Estado", th_priority:"Prioridade", th_result:"Resultado", th_date:"Data", th_responsible:"Responsável",
    routes_note:"As rotas são sugestões cartográficas, não provas de presença ou de deslocação. A aplicação não cria rastreamento oculto nem expõe dados privados.",
    gps_locate:"Localizar", map_occ:"Ocorrência", map_team:"Equipa", map_service:"Serviço de apoio", map_route:"Rota sugerida",
    comm_ph:"Escrever mensagem operacional...", annex_warn:"Anexo não permitido (tipo ou tamanho).",
    state_ongoing:"Em execução", reset_data:"Reinicializar dados",
    radar_ops:"Desempenho operacional", radar_teams:"Capacidade das equipas",
    nexa_available:"Disponível", nexa_busy:"A processar", nexa_off:"Indisponível",
    nexa_voice_on:"Voz activa", nexa_volume:"Volume", nexa_rate:"Velocidade", nexa_text:"Texto", nexa_audio:"Áudio",
    nexa_ph:"Escreva a sua pergunta...",
    profile_title:"Perfil", upload_photo:"Carregar fotografia", remove_photo:"Remover",
    profile_name:"Nome", profile_email:"Email", save_profile:"Guardar alterações",
    change_password:"Alterar senha", logout:"Terminar sessão",
    nexa_identity:"Identidade da NEXA (independente do seu avatar)",
    footer_privacy:"Privacidade e Proteção de Dados", footer_terms:"Termos de Utilização", footer_contact:"Fale Connosco",
    greeting_madrugada:"Boa madrugada", greeting_dia:"Bom dia", greeting_tarde:"Boa tarde", greeting_noite:"Boa noite",
    priority_high:"Alta", priority_medium:"Média", priority_low:"Baixa",
    status_received:"Recebida", status_accepted:"Aceite", status_running:"Em execução",
    status_result:"Resultado registado", status_validation:"Em validação", status_done:"Concluída"
  },
  en: {
    brand_sub:"Operational & Team Center", role_operator:"Institutional Operator", verified:"Verified",
    nav_operations:"Operations center", nav_assigned:"Assigned occurrences", nav_ongoing:"Ongoing operations",
    nav_teams:"Mobilized teams", nav_routes:"Search support routes", nav_map:"Operational map",
    nav_comm:"Operational communication", nav_results:"Results log", nav_incidents:"Incidents",
    nav_reports:"Reports", nav_history:"History",
    search_ph:"Search in module...", conn_online:"Connected to KIMBARA core", conn_offline:"No connection to core",
    hero_welcome:"Welcome to KIMBARA — Operational and Team Center.",
    hero_desc:"This dashboard represents the institution that receives, analyzes and manages communications forwarded to its responsibility.",
    tag_institution:"Institution", tag_ops:"Operations", tag_angola:"Angola",
    card_active:"Active operations", card_pending:"Pending operations", card_teams:"Mobilized teams",
    card_done:"Completed interventions", card_confirm:"Awaiting confirmation", card_attention:"Require attention",
    sec_queue:"Operational queue", sec_flow:"Operational flow",
    th_ref:"Reference", th_title:"Title", th_province:"Province", th_municipality:"Municipality",
    th_status:"Status", th_priority:"Priority", th_result:"Result", th_date:"Date", th_responsible:"Responsible",
    routes_note:"Routes are cartographic suggestions, not proof of presence or movement. The application does not create hidden tracking or expose private data.",
    gps_locate:"Locate", map_occ:"Occurrence", map_team:"Team", map_service:"Support service", map_route:"Suggested route",
    comm_ph:"Write operational message...", annex_warn:"Attachment not allowed (type or size).",
    state_ongoing:"Ongoing", reset_data:"Reset data",
    radar_ops:"Operational performance", radar_teams:"Team capacity",
    nexa_available:"Available", nexa_busy:"Processing", nexa_off:"Unavailable",
    nexa_voice_on:"Voice active", nexa_volume:"Volume", nexa_rate:"Speed", nexa_text:"Text", nexa_audio:"Audio",
    nexa_ph:"Write your question...",
    profile_title:"Profile", upload_photo:"Upload photo", remove_photo:"Remove",
    profile_name:"Name", profile_email:"Email", save_profile:"Save changes",
    change_password:"Change password", logout:"Log out",
    nexa_identity:"NEXA identity (independent of your avatar)",
    footer_privacy:"Privacy and Data Protection", footer_terms:"Terms of Use", footer_contact:"Contact Us",
    greeting_madrugada:"Good early morning", greeting_dia:"Good morning", greeting_tarde:"Good afternoon", greeting_noite:"Good evening",
    priority_high:"High", priority_medium:"Medium", priority_low:"Low",
    status_received:"Received", status_accepted:"Accepted", status_running:"Running",
    status_result:"Result logged", status_validation:"In validation", status_done:"Completed"
  },
  fr: {
    brand_sub:"Centre Opérationnel & Équipes", role_operator:"Opérateur Institutionnel", verified:"Vérifié",
    nav_operations:"Centre des opérations", nav_assigned:"Occurrences attribuées", nav_ongoing:"Opérations en cours",
    nav_teams:"Équipes mobilisées", nav_routes:"Itinéraires de recherche", nav_map:"Carte opérationnelle",
    nav_comm:"Communication opérationnelle", nav_results:"Registre des résultats", nav_incidents:"Incidents",
    nav_reports:"Rapports", nav_history:"Historique",
    search_ph:"Rechercher dans le module...", conn_online:"Connecté au noyau KIMBARA", conn_offline:"Pas de connexion",
    hero_welcome:"Bienvenue à KIMBARA — Centre Opérationnel et Équipes.",
    hero_desc:"Ce tableau de bord représente l'institution qui reçoit, analyse et gère les communications qui lui sont transmises.",
    tag_institution:"Institution", tag_ops:"Opérations", tag_angola:"Angola",
    card_active:"Opérations actives", card_pending:"Opérations en attente", card_teams:"Équipes mobilisées",
    card_done:"Interventions terminées", card_confirm:"En attente de confirmation", card_attention:"Nécessitent attention",
    sec_queue:"File opérationnelle", sec_flow:"Flux opérationnel",
    th_ref:"Référence", th_title:"Titre", th_province:"Province", th_municipality:"Municipalité",
    th_status:"Statut", th_priority:"Priorité", th_result:"Résultat", th_date:"Date", th_responsible:"Responsable",
    routes_note:"Les itinéraires sont des suggestions cartographiques, pas des preuves de présence. L'application ne crée pas de suivi caché.",
    gps_locate:"Localiser", map_occ:"Occurrence", map_team:"Équipe", map_service:"Service de support", map_route:"Itinéraire suggéré",
    comm_ph:"Écrire un message opérationnel...", annex_warn:"Pièce jointe non autorisée (type ou taille).",
    state_ongoing:"En cours", reset_data:"Réinitialiser",
    radar_ops:"Performance opérationnelle", radar_teams:"Capacité des équipes",
    nexa_available:"Disponible", nexa_busy:"En traitement", nexa_off:"Indisponible",
    nexa_voice_on:"Voix active", nexa_volume:"Volume", nexa_rate:"Vitesse", nexa_text:"Texte", nexa_audio:"Audio",
    nexa_ph:"Écrivez votre question...",
    profile_title:"Profil", upload_photo:"Téléverser une photo", remove_photo:"Supprimer",
    profile_name:"Nom", profile_email:"Email", save_profile:"Enregistrer",
    change_password:"Changer le mot de passe", logout:"Déconnexion",
    nexa_identity:"Identité de NEXA (indépendante de votre avatar)",
    footer_privacy:"Confidentialité et Protection des Données", footer_terms:"Conditions d'Utilisation", footer_contact:"Nous Contacter",
    greeting_madrugada:"Bonne nuit", greeting_dia:"Bonjour", greeting_tarde:"Bon après-midi", greeting_noite:"Bonsoir",
    priority_high:"Haute", priority_medium:"Moyenne", priority_low:"Basse",
    status_received:"Reçue", status_accepted:"Acceptée", status_running:"En cours",
    status_result:"Résultat enregistré", status_validation:"En validation", status_done:"Terminée"
  },
  es: {
    brand_sub:"Centro Operacional y de Equipos", role_operator:"Operador Institucional", verified:"Verificado",
    nav_operations:"Centro de operaciones", nav_assigned:"Ocurrencias asignadas", nav_ongoing:"Operaciones en curso",
    nav_teams:"Equipos movilizados", nav_routes:"Rutas de apoyo a búsqueda", nav_map:"Mapa operacional",
    nav_comm:"Comunicación operacional", nav_results:"Registro de resultados", nav_incidents:"Incidentes",
    nav_reports:"Informes", nav_history:"Historial",
    search_ph:"Buscar en el módulo...", conn_online:"Conectado al núcleo KIMBARA", conn_offline:"Sin conexión al núcleo",
    hero_welcome:"Bienvenido a KIMBARA — Centro Operacional y de Equipos.",
    hero_desc:"Este panel representa a la institución que recibe, analiza y gestiona las comunicaciones que le son remitidas.",
    tag_institution:"Institución", tag_ops:"Operaciones", tag_angola:"Angola",
    card_active:"Operaciones activas", card_pending:"Operaciones pendientes", card_teams:"Equipos movilizados",
    card_done:"Intervenciones completadas", card_confirm:"Esperando confirmación", card_attention:"Requieren atención",
    sec_queue:"Cola operacional", sec_flow:"Flujo operacional",
    th_ref:"Referencia", th_title:"Título", th_province:"Provincia", th_municipality:"Municipio",
    th_status:"Estado", th_priority:"Prioridad", th_result:"Resultado", th_date:"Fecha", th_responsible:"Responsable",
    routes_note:"Las rutas son sugerencias cartográficas, no pruebas de presencia. La aplicación no crea rastreo oculto.",
    gps_locate:"Localizar", map_occ:"Ocurrencia", map_team:"Equipo", map_service:"Servicio de apoyo", map_route:"Ruta sugerida",
    comm_ph:"Escribir mensaje operacional...", annex_warn:"Adjunto no permitido (tipo o tamaño).",
    state_ongoing:"En ejecución", reset_data:"Reiniciar datos",
    radar_ops:"Desempeño operacional", radar_teams:"Capacidad de los equipos",
    nexa_available:"Disponible", nexa_busy:"Procesando", nexa_off:"No disponible",
    nexa_voice_on:"Voz activa", nexa_volume:"Volumen", nexa_rate:"Velocidad", nexa_text:"Texto", nexa_audio:"Audio",
    nexa_ph:"Escriba su pregunta...",
    profile_title:"Perfil", upload_photo:"Cargar fotografía", remove_photo:"Eliminar",
    profile_name:"Nombre", profile_email:"Email", save_profile:"Guardar cambios",
    change_password:"Cambiar contraseña", logout:"Cerrar sesión",
    nexa_identity:"Identidad de NEXA (independiente de su avatar)",
    footer_privacy:"Privacidad y Protección de Datos", footer_terms:"Términos de Uso", footer_contact:"Contáctenos",
    greeting_madrugada:"Buenas madrugadas", greeting_dia:"Buenos días", greeting_tarde:"Buenas tardes", greeting_noite:"Buenas noches",
    priority_high:"Alta", priority_medium:"Media", priority_low:"Baja",
    status_received:"Recibida", status_accepted:"Aceptada", status_running:"En ejecución",
    status_result:"Resultado registrado", status_validation:"En validación", status_done:"Completada"
  },
  kmb: { /* Kimbundu — fallback base pt com adaptações */
    brand_sub:"Kizuwa kya Milonga ni Makota", role_operator:"Mukonda wa Instituisaun", verified:"Kijimbulula",
    nav_operations:"Kizuwa kya milonga", nav_assigned:"Milonga ya kubhanga", nav_ongoing:"Milonga ya kuenda",
    nav_teams:"Makota a kubhanga", nav_routes:"Nzila za kukingila", nav_map:"Mpeka ya milonga",
    nav_comm:"Kudilela kwa milonga", nav_results:"Kutanga mabhi", nav_incidents:"Kikombo",
    nav_reports:"Mifu", nav_history:"Kukumbula",
    search_ph:"Kukinga mu modulu...", conn_online:"Wakwate ku KIMBARA", conn_offline:"Kana kubhwakela",
    hero_welcome:"Wambote ku KIMBARA — Kizuwa kya Milonga ni Makota.",
    hero_desc:"Oyo dashboard ixi i bamba instituisaun i kubhanga ni kubhanga milonga.",
    tag_institution:"Instituisaun", tag_ops:"Milonga", tag_angola:"Angola",
    card_active:"Milonga ya kubhanga", card_pending:"Milonga ya kubhwakela", card_teams:"Makota a kubhanga",
    card_done:"Milonga ya kwidila", card_confirm:"Kubhwakela kijimbulula", card_attention:"Kubhanga kwa dibhata",
    sec_queue:"Fila ya milonga", sec_flow:"Nzila ya milonga",
    th_ref:"Dijina", th_title:"Mukanda", th_province:"Provinsia", th_municipality:"Municipiu",
    th_status:"Kibhwakela", th_priority:"Kizitu", th_result:"Mabhi", th_date:"Data", th_responsible:"Mukonda",
    routes_note:"Nzila i mpeka, kana kubhanga kwa kudilela. Aplikasaun ka i bhanga kukinga kwa bhata.",
    gps_locate:"Kukinga", map_occ:"Milonga", map_team:"Makota", map_service:"Kizuwa kya kubhanga", map_route:"Nzila",
    comm_ph:"Soneka milonga...", annex_warn:"Anexu ka i kubhwakela (tipo to tamanho).",
    state_ongoing:"Kuenda", reset_data:"Kubhanga diabhata",
    radar_ops:"Milonga ya kubhanga", radar_teams:"Makota a kubhanga",
    nexa_available:"Ku bhanga", nexa_busy:"Ku bhanga", nexa_off:"Kana ku bhanga",
    nexa_voice_on:"Ngana i ku bhanga", nexa_volume:"Volume", nexa_rate:"Velocidade", nexa_text:"Mukanda", nexa_audio:"Ngana",
    nexa_ph:"Soneka kibhunda...",
    profile_title:"Perfil", upload_photo:"Kubhanga foto", remove_photo:"Kubhanga",
    profile_name:"Dijina", profile_email:"Email", save_profile:"Kubhanga",
    change_password:"Kubhanga senha", logout:"Kufua sessão",
    nexa_identity:"Dijina da NEXA (ka i avatar yê)",
    footer_privacy:"Privacidade ni Proteção ya Dados", footer_terms:"Termos ya Kubhanga", footer_contact:"Kudilela ni tue",
    greeting_madrugada:"Mbangala", greeting_dia:"Wambote", greeting_tarde:"Wambote", greeting_noite:"Wambote",
    priority_high:"Kizitu", priority_medium:"Kati", priority_low:"Kwa bhata",
    status_received:"Kubhwakela", status_accepted:"Kwidila", status_running:"Kuenda",
    status_result:"Mabhi ka kubhanga", status_validation:"Ku kijimbulula", status_done:"Kwidila"
  },
  umb: { /* Umbundu — fallback base pt com adaptações */
    brand_sub:"Ecenteri l'Olombembwa", role_operator:"Omunu wa Instituisaun", verified:"Wahinduluka",
    nav_operations:"Ecenteri l'olombembwa", nav_assigned:"Olombembwa vi tukululwa", nav_ongoing:"Olombembwa vi popa",
    nav_teams:"Olohoto vi tundisiwa", nav_routes:"Onjila vi kovonga", nav_map:"Ombia ya olombembwa",
    nav_comm:"Ukamba w'olombembwa", nav_results:"Okusoneka ovimbundu", nav_incidents:"Ondundu",
    nav_reports:"Ombembwa", nav_history:"Ohonjo",
    search_ph:"Kovonga mu modulu...", conn_online:"Waikuta ku KIMBARA", conn_offline:"Kakwikuta",
    hero_welcome:"Ukamba ku KIMBARA — Ecenteri l'Olombembwa.",
    hero_desc:"Olo dashboard wa institutu i tunda, i linga ni okamba olombembwa.",
    tag_institution:"Instituutu", tag_ops:"Olombembwa", tag_angola:"Angola",
    card_active:"Olombembwa vi popa", card_pending:"Olombembwa vi te", card_teams:"Olohoto vi tundisiwa",
    card_done:"Olombembwa vi mana", card_confirm:"Ote okuhinduluka", card_attention:"Vi kovonga",
    sec_queue:"Fila y'olombembwa", sec_flow:"Onjila y'olombembwa",
    th_ref:"Edina", th_title:"Ocikanda", th_province:"Oprovinsi", th_municipality:"Omunicipiu",
    th_status:"Ondjango", th_priority:"Ondjila", th_result:"Ovimbundu", th_date:"Data", th_responsible:"Omunu",
    routes_note:"Onjila i ombia, ka i onjila yokwo. Aplikasaun ka i linga okovonga.",
    gps_locate:"Kovonga", map_occ:"Olombembwa", map_team:"Olohoto", map_service:"Ocitumãlo", map_route:"Onjila",
    comm_ph:"Soneka olombembwa...", annex_warn:"Anexu ka i kovonga.",
    state_ongoing:"Popa", reset_data:"Lingisa diabhata",
    radar_ops:"Olombembwa vi popa", radar_teams:"Olohoto vi tundisiwa",
    nexa_available:"Wapopela", nexa_busy:"Walinga", nexa_off:"Ka wapopela",
    nexa_voice_on:"Onjila i popa", nexa_volume:"Volume", nexa_rate:"Velocidade", nexa_text:"Ocikanda", nexa_audio:"Onjila",
    nexa_ph:"Soneka ocikanda...",
    profile_title:"Perfil", upload_photo:"Tuma foto", remove_photo:"Vulu",
    profile_name:"Edina", profile_email:"Email", save_profile:"Soneka",
    change_password:"Lingisa senha", logout:"Vulu sessão",
    nexa_identity:"Edina lya NEXA (ka i avatar yove)",
    footer_privacy:"Privacidade ni Proteção ya Dados", footer_terms:"Termos ya Okamba", footer_contact:"Ukamba na ete",
    greeting_madrugada:"Ukwete", greeting_dia:"Ukamba", greeting_tarde:"Ukamba", greeting_noite:"Ukamba",
    priority_high:"Ondjila", priority_medium:"Kati", priority_low:"Okwa bhata",
    status_received:"Ote", status_accepted:"Tukululwa", status_running:"Popa",
    status_result:"Ovimbundu", status_validation:"Kovonga", status_done:"Mana"
  },
  tch: { /* Tchokwe — fallback base pt com adaptações */
    brand_sub:"Tchizuwo tcha Mishimo ni Mikota", role_operator:"Mukonda wa Instituisaun", verified:"Tchijimbuluka",
    nav_operations:"Tchizuwo tcha mishimo", nav_assigned:"Mishimo ya kuhanda", nav_ongoing:"Mishimo ya kuenda",
    nav_teams:"Mikota ya kuhanda", nav_routes:"Nzila za kukinga", nav_map:"Mpeka ya mishimo",
    nav_comm:"Kudilela kwa mishimo", nav_results:"Kutanga mabhi", nav_incidents:"Tchikombo",
    nav_reports:"Mifu", nav_history:"Kukumbula",
    search_ph:"Kukinga mu modulu...", conn_online:"Wakwate ku KIMBARA", conn_offline:"Kana kubhwakela",
    hero_welcome:"Wambote ku KIMBARA — Tchizuwo tcha Mishimo ni Mikota.",
    hero_desc:"Oyo dashboard ixi i bamba instituisaun i kubhanga mishimo.",
    tag_institution:"Instituisaun", tag_ops:"Mishimo", tag_angola:"Angola",
    card_active:"Mishimo ya kuhanda", card_pending:"Mishimo ya kubhwakela", card_teams:"Mikota ya kuhanda",
    card_done:"Mishimo ya kwidila", card_confirm:"Kubhwakela tchijimbulula", card_attention:"Kuhanda kwa dibhata",
    sec_queue:"Fila ya mishimo", sec_flow:"Nzila ya mishimo",
    th_ref:"Dijina", th_title:"Mukanda", th_province:"Provinsia", th_municipality:"Municipiu",
    th_status:"Tchibhwakela", th_priority:"Tchizitu", th_result:"Mabhi", th_date:"Data", th_responsible:"Mukonda",
    routes_note:"Nzila i mpeka, kana kubhanga kwa kudilela. Aplikasaun ka i bhanga kukinga kwa bhata.",
    gps_locate:"Kukinga", map_occ:"Mishimo", map_team:"Mikota", map_service:"Tchizuwo tcha kuhanda", map_route:"Nzila",
    comm_ph:"Soneka mishimo...", annex_warn:"Anexu ka i kubhwakela.",
    state_ongoing:"Kuenda", reset_data:"Kubhanga diabhata",
    radar_ops:"Mishimo ya kuhanda", radar_teams:"Mikota ya kuhanda",
    nexa_available:"Ku bhanga", nexa_busy:"Ku bhanga", nexa_off:"Kana ku bhanga",
    nexa_voice_on:"Ngana i ku bhanga", nexa_volume:"Volume", nexa_rate:"Velocidade", nexa_text:"Mukanda", nexa_audio:"Ngana",
    nexa_ph:"Soneka tchibhunda...",
    profile_title:"Perfil", upload_photo:"Kubhanga foto", remove_photo:"Kubhanga",
    profile_name:"Dijina", profile_email:"Email", save_profile:"Kubhanga",
    change_password:"Kubhanga senha", logout:"Kufua sessão",
    nexa_identity:"Dijina da NEXA (ka i avatar yê)",
    footer_privacy:"Privacidade ni Proteção ya Dados", footer_terms:"Termos ya Kubhanga", footer_contact:"Kudilela ni tue",
    greeting_madrugada:"Mbangala", greeting_dia:"Wambote", greeting_tarde:"Wambote", greeting_noite:"Wambote",
    priority_high:"Tchizitu", priority_medium:"Kati", priority_low:"Kwa bhata",
    status_received:"Kubhwakela", status_accepted:"Kwidila", status_running:"Kuenda",
    status_result:"Mabhi ka kubhanga", status_validation:"Ku tchijimbulula", status_done:"Kwidila"
  }
};

let currentLang = localStorage.getItem('kimbara_lang') || 'pt';
function t(key){ return (I18N[currentLang] && I18N[currentLang][key]) || I18N.pt[key] || key; }

function applyLanguage(lang){
  currentLang = lang;
  localStorage.setItem('kimbara_lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.getAttribute('data-i18n'); el.textContent = t(k);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
  });
  buildGreeting();
  renderAll();
}

/* ---------------- PROVÍNCIAS E MUNICÍPIOS DE ANGOLA (nova divisão jurídica) ---------------- */
const ANGOLA = {
  "Bengo": ["Ambriz","Bula Atumba","Dande","Dembos","Nambuangongo","Pango Aluquém"],
  "Benguela": ["Baía Farta","Balombo","Bocoio","Caimbambo","Catumbela","Chongorói","Cubal","Ganda","Lobito","Benguela"],
  "Bié": ["Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Kuito","Nharea"],
  "Cabinda": ["Belize","Buco-Zau","Cabinda","Cacongo"],
  "Cuando": ["Cuito Cuanavale","Dima","Mavinga","Rivungo"],
  "Cuanza Norte": ["Ambaca","Banga","Bolongongo","Cambambe","Golungo Alto","Lucala","Ngonguembo","Quiculungo","Samba Caju","Cazengo"],
  "Cuanza Sul": ["Amboim","Cassongue","Cela","Conda","Ebo","Libolo","Mussende","Quibala","Quilenda","Seles","Sumbe","Waku Kungo"],
  "Cubango": ["Cuchi","Cuvelai","Menongue","Nancova"],
  "Cunene": ["Cahama","Cuanhama","Curoca","Cuvelai","Namacunde","Ombadja"],
  "Huambo": ["Bailundo","Caála","Catchiungo","Ekunha","Huambo","Londuimbali","Longonjo","Mungo","Tchicala-Tcholoanga","Tchindjenje","Ucuma"],
  "Huíla": ["Caconda","Cacula","Caluquembe","Chiange","Chibia","Chicomba","Chipindo","Cuvango","Humpata","Jamba","Lubango","Matala","Quilengues","Quipungo"],
  "Icolo e Bengo": ["Icolo e Bengo"],
  "Luanda": ["Belas","Cacuaco","Cazenga","Kilamba Kiaxi","Luanda","Talatona","Viana"],
  "Lunda Norte": ["Cambulo","Capenda-Camulemba","Caungula","Chitato","Cuango","Cuilo","Lubalo","Lucapa","Lóvua","Xá-Muteba"],
  "Lunda Sul": ["Cacolo","Dala","Muconda","Saurimo"],
  "Malanje": ["Cacuso","Calandula","Cambundi-Catembo","Cangandala","Caombo","Cuaba Nzogo","Cunda-dia-Baze","Luquembo","Malanje","Marimba","Massango","Mucari","Quela","Quirima"],
  "Moxico": ["Alto Zambeze","Camanongue","Cameia","Luau","Luena","Luchazes","Bundas"],
  "Moxico Leste": ["Cazombo","Lumbala N'guimbo"],
  "Namibe": ["Bibala","Camucuio","Moçâmedes","Tômbwa","Virei"],
  "Uíge": ["Ambuíla","Bembe","Buengas","Bungo","Damba","Milunga","Mucaba","Negage","Puri","Quimbele","Quitexe","Songo","Uíge"],
  "Zaire": ["Cuimba","M'banza Congo","Nóqui","Soyo","Tomboco","Noqui"]
};

/* ---------------- DADOS SIMULADOS ---------------- */
let operations = [
  { ref:"OP-2024-0142", title:"Apoio a ocorrência em Talatona", province:"Luanda", municipality:"Talatona", status:"running", priority:"high", lat:-8.9175, lng:13.1833, updated:"há 2h", responsible:"Equipa 3" },
  { ref:"OP-2024-0143", title:"Busca em zona rural — Bengo", province:"Bengo", municipality:"Dande", status:"accepted", priority:"medium", lat:-8.4731, lng:13.4497, updated:"há 5h", responsible:"Equipa 1" },
  { ref:"OP-2024-0144", title:"Verificação de incidente — Huambo", province:"Huambo", municipality:"Huambo", status:"received", priority:"high", lat:-12.7761, lng:15.7392, updated:"há 1h", responsible:"Equipa 2" },
  { ref:"OP-2024-0145", title:"Rota de apoio — Lubango", province:"Huíla", municipality:"Lubango", status:"result", priority:"low", lat:-14.9177, lng:13.4925, updated:"há 8h", responsible:"Equipa 5" },
  { ref:"OP-2024-0146", title:"Ocorrência costeira — Lobito", province:"Benguela", municipality:"Lobito", status:"validation", priority:"medium", lat:-12.3481, lng:13.5456, updated:"há 3h", responsible:"Equipa 4" }
];

let teams = [
  { name:"Equipa 1", members:6, status:"mobilizada", province:"Bengo", municipality:"Dande", lat:-8.4, lng:13.4 },
  { name:"Equipa 2", members:4, status:"mobilizada", province:"Huambo", municipality:"Huambo", lat:-12.77, lng:15.73 },
  { name:"Equipa 3", members:5, status:"em curso", province:"Luanda", municipality:"Talatona", lat:-8.91, lng:13.18 },
  { name:"Equipa 4", members:7, status:"disponível", province:"Benguela", municipality:"Lobito", lat:-12.34, lng:13.54 }
];

let services = [
  { name:"Hospital Provincial", province:"Luanda", lat:-8.838, lng:13.234, type:"hospital" },
  { name:"Bombeiros", province:"Huambo", lat:-12.76, lng:15.75, type:"fire" },
  { name:"Polícia Nacional", province:"Benguela", lat:-12.35, lng:13.56, type:"police" }
];

let history = [
  { ref:"OP-2024-0142", event:"Operação aceite", time:"Hoje, 09:14" },
  { ref:"OP-2024-0143", event:"Operação recebida", time:"Hoje, 07:30" },
  { ref:"OP-2024-0144", event:"Nova ocorrência atribuída", time:"Ontem, 18:22" }
];

let incidents = [
  { ref:"INC-2024-01", desc:"Falha de comunicação na zona rural", province:"Bengo", status:"aberto" },
  { ref:"INC-2024-02", desc:"Acesso condicionado por chuva", province:"Huambo", status:"em análise" }
];

/* ---------------- SAUDAÇÃO ---------------- */
function greetingByHour(){
  const h = new Date().getHours();
  if (h <= 5) return t('greeting_madrugada');
  if (h <= 11) return t('greeting_dia');
  if (h <= 17) return t('greeting_tarde');
  return t('greeting_noite');
}
function buildGreeting(){
  const name = localStorage.getItem('kimbara_name') || 'António';
  const el = document.getElementById('greetingText');
  if (el) el.textContent = greetingByHour() + ', ' + name + '. ' + t('hero_welcome');
}

/* ---------------- SIDEBAR ---------------- */
document.querySelectorAll('#sideNav .nav-link').forEach(link=>{
  link.addEventListener('click', ()=>{
    document.querySelectorAll('#sideNav .nav-link').forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
    const view = link.getAttribute('data-view');
    document.querySelectorAll('.view-section').forEach(v=>v.classList.remove('active'));
    const target = document.getElementById('view-'+view);
    if (target) target.classList.add('active');
    if (view === 'reports') { setTimeout(initRadars, 100); }
    if (view === 'map') { setTimeout(()=>{ if (map) map.invalidateSize(); }, 150); }
    closeMobileSidebar();
  });
});

document.getElementById('collapseBtn').addEventListener('click', ()=>{
  const sb = document.getElementById('sidebar');
  const mc = document.getElementById('mainContent');
  sb.classList.toggle('collapsed');
  mc.classList.toggle('expanded');
  const icon = document.querySelector('#collapseBtn i');
  icon.className = sb.classList.contains('collapsed') ? 'fa-solid fa-angles-right' : 'fa-solid fa-angles-left';
});

function closeMobileSidebar(){
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sidebarOverlay').classList.remove('visible');
}
document.getElementById('hamburgerBtn').addEventListener('click', ()=>{
  document.getElementById('sidebar').classList.toggle('mobile-open');
  document.getElementById('sidebarOverlay').classList.toggle('visible');
});
document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);

/* ---------------- TEMA ---------------- */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('kimbara_theme', theme);
  const icon = document.querySelector('#themeToggle i');
  icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}
document.getElementById('themeToggle').addEventListener('click', ()=>{
  const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(cur);
});

/* ---------------- IDIOMA ---------------- */
document.getElementById('langSelect').addEventListener('change', (e)=> applyLanguage(e.target.value));

/* ---------------- PESQUISA GLOBAL ---------------- */
document.getElementById('globalSearch').addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('#operationQueue .intervention-card').forEach(card=>{
    card.style.display = card.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});

/* ---------------- NOTIFICAÇÕES ---------------- */
document.getElementById('notifBtn').addEventListener('click', ()=>{
  alert('Notificações:\n\n• Nova ocorrência atribuída (OP-2024-0144)\n• Operação OP-2024-0142 exige atenção\n• Equipa 4 disponível');
});

/* ---------------- RENDER OPERACIONAL ---------------- */
function renderQueue(){
  const box = document.getElementById('operationQueue');
  if (!box) return;
  box.innerHTML = '';
  operations.forEach(op=>{
    const div = document.createElement('div');
    div.className = 'intervention-card priority-' + op.priority;
    div.innerHTML = `
      <div class="occ-header">
        <span class="occ-title">${op.ref} — ${op.title}</span>
        <span class="badge bg-${op.status==='running'?'success':op.status==='received'?'warning text-dark':'secondary'}">${t('status_'+op.status)}</span>
      </div>
      <div class="occ-meta">
        <span><i class="fa-solid fa-location-dot"></i> ${op.province} / ${op.municipality}</span>
        <span><i class="fa-solid fa-user"></i> ${op.responsible}</span>
        <span><i class="fa-solid fa-clock"></i> ${op.updated}</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-sm btn-outline-success" onclick="acceptOp('${op.ref}')">Aceitar</button>
        <button class="btn btn-sm btn-outline-primary" onclick="locateOp('${op.ref}')">Ver no mapa</button>
      </div>`;
    box.appendChild(div);
  });
}
function acceptOp(ref){
  const op = operations.find(o=>o.ref===ref);
  if (op && op.status === 'received'){ op.status = 'accepted'; op.updated = 'agora'; renderAll(); }
}
function locateOp(ref){
  const op = operations.find(o=>o.ref===ref);
  if (!op || !map) return;
  document.querySelector('.nav-link[data-view="map"]').click();
  map.setView([op.lat, op.lng], 11);
  L.marker([op.lat, op.lng]).addTo(map).bindPopup(op.ref + ' — ' + op.title).openPopup();
}

function renderFlow(){
  const box = document.getElementById('flowTimeline');
  if (!box) return;
  const steps = ['received','accepted','running','result','validation','done'];
  box.innerHTML = steps.map((s,i)=>`
    <div class="timeline-step ${i<3?'completed':''}">
      <strong>${i+1}. ${t('status_'+s)}</strong>
    </div>`).join('');
}

function renderAssigned(){
  const tb = document.getElementById('assignedTable');
  if (!tb) return;
  tb.innerHTML = operations.map(op=>`
    <tr>
      <td>${op.ref}</td><td>${op.title}</td><td>${op.province}</td><td>${op.municipality}</td>
      <td><span class="badge bg-secondary">${t('status_'+op.status)}</span></td>
      <td>${t('priority_'+op.priority)}</td>
      <td><button class="btn btn-sm btn-outline-primary" onclick="locateOp('${op.ref}')"><i class="fa-solid fa-map-pin"></i></button></td>
    </tr>`).join('');
}

function renderOngoing(){
  const box = document.getElementById('ongoingCards');
  if (!box) return;
  const ongoing = operations.filter(o=>o.status==='running'||o.status==='accepted');
  box.innerHTML = ongoing.map(op=>`
    <div class="col-md-6 col-lg-4">
      <div class="intervention-card priority-${op.priority}">
        <div class="occ-header"><span class="occ-title">${op.ref}</span><span class="badge bg-success">${t('status_'+op.status)}</span></div>
        <div class="occ-desc">${op.title}</div>
        <div class="occ-meta"><span>${op.province}/${op.municipality}</span><span>${op.responsible}</span></div>
      </div>
    </div>`).join('');
}

function renderTeams(){
  const box = document.getElementById('teamsCards');
  if (!box) return;
  box.innerHTML = teams.map(tm=>`
    <div class="col-md-6 col-lg-4">
      <div class="glass-panel p-3">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <strong>${tm.name}</strong><span class="badge bg-primary">${tm.status}</span>
        </div>
        <div class="small"><i class="fa-solid fa-users"></i> ${tm.members} elementos</div>
        <div class="small"><i class="fa-solid fa-location-dot"></i> ${tm.province} / ${tm.municipality}</div>
      </div>
    </div>`).join('');
}

function renderRoutes(){
  const box = document.getElementById('routesList');
  if (!box) return;
  box.innerHTML = operations.slice(0,3).map(op=>`
    <div class="intervention-card priority-${op.priority}">
      <div class="occ-title"><i class="fa-solid fa-route me-1"></i> Rota sugerida — ${op.ref}</div>
      <div class="occ-desc">${op.province} / ${op.municipality} — sugestão cartográfica de apoio à busca.</div>
    </div>`).join('');
}

function renderResults(){
  const tb = document.getElementById('resultsTable');
  if (!tb) return;
  tb.innerHTML = operations.filter(o=>o.status==='result'||o.status==='validation'||o.status==='done').map(op=>`
    <tr><td>${op.ref}</td><td>${op.title}</td><td>${op.updated}</td><td>${op.responsible}</td></tr>`).join('') ||
    `<tr><td colspan="4" class="text-muted">Sem resultados registados.</td></tr>`;
}

function renderIncidents(){
  const box = document.getElementById('incidentsList');
  if (!box) return;
  box.innerHTML = incidents.map(i=>`
    <div class="intervention-card priority-medium">
      <div class="occ-header"><span class="occ-title">${i.ref}</span><span class="badge bg-warning text-dark">${i.status}</span></div>
      <div class="occ-desc">${i.desc} — ${i.province}</div>
    </div>`).join('');
}

function renderHistory(){
  const box = document.getElementById('historyList');
  if (!box) return;
  box.innerHTML = history.map(h=>`
    <div class="timeline-step"><strong>${h.ref}</strong> — ${h.event} <span class="text-muted small">(${h.time})</span></div>`).join('');
}

/* ---------------- COMUNICAÇÃO OPERACIONAL ---------------- */
let activeCommRef = 'OP-2024-0142';
const commMessages = {
  'OP-2024-0142': [{ from:'Equipa 3', text:'Chegámos ao local, a iniciar avaliação.', time:'09:40' }],
  'OP-2024-0143': [{ from:'Equipa 1', text:'A preparar deslocação para Dande.', time:'07:45' }],
  'OP-2024-0144': []
};
function renderCommChannels(){
  const box = document.getElementById('commChannels');
  if (!box) return;
  box.innerHTML = operations.map(op=>`
    <button class="list-group-item list-group-item-action ${op.ref===activeCommRef?'active':''}" onclick="selectChannel('${op.ref}')">
      <strong>${op.ref}</strong><br><small>${op.title}</small>
    </button>`).join('');
}
function selectChannel(ref){
  activeCommRef = ref;
  document.getElementById('commChannelTitle').textContent = ref;
  renderCommChannels(); renderCommMessages();
}
function renderCommMessages(){
  const box = document.getElementById('commMessages');
  if (!box) return;
  const list = commMessages[activeCommRef] || [];
  box.innerHTML = list.map(m=>`
    <div class="mb-2"><strong>${m.from}:</strong> ${m.text} <span class="text-muted small">${m.time}</span></div>`).join('') ||
    `<div class="text-muted small">Sem mensagens neste canal.</div>`;
}
document.getElementById('commSend').addEventListener('click', ()=>{
  const inp = document.getElementById('commInput');
  const txt = inp.value.trim();
  if (!txt) return;
  (commMessages[activeCommRef] = commMessages[activeCommRef] || []).push({ from:'Eu', text:txt, time:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) });
  inp.value=''; renderCommMessages();
});
document.getElementById('commAnnexBtn').addEventListener('click', ()=> document.getElementById('commAnnex').click());
document.getElementById('commAnnex').addEventListener('change', (e)=>{
  const f = e.target.files[0]; if (!f) return;
  const okTypes = ['application/pdf','image/png','image/jpeg'];
  if (!okTypes.includes(f.type) || f.size > 5*1024*1024){
    document.getElementById('annexWarning').classList.remove('d-none');
  } else {
    document.getElementById('annexWarning').classList.add('d-none');
    (commMessages[activeCommRef] = commMessages[activeCommRef] || []).push({ from:'Eu', text:'📎 Anexo: '+f.name, time:'agora' });
    renderCommMessages();
  }
});

/* ---------------- MAPA (Leaflet + Google Maps redirect) ---------------- */
let map = null;
function initMap(){
  if (map) return;
  map = L.map('map').setView([-12.5, 17.5], 6);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19, attribution:'© OpenStreetMap' }).addTo(map);
  // marcadores de ocorrências
  operations.forEach(op=>{
    L.marker([op.lat, op.lng]).addTo(map).bindPopup(`<strong>${op.ref}</strong><br>${op.title}<br>${op.province}/${op.municipality}`);
  });
  // equipas
  teams.forEach(tm=>{
    L.circleMarker([tm.lat, tm.lng], { radius:8, color:'#2563eb', fillColor:'#3b82f6', fillOpacity:.8 }).addTo(map).bindPopup(`<strong>${tm.name}</strong><br>${tm.status}`);
  });
  // serviços
  services.forEach(s=>{
    L.marker([s.lat, s.lng], { icon: L.divIcon({ html:'<i class="fa-solid fa-building-columns" style="color:#059669;font-size:18px"></i>', className:'', iconSize:[20,20] }) }).addTo(map).bindPopup(`<strong>${s.name}</strong><br>${s.province}`);
  });
  // rotas sugeridas
  const route = operations.filter(o=>o.lat).map(o=>[o.lat,o.lng]);
  if (route.length>1) L.polyline(route, { color:'#f59e0b', dashArray:'6 8' }).addTo(map);

  // filtros de província/município
  const provSel = document.getElementById('provinceFilter');
  const munSel = document.getElementById('municipalityFilter');
  provSel.innerHTML = '<option value="">Todas as províncias</option>' + Object.keys(ANGOLA).map(p=>`<option value="${p}">${p}</option>`).join('');
  provSel.addEventListener('change', ()=>{
    const p = provSel.value;
    munSel.innerHTML = '<option value="">Todos os municípios</option>' + (p ? ANGOLA[p].map(m=>`<option value="${m}">${m}</option>`).join('') : '');
    filterMap(p);
  });
  munSel.addEventListener('change', ()=> filterMap(provSel.value, munSel.value));
}
function filterMap(prov, mun){
  map.eachLayer(l=>{ if (l instanceof L.Marker) map.removeLayer(l); });
  operations.filter(o=> (!prov||o.province===prov) && (!mun||o.municipality===mun) ).forEach(op=>{
    L.marker([op.lat, op.lng]).addTo(map).bindPopup(`<strong>${op.ref}</strong><br>${op.title}`);
  });
}
document.getElementById('locateBtn').addEventListener('click', ()=>{
  if (!navigator.geolocation) return alert('GPS não suportado.');
  navigator.geolocation.getCurrentPosition(pos=>{
    map.setView([pos.coords.latitude, pos.coords.longitude], 12);
    L.marker([pos.coords.latitude, pos.coords.longitude]).addTo(map).bindPopup('A sua localização').openPopup();
  }, ()=> alert('Não foi possível obter a localização.'));
});
document.getElementById('openGoogleMaps').addEventListener('click', ()=>{
  window.open('https://www.google.com/maps/search/Angola', '_blank');
});

/* ---------------- RADAR CHARTS ---------------- */
let radarOpsChart, radarTeamsChart;
const radarDataDefault = {
  ops: { labels:['Recepção','Aceitação','Execução','Resultados','Validação','Conclusão'], data:[12,10,8,5,3,2] },
  teams: { labels:['Equipa 1','Equipa 2','Equipa 3','Equipa 4','Equipa 5'], data:[80,65,90,70,85] }
};
function initRadars(){
  const ctx1 = document.getElementById('radarOps');
  const ctx2 = document.getElementById('radarTeams');
  if (!ctx1 || !ctx2) return;
  if (radarOpsChart) radarOpsChart.destroy();
  if (radarTeamsChart) radarTeamsChart.destroy();
  radarOpsChart = new Chart(ctx1, {
    type:'radar',
    data:{ labels:radarDataDefault.ops.labels, datasets:[{ label:t('radar_ops'), data:radarDataDefault.ops.data, backgroundColor:'rgba(5,150,105,.25)', borderColor:'#059669', pointBackgroundColor:'#059669' }] },
    options:{ responsive:true, maintainAspectRatio:false, scales:{ r:{ beginAtZero:true } } }
  });
  radarTeamsChart = new Chart(ctx2, {
    type:'radar',
    data:{ labels:radarDataDefault.teams.labels, datasets:[{ label:t('radar_teams'), data:radarDataDefault.teams.data, backgroundColor:'rgba(37,99,235,.25)', borderColor:'#2563eb', pointBackgroundColor:'#2563eb' }] },
    options:{ responsive:true, maintainAspectRatio:false, scales:{ r:{ beginAtZero:true, max:100 } } }
  });
}
document.getElementById('resetRadar').addEventListener('click', ()=>{
  radarDataDefault.ops.data = [12,10,8,5,3,2];
  radarDataDefault.teams.data = [80,65,90,70,85];
  initRadars();
});

/* ---------------- NEXA ---------------- */
const NEXA_AVATARS = {
  a1:'https://api.dicebear.com/7.x/bottts/svg?seed=NEXA',
  a2:'https://api.dicebear.com/7.x/bottts/svg?seed=KIMBARA1',
  a3:'https://api.dicebear.com/7.x/bottts/svg?seed=KIMBARA2',
  a4:'https://api.dicebear.com/7.x/bottts/svg?seed=KIMBARA3',
  a5:'https://api.dicebear.com/7.x/bottts/svg?seed=KIMBARA4'
};
let nexaAvatarKey = localStorage.getItem('kimbara_nexa_avatar') || 'a1';
let nexaAvatarUrl = NEXA_AVATARS[nexaAvatarKey];
let nexaBusy = false;

function setNexaAvatar(url, key){
  nexaAvatarUrl = url; nexaAvatarKey = key || null;
  document.getElementById('nexaFabAvatar').src = url;
  document.getElementById('nexaHeaderAvatar').src = url;
  document.querySelectorAll('#nexaGallery img, #profileNexaGallery img').forEach(img=>{
    img.classList.toggle('selected', img.dataset.av === key);
  });
  localStorage.setItem('kimbara_nexa_avatar', key || 'custom');
}
document.querySelectorAll('#nexaGallery img, #profileNexaGallery img').forEach(img=>{
  img.addEventListener('click', ()=> setNexaAvatar(img.src, img.dataset.av));
});
document.getElementById('nexaUploadBtn').addEventListener('click', ()=> document.getElementById('nexaUploadInput').click());
document.getElementById('nexaUploadInput').addEventListener('change', e=>{
  const f = e.target.files[0]; if (!f) return;
  const url = URL.createObjectURL(f);
  setNexaAvatar(url, null);
});

function setNexaStatus(state){
  nexaBusy = state === 'busy';
  const el = document.getElementById('nexaStatus');
  el.className = 'nexa-status' + (state==='busy'?' busy':state==='off'?' off':'');
  el.querySelector('span:last-child').textContent = state==='busy'?t('nexa_busy'):state==='off'?t('nexa_off'):t('nexa_available');
  document.getElementById('nexaFabDot').style.background = state==='busy'?'#f59e0b':state==='off'?'#dc3545':'#22c55e';
}

function addChatMessage(from, text, isAudio){
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg ' + (from==='user'?'user':'bot');
  const avatar = from==='user' ? document.getElementById('topAvatar').src : nexaAvatarUrl;
  const bubble = isAudio
    ? `<div class="audio-msg"><button onclick="playAudioText(this)"><i class="fa-solid fa-play"></i></button><span class="bubble">${text}</span></div>`
    : `<div class="bubble">${text}</div>`;
  div.innerHTML = `<img class="avatar-sm" src="${avatar}">${bubble}`;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}
function playAudioText(btn){
  const text = btn.parentElement.querySelector('.bubble').textContent;
  speak(text);
}
function speak(text){
  if (!document.getElementById('nexaVoiceOn').checked) return;
  if (!('speechSynthesis' in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = currentLang === 'pt' ? 'pt-PT' : currentLang === 'en' ? 'en-US' : currentLang === 'fr' ? 'fr-FR' : currentLang === 'es' ? 'es-ES' : 'pt-PT';
  utter.volume = parseFloat(document.getElementById('nexaVolume').value);
  utter.rate = parseFloat(document.getElementById('nexaRate').value);
  const voices = speechSynthesis.getVoices();
  const female = voices.find(v=> /female|feminina|Helena|Inês|Joana/i.test(v.name) && v.lang.startsWith('pt'));
  if (female) utter.voice = female;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

function nexaReply(userText){
  const lower = userText.toLowerCase();
  setNexaStatus('busy');
  const mode = document.querySelector('input[name="nexaReplyMode"]:checked').value;
  setTimeout(()=>{
    let reply;
    if (lower.includes('operação') || lower.includes('operaç') || lower.includes('resum')){
      reply = `Resumo: ${operations.length} operações registadas, ${operations.filter(o=>o.status==='running').length} em execução, ${operations.filter(o=>o.status==='received').length} pendentes.`;
    } else if (lower.includes('mapa') || lower.includes('localiza')){
      reply = 'A abrir o mapa operacional para a ocorrência mais recente.';
      document.querySelector('.nav-link[data-view="map"]').click();
    } else if (lower.includes('equipa')){
      reply = `Equipas mobilizadas: ${teams.filter(tm=>tm.status==='mobilizada').length}. Nenhuma equipa é declarada mobilizada sem confirmação registada.`;
    } else if (lower.includes('relatório') || lower.includes('relatorio')){
      reply = 'Relatório de execução preparado com base nas operações activas e concluídas.';
    } else {
      reply = 'Compreendido. Posso resumir operações, localizar ocorrências no mapa, explicar estados ou sugerir serviços de apoio confirmados.';
    }
    addChatMessage('bot', reply, mode==='audio');
    if (mode==='audio') speak(reply);
    setNexaStatus('available');
  }, 700);
}
document.getElementById('nexaSend').addEventListener('click', ()=>{
  const inp = document.getElementById('nexaInput');
  const txt = inp.value.trim(); if (!txt) return;
  addChatMessage('user', txt, false);
  inp.value='';
  nexaReply(txt);
});
document.getElementById('nexaInput').addEventListener('keydown', e=>{ if (e.key==='Enter') document.getElementById('nexaSend').click(); });
document.getElementById('nexaMic').addEventListener('click', ()=>{
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return alert('Reconhecimento de voz não suportado.');
  const rec = new SR(); rec.lang = 'pt-PT';
  rec.onresult = e=>{ document.getElementById('nexaInput').value = e.results[0][0].transcript; };
  rec.start();
});

/* ---------------- PERFIL ---------------- */
let userAvatarUrl = localStorage.getItem('kimbara_user_avatar') || 'https://i.pravatar.cc/150?img=12';
function openProfileModal(){
  document.getElementById('profilePreview').src = userAvatarUrl;
  document.getElementById('profileName').value = localStorage.getItem('kimbara_name') || 'António Manuel';
  document.getElementById('profileEmail').value = localStorage.getItem('kimbara_email') || 'antonio.manuel@kimbara.ao';
  new bootstrap.Modal(document.getElementById('profileModal')).show();
}
document.querySelectorAll('#userAvatarGallery img').forEach(img=>{
  img.addEventListener('click', ()=>{
    document.querySelectorAll('#userAvatarGallery img').forEach(i=>i.classList.remove('selected'));
    img.classList.add('selected');
    userAvatarUrl = img.dataset.url;
    document.getElementById('profilePreview').src = userAvatarUrl;
  });
});
document.getElementById('uploadUserAvatar').addEventListener('click', ()=> document.getElementById('userAvatarInput').click());
document.getElementById('userAvatarInput').addEventListener('change', e=>{
  const f = e.target.files[0]; if (!f) return;
  userAvatarUrl = URL.createObjectURL(f);
  document.getElementById('profilePreview').src = userAvatarUrl;
});
document.getElementById('removeUserAvatar').addEventListener('click', ()=>{
  userAvatarUrl = 'https://i.pravatar.cc/150?img=12';
  document.getElementById('profilePreview').src = userAvatarUrl;
});
function saveProfile(){
  const name = document.getElementById('profileName').value.trim() || 'António Manuel';
  const email = document.getElementById('profileEmail').value.trim();
  localStorage.setItem('kimbara_name', name);
  localStorage.setItem('kimbara_email', email);
  localStorage.setItem('kimbara_user_avatar', userAvatarUrl);
  document.getElementById('sideAvatar').src = userAvatarUrl;
  document.getElementById('topAvatar').src = userAvatarUrl;
  document.getElementById('sideUserName').textContent = name;
  buildGreeting();
  bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
  alert('Perfil actualizado.');
}
function changePassword(){
  const p = prompt('Nova senha (mínimo 6 caracteres):');
  if (p && p.length >= 6) alert('Senha alterada com sucesso.');
  else if (p) alert('A senha deve ter pelo menos 6 caracteres.');
}
function logout(){
  if (confirm('Terminar sessão?')) { localStorage.clear(); location.reload(); }
}

/* ---------------- FOOTER MODAIS ---------------- */
function openFooterModal(type){
  const titles = { privacy:t('footer_privacy'), terms:t('footer_terms'), contact:t('footer_contact') };
  const bodies = {
    privacy:'<p>Os dados são tratados de acordo com a legislação angolana de proteção de dados. Não há rastreamento oculto nem exposição de dados privados.</p>',
    terms:'<p>A utilização deste módulo implica aceitação das regras operacionais da instituição. As rotas são sugestões cartográficas, não provas de presença.</p>',
    contact:'<p>Contacte a instituição através dos canais oficiais: suporte@kimbara.ao | +244 900 000 000.</p>'
  };
  document.getElementById('footerModalTitle').textContent = titles[type];
  document.getElementById('footerModalBody').innerHTML = bodies[type];
  new bootstrap.Modal(document.getElementById('footerModal')).show();
}

/* ---------------- REDIRECIONAMENTO VOZ / VIDEOCHAMADA ---------------- */
function goToCentralFace(){
  window.location.href = 'central-face.html';
}

/* ---------------- RENDER ALL ---------------- */
function renderAll(){
  renderQueue(); renderFlow(); renderAssigned(); renderOngoing(); renderTeams();
  renderRoutes(); renderResults(); renderIncidents(); renderHistory();
  renderCommChannels(); renderCommMessages();
}

/* ---------------- INIT ---------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  applyTheme(localStorage.getItem('kimbara_theme') || 'light');
  document.getElementById('langSelect').value = currentLang;
  applyLanguage(currentLang);
  document.getElementById('sideAvatar').src = userAvatarUrl;
  document.getElementById('topAvatar').src = userAvatarUrl;
  document.getElementById('sideUserName').textContent = localStorage.getItem('kimbara_name') || 'António Manuel';
  setNexaAvatar(nexaAvatarUrl, nexaAvatarKey);
  initMap();
  initRadars();
  renderAll();
  buildGreeting();

  // Estado de ligação simulado
  setInterval(()=>{
    const el = document.getElementById('connStatus');
    const online = Math.random() > 0.1;
    el.classList.toggle('offline', !online);
    el.querySelector('.txt').textContent = online ? t('conn_online') : t('conn_offline');
  }, 15000);
});
