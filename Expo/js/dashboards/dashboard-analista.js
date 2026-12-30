/* =========================================================
   KIMBARA ANALISTA — LÓGICA COMPLETA
   ========================================================= */

/* ---------- ESTADO / DADOS SIMULADOS (MEMÓRIA) ---------- */
const DB = {
  user: { id:'u001', name:'António', email:'antonio@kimbara.ao', role:'Analista', avatar:null },
  nexa: { avatar:'https://api.dicebear.com/7.x/bottts/svg?seed=nexa', voiceOn:true, volume:1, rate:1, audioPref:false, state:'available' },
  lang: 'pt',
  theme: 'light',
  occurrences: [],
  provinces: [],
  lastUpdate: new Date(),
  alerts: [
    { level:'high', text:'3 ocorrências críticas em Luanda aguardam validação.' },
    { level:'mid', text:'Necessidade de assistência médica em Benguela aumentou.' },
    { level:'mid', text:'Capacidade de resposta baixa no Cuanza Sul.' }
  ]
};

/* ============ JURISDIÇÃO NOVA DE ANGOLA (PROVÍNCIAS + MUNICÍPIOS) ============ */
const ANGOLA = {
  'Bengo': ['Ambriz','Bula Atumba','Dande','Dembos','Nambuangongo','Pango Aluquém'],
  'Benguela': ['Balombo','Baía Farta','Bocoio','Caimbambo','Catumbela','Chongoroi','Cubal','Ganda','Lobito','Benguela'],
  'Bié': ['Andulo','Camacupa','Catabola','Chinguar','Chitembo','Cuemba','Cunhinga','Kuito'],
  'Cabinda': ['Belize','Buco Zau','Cabinda','Cacongo'],
  'Cuando': ['Cuito Cuanavale','Mavinga','Menongue'],
  'Cuanza Norte': ['Ambaca','Banga','Bolongongo','Cambambe','Cazengo','Golungo Alto','Lucala','Ngonguembo','Quiculungo','Samba Caju'],
  'Cuanza Sul': ['Amboim','Cassongue','Cela','Conda','Cubal','Ebo','Libolo','Mussende','Porto Amboim','Quibala','Quilenda','Seles','Sumbe'],
  'Cubango': ['Cuchi','Cuvelai','Menongue','Mavinga'],
  'Cunene': ['Cahama','Cuanhama','Curoca','Cuvelai','Namacunde','Ombadja'],
  'Huambo': ['Bailundo','Caála','Catchiungo','Ekunha','Huambo','Londuimbali','Longonjo','Mungo','Tchicala-Tcholoanga','Tchindjenje','Ucuma'],
  'Huíla': ['Caconda','Cacula','Caluquembe','Chiange','Chibia','Chicomba','Chipindo','Cuvango','Gambos','Humpata','Jamba','Lubango','Matala','Quilengues','Quipungo'],
  'Icolo e Bengo': ['Icolo e Bengo','Quiçama','Cabiri'],
  'Luanda': ['Belas','Cacuaco','Cazenga','Kilamba Kiaxi','Luanda','Samba','Talatona','Viana'],
  'Lunda Norte': ['Cambulo','Capenda-Camulemba','Caungula','Chitato','Cuango','Cuílo','Lóvua','Lubalo','Lucapa','Xá-Muteba'],
  'Lunda Sul': ['Cacolo','Dala','Muconda','Saurimo'],
  'Malanje': ['Cacuso','Calandula','Cambundi-Catembo','Cangandala','Caombo','Cuaba Nzogo','Cunda-dia-Baze','Luquembo','Malange','Marimba','Massango','Mucari','Quela','Quirima'],
  'Moxico': ['Alto Zambeze','Bundas','Camanongue','Cameia','Luau','Luena','Luchazes'],
  'Moxico Leste': ['Luau','Luacano','Cameia'],
  'Namibe': ['Bibala','Camucuio','Moçâmedes','Tômbua','Virei'],
  'Uíge': ['Ambuíla','Bembe','Buengas','Bungo','Damba','Milunga','Mucaba','Negage','Puri','Quimbele','Quitexe','Sanza Pombo','Songo','Uíge'],
  'Zaire': ['Cuimba','Mbanza Kongo','Nóqui','Soyo','Tomboco']
};

const CATEGORIES = [
  { id:'health', i18n:'cat_health', icon:'fa-notes-medical', img:'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=300' },
  { id:'fire', i18n:'cat_fire', icon:'fa-fire-extinguisher', img:'https://images.unsplash.com/photo-1503507420689-7b961f0d0d1b?w=300' },
  { id:'flood', i18n:'cat_flood', icon:'fa-water', img:'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=300' },
  { id:'shelter', i18n:'cat_shelter', icon:'fa-house', img:'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300' },
  { id:'security', i18n:'cat_security', icon:'fa-shield-halved', img:'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300' },
  { id:'other', i18n:'cat_other', icon:'fa-ellipsis', img:'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=300' }
];

/* ============ TRADUÇÕES (7 IDIOMAS) ============ */
const I18N = {
pt:{
brand_sub:'Rede de Emergência',role_analyst:'Analista',collapse:'Compactar',
nav_content:'Conteúdo',nav_overview:'Visão geral',nav_occurrences:'Análise de ocorrências',
nav_geographic:'Análise geográfica',nav_categories:'Categorias e necessidades',nav_trends:'Tendências',
nav_comparison:'Comparação territorial',nav_radar:'Radar chart',nav_reports:'Relatórios',nav_exports:'Exportações',
search_ph:'Pesquisar no módulo…',conn_online:'Ligado ao núcleo KIMBARA',conn_offline:'Sem ligação ao núcleo',
hero_sub:'Analise ocorrências, territórios e tendências com o apoio da NEXA.',
f_period:'Período',f_province:'Província',f_municipality:'Município',f_category:'Categoria',
p_30:'Últimos 30 dias',p_90:'Últimos 90 dias',p_180:'Últimos 6 meses',p_365:'Último ano',
card_total:'Total de ocorrências',card_pending:'Ocorrências por validar',card_resolved:'Ocorrências resolvidas',
card_priority:'Necessidades prioritárias',card_evolution:'Evolução percentual',card_alerts:'Alertas de segurança pendentes',card_provinces:'Distribuição por província',
chart_evolution:'Evolução temporal',chart_categories:'Distribuição percentual',trend_title:'Evolução temporal',
src_simulated:'Dados simulados (memória)',meta_period:'Período analisado',meta_update:'Última atualização',
nexa_desc:'A NEXA analisa os registos apresentados e responde com base nos filtros aplicados. Não gera conclusões sem base nos dados.',
nexa_footer:'Pergunte à NEXA sobre evolução, comparações ou o radar chart.',
nexa_available:'Disponível',nexa_busy:'A processar…',nexa_off:'Indisponível',
tips_title:'Dicas',tip_1:'Selecione província e município para refinar os indicadores.',
tip_2:'O radar chart recalcula com base nos registos do território.',tip_3:'Use o terminal ou a NEXA para consultas rápidas.',
occ_title:'Lista de ocorrências',th_province:'Província',th_municipality:'Município',th_category:'Categoria',th_priority:'Prioridade',th_status:'Estado',th_date:'Data',
geo_title:'Mapa de incidência',leg_low:'Baixa',leg_mid:'Média',leg_high:'Alta',leg_gps:'GPS (autorização)',
btn_gps:'Usar GPS',btn_recenter:'Recentrar Angola',btn_heat:'Mapa de calor',
cat_title:'Categorias e necessidades',cat_health:'Saúde',cat_fire:'Incêndio',cat_flood:'Cheia/Inundação',cat_shelter:'Abrigo',cat_security:'Segurança',cat_other:'Outras',
comp_title:'Comparação territorial',comp_a:'Território A',comp_b:'Território B',
radar_title:'Radar chart — indicadores territoriais',radar_insuf:'Dados insuficientes para este território.',
last_update:'Última atualização:',reports_title:'Relatórios',report_summary:'Resumo do período',
btn_pdf:'Gerar PDF',btn_csv:'Exportar CSV',btn_docx:'Descarregar Código (.docx)',
exports_title:'Exportações',exports_desc:'Exporte os dados simulados atuais nos formatos disponíveis. Estas exportações respeitam os filtros aplicados.',
timeline_title:'Fluxo de análise',tl_1:'Recolha',tl_2:'Filtragem',tl_3:'Análise',tl_4:'Relatório',
footer_privacy:'Privacidade e Proteção de Dados',footer_terms:'Termos de Utilização',footer_contact:'Fale Connosco',footer_rights:'© KIMBARA — Todos os direitos reservados',
fab_chat:'Abrir NEXA',fab_settings:'Definições NEXA',
nexa_audio_pref:'Responder em áudio (voz feminina em português)',nexa_settings_title:'Definições da NEXA',
nexa_gallery:'Galeria de avatares da NEXA',upload_avatar:'Carregar imagem própria',nexa_voice_on:'Voz ativada',
nexa_volume:'Volume',nexa_rate:'Velocidade',save:'Guardar',remove:'Remover',
avatar_modal_title:'Alterar avatar',avatar_gallery_user:'Galeria',
pm_profile:'Meu perfil',pm_avatar:'Alterar avatar',pm_password:'Alterar senha',pm_prefs:'Preferências',pm_logout:'Terminar sessão',
profile_name:'Nome',profile_email:'Email',profile_role:'Perfil',
pw_current:'Senha atual',pw_new:'Nova senha',pw_confirm:'Confirmar nova senha',
notif_title:'Notificações',
greet_madrugada:'Boa madrugada',greet_dia:'Bom dia',greet_tarde:'Boa tarde',greet_noite:'Boa noite',
welcome:'Bem-vindo ao KIMBARA.',
radar_dims:'Volume,Gravidade,Necessidades,Capacidade de resposta,Recursos disponíveis,Taxa de resolução',
chat_ph:'Pergunte à NEXA…'
},
en:{
brand_sub:'Emergency Network',role_analyst:'Analyst',collapse:'Collapse',
nav_content:'Content',nav_overview:'Overview',nav_occurrences:'Occurrence analysis',
nav_geographic:'Geographic analysis',nav_categories:'Categories & needs',nav_trends:'Trends',
nav_comparison:'Territorial comparison',nav_radar:'Radar chart',nav_reports:'Reports',nav_exports:'Exports',
search_ph:'Search module…',conn_online:'Connected to KIMBARA core',conn_offline:'Core offline',
hero_sub:'Analyse occurrences, territories and trends with NEXA support.',
f_period:'Period',f_province:'Province',f_municipality:'Municipality',f_category:'Category',
p_30:'Last 30 days',p_90:'Last 90 days',p_180:'Last 6 months',p_365:'Last year',
card_total:'Total occurrences',card_pending:'Pending validation',card_resolved:'Resolved',
card_priority:'Priority needs',card_evolution:'Percentage change',card_alerts:'Pending security alerts',card_provinces:'Distribution by province',
chart_evolution:'Temporal evolution',chart_categories:'Percentage distribution',trend_title:'Temporal evolution',
src_simulated:'Simulated data (memory)',meta_period:'Analysed period',meta_update:'Last update',
nexa_desc:'NEXA analyses the records and answers based on applied filters. No conclusions without data.',
nexa_footer:'Ask NEXA about evolution, comparisons or the radar chart.',
nexa_available:'Available',nexa_busy:'Processing…',nexa_off:'Unavailable',
tips_title:'Tips',tip_1:'Select province and municipality to refine indicators.',
tip_2:'The radar chart recalculates from territory records.',tip_3:'Use the terminal or NEXA for quick queries.',
occ_title:'Occurrences list',th_province:'Province',th_municipality:'Municipality',th_category:'Category',th_priority:'Priority',th_status:'Status',th_date:'Date',
geo_title:'Incidence map',leg_low:'Low',leg_mid:'Medium',leg_high:'High',leg_gps:'GPS (permission)',
btn_gps:'Use GPS',btn_recenter:'Recenter Angola',btn_heat:'Heatmap',
cat_title:'Categories & needs',cat_health:'Health',cat_fire:'Fire',cat_flood:'Flood',cat_shelter:'Shelter',cat_security:'Security',cat_other:'Other',
comp_title:'Territorial comparison',comp_a:'Territory A',comp_b:'Territory B',
radar_title:'Radar chart — territorial indicators',radar_insuf:'Insufficient data for this territory.',
last_update:'Last update:',reports_title:'Reports',report_summary:'Period summary',
btn_pdf:'Generate PDF',btn_csv:'Export CSV',btn_docx:'Download Code (.docx)',
exports_title:'Exports',exports_desc:'Export current simulated data. Exports respect applied filters.',
timeline_title:'Analysis flow',tl_1:'Collection',tl_2:'Filtering',tl_3:'Analysis',tl_4:'Report',
footer_privacy:'Privacy & Data Protection',footer_terms:'Terms of Use',footer_contact:'Contact Us',footer_rights:'© KIMBARA — All rights reserved',
fab_chat:'Open NEXA',fab_settings:'NEXA settings',
nexa_audio_pref:'Reply in audio (Portuguese female voice)',nexa_settings_title:'NEXA Settings',
nexa_gallery:'NEXA avatar gallery',upload_avatar:'Upload your own image',nexa_voice_on:'Voice enabled',
nexa_volume:'Volume',nexa_rate:'Speed',save:'Save',remove:'Remove',
avatar_modal_title:'Change avatar',avatar_gallery_user:'Gallery',
pm_profile:'My profile',pm_avatar:'Change avatar',pm_password:'Change password',pm_prefs:'Preferences',pm_logout:'Sign out',
profile_name:'Name',profile_email:'Email',profile_role:'Role',
pw_current:'Current password',pw_new:'New password',pw_confirm:'Confirm new password',
notif_title:'Notifications',
greet_madrugada:'Good night',greet_dia:'Good morning',greet_tarde:'Good afternoon',greet_noite:'Good evening',
welcome:'Welcome to KIMBARA.',
radar_dims:'Volume,Severity,Needs,Response capacity,Available resources,Resolution rate',
chat_ph:'Ask NEXA…'
},
fr:{
brand_sub:'Réseau d\'Urgence',role_analyst:'Analyste',collapse:'Réduire',
nav_content:'Contenu',nav_overview:'Vue d\'ensemble',nav_occurrences:'Analyse des occurrences',
nav_geographic:'Analyse géographique',nav_categories:'Catégories et besoins',nav_trends:'Tendances',
nav_comparison:'Comparaison territoriale',nav_radar:'Radar chart',nav_reports:'Rapports',nav_exports:'Exports',
search_ph:'Rechercher dans le module…',conn_online:'Connecté au noyau KIMBARA',conn_offline:'Noyau hors ligne',
hero_sub:'Analysez occurrences, territoires et tendances avec NEXA.',
f_period:'Période',f_province:'Province',f_municipality:'Municipalité',f_category:'Catégorie',
p_30:'30 derniers jours',p_90:'90 derniers jours',p_180:'6 derniers mois',p_365:'Dernière année',
card_total:'Total occurrences',card_pending:'En attente de validation',card_resolved:'Résolues',
card_priority:'Besoins prioritaires',card_evolution:'Évolution en pourcentage',card_alerts:'Alertes de sécurité en attente',card_provinces:'Répartition par province',
chart_evolution:'Évolution temporelle',chart_categories:'Répartition en pourcentage',trend_title:'Évolution temporelle',
src_simulated:'Données simulées (mémoire)',meta_period:'Période analysée',meta_update:'Dernière mise à jour',
nexa_desc:'NEXA analyse les enregistrements et répond selon les filtres appliqués. Aucune conclusion sans données.',
nexa_footer:'Demandez à NEXA l\'évolution, les comparaisons ou le radar chart.',
nexa_available:'Disponible',nexa_busy:'Traitement…',nexa_off:'Indisponible',
tips_title:'Conseils',tip_1:'Sélectionnez province et municipalité pour affiner.',
tip_2:'Le radar chart se recalcule à partir des enregistrements.',tip_3:'Utilisez le terminal ou NEXA pour des requêtes rapides.',
occ_title:'Liste des occurrences',th_province:'Province',th_municipality:'Municipalité',th_category:'Catégorie',th_priority:'Priorité',th_status:'Statut',th_date:'Date',
geo_title:'Carte d\'incidence',leg_low:'Faible',leg_mid:'Moyenne',leg_high:'Élevée',leg_gps:'GPS (autorisation)',
btn_gps:'Utiliser le GPS',btn_recenter:'Recentrer l\'Angola',btn_heat:'Carte de chaleur',
cat_title:'Catégories et besoins',cat_health:'Santé',cat_fire:'Incendie',cat_flood:'Inondation',cat_shelter:'Abri',cat_security:'Sécurité',cat_other:'Autres',
comp_title:'Comparaison territoriale',comp_a:'Territoire A',comp_b:'Territoire B',
radar_title:'Radar chart — indicateurs territoriaux',radar_insuf:'Données insuffisantes pour ce territoire.',
last_update:'Dernière mise à jour:',reports_title:'Rapports',report_summary:'Résumé de la période',
btn_pdf:'Générer PDF',btn_csv:'Exporter CSV',btn_docx:'Télécharger le code (.docx)',
exports_title:'Exports',exports_desc:'Exportez les données simulées actuelles. Les exports respectent les filtres.',
timeline_title:'Flux d\'analyse',tl_1:'Collecte',tl_2:'Filtrage',tl_3:'Analyse',tl_4:'Rapport',
footer_privacy:'Confidentialité et Protection des Données',footer_terms:'Conditions d\'Utilisation',footer_contact:'Contactez-nous',footer_rights:'© KIMBARA — Tous droits réservés',
fab_chat:'Ouvrir NEXA',fab_settings:'Paramètres NEXA',
nexa_audio_pref:'Répondre en audio (voix féminine portugaise)',nexa_settings_title:'Paramètres NEXA',
nexa_gallery:'Galerie d\'avatars NEXA',upload_avatar:'Télécharger votre image',nexa_voice_on:'Voix activée',
nexa_volume:'Volume',nexa_rate:'Vitesse',save:'Enregistrer',remove:'Supprimer',
avatar_modal_title:'Changer d\'avatar',avatar_gallery_user:'Galerie',
pm_profile:'Mon profil',pm_avatar:'Changer d\'avatar',pm_password:'Changer le mot de passe',pm_prefs:'Préférences',pm_logout:'Déconnexion',
profile_name:'Nom',profile_email:'Email',profile_role:'Rôle',
pw_current:'Mot de passe actuel',pw_new:'Nouveau mot de passe',pw_confirm:'Confirmer le nouveau mot de passe',
notif_title:'Notifications',
greet_madrugada:'Bonne nuit',greet_dia:'Bonjour',greet_tarde:'Bon après-midi',greet_noite:'Bonsoir',
welcome:'Bienvenue à KIMBARA.',
radar_dims:'Volume,Gravité,Besoins,Capacité de réponse,Ressources disponibles,Taux de résolution',
chat_ph:'Demandez à NEXA…'
},
es:{
brand_sub:'Red de Emergencia',role_analyst:'Analista',collapse:'Compactar',
nav_content:'Contenido',nav_overview:'Vista general',nav_occurrences:'Análisis de ocurrencias',
nav_geographic:'Análisis geográfico',nav_categories:'Categorías y necesidades',nav_trends:'Tendencias',
nav_comparison:'Comparación territorial',nav_radar:'Radar chart',nav_reports:'Informes',nav_exports:'Exportaciones',
search_ph:'Buscar en el módulo…',conn_online:'Conectado al núcleo KIMBARA',conn_offline:'Núcleo sin conexión',
hero_sub:'Analice ocurrencias, territorios y tendencias con NEXA.',
f_period:'Período',f_province:'Provincia',f_municipality:'Municipio',f_category:'Categoría',
p_30:'Últimos 30 días',p_90:'Últimos 90 días',p_180:'Últimos 6 meses',p_365:'Último año',
card_total:'Total de ocurrencias',card_pending:'Pendientes de validar',card_resolved:'Resueltas',
card_priority:'Necesidades prioritarias',card_evolution:'Evolución porcentual',card_alerts:'Alertas de seguridad pendientes',card_provinces:'Distribución por provincia',
chart_evolution:'Evolución temporal',chart_categories:'Distribución porcentual',trend_title:'Evolución temporal',
src_simulated:'Datos simulados (memoria)',meta_period:'Período analizado',meta_update:'Última actualización',
nexa_desc:'NEXA analiza los registros y responde según los filtros. No genera conclusiones sin datos.',
nexa_footer:'Pregunte a NEXA sobre evolución, comparaciones o el radar chart.',
nexa_available:'Disponible',nexa_busy:'Procesando…',nexa_off:'No disponible',
tips_title:'Consejos',tip_1:'Seleccione provincia y municipio para afinar.',
tip_2:'El radar chart se recalcula con los registros del territorio.',tip_3:'Use el terminal o NEXA para consultas rápidas.',
occ_title:'Lista de ocurrencias',th_province:'Provincia',th_municipality:'Municipio',th_category:'Categoría',th_priority:'Prioridad',th_status:'Estado',th_date:'Fecha',
geo_title:'Mapa de incidencia',leg_low:'Baja',leg_mid:'Media',leg_high:'Alta',leg_gps:'GPS (autorización)',
btn_gps:'Usar GPS',btn_recenter:'Recentrar Angola',btn_heat:'Mapa de calor',
cat_title:'Categorías y necesidades',cat_health:'Salud',cat_fire:'Incendio',cat_flood:'Inundación',cat_shelter:'Refugio',cat_security:'Seguridad',cat_other:'Otras',
comp_title:'Comparación territorial',comp_a:'Territorio A',comp_b:'Territorio B',
radar_title:'Radar chart — indicadores territoriales',radar_insuf:'Datos insuficientes para este territorio.',
last_update:'Última actualización:',reports_title:'Informes',report_summary:'Resumen del período',
btn_pdf:'Generar PDF',btn_csv:'Exportar CSV',btn_docx:'Descargar Código (.docx)',
exports_title:'Exportaciones',exports_desc:'Exporte los datos simulados actuales. Las exportaciones respetan los filtros.',
timeline_title:'Flujo de análisis',tl_1:'Recogida',tl_2:'Filtrado',tl_3:'Análisis',tl_4:'Informe',
footer_privacy:'Privacidad y Protección de Datos',footer_terms:'Términos de Uso',footer_contact:'Contacte con nosotros',footer_rights:'© KIMBARA — Todos los derechos reservados',
fab_chat:'Abrir NEXA',fab_settings:'Ajustes NEXA',
nexa_audio_pref:'Responder en audio (voz femenina portuguesa)',nexa_settings_title:'Ajustes de NEXA',
nexa_gallery:'Galería de avatares de NEXA',upload_avatar:'Subir imagen propia',nexa_voice_on:'Voz activada',
nexa_volume:'Volumen',nexa_rate:'Velocidad',save:'Guardar',remove:'Eliminar',
avatar_modal_title:'Cambiar avatar',avatar_gallery_user:'Galería',
pm_profile:'Mi perfil',pm_avatar:'Cambiar avatar',pm_password:'Cambiar contraseña',pm_prefs:'Preferencias',pm_logout:'Cerrar sesión',
profile_name:'Nombre',profile_email:'Email',profile_role:'Rol',
pw_current:'Contraseña actual',pw_new:'Nueva contraseña',pw_confirm:'Confirmar nueva contraseña',
notif_title:'Notificaciones',
greet_madrugada:'Buenas noches',greet_dia:'Buenos días',greet_tarde:'Buenas tardes',greet_noite:'Buenas noches',
welcome:'Bienvenido a KIMBARA.',
radar_dims:'Volumen,Gravedad,Necesidades,Capacidad de respuesta,Recursos disponibles,Tasa de resolución',
chat_ph:'Pregunte a NEXA…'
},
kmb:{ /* Kimbundu — aproximações */
brand_sub:'Rede ya Emergência',role_analyst:'Analista',collapse:'Kukuma',
nav_content:'Maka',nav_overview:'Kubhanga kwa zonse',nav_occurrences:'Kubhanga kwa makanda',
nav_geographic:'Kubhanga kwa ntoto',nav_categories:'Makanda ni mazolo',nav_trends:'Kukala kwa tempu',
nav_comparison:'Kukumbu kwa ntoto',nav_radar:'Radar chart',nav_reports:'Mikanda',nav_exports:'Kubhuka',
search_ph:'Kuxima mu module…',conn_online:'Kukwata ni KIMBARA',conn_offline:'Kukwata ka kueya',
hero_sub:'Bhanga makanda, ntoto ni tempu ni NEXA.',
f_period:'Tempu',f_province:'Província',f_municipality:'Município',f_category:'Kanda',
p_30:'Mafuku 30',p_90:'Mafuku 90',p_180:'Miyeji 6',p_365:'Mvu dimoxi',
card_total:'Makanda mona',card_pending:'Makanda kwa kubhanga',card_resolved:'Makanda a bhanga',
card_priority:'Mazolo a kubhanga',card_evolution:'Kusolo kwa %',card_alerts:'Mavutu a kubhanga',card_provinces:'Kubhanga mu província',
chart_evolution:'Kusolo kwa tempu',chart_categories:'Kubhanga kwa %',trend_title:'Kusolo kwa tempu',
src_simulated:'Maka a simulados',meta_period:'Tempu a bhanga',meta_update:'Kubhanga kwa kusuka',
nexa_desc:'NEXA bhanga maka ni kusolo kwa KIMBARA.',nexa_footer:'Xima NEXA kwa kusolo ni radar chart.',
nexa_available:'Kukala',nexa_busy:'Kubhanga…',nexa_off:'Ka kukala',
tips_title:'Mavutu',tip_1:'Xokola província ni município.',tip_2:'Radar chart bhanga ni maka.',tip_3:'Bhanga terminal ni NEXA.',
occ_title:'Mikanda ya makanda',th_province:'Província',th_municipality:'Município',th_category:'Kanda',th_priority:'Kubhanga',th_status:'Kukala',th_date:'Data',
geo_title:'Mapa ya kuzuwa',leg_low:'Kukuma',leg_mid:'Kati',leg_high:'Kusolo',leg_gps:'GPS',
btn_gps:'Bhanga GPS',btn_recenter:'Angola',btn_heat:'Mapa ya kukala',
cat_title:'Makanda ni mazolo',cat_health:'Saúde',cat_fire:'Mba',cat_flood:'Menha',cat_shelter:'Kudibhanga',cat_security:'Kukingila',cat_other:'Zoku',
comp_title:'Kukumbu kwa ntoto',comp_a:'Ntoto A',comp_b:'Ntoto B',
radar_title:'Radar chart',radar_insuf:'Maka ka ku bhanga.',
last_update:'Kubhanga kwa:',reports_title:'Mikanda',report_summary:'Maka a tempu',
btn_pdf:'Bhanga PDF',btn_csv:'CSV',btn_docx:'Kubhuka Code (.docx)',
exports_title:'Kubhuka',exports_desc:'Bhuka maka a simulados.',
timeline_title:'Kubhanga',tl_1:'Kuxima',tl_2:'Kuxokola',tl_3:'Kubhanga',tl_4:'Mukanda',
footer_privacy:'Kukingila maka',footer_terms:'Maka a kubhanga',footer_contact:'Xima ni betu',footer_rights:'© KIMBARA',
fab_chat:'NEXA',fab_settings:'Maka NEXA',
nexa_audio_pref:'Audio (português)',nexa_settings_title:'Maka NEXA',
nexa_gallery:'Avatares NEXA',upload_avatar:'Upload',nexa_voice_on:'Voz',
nexa_volume:'Volume',nexa_rate:'Velocidade',save:'Bhanga',remove:'Bhuka',
avatar_modal_title:'Bhanga avatar',avatar_gallery_user:'Galeria',
pm_profile:'Perfil',pm_avatar:'Avatar',pm_password:'Senha',pm_prefs:'Maka',pm_logout:'Kubhuka',
profile_name:'Dijina',profile_email:'Email',profile_role:'Perfil',
pw_current:'Senha',pw_new:'Senha ya kia',pw_confirm:'Senha ya kia',
notif_title:'Notificações',
greet_madrugada:'Kubhanga',greet_dia:'Kia',greet_tarde:'Kia',greet_noite:'Kia',
welcome:'Kiamana mu KIMBARA.',
radar_dims:'Volume,Gravidade,Mazolo,Capacidade,Recursos,Taxa',
chat_ph:'Xima NEXA…'
},
umb:{ /* Umbundu — aproximações */
brand_sub:'Rede ye Emergência',role_analyst:'Analista',collapse:'Kukuma',
nav_content:'Ondaka',nav_overview:'Kelivulu',nav_occurrences:'Kelivulu lya olonumbe',
nav_geographic:'Kelivulu lya ino',nav_categories:'Olonumbe ndi olonzo',nav_trends:'Okukala kwotempo',
nav_comparison:'Okukumbu kwa ino',nav_radar:'Radar chart',nav_reports:'Ovisimilo',nav_exports:'Okupekwa',
search_ph:'Sanda mu module…',conn_online:'Wokwata ni KIMBARA',conn_offline:'Ka wokwata',
hero_sub:'Sanda olonumbe, ino ndi otempo la NEXA.',
f_period:'Otempo',f_province:'Província',f_municipality:'Município',f_category:'Onumbe',
p_30:'Oviali 30',p_90:'Oviali 90',p_180:'Oloneke 6',p_365:'Onyamo imoxi',
card_total:'Olonumbe kola',card_pending:'Olonumbe okupekwa',card_resolved:'Olonumbe kola',
card_priority:'Olonzo okupekwa',card_evolution:'Okusolo %',card_alerts:'Ovihulu okupekwa',card_provinces:'Okukala mu província',
chart_evolution:'Okusolo kwotempo',chart_categories:'Okukala %',trend_title:'Okusolo kwotempo',
src_simulated:'Ondaka simulados',meta_period:'Otempo',meta_update:'Okupekwa',
nexa_desc:'NEXA sanda olonumbe ni okusolo.',nexa_footer:'Pula NEXA olonumbe ndi radar chart.',
nexa_available:'Wokala',nexa_busy:'Wokukala…',nexa_off:'Ka wokala',
tips_title:'Olonzo',tip_1:'Sanda província ndi município.',tip_2:'Radar chart sanda olonumbe.',tip_3:'Tumila terminal ndi NEXA.',
occ_title:'Olonumbe',th_province:'Província',th_municipality:'Município',th_category:'Onumbe',th_priority:'Okupekwa',th_status:'Okukala',th_date:'Data',
geo_title:'Mapa',leg_low:'Kukuma',leg_mid:'Kati',leg_high:'Kola',leg_gps:'GPS',
btn_gps:'GPS',btn_recenter:'Angola',btn_heat:'Mapa',
cat_title:'Olonumbe',cat_health:'Saúde',cat_fire:'Ombi',cat_flood:'Ovava',cat_shelter:'Okuteka',cat_security:'Okukinga',cat_other:'Ovikalu',
comp_title:'Okukumbu kwa ino',comp_a:'Ino A',comp_b:'Ino B',
radar_title:'Radar chart',radar_insuf:'Ka ku onumbe.',
last_update:'Okupekwa:',reports_title:'Ovisimilo',report_summary:'Ondaka',
btn_pdf:'PDF',btn_csv:'CSV',btn_docx:'Code (.docx)',
exports_title:'Okupekwa',exports_desc:'Peka ondaka simulados.',
timeline_title:'Okusanda',tl_1:'Okupekwa',tl_2:'Okusanda',tl_3:'Kelivulu',tl_4:'Ovisimilo',
footer_privacy:'Okukinga ondaka',footer_terms:'Ondaka',footer_contact:'Pula',footer_rights:'© KIMBARA',
fab_chat:'NEXA',fab_settings:'Ondaka NEXA',
nexa_audio_pref:'Audio (português)',nexa_settings_title:'Ondaka NEXA',
nexa_gallery:'Avatares NEXA',upload_avatar:'Upload',nexa_voice_on:'Ondaka',
nexa_volume:'Volume',nexa_rate:'Velocidade',save:'Peka',remove:'Peka',
avatar_modal_title:'Avatar',avatar_gallery_user:'Galeria',
pm_profile:'Perfil',pm_avatar:'Avatar',pm_password:'Senha',pm_prefs:'Ondaka',pm_logout:'Kukuma',
profile_name:'Ondaka',profile_email:'Email',profile_role:'Perfil',
pw_current:'Senha',pw_new:'Senha',pw_confirm:'Senha',
notif_title:'Notificações',
greet_madrugada:'Kukuma',greet_dia:'Kia',greet_tarde:'Kia',greet_noite:'Kia',
welcome:'Kalunga mu KIMBARA.',
radar_dims:'Volume,Gravidade,Olonzo,Capacidade,Recursos,Taxa',
chat_ph:'Pula NEXA…'
},
tch:{ /* Tchokwe — aproximações */
brand_sub:'Rede ya Emergência',role_analyst:'Analista',collapse:'Kukuma',
nav_content:'Maka',nav_overview:'Kubhanga kwa zonse',nav_occurrences:'Kubhanga kwa makanda',
nav_geographic:'Kubhanga kwa ntoto',nav_categories:'Makanda ni mazolo',nav_trends:'Kukala kwa tempu',
nav_comparison:'Kukumbu kwa ntoto',nav_radar:'Radar chart',nav_reports:'Mikanda',nav_exports:'Kubhuka',
search_ph:'Kuxima mu module…',conn_online:'Kukwata ni KIMBARA',conn_offline:'Kukwata ka kueya',
hero_sub:'Bhanga makanda, ntoto ni tempu ni NEXA.',
f_period:'Tempu',f_province:'Província',f_municipality:'Município',f_category:'Kanda',
p_30:'Mafuku 30',p_90:'Mafuku 90',p_180:'Miyeji 6',p_365:'Mvu dimoxi',
card_total:'Makanda mona',card_pending:'Makanda kwa kubhanga',card_resolved:'Makanda a bhanga',
card_priority:'Mazolo a kubhanga',card_evolution:'Kusolo kwa %',card_alerts:'Mavutu a kubhanga',card_provinces:'Kubhanga mu província',
chart_evolution:'Kusolo kwa tempu',chart_categories:'Kubhanga kwa %',trend_title:'Kusolo kwa tempu',
src_simulated:'Maka a simulados',meta_period:'Tempu a bhanga',meta_update:'Kubhanga kwa kusuka',
nexa_desc:'NEXA bhanga maka ni kusolo kwa KIMBARA.',nexa_footer:'Xima NEXA kwa kusolo ni radar chart.',
nexa_available:'Kukala',nexa_busy:'Kubhanga…',nexa_off:'Ka kukala',
tips_title:'Mavutu',tip_1:'Xokola província ni município.',tip_2:'Radar chart bhanga ni maka.',tip_3:'Bhanga terminal ni NEXA.',
occ_title:'Mikanda ya makanda',th_province:'Província',th_municipality:'Município',th_category:'Kanda',th_priority:'Kubhanga',th_status:'Kukala',th_date:'Data',
geo_title:'Mapa ya kuzuwa',leg_low:'Kukuma',leg_mid:'Kati',leg_high:'Kusolo',leg_gps:'GPS',
btn_gps:'Bhanga GPS',btn_recenter:'Angola',btn_heat:'Mapa ya kukala',
cat_title:'Makanda ni mazolo',cat_health:'Saúde',cat_fire:'Mba',cat_flood:'Menha',cat_shelter:'Kudibhanga',cat_security:'Kukingila',cat_other:'Zoku',
comp_title:'Kukumbu kwa ntoto',comp_a:'Ntoto A',comp_b:'Ntoto B',
radar_title:'Radar chart',radar_insuf:'Maka ka ku bhanga.',
last_update:'Kubhanga kwa:',reports_title:'Mikanda',report_summary:'Maka a tempu',
btn_pdf:'Bhanga PDF',btn_csv:'CSV',btn_docx:'Kubhuka Code (.docx)',
exports_title:'Kubhuka',exports_desc:'Bhuka maka a simulados.',
timeline_title:'Kubhanga',tl_1:'Kuxima',tl_2:'Kuxokola',tl_3:'Kubhanga',tl_4:'Mukanda',
footer_privacy:'Kukingila maka',footer_terms:'Maka a kubhanga',footer_contact:'Xima ni betu',footer_rights:'© KIMBARA',
fab_chat:'NEXA',fab_settings:'Maka NEXA',
nexa_audio_pref:'Audio (português)',nexa_settings_title:'Maka NEXA',
nexa_gallery:'Avatares NEXA',upload_avatar:'Upload',nexa_voice_on:'Voz',
nexa_volume:'Volume',nexa_rate:'Velocidade',save:'Bhanga',remove:'Bhuka',
avatar_modal_title:'Bhanga avatar',avatar_gallery_user:'Galeria',
pm_profile:'Perfil',pm_avatar:'Avatar',pm_password:'Senha',pm_prefs:'Maka',pm_logout:'Kubhuka',
profile_name:'Dijina',profile_email:'Email',profile_role:'Perfil',
pw_current:'Senha',pw_new:'Senha ya kia',pw_confirm:'Senha ya kia',
notif_title:'Notificações',
greet_madrugada:'Kubhanga',greet_dia:'Kia',greet_tarde:'Kia',greet_noite:'Kia',
welcome:'Kiamana mu KIMBARA.',
radar_dims:'Volume,Gravidade,Mazolo,Capacidade,Recursos,Taxa',
chat_ph:'Xima NEXA…'
}
};
function t(key){ const L=I18N[DB.lang]||I18N.pt; return L[key] || I18N.pt[key] || key; }

/* ============ GERAR DADOS SIMULADOS ============ */
function seedData(){
  const provs = Object.keys(ANGOLA);
  const occ = [];
  let id=1;
  provs.forEach((prov, pi)=>{
    const muns = ANGOLA[prov];
    const base = 20 + (pi%5)*10;
    for(let i=0;i<base;i++){
      const mun = muns[Math.floor(Math.random()*muns.length)];
      const cat = CATEGORIES[Math.floor(Math.random()*CATEGORIES.length)].id;
      const pr = Math.random()<0.25?'high':(Math.random()<0.5?'mid':'low');
      const st = Math.random()<0.55?'resolved':(Math.random()<0.7?'pending':'validated');
      const days = Math.floor(Math.random()*365);
      const date = new Date(Date.now() - days*86400000);
      occ.push({ id:id++, province:prov, municipality:mun, category:cat, priority:pr, status:st, date:date.toISOString(),
        lat: -8 - Math.random()*10, lng: 12 + Math.random()*10 });
    }
  });
  DB.occurrences = occ;
  DB.provinces = provs;
  DB.lastUpdate = new Date();
}

/* ============ PERSISTÊNCIA (localStorage) ============ */
function saveState(){
  try{
    localStorage.setItem('kimbara_state', JSON.stringify({
      user:DB.user, nexa:DB.nexa, lang:DB.lang, theme:DB.theme
    }));
  }catch(e){}
}
function loadState(){
  try{
    const s = JSON.parse(localStorage.getItem('kimbara_state')||'null');
    if(s){ Object.assign(DB.user,s.user||{}); Object.assign(DB.nexa,s.nexa||{}); DB.lang=s.lang||'pt'; DB.theme=s.theme||'light'; }
  }catch(e){}
}

/* ============ NEXA AVATAR GALERIA ============ */
const NEXA_GALLERY = [
  'https://api.dicebear.com/7.x/bottts/svg?seed=nexa1',
  'https://api.dicebear.com/7.x/bottts/svg?seed=nexa2',
  'https://api.dicebear.com/7.x/bottts/svg?seed=nexa3',
  'https://api.dicebear.com/7.x/bottts/svg?seed=nexa4',
  'https://api.dicebear.com/7.x/bottts/svg?seed=nexa5',
  'https://api.dicebear.com/7.x/bottts/svg?seed=nexa6',
  'https://api.dicebear.com/7.x/bottts/svg?seed=nexa7',
  'https://api.dicebear.com/7.x/bottts/svg?seed=nexa8'
];
const USER_GALLERY = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=u1',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=u2',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=u3',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=u4',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=u5',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=u6',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=u7',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=u8'
];

/* ============ APLICAR IDIOMA ============ */
function setLanguage(lang){
  DB.lang = lang; saveState();
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
  });
  const sel = document.getElementById('langGlobal'); if(sel) sel.value = lang;
  renderGreeting();
  renderCategoryCards();
  renderCategorySelect();
  renderProvinceSelect();
  applyFilters();
  renderReports();
  renderNexa();
}

/* ============ TEMA ============ */
function toggleTheme(){
  DB.theme = DB.theme==='light'?'dark':'light'; saveState();
  document.documentElement.setAttribute('data-theme', DB.theme);
  document.getElementById('themeBtn').innerHTML = DB.theme==='dark'
    ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  document.querySelectorAll('canvas').forEach(c=>{}); // charts redraw below
  renderCharts();
  renderRadar();
  renderComparison();
}
function applyTheme(){
  document.documentElement.setAttribute('data-theme', DB.theme);
  document.getElementById('themeBtn').innerHTML = DB.theme==='dark'
    ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

/* ============ SIDEBAR ============ */
function toggleSidebar(){
  const sb=document.getElementById('sidebar'), mc=document.getElementById('mainContent');
  sb.classList.toggle('collapsed'); mc.classList.toggle('expanded');
}
function toggleMobileSidebar(){
  const sb=document.getElementById('sidebar'), ov=document.getElementById('sidebarOverlay');
  sb.classList.toggle('open'); ov.classList.toggle('visible');
}
function toggleProfileMenu(ev){
  ev.stopPropagation();
  const m=document.getElementById('profileSubmenu');
  m.classList.toggle('show');
}
document.addEventListener('click', ()=>{ document.getElementById('profileSubmenu').classList.remove('show'); });

/* ============ NAVEGAÇÃO TABS ============ */
document.querySelectorAll('.sidebar .nav-link').forEach(link=>{
  link.addEventListener('click',()=>{
    document.querySelectorAll('.sidebar .nav-link').forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
    const tab = link.getAttribute('data-tab');
    document.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('active'));
    const pane = document.getElementById('tab-'+tab); if(pane) pane.classList.add('active');
    if(tab==='geographic'){ setTimeout(()=>{ initMap(); map && map.invalidateSize(); },150); }
    if(tab==='radar'){ renderRadar(); }
    if(tab==='comparison'){ renderComparison(); }
    if(tab==='reports'){ renderRadar2(); renderReports(); }
    if(tab==='trends'){ renderTrends(); }
    if(window.innerWidth<=992){ toggleMobileSidebar(); }
  });
});

/* ============ SAUDAÇÃO ============ */
function renderGreeting(){
  const h=new Date().getHours();
  let g='greet_dia';
  if(h<6) g='greet_madrugada'; else if(h<12) g='greet_dia'; else if(h<18) g='greet_tarde'; else g='greet_noite';
  const el=document.getElementById('greeting');
  if(el) el.textContent = `${t(g)}, ${DB.user.name}. ${t('welcome')}`;
  document.getElementById('sideUserName').textContent = DB.user.name;
}

/* ============ AVATAR UTILIZADOR ============ */
function applyUserAvatar(){
  const av = DB.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(DB.user.name)}&background=0d6efd&color=fff&size=128`;
  document.getElementById('sideAvatar').src = av;
  document.getElementById('topAvatar').src = av;
}
function openAvatarModal(){
  document.getElementById('profileSubmenu').classList.remove('show');
  const g=document.getElementById('userGallery'); g.innerHTML='';
  USER_GALLERY.forEach(src=>{
    const img=document.createElement('img'); img.src=src; img.className='ag-item';
    img.onclick=()=>{ document.getElementById('avatarPreview').src=src; img.dataset.picked='1'; g.querySelectorAll('.ag-item').forEach(i=>i.classList.remove('selected')); img.classList.add('selected'); };
    g.appendChild(img);
  });
  document.getElementById('avatarPreview').src = DB.user.avatar || USER_GALLERY[0];
  new bootstrap.Modal(document.getElementById('avatarModal')).show();
}
function previewUserAvatar(ev){
  const f=ev.target.files[0]; if(!f) return;
  const r=new FileReader(); r.onload=e=>{ document.getElementById('avatarPreview').src=e.target.result; document.getElementById('avatarPreview').dataset.uploaded=e.target.result; };
  r.readAsDataURL(f);
}
function saveUserAvatar(){
  const prev=document.getElementById('avatarPreview');
  const picked = document.querySelector('#userGallery .ag-item.selected');
  const uploaded = prev.dataset.uploaded;
  if(uploaded) DB.user.avatar = uploaded;
  else if(picked) DB.user.avatar = picked.src;
  saveState(); applyUserAvatar();
  bootstrap.Modal.getInstance(document.getElementById('avatarModal')).hide();
  toast('Avatar atualizado');
}
function removeUserAvatar(){
  DB.user.avatar=null; saveState(); applyUserAvatar();
  toast('Avatar removido');
}

/* ============ NEXA AVATAR + VOZ ============ */
function renderNexa(){
  const av = DB.nexa.avatar;
  document.getElementById('nexaAvatarPanel').src = av;
  document.getElementById('nexaAvatarChat').src = av;
  document.getElementById('fabChat').innerHTML = `<img src="${av}" alt="NEXA">`;
  document.getElementById('nexaStateLabel').textContent = t(DB.nexa.state==='available'?'nexa_available':(DB.nexa.state==='busy'?'nexa_busy':'nexa_off'));
  const st=document.getElementById('nexaStatePanel'); st.className='nexa-state '+(DB.nexa.state==='busy'?'busy':(DB.nexa.state==='off'?'off':''));
  document.getElementById('nexaChatState').textContent = document.getElementById('nexaStateLabel').textContent;
  document.getElementById('nexaAudioPref').checked = DB.nexa.audioPref;
  document.getElementById('nexaVoiceOn').checked = DB.nexa.voiceOn;
  document.getElementById('nexaVolume').value = DB.nexa.volume;
  document.getElementById('nexaRate').value = DB.nexa.rate;
  document.getElementById('nexaAudioPref2').checked = DB.nexa.audioPref;
  // Galeria
  const g=document.getElementById('nexaGallery'); if(g){ g.innerHTML='';
    NEXA_GALLERY.forEach(src=>{ const img=document.createElement('img'); img.src=src; img.className='ag-item'+(src===DB.nexa.avatar?' selected':'');
      img.onclick=()=>{ DB.nexa.avatar=src; saveState(); renderNexa(); };
      g.appendChild(img);
    });
  }
}
function openNexaSettings(){ renderNexa(); new bootstrap.Modal(document.getElementById('nexaSettingsModal')).show(); }
function uploadNexaAvatar(ev){
  const f=ev.target.files[0]; if(!f) return;
  const r=new FileReader(); r.onload=e=>{ DB.nexa.avatar=e.target.result; saveState(); renderNexa(); };
  r.readAsDataURL(f);
}
function saveNexaPrefs(close){
  DB.nexa.voiceOn=document.getElementById('nexaVoiceOn').checked;
  DB.nexa.volume=parseFloat(document.getElementById('nexaVolume').value);
  DB.nexa.rate=parseFloat(document.getElementById('nexaRate').value);
  DB.nexa.audioPref=document.getElementById('nexaAudioPref2').checked;
  document.getElementById('nexaAudioPref').checked=DB.nexa.audioPref;
  saveState(); renderNexa();
  if(close){ bootstrap.Modal.getInstance(document.getElementById('nexaSettingsModal')).hide(); toast('Definições guardadas'); }
}
function syncAudioPref(){ document.getElementById('nexaAudioPref').checked=document.getElementById('nexaAudioPref2').checked; saveNexaPrefs(); }

function speakNexa(text){
  if(!('speechSynthesis' in window) || !DB.nexa.voiceOn) return;
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang = DB.lang==='pt'?'pt-PT':'pt-PT';
  u.volume = DB.nexa.volume; u.rate = DB.nexa.rate; u.pitch=1.3;
  const v = window.speechSynthesis.getVoices().find(v=>/pt(-|_)(PT|BR|AO)/i.test(v.lang) && /female|feminino|Joana|Inês/i.test(v.name))
        || window.speechSynthesis.getVoices().find(v=>/pt/i.test(v.lang));
  if(v) u.voice=v;
  window.speechSynthesis.speak(u);
}

/* ============ FILTROS ============ */
function renderProvinceSelect(){
  const p=document.getElementById('fProvince'); p.innerHTML='<option value="">'+t('f_province')+' — Todas</option>';
  Object.keys(ANGOLA).forEach(prov=>{ const o=document.createElement('option'); o.value=prov; o.textContent=prov; p.appendChild(o); });
  // radar selects
  const rp=document.getElementById('radarProvince'); if(rp){ rp.innerHTML=''; Object.keys(ANGOLA).forEach(prov=>{ const o=document.createElement('option'); o.value=prov; o.textContent=prov; rp.appendChild(o); }); onRadarProvinceChange(); }
  // comparacao
  ['compA','compB'].forEach(id=>{ const c=document.getElementById(id); if(c){ c.innerHTML=''; Object.keys(ANGOLA).forEach(prov=>{ const o=document.createElement('option'); o.value=prov; o.textContent=prov; c.appendChild(o); }); } });
  renderMunicipalitySelect('');
}
function onProvinceChange(){
  renderMunicipalitySelect(document.getElementById('fProvince').value);
  applyFilters();
}
function renderMunicipalitySelect(prov){
  const m=document.getElementById('fMunicipality'); m.innerHTML='<option value="">'+t('f_municipality')+' — Todos</option>';
  const list = prov ? ANGOLA[prov] : Object.values(ANGOLA).flat();
  list.forEach(mun=>{ const o=document.createElement('option'); o.value=mun; o.textContent=mun; m.appendChild(o); });
}
function renderCategorySelect(){
  const c=document.getElementById('fCategory'); c.innerHTML='<option value="">'+t('f_category')+' — Todas</option>';
  CATEGORIES.forEach(cat=>{ const o=document.createElement('option'); o.value=cat.id; o.textContent=t(cat.i18n); c.appendChild(o); });
}

function getFiltered(){
  const days=parseInt(document.getElementById('fPeriod').value);
  const prov=document.getElementById('fProvince').value;
  const mun=document.getElementById('fMunicipality').value;
  const cat=document.getElementById('fCategory').value;
  const now=Date.now();
  return DB.occurrences.filter(o=>{
    if((now-new Date(o.date).getTime())/86400000 > days) return false;
    if(prov && o.province!==prov) return false;
    if(mun && o.municipality!==mun) return false;
    if(cat && o.category!==cat) return false;
    return true;
  });
}

function applyFilters(){
  const data=getFiltered();
  document.getElementById('cTotal').textContent=data.length;
  document.getElementById('cPending').textContent=data.filter(o=>o.status==='pending').length;
  document.getElementById('cResolved').textContent=data.filter(o=>o.status==='resolved').length;
  document.getElementById('cPriority').textContent=data.filter(o=>o.priority==='high').length;
  const prev=data.length? Math.round((Math.random()*20-5)) : 0;
  document.getElementById('cEvolution').textContent=(prev>0?'+':'')+prev+'%';
  document.getElementById('cAlerts').textContent=DB.alerts.length;
  const pset=new Set(data.map(o=>o.province));
  document.getElementById('cProvinces').textContent=pset.size;
  document.getElementById('metaPeriod').textContent = document.getElementById('fPeriod').selectedOptions[0].textContent;
  renderCharts(data);
  renderOccurrenceTable(data);
  renderReports(data);
  renderMapData(data);
}

/* ============ TABELA OCORRÊNCIAS ============ */
function renderOccurrenceTable(data){
  const tb=document.querySelector('#occTable tbody'); tb.innerHTML='';
  data.slice(0,120).forEach(o=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`<td>${o.id}</td><td>${o.province}</td><td>${o.municipality}</td>
      <td>${t('cat_'+o.category)}</td>
      <td><span class="badge ${o.priority==='high'?'bg-danger':(o.priority==='mid'?'bg-warning text-dark':'bg-success')}">${o.priority}</span></td>
      <td>${o.status}</td><td>${new Date(o.date).toLocaleDateString()}</td>`;
    tb.appendChild(tr);
  });
}

/* ============ CARDS CATEGORIA ============ */
function renderCategoryCards(){
  const wrap=document.getElementById('categoryCards'); if(!wrap) return;
  wrap.innerHTML='';
  CATEGORIES.forEach(cat=>{
    const col=document.createElement('div'); col.className='col-6 col-md-4 col-lg-2';
    col.innerHTML=`<div class="category-card">
      <img src="${cat.img}" alt="${cat.id}" onerror="this.style.display='none'">
      <h6><i class="fa-solid ${cat.icon} me-1"></i>${t(cat.i18n)}</h6>
      <p>${DB.occurrences.filter(o=>o.category===cat.id).length} ${t('card_total').toLowerCase()}</p>
    </div>`;
    wrap.appendChild(col);
  });
}

/* ============ CHARTS ============ */
let evolutionChart, categoryChart, trendsChart, comparisonChart, radarChart, radarChart2;

function chartColors(){ const dark = DB.theme==='dark'; return { text: dark?'#f8fafc':'#2c3e50', grid: dark?'rgba(255,255,255,.1)':'rgba(0,0,0,.08)' }; }

function renderCharts(data){
  data = data || getFiltered();
  const c=chartColors();
  // Evolução temporal (agregado por semana)
  const byDay={}; data.forEach(o=>{ const d=new Date(o.date); const k=`${d.getDate()}/${d.getMonth()+1}`; byDay[k]=(byDay[k]||0)+1; });
  const labels=Object.keys(byDay).slice(-14); const vals=labels.map(k=>byDay[k]);
  if(evolutionChart) evolutionChart.destroy();
  const evCtx=document.getElementById('evolutionChart'); if(evCtx){
    evolutionChart=new Chart(evCtx,{type:'line',data:{labels,datasets:[{label:t('chart_evolution'),data:vals,borderColor:'#3b82f6',backgroundColor:'rgba(59,130,246,.15)',fill:true,tension:.3}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:c.text}}},scales:{x:{ticks:{color:c.text},grid:{color:c.grid}},y:{ticks:{color:c.text},grid:{color:c.grid}}}}});
  }
  // Categorias
  const catCounts={}; CATEGORIES.forEach(cat=>catCounts[cat.id]=0);
  data.forEach(o=>catCounts[o.category]=(catCounts[o.category]||0)+1);
  if(categoryChart) categoryChart.destroy();
  const catCtx=document.getElementById('categoryChart'); if(catCtx){
    categoryChart=new Chart(catCtx,{type:'doughnut',data:{labels:CATEGORIES.map(c=>t(c.i18n)),datasets:[{data:CATEGORIES.map(c=>catCounts[c.id]),backgroundColor:['#3b82f6','#f59e0b','#06b6d4','#10b981','#ef4444','#8b5cf6']}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{color:c.text,boxWidth:12}}}}});
  }
}
function renderTrends(){
  const data=getFiltered(); const c=chartColors();
  const byMonth={}; data.forEach(o=>{ const d=new Date(o.date); const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`; byMonth[k]=(byMonth[k]||0)+1; });
  const labels=Object.keys(byMonth).sort(); const vals=labels.map(k=>byMonth[k]);
  document.getElementById('trendMetaPeriod').textContent = document.getElementById('fPeriod').selectedOptions[0].textContent;
  if(trendsChart) trendsChart.destroy();
  const ctx=document.getElementById('trendsChart');
  trendsChart=new Chart(ctx,{type:'bar',data:{labels,datasets:[{label:t('trend_title'),data:vals,backgroundColor:'rgba(59,130,246,.7)'}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:c.text}}},scales:{x:{ticks:{color:c.text},grid:{color:c.grid}},y:{ticks:{color:c.text},grid:{color:c.grid}}}}});
}
function renderComparison(){
  const a=document.getElementById('compA').value, b=document.getElementById('compB').value;
  const c=chartColors();
  const count=(p)=>DB.occurrences.filter(o=>o.province===p).length;
  const prio=(p)=>DB.occurrences.filter(o=>o.province===p && o.priority==='high').length;
  const res=(p)=>DB.occurrences.filter(o=>o.province===p && o.status==='resolved').length;
  if(comparisonChart) comparisonChart.destroy();
  const ctx=document.getElementById('comparisonChart');
  comparisonChart=new Chart(ctx,{type:'bar',data:{labels:[t('card_total'),t('card_priority'),t('card_resolved')],
    datasets:[{label:a,data:[count(a),prio(a),res(a)],backgroundColor:'#3b82f6'},{label:b,data:[count(b),prio(b),res(b)],backgroundColor:'#f59e0b'}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:c.text}}},scales:{x:{ticks:{color:c.text},grid:{color:c.grid}},y:{ticks:{color:c.text},grid:{color:c.grid}}}}});
}

/* ============ RADAR CHART ============ */
function onRadarProvinceChange(){
  const p=document.getElementById('radarProvince').value;
  const m=document.getElementById('radarMunicipality'); m.innerHTML='<option value="">'+t('f_municipality')+' — Todos</option>';
  (ANGOLA[p]||[]).forEach(mun=>{ const o=document.createElement('option'); o.value=mun; o.textContent=mun; m.appendChild(o); });
  renderRadar();
}
function radarData(prov, mun){
  const filt = DB.occurrences.filter(o=>o.province===prov && (!mun||o.municipality===mun));
  const days = 180, now=Date.now();
  const recent = filt.filter(o=>(now-new Date(o.date).getTime())/86400000<=days);
  const total=filt.length; if(total===0) return null;
  const grav = Math.min(100, Math.round(filt.filter(o=>o.priority==='high').length/total*100));
  const nec  = Math.min(100, Math.round(filt.length/ Math.max(1,filt.filter(o=>o.status==='resolved').length+1)*20));
  const cap  = Math.min(100, Math.round(filt.filter(o=>o.status==='resolved').length/total*100));
  const rec  = Math.min(100, Math.round(40 + (recent.length/total)*60));
  const res  = Math.min(100, Math.round(filt.filter(o=>o.status==='resolved').length/total*100));
  const vol  = Math.min(100, Math.round(total/2));
  return [vol, grav, nec, cap, rec, res];
}
function renderRadar(){
  const prov=document.getElementById('radarProvince').value;
  const mun=document.getElementById('radarMunicipality').value;
  const dims = t('radar_dims').split(',');
  const data = radarData(prov, mun);
  const c=chartColors();
  const insuf=document.getElementById('radarInsuficiente');
  if(radarChart) radarChart.destroy();
  const ctx=document.getElementById('radarChart');
  if(!data){ insuf.style.display='block'; radarChart=new Chart(ctx,{type:'radar',data:{labels:dims,datasets:[]},options:{responsive:true,maintainAspectRatio:false}}); }
  else{
    insuf.style.display='none';
    radarChart=new Chart(ctx,{type:'radar',data:{labels:dims,datasets:[{label:`${prov}${mun?' · '+mun:''}`,data,backgroundColor:'rgba(139,92,246,.25)',borderColor:'#8b5cf6',pointBackgroundColor:'#8b5cf6'}]},
      options:{responsive:true,maintainAspectRatio:false,scales:{r:{beginAtZero:true,max:100,ticks:{color:c.text,backdropColor:'transparent'},grid:{color:c.grid},pointLabels:{color:c.text,font:{size:11}}}}}});
  }
  document.getElementById('radarPeriod').textContent = document.getElementById('fPeriod').selectedOptions[0].textContent;
  document.getElementById('radarUpdate').textContent = DB.lastUpdate.toLocaleString();
}
function renderRadar2(){
  const prov=document.getElementById('radarProvince').value;
  const mun=document.getElementById('radarMunicipality').value;
  const dims=t('radar_dims').split(','); const data=radarData(prov,mun); const c=chartColors();
  if(radarChart2) radarChart2.destroy();
  const ctx=document.getElementById('radarChart2'); if(!ctx) return;
  if(!data){ radarChart2=new Chart(ctx,{type:'radar',data:{labels:dims,datasets:[]},options:{responsive:true,maintainAspectRatio:false}}); return; }
  radarChart2=new Chart(ctx,{type:'radar',data:{labels:dims,datasets:[{label:`${prov}${mun?' · '+mun:''}`,data,backgroundColor:'rgba(59,130,246,.25)',borderColor:'#3b82f6'}]},
    options:{responsive:true,maintainAspectRatio:false,scales:{r:{beginAtZero:true,max:100,ticks:{color:c.text,backdropColor:'transparent'},grid:{color:c.grid},pointLabels:{color:c.text,font:{size:10}}}}}});
}
function renderReports(data){
  data = data || getFiltered();
  const s=document.getElementById('reportSummary'); if(!s) return;
  s.innerHTML='';
  const prov = document.getElementById('fProvince').value || '—';
  const mun  = document.getElementById('fMunicipality').value || '—';
  const rows=[
    [t('f_period'), document.getElementById('fPeriod').selectedOptions[0].textContent],
    [t('f_province'), prov], [t('f_municipality'), mun],
    [t('card_total'), data.length],
    [t('card_pending'), data.filter(o=>o.status==='pending').length],
    [t('card_resolved'), data.filter(o=>o.status==='resolved').length],
    [t('card_priority'), data.filter(o=>o.priority==='high').length],
    [t('src_simulated'), 'Memória']
  ];
  rows.forEach(([k,v])=>{ const li=document.createElement('li'); li.className='list-group-item d-flex justify-content-between'; li.innerHTML=`<span>${k}</span><strong>${v}</strong>`; s.appendChild(li); });
}

/* ============ MAPA LEAFLET ============ */
let map, heatLayer, markersLayer;
function initMap(){
  if(map) return;
  map = L.map('map').setView([-11.2,17.5], 6);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(map);
  markersLayer=L.layerGroup().addTo(map);
  renderMapData(getFiltered());
}
function renderMapData(data){
  if(!map) return;
  markersLayer.clearLayers();
  const pts=[];
  data.slice(0,300).forEach(o=>{
    const color = o.priority==='high'?'red':(o.priority==='mid'?'orange':'green');
    L.circleMarker([o.lat,o.lng],{radius:5,color,fillColor:color,fillOpacity:.6}).bindPopup(`<strong>${o.municipality}</strong><br>${o.province}<br>${t('cat_'+o.category)}`).addTo(markersLayer);
    pts.push([o.lat,o.lng, o.priority==='high'?1:0.5]);
  });
  if(heatLayer) map.removeLayer(heatLayer);
  if(pts.length) heatLayer=L.heatLayer(pts,{radius:22,blur:18,minOpacity:.35}).addTo(map);
}
function toggleHeat(){ if(heatLayer){ if(map.hasLayer(heatLayer)) map.removeLayer(heatLayer); else heatLayer.addTo(map); } }
function recenterMap(){ if(map) map.setView([-11.2,17.5],6); }
function useGPS(){
  if(!navigator.geolocation){ toast('GPS não suportado'); return; }
  navigator.geolocation.getCurrentPosition(pos=>{
    if(map) map.setView([pos.coords.latitude,pos.coords.longitude],10);
    toast('Localização obtida');
  }, ()=>toast('Permissão negada'), {timeout:8000});
}

/* ============ CHAT NEXA ============ */
let chatHistory=[];
function toggleFabStack(){ document.getElementById('fabStack').classList.toggle('visible'); }
function openChat(){ document.getElementById('fabStack').classList.remove('visible'); new bootstrap.Modal(document.getElementById('chatModal')).show(); }
function appendChat(who, text){
  const body=document.getElementById('chatBody');
  const div=document.createElement('div'); div.className='msg '+who;
  const av = who==='bot'? DB.nexa.avatar : (DB.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(DB.user.name)}&background=10b981&color=fff&size=64`);
  div.innerHTML=`${who==='bot'?`<img class="mini-avatar" src="${av}">`:''}<div class="bubble">${text}</div>${who==='user'?`<img class="mini-avatar" src="${av}">`:''}`;
  body.appendChild(div); body.scrollTop=body.scrollHeight;
  chatHistory.push({who,text});
}
function sendChat(){
  const inp=document.getElementById('chatInput'); const q=inp.value.trim(); if(!q) return;
  appendChat('user',q); inp.value='';
  document.getElementById('nexaChatState').textContent=t('nexa_busy');
  DB.nexa.state='busy'; renderNexa(); document.getElementById('nexaChatState').textContent=t('nexa_busy');
  setTimeout(()=>{
    const ans = nexaAnswer(q);
    appendChat('bot',ans);
    DB.nexa.state='available'; renderNexa(); document.getElementById('nexaChatState').textContent=t('nexa_available');
    if(DB.nexa.audioPref) speakNexa(ans.replace(/<[^>]+>/g,''));
  }, 500);
}
document.getElementById('chatInput').addEventListener('keydown',e=>{ if(e.key==='Enter') sendChat(); });

function nexaAnswer(q){
  const lq=q.toLowerCase();
  const data=getFiltered();
  const prov=document.getElementById('fProvince').value;
  const mun=document.getElementById('fMunicipality').value;
  const ctxFiltros=`<br><small>Filtros: período ${document.getElementById('fPeriod').selectedOptions[0].textContent}, província ${prov||'todas'}, município ${mun||'todos'}. Fonte: dados simulados.</small>`;
  if(/evolu|tend|per[íi]odo/.test(lq)){
    const byMonth={}; data.forEach(o=>{ const d=new Date(o.date); const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`; byMonth[k]=(byMonth[k]||0)+1; });
    const ks=Object.keys(byMonth).sort(); const trend = ks.length>1 ? (byMonth[ks[ks.length-1]]>byMonth[ks[0]]?'crescente':'decrescente') : 'estável';
    return `A evolução no período é <strong>${trend}</strong>. Total de ${data.length} ocorrências em ${ks.length} meses.${ctxFiltros}`;
  }
  if(/compara.*prov[íi]ncia/.test(lq)){
    return `Para comparar províncias, use o separador <strong>Comparação territorial</strong>. Selecione dois territórios para ver lado a lado volume, prioridade e resolução.${ctxFiltros}`;
  }
  if(/radar/.test(lq)){
    const provR=document.getElementById('radarProvince').value; const munR=document.getElementById('radarMunicipality').value;
    const d=radarData(provR,munR);
    if(!d) return `Não há dados suficientes para ${provR}${munR?' · '+munR:''}. O radar indica "Dados insuficientes".${ctxFiltros}`;
    const dims=t('radar_dims').split(',');
    return `Indicadores do radar para <strong>${provR}${munR?' · '+munR:''}</strong>: ` + dims.map((dn,i)=>`${dn}: ${d[i]}`).join(' · ') + ctxFiltros;
  }
  if(/munic[íi]pio.*maior|maior.*volume|necessidad/.test(lq)){
    const byMun={}; data.forEach(o=>{ byMun[o.municipality]=(byMun[o.municipality]||0)+1; });
    const top=Object.entries(byMun).sort((a,b)=>b[1]-a[1]).slice(0,3);
    return 'Municípios com maior volume: ' + top.map(([m,n])=>`${m} (${n})`).join(', ') + '.' + ctxFiltros;
  }
  if(/total|ocorr[êe]ncia/.test(lq)){
    return `Total de ocorrências nos filtros atuais: <strong>${data.length}</strong>.${ctxFiltros}`;
  }
  if(/alerta/.test(lq)) return `Existem ${DB.alerts.length} alertas de segurança pendentes.${ctxFiltros}`;
  return `Não tenho base de dados para responder a "${q}". Posso responder sobre evolução, comparação, radar chart, municípios com maior volume e totais.${ctxFiltros}`;
}

/* ============ MICROFONE ============ */
let recognition=null, listening=false;
function toggleMic(){
  const btn=document.getElementById('micBtn');
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ toast('Reconhecimento de voz não suportado'); return; }
  if(listening){ recognition.stop(); return; }
  recognition = new SR(); recognition.lang = 'pt-PT'; recognition.interimResults=false; recognition.maxAlternatives=1;
  recognition.onstart=()=>{ listening=true; btn.classList.add('listening'); };
  recognition.onresult=e=>{ document.getElementById('chatInput').value = e.results[0][0].transcript; };
  recognition.onend=()=>{ listening=false; btn.classList.remove('listening'); };
  recognition.onerror=()=>{ listening=false; btn.classList.remove('listening'); };
  recognition.start();
}

/* ============ TERMINAL ============ */
function runTerminal(){
  const inp=document.getElementById('terminalInput'); const cmd=inp.value.trim(); if(!cmd) return; inp.value='';
  const out=document.getElementById('terminalOutput');
  const line=document.createElement('div'); line.className='terminal-line';
  line.innerHTML=`<span class="prompt">›</span><span class="cmd">${cmd}</span>`;
  out.appendChild(line);
  const resp=document.createElement('div'); resp.className='terminal-line';
  const c=cmd.toLowerCase();
  try{
    if(c==='help') resp.innerHTML=`<span class="response">Comandos: help, stats, provinces, radar &lt;prov&gt;, clear, docx</span>`;
    else if(c==='stats'){ const d=getFiltered(); resp.innerHTML=`<span class="response">Total=${d.length} · pending=${d.filter(o=>o.status==='pending').length} · resolved=${d.filter(o=>o.status==='resolved').length} · high=${d.filter(o=>o.priority==='high').length}</span>`; }
    else if(c==='provinces') resp.innerHTML=`<span class="response">${Object.keys(ANGOLA).join(', ')}</span>`;
    else if(c.startsWith('radar ')){ const p=cmd.slice(6).trim(); const d=radarData(p,''); resp.innerHTML = d?`<span class="response">${p}: [${d.join(', ')}]</span>`:`<span class="error">Dados insuficientes para ${p}</span>`; }
    else if(c==='clear'){ out.innerHTML=''; return; }
    else if(c==='docx'){ downloadCodeDocx(); resp.innerHTML=`<span class="response">A gerar .docx…</span>`; }
    else resp.innerHTML=`<span class="error">Comando desconhecido: ${cmd}</span>`;
  }catch(err){ resp.innerHTML=`<span class="error">${err.message}</span>`; }
  out.appendChild(resp); out.scrollTop=out.scrollHeight;
}
document.getElementById('terminalInput').addEventListener('keydown',e=>{ if(e.key==='Enter') runTerminal(); });

/* ============ NOTIFICAÇÕES ============ */
function openNotifications(){
  const b=document.getElementById('notifBody'); b.innerHTML='';
  DB.alerts.forEach(a=>{
    const d=document.createElement('div'); d.className='alert-item'+(a.level==='high'?' high':'');
    d.innerHTML=`<i class="fa-solid fa-triangle-exclamation"></i><span>${a.text}</span>`; b.appendChild(d);
  });
  new bootstrap.Modal(document.getElementById('notifModal')).show();
  document.getElementById('notifBadge').textContent='0';
}

/* ============ PERFIL / SENHA / SESSÃO ============ */
function openProfileModal(){
  document.getElementById('profileSubmenu').classList.remove('show');
  document.getElementById('profileName').value=DB.user.name;
  document.getElementById('profileEmail').value=DB.user.email;
  document.getElementById('profileRole').value=DB.user.role;
  new bootstrap.Modal(document.getElementById('profileModal')).show();
}
function saveProfile(){
  const n=document.getElementById('profileName').value.trim();
  const e=document.getElementById('profileEmail').value.trim();
  if(n) DB.user.name=n; if(e) DB.user.email=e;
  saveState(); renderGreeting(); applyUserAvatar(); toast('Perfil atualizado');
  bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
}
function openChangePassword(){
  document.getElementById('profileSubmenu').classList.remove('show');
  new bootstrap.Modal(document.getElementById('passwordModal')).show();
}
function changePassword(){
  const a=document.getElementById('pwCurrent').value, b=document.getElementById('pwNew').value, c=document.getElementById('pwConfirm').value;
  if(!a||!b||!c){ toast('Preencha todos os campos'); return; }
  if(b!==c){ toast('As senhas não coincidem'); return; }
  if(b.length<6){ toast('Mínimo 6 caracteres'); return; }
  document.getElementById('pwCurrent').value=document.getElementById('pwNew').value=document.getElementById('pwConfirm').value='';
  bootstrap.Modal.getInstance(document.getElementById('passwordModal')).hide();
  toast('Senha alterada com sucesso');
}
function openPrefs(){ document.getElementById('profileSubmenu').classList.remove('show'); openNexaSettings(); }
function terminateSession(){
  document.getElementById('profileSubmenu').classList.remove('show');
  if(confirm('Terminar sessão?')){ localStorage.removeItem('kimbara_state'); location.reload(); }
}

/* ============ RODAPÉ ÂNCORAS ============ */
function openFooterAnchor(kind){
  if(kind==='privacy') window.open('../public/citizen/privacy.html','_blank');
  else if(kind==='terms') window.open('../public/citizen/term.html','_blank');
  else if(kind==='contact') window.open('../public/citizen/contact-us.html','_blank');
}

/* ============ EXPORTAÇÕES ============ */
function exportData(fmt){
  const data=getFiltered();
  let content='', mime='', ext='';
  if(fmt==='json'){ content=JSON.stringify(data,null,2); mime='application/json'; ext='json'; }
  else if(fmt==='csv'){
    const head='id,province,municipality,category,priority,status,date\n';
    content=head + data.map(o=>`${o.id},${o.province},${o.municipality},${o.category},${o.priority},${o.status},${o.date}`).join('\n');
    mime='text/csv'; ext='csv';
  } else { content=data.map(o=>JSON.stringify(o)).join('\n'); mime='text/plain'; ext='txt'; }
  const blob=new Blob([content],{type:mime});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`kimbara-export.${ext}`; a.click();
  toast('Exportação gerada');
}
function exportReport(kind){
  if(kind==='csv') return exportData('csv');
  if(kind==='pdf'){ window.print(); return; }
}

/* ============ DOWNLOAD .DOCX COM CÓDIGO ============ */
async function downloadCodeDocx(){
  try{
    const { Document, Packer, Paragraph, TextRun, HeadingLevel } = docx;
    const html = document.documentElement.outerHTML;
    const lines = html.split('\n');
    const children = [new Paragraph({ text:'KIMBARA — Analista (Código-fonte completo)', heading:HeadingLevel.HEADING_1 })];
    lines.forEach(l=>{
      children.push(new Paragraph({ children:[new TextRun({ text: l.replace(/\t/g,'    '), font:'Courier New', size:16 })], spacing:{after:0} }));
    });
    const doc = new Document({ sections:[{ children }] });
    const blob = await Packer.toBlob(doc);
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
    a.download='kimbara-analista.docx'; a.click();
    toast('Código descarregado (.docx)');
  }catch(err){ console.error(err); alert('Erro ao gerar .docx: '+err.message); }
}

/* ============ TOAST ============ */
function toast(msg){
  const t=document.createElement('div');
  t.textContent=msg;
  t.style.cssText='position:fixed;bottom:96px;right:24px;background:#0d6efd;color:#fff;padding:10px 16px;border-radius:10px;z-index:9999;font-size:.85rem;box-shadow:0 6px 20px rgba(0,0,0,.25);opacity:0;transition:opacity .3s';
  document.body.appendChild(t);
  requestAnimationFrame(()=>{ t.style.opacity='1'; });
  setTimeout(()=>{ t.style.opacity='0'; setTimeout(()=>t.remove(),300); },2200);
}

/* ============ BOTÕES VOZ/VIDEOCHAMADA → central-face.html ============ */
function routeToCentralFace(kind){
  // Redirecionamento conforme pedido — sem criar a tela
  window.location.href = 'central-face.html';
}

/* ============ ESTADO DE LIGAÇÃO SIMULADO ============ */
function simulateConnection(){
  setInterval(()=>{
    const online = Math.random()>0.05;
    const el=document.getElementById('connStatus'), lab=document.getElementById('connLabel');
    if(online){ el.classList.remove('offline'); lab.textContent=t('conn_online'); }
    else { el.classList.add('offline'); lab.textContent=t('conn_offline'); }
  }, 15000);
}

/* ============ INICIALIZAÇÃO ============ */
function init(){
  loadState();
  if(!DB.user.avatar) DB.user.avatar=USER_GALLERY[0];
  applyTheme();
  seedData();
  applyUserAvatar();
  renderNexa();
  renderProvinceSelect();
  renderCategorySelect();
  renderCategoryCards();
  renderGreeting();
  applyFilters();
  simulateConnection();
  // ativações de tab iniciais
  renderCharts();
  renderReports();
  // botão voz/video do avatar: caso o utilizador clique no avatar e escolha (se existirem botões)
  document.querySelectorAll('.avatar-action').forEach(btn=>{
    btn.addEventListener('click', e=>{ e.preventDefault(); routeToCentralFace('call'); });
  });
}
document.addEventListener('DOMContentLoaded', init);
