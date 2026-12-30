/* ============================================================
   KIMBARA — VISÃO EXECUTIVA (módulo independente)
   ============================================================ */

/* ---------- 1. TRADUÇÕES (7 idiomas) ---------- */
const I18N = {
  pt: {
    logo_sub:"Visão Executiva", role_exec:"Responsável Executivo", badge_exec:"Visão Executiva",
    hero_sub:"Situação geral da actividade institucional e apoio à decisão.",
    nav_overview:"Visão geral", nav_national:"Indicadores nacionais", nav_provinces:"Províncias",
    nav_municipalities:"Municípios", nav_categories:"Categorias", nav_heatmap:"Mapa de incidência",
    nav_radar:"Radar chart", nav_reports:"Relatórios executivos", nav_trends:"Tendências", nav_history:"Histórico",
    search_ph:"Pesquisar...", conn_online:"Ligado", conn_offline:"Sem ligação",
    period_30:"Últimos 30 dias", period_90:"Últimos 90 dias", period_180:"Últimos 6 meses", period_365:"Último ano",
    sec_map:"Distribuição geográfica", sec_signals:"Sinais e indicadores", sec_radar:"Radar executivo",
    sec_decisions:"Decisões prioritárias", sec_by_category:"Por categoria",
    th_category:"Categoria", th_total:"Total", th_priority:"Prioritárias", th_forwarded:"Encaminhadas",
    th_rate:"Taxa resolução", th_province:"Província", th_occurrences:"Ocorrências", th_risk:"Risco",
    th_municipality:"Município", th_status:"Estado",
    legend_low:"Baixa", legend_high:"Alta", map_click_hint:"Clique numa província para centrar e carregar municípios.",
    jurisdiction:"Nova jurisdição de Angola", select_province:"Seleccione província",
    reset_data:"Reinicializar dados", radar_compare:"Comparação", radar_reports:"Radar do relatório",
    radar_note:"Volume, capacidade e resultado são apresentados separadamente. Mais ocorrências não significa pior desempenho.",
    nexa_synthesis:"Síntese estratégica", generate_report:"Gerar síntese NEXA",
    footer_privacy:"Privacidade e Proteção de Dados", footer_terms:"Termos de Utilização", footer_contact:"Fale Connosco",
    nexa_available:"Disponível", nexa_processing:"A processar...", nexa_unavailable:"Indisponível",
    nexa_voice:"Voz", nexa_text:"Texto", nexa_play:"Ouvir", nexa_speed:"Vel.", nexa_ph:"Escreva à NEXA...",
    profile_title:"Perfil e personalização", tab_user:"Utilizador", tab_nexa:"NEXA", tab_security:"Segurança",
    user_choose_gallery:"Escolher da galeria", user_upload:"Carregar fotografia", user_name:"Nome",
    save:"Guardar", remove:"Remover avatar", nexa_identity:"Identidade própria da NEXA (independente do utilizador)",
    nexa_gallery:"Galeria da NEXA", nexa_upload:"Carregar avatar da NEXA",
    nexa_voice_enable:"Activar voz da NEXA", nexa_read_aloud:"Leitura em voz alta das respostas",
    sec_current_pass:"Senha actual", sec_new_pass:"Nova senha", sec_confirm_pass:"Confirmar nova senha",
    sec_change:"Alterar senha", logout:"Terminar sessão", go:"Ir agora", close:"Fechar",
    kpi_national:"Ocorrências nacionais", kpi_priority:"Ocorrências prioritárias", kpi_forwarded:"Ocorrências encaminhadas",
    kpi_assisted:"Assistências confirmadas", kpi_rate:"Taxa de resolução", kpi_regions:"Regiões com maior incidência",
    greeting_madrugada:"Boa madrugada", greeting_dia:"Bom dia", greeting_tarde:"Boa tarde", greeting_noite:"Boa noite",
    welcome:"Bem-vindo ao KIMBARA.", voice_redirect_title:"Chamada de voz",
    voice_redirect_body:"Será encaminhado para a central de atendimento (central-face.html).",
    video_redirect_title:"Videochamada", video_redirect_body:"Será encaminhado para a central de vídeo (central-face.html).",
    privacy_body:"Política de privacidade e protecção de dados do KIMBARA.",
    terms_body:"Termos de utilização da plataforma KIMBARA.",
    contact_body:"Contacte a equipa KIMBARA através dos canais oficiais.",
    toast_saved:"Preferências guardadas.", toast_removed:"Avatar removido.", toast_pass_ok:"Senha alterada com sucesso.",
    toast_pass_err:"As senhas não coincidem.", toast_logout:"Sessão terminada.",
    data_reset:"Dados simulados reinicializados.", nexa_greeting:"Olá! Sou a NEXA, assistente estratégica do KIMBARA.",
    nexa_sources:"Fonte: base KIMBARA (dados observados). Período: últimos 90 dias.",
    nexa_estimate:"Estimativa baseada em dados parciais.", nexa_recommend:"Recomendação:"
  },
  en: {
    logo_sub:"Executive View", role_exec:"Executive Officer", badge_exec:"Executive View",
    hero_sub:"Overall institutional activity and decision support.",
    nav_overview:"Overview", nav_national:"National indicators", nav_provinces:"Provinces",
    nav_municipalities:"Municipalities", nav_categories:"Categories", nav_heatmap:"Incidence map",
    nav_radar:"Radar chart", nav_reports:"Executive reports", nav_trends:"Trends", nav_history:"History",
    search_ph:"Search...", conn_online:"Connected", conn_offline:"Offline",
    period_30:"Last 30 days", period_90:"Last 90 days", period_180:"Last 6 months", period_365:"Last year",
    sec_map:"Geographic distribution", sec_signals:"Signals & indicators", sec_radar:"Executive radar",
    sec_decisions:"Priority decisions", sec_by_category:"By category",
    th_category:"Category", th_total:"Total", th_priority:"Priority", th_forwarded:"Forwarded",
    th_rate:"Resolution rate", th_province:"Province", th_occurrences:"Occurrences", th_risk:"Risk",
    th_municipality:"Municipality", th_status:"Status",
    legend_low:"Low", legend_high:"High", map_click_hint:"Click a province to center and load municipalities.",
    jurisdiction:"New Angola jurisdiction", select_province:"Select province",
    reset_data:"Reset data", radar_compare:"Comparison", radar_reports:"Report radar",
    radar_note:"Volume, capacity and outcome are shown separately. More occurrences does not mean worse performance.",
    nexa_synthesis:"Strategic synthesis", generate_report:"Generate NEXA synthesis",
    footer_privacy:"Privacy & Data Protection", footer_terms:"Terms of Use", footer_contact:"Contact Us",
    nexa_available:"Available", nexa_processing:"Processing...", nexa_unavailable:"Unavailable",
    nexa_voice:"Voice", nexa_text:"Text", nexa_play:"Listen", nexa_speed:"Rate", nexa_ph:"Write to NEXA...",
    profile_title:"Profile & personalization", tab_user:"User", tab_nexa:"NEXA", tab_security:"Security",
    user_choose_gallery:"Choose from gallery", user_upload:"Upload photo", user_name:"Name",
    save:"Save", remove:"Remove avatar", nexa_identity:"NEXA's own identity (independent from user)",
    nexa_gallery:"NEXA gallery", nexa_upload:"Upload NEXA avatar",
    nexa_voice_enable:"Enable NEXA voice", nexa_read_aloud:"Read answers aloud",
    sec_current_pass:"Current password", sec_new_pass:"New password", sec_confirm_pass:"Confirm new password",
    sec_change:"Change password", logout:"Sign out", go:"Go now", close:"Close",
    kpi_national:"National occurrences", kpi_priority:"Priority occurrences", kpi_forwarded:"Forwarded occurrences",
    kpi_assisted:"Confirmed assistances", kpi_rate:"Resolution rate", kpi_regions:"Regions with highest incidence",
    greeting_madrugada:"Good early morning", greeting_dia:"Good morning", greeting_tarde:"Good afternoon", greeting_noite:"Good evening",
    welcome:"Welcome to KIMBARA.", voice_redirect_title:"Voice call",
    voice_redirect_body:"You will be redirected to the call center (central-face.html).",
    video_redirect_title:"Video call", video_redirect_body:"You will be redirected to the video center (central-face.html).",
    privacy_body:"KIMBARA privacy and data protection policy.",
    terms_body:"KIMBARA platform terms of use.",
    contact_body:"Contact the KIMBARA team through official channels.",
    toast_saved:"Preferences saved.", toast_removed:"Avatar removed.", toast_pass_ok:"Password changed.",
    toast_pass_err:"Passwords do not match.", toast_logout:"Session ended.",
    data_reset:"Simulated data reset.", nexa_greeting:"Hello! I am NEXA, KIMBARA strategic assistant.",
    nexa_sources:"Source: KIMBARA base (observed data). Period: last 90 days.",
    nexa_estimate:"Estimate based on partial data.", nexa_recommend:"Recommendation:"
  },
  fr: {
    logo_sub:"Vue Exécutive", role_exec:"Responsable Exécutif", badge_exec:"Vue Exécutive",
    hero_sub:"Situation générale de l'activité institutionnelle et aide à la décision.",
    nav_overview:"Vue générale", nav_national:"Indicateurs nationaux", nav_provinces:"Provinces",
    nav_municipalities:"Municipalités", nav_categories:"Catégories", nav_heatmap:"Carte d'incidence",
    nav_radar:"Radar chart", nav_reports:"Rapports exécutifs", nav_trends:"Tendances", nav_history:"Historique",
    search_ph:"Rechercher...", conn_online:"Connecté", conn_offline:"Hors ligne",
    period_30:"30 derniers jours", period_90:"90 derniers jours", period_180:"6 derniers mois", period_365:"Dernière année",
    sec_map:"Distribution géographique", sec_signals:"Signaux et indicateurs", sec_radar:"Radar exécutif",
    sec_decisions:"Décisions prioritaires", sec_by_category:"Par catégorie",
    th_category:"Catégorie", th_total:"Total", th_priority:"Prioritaires", th_forwarded:"Transmises",
    th_rate:"Taux de résolution", th_province:"Province", th_occurrences:"Occurrences", th_risk:"Risque",
    th_municipality:"Municipalité", th_status:"Statut",
    legend_low:"Faible", legend_high:"Élevée", map_click_hint:"Cliquez sur une province pour centrer et charger les municipalités.",
    jurisdiction:"Nouvelle juridiction d'Angola", select_province:"Sélectionnez une province",
    reset_data:"Réinitialiser les données", radar_compare:"Comparaison", radar_reports:"Radar du rapport",
    radar_note:"Volume, capacité et résultat sont présentés séparément.",
    nexa_synthesis:"Synthèse stratégique", generate_report:"Générer la synthèse NEXA",
    footer_privacy:"Confidentialité et Protection des Données", footer_terms:"Conditions d'Utilisation", footer_contact:"Contactez-nous",
    nexa_available:"Disponible", nexa_processing:"Traitement...", nexa_unavailable:"Indisponible",
    nexa_voice:"Voix", nexa_text:"Texte", nexa_play:"Écouter", nexa_speed:"Vit.", nexa_ph:"Écrire à NEXA...",
    profile_title:"Profil et personnalisation", tab_user:"Utilisateur", tab_nexa:"NEXA", tab_security:"Sécurité",
    user_choose_gallery:"Choisir dans la galerie", user_upload:"Téléverser une photo", user_name:"Nom",
    save:"Enregistrer", remove:"Supprimer l'avatar", nexa_identity:"Identité propre de NEXA (indépendante de l'utilisateur)",
    nexa_gallery:"Galerie NEXA", nexa_upload:"Téléverser l'avatar NEXA",
    nexa_voice_enable:"Activer la voix NEXA", nexa_read_aloud:"Lire les réponses à voix haute",
    sec_current_pass:"Mot de passe actuel", sec_new_pass:"Nouveau mot de passe", sec_confirm_pass:"Confirmer le nouveau mot de passe",
    sec_change:"Changer le mot de passe", logout:"Se déconnecter", go:"Aller maintenant", close:"Fermer",
    kpi_national:"Occurrences nationales", kpi_priority:"Occurrences prioritaires", kpi_forwarded:"Occurrences transmises",
    kpi_assisted:"Assistances confirmées", kpi_rate:"Taux de résolution", kpi_regions:"Régions les plus touchées",
    greeting_madrugada:"Bonne nuit", greeting_dia:"Bonjour", greeting_tarde:"Bon après-midi", greeting_noite:"Bonsoir",
    welcome:"Bienvenue à KIMBARA.", voice_redirect_title:"Appel vocal",
    voice_redirect_body:"Vous serez redirigé vers le centre d'appels (central-face.html).",
    video_redirect_title:"Appel vidéo", video_redirect_body:"Vous serez redirigé vers le centre vidéo (central-face.html).",
    privacy_body:"Politique de confidentialité et de protection des données KIMBARA.",
    terms_body:"Conditions d'utilisation de la plateforme KIMBARA.",
    contact_body:"Contactez l'équipe KIMBARA via les canaux officiels.",
    toast_saved:"Préférences enregistrées.", toast_removed:"Avatar supprimé.", toast_pass_ok:"Mot de passe modifié.",
    toast_pass_err:"Les mots de passe ne correspondent pas.", toast_logout:"Session terminée.",
    data_reset:"Données simulées réinitialisées.", nexa_greeting:"Bonjour! Je suis NEXA, assistante stratégique KIMBARA.",
    nexa_sources:"Source: base KIMBARA (données observées). Période: 90 derniers jours.",
    nexa_estimate:"Estimation basée sur des données partielles.", nexa_recommend:"Recommandation:"
  },
  es: {
    logo_sub:"Visión Ejecutiva", role_exec:"Responsable Ejecutivo", badge_exec:"Visión Ejecutiva",
    hero_sub:"Situación general de la actividad institucional y apoyo a la decisión.",
    nav_overview:"Visión general", nav_national:"Indicadores nacionales", nav_provinces:"Provincias",
    nav_municipalities:"Municipios", nav_categories:"Categorías", nav_heatmap:"Mapa de incidencia",
    nav_radar:"Radar chart", nav_reports:"Informes ejecutivos", nav_trends:"Tendencias", nav_history:"Historial",
    search_ph:"Buscar...", conn_online:"Conectado", conn_offline:"Sin conexión",
    period_30:"Últimos 30 días", period_90:"Últimos 90 días", period_180:"Últimos 6 meses", period_365:"Último año",
    sec_map:"Distribución geográfica", sec_signals:"Señales e indicadores", sec_radar:"Radar ejecutivo",
    sec_decisions:"Decisiones prioritarias", sec_by_category:"Por categoría",
    th_category:"Categoría", th_total:"Total", th_priority:"Prioritarias", th_forwarded:"Reenviadas",
    th_rate:"Tasa de resolución", th_province:"Provincia", th_occurrences:"Ocurrencias", th_risk:"Riesgo",
    th_municipality:"Municipio", th_status:"Estado",
    legend_low:"Baja", legend_high:"Alta", map_click_hint:"Haga clic en una provincia para centrar y cargar municipios.",
    jurisdiction:"Nueva jurisdicción de Angola", select_province:"Seleccione provincia",
    reset_data:"Reiniciar datos", radar_compare:"Comparación", radar_reports:"Radar del informe",
    radar_note:"Volumen, capacidad y resultado se presentan por separado.",
    nexa_synthesis:"Síntesis estratégica", generate_report:"Generar síntesis NEXA",
    footer_privacy:"Privacidad y Protección de Datos", footer_terms:"Términos de Uso", footer_contact:"Contáctenos",
    nexa_available:"Disponible", nexa_processing:"Procesando...", nexa_unavailable:"No disponible",
    nexa_voice:"Voz", nexa_text:"Texto", nexa_play:"Escuchar", nexa_speed:"Vel.", nexa_ph:"Escriba a NEXA...",
    profile_title:"Perfil y personalización", tab_user:"Usuario", tab_nexa:"NEXA", tab_security:"Seguridad",
    user_choose_gallery:"Elegir de la galería", user_upload:"Subir foto", user_name:"Nombre",
    save:"Guardar", remove:"Quitar avatar", nexa_identity:"Identidad propia de NEXA (independiente del usuario)",
    nexa_gallery:"Galería NEXA", nexa_upload:"Subir avatar NEXA",
    nexa_voice_enable:"Activar voz NEXA", nexa_read_aloud:"Leer respuestas en voz alta",
    sec_current_pass:"Contraseña actual", sec_new_pass:"Nueva contraseña", sec_confirm_pass:"Confirmar nueva contraseña",
    sec_change:"Cambiar contraseña", logout:"Cerrar sesión", go:"Ir ahora", close:"Cerrar",
    kpi_national:"Ocurrencias nacionales", kpi_priority:"Ocurrencias prioritarias", kpi_forwarded:"Ocurrencias reenviadas",
    kpi_assisted:"Asistencias confirmadas", kpi_rate:"Tasa de resolución", kpi_regions:"Regiones con mayor incidencia",
    greeting_madrugada:"Buena madrugada", greeting_dia:"Buenos días", greeting_tarde:"Buenas tardes", greeting_noite:"Buenas noches",
    welcome:"Bienvenido a KIMBARA.", voice_redirect_title:"Llamada de voz",
    voice_redirect_body:"Será redirigido a la central de llamadas (central-face.html).",
    video_redirect_title:"Videollamada", video_redirect_body:"Será redirigido a la central de video (central-face.html).",
    privacy_body:"Política de privacidad y protección de datos de KIMBARA.",
    terms_body:"Términos de uso de la plataforma KIMBARA.",
    contact_body:"Contacte al equipo KIMBARA por los canales oficiales.",
    toast_saved:"Preferencias guardadas.", toast_removed:"Avatar eliminado.", toast_pass_ok:"Contraseña cambiada.",
    toast_pass_err:"Las contraseñas no coinciden.", toast_logout:"Sesión terminada.",
    data_reset:"Datos simulados reiniciados.", nexa_greeting:"¡Hola! Soy NEXA, asistente estratégica de KIMBARA.",
    nexa_sources:"Fuente: base KIMBARA (datos observados). Período: últimos 90 días.",
    nexa_estimate:"Estimación basada en datos parciales.", nexa_recommend:"Recomendación:"
  },
  kmb: {
    logo_sub:"Kizuela kya Mukulumusu", role_exec:"Mukulumusu", badge_exec:"Kizuela kya Mukulumusu",
    hero_sub:"Mbanza ya kizuela ni kubanza kubanza.",
    nav_overview:"Kizuela", nav_national:"Mifu ya dizu", nav_provinces:"Provinces",
    nav_municipalities:"Municipalities", nav_categories:"Categories", nav_heatmap:"Mapa de incidence",
    nav_radar:"Radar chart", nav_reports:"Reports", nav_trends:"Trends", nav_history:"History",
    search_ph:"Sanda...", conn_online:"Connected", conn_offline:"Offline",
    period_30:"Mafuku 30", period_90:"Mafuku 90", period_180:"Miye 6", period_365:"Mvu yoso",
    sec_map:"Kubanza kya geographic", sec_signals:"Signals", sec_radar:"Radar",
    sec_decisions:"Decisions", sec_by_category:"Categories",
    th_category:"Category", th_total:"Total", th_priority:"Priority", th_forwarded:"Forwarded",
    th_rate:"Rate", th_province:"Province", th_occurrences:"Occurrences", th_risk:"Risk",
    th_municipality:"Municipality", th_status:"Status",
    legend_low:"Low", legend_high:"High", map_click_hint:"Click a province.",
    jurisdiction:"Angola", select_province:"Select province",
    reset_data:"Reset", radar_compare:"Comparison", radar_reports:"Report radar",
    radar_note:"Volume, capacity and outcome separately.",
    nexa_synthesis:"Synthesis", generate_report:"Generate",
    footer_privacy:"Privacy", footer_terms:"Terms", footer_contact:"Contact",
    nexa_available:"Available", nexa_processing:"Processing...", nexa_unavailable:"Unavailable",
    nexa_voice:"Voice", nexa_text:"Text", nexa_play:"Listen", nexa_speed:"Rate", nexa_ph:"Write to NEXA...",
    profile_title:"Profile", tab_user:"User", tab_nexa:"NEXA", tab_security:"Security",
    user_choose_gallery:"Gallery", user_upload:"Upload", user_name:"Name",
    save:"Save", remove:"Remove avatar", nexa_identity:"NEXA identity",
    nexa_gallery:"NEXA gallery", nexa_upload:"Upload NEXA avatar",
    nexa_voice_enable:"Enable voice", nexa_read_aloud:"Read aloud",
    sec_current_pass:"Current password", sec_new_pass:"New password", sec_confirm_pass:"Confirm password",
    sec_change:"Change password", logout:"Sign out", go:"Go now", close:"Close",
    kpi_national:"National", kpi_priority:"Priority", kpi_forwarded:"Forwarded",
    kpi_assisted:"Assisted", kpi_rate:"Rate", kpi_regions:"Regions",
    greeting_madrugada:"Boa madrugada", greeting_dia:"Bom dia", greeting_tarde:"Boa tarde", greeting_noite:"Boa noite",
    welcome:"Welcome to KIMBARA.", voice_redirect_title:"Voice call",
    voice_redirect_body:"Redirect to central-face.html.", video_redirect_title:"Video call", video_redirect_body:"Redirect to central-face.html.",
    privacy_body:"Privacy policy.", terms_body:"Terms of use.", contact_body:"Contact.",
    toast_saved:"Saved.", toast_removed:"Removed.", toast_pass_ok:"Changed.", toast_pass_err:"Mismatch.", toast_logout:"Signed out.",
    data_reset:"Reset.", nexa_greeting:"Hello! I am NEXA.",
    nexa_sources:"Source: KIMBARA.", nexa_estimate:"Estimate.", nexa_recommend:"Recommendation:"
  },
  umb: {
    logo_sub:"Ombembwa yi Mukulumusu", role_exec:"Mukulumusu", badge_exec:"Ombembwa yi Mukulumusu",
    hero_sub:"Ombembwa yi institucional ni okuyula.",
    nav_overview:"Ombembwa", nav_national:"Indicators", nav_provinces:"Provinces",
    nav_municipalities:"Municipalities", nav_categories:"Categories", nav_heatmap:"Map",
    nav_radar:"Radar", nav_reports:"Reports", nav_trends:"Trends", nav_history:"History",
    search_ph:"Pesquisar...", conn_online:"Connected", conn_offline:"Offline",
    period_30:"30 days", period_90:"90 days", period_180:"6 months", period_365:"1 year",
    sec_map:"Map", sec_signals:"Signals", sec_radar:"Radar",
    sec_decisions:"Decisions", sec_by_category:"Categories",
    th_category:"Category", th_total:"Total", th_priority:"Priority", th_forwarded:"Forwarded",
    th_rate:"Rate", th_province:"Province", th_occurrences:"Occurrences", th_risk:"Risk",
    th_municipality:"Municipality", th_status:"Status",
    legend_low:"Low", legend_high:"High", map_click_hint:"Click a province.",
    jurisdiction:"Angola", select_province:"Select province",
    reset_data:"Reset", radar_compare:"Comparison", radar_reports:"Report radar",
    radar_note:"Volume, capacity and outcome separately.",
    nexa_synthesis:"Synthesis", generate_report:"Generate",
    footer_privacy:"Privacy", footer_terms:"Terms", footer_contact:"Contact",
    nexa_available:"Available", nexa_processing:"Processing...", nexa_unavailable:"Unavailable",
    nexa_voice:"Voice", nexa_text:"Text", nexa_play:"Listen", nexa_speed:"Rate", nexa_ph:"Write to NEXA...",
    profile_title:"Profile", tab_user:"User", tab_nexa:"NEXA", tab_security:"Security",
    user_choose_gallery:"Gallery", user_upload:"Upload", user_name:"Name",
    save:"Save", remove:"Remove avatar", nexa_identity:"NEXA identity",
    nexa_gallery:"NEXA gallery", nexa_upload:"Upload NEXA avatar",
    nexa_voice_enable:"Enable voice", nexa_read_aloud:"Read aloud",
    sec_current_pass:"Current password", sec_new_pass:"New password", sec_confirm_pass:"Confirm password",
    sec_change:"Change password", logout:"Sign out", go:"Go now", close:"Close",
    kpi_national:"National", kpi_priority:"Priority", kpi_forwarded:"Forwarded",
    kpi_assisted:"Assisted", kpi_rate:"Rate", kpi_regions:"Regions",
    greeting_madrugada:"Boa madrugada", greeting_dia:"Bom dia", greeting_tarde:"Boa tarde", greeting_noite:"Boa noite",
    welcome:"Welcome to KIMBARA.", voice_redirect_title:"Voice call",
    voice_redirect_body:"Redirect to central-face.html.", video_redirect_title:"Video call", video_redirect_body:"Redirect to central-face.html.",
    privacy_body:"Privacy policy.", terms_body:"Terms of use.", contact_body:"Contact.",
    toast_saved:"Saved.", toast_removed:"Removed.", toast_pass_ok:"Changed.", toast_pass_err:"Mismatch.", toast_logout:"Signed out.",
    data_reset:"Reset.", nexa_greeting:"Hello! I am NEXA.",
    nexa_sources:"Source: KIMBARA.", nexa_estimate:"Estimate.", nexa_recommend:"Recommendation:"
  },
  tch: {
    logo_sub:"Chiyangwa cha Mukulumusu", role_exec:"Mukulumusu", badge_exec:"Chiyangwa cha Mukulumusu",
    hero_sub:"Chiyangwa cha institucional ni kudimbulula.",
    nav_overview:"Chiyangwa", nav_national:"Indicators", nav_provinces:"Provinces",
    nav_municipalities:"Municipalities", nav_categories:"Categories", nav_heatmap:"Map",
    nav_radar:"Radar", nav_reports:"Reports", nav_trends:"Trends", nav_history:"History",
    search_ph:"Sanda...", conn_online:"Connected", conn_offline:"Offline",
    period_30:"30 days", period_90:"90 days", period_180:"6 months", period_365:"1 year",
    sec_map:"Map", sec_signals:"Signals", sec_radar:"Radar",
    sec_decisions:"Decisions", sec_by_category:"Categories",
    th_category:"Category", th_total:"Total", th_priority:"Priority", th_forwarded:"Forwarded",
    th_rate:"Rate", th_province:"Province", th_occurrences:"Occurrences", th_risk:"Risk",
    th_municipality:"Municipality", th_status:"Status",
    legend_low:"Low", legend_high:"High", map_click_hint:"Click a province.",
    jurisdiction:"Angola", select_province:"Select province",
    reset_data:"Reset", radar_compare:"Comparison", radar_reports:"Report radar",
    radar_note:"Volume, capacity and outcome separately.",
    nexa_synthesis:"Synthesis", generate_report:"Generate",
    footer_privacy:"Privacy", footer_terms:"Terms", footer_contact:"Contact",
    nexa_available:"Available", nexa_processing:"Processing...", nexa_unavailable:"Unavailable",
    nexa_voice:"Voice", nexa_text:"Text", nexa_play:"Listen", nexa_speed:"Rate", nexa_ph:"Write to NEXA...",
    profile_title:"Profile", tab_user:"User", tab_nexa:"NEXA", tab_security:"Security",
    user_choose_gallery:"Gallery", user_upload:"Upload", user_name:"Name",
    save:"Save", remove:"Remove avatar", nexa_identity:"NEXA identity",
    nexa_gallery:"NEXA gallery", nexa_upload:"Upload NEXA avatar",
    nexa_voice_enable:"Enable voice", nexa_read_aloud:"Read aloud",
    sec_current_pass:"Current password", sec_new_pass:"New password", sec_confirm_pass:"Confirm password",
    sec_change:"Change password", logout:"Sign out", go:"Go now", close:"Close",
    kpi_national:"National", kpi_priority:"Priority", kpi_forwarded:"Forwarded",
    kpi_assisted:"Assisted", kpi_rate:"Rate", kpi_regions:"Regions",
    greeting_madrugada:"Boa madrugada", greeting_dia:"Bom dia", greeting_tarde:"Boa tarde", greeting_noite:"Boa noite",
    welcome:"Welcome to KIMBARA.", voice_redirect_title:"Voice call",
    voice_redirect_body:"Redirect to central-face.html.", video_redirect_title:"Video call", video_redirect_body:"Redirect to central-face.html.",
    privacy_body:"Privacy policy.", terms_body:"Terms of use.", contact_body:"Contact.",
    toast_saved:"Saved.", toast_removed:"Removed.", toast_pass_ok:"Changed.", toast_pass_err:"Mismatch.", toast_logout:"Signed out.",
    data_reset:"Reset.", nexa_greeting:"Hello! I am NEXA.",
    nexa_sources:"Source: KIMBARA.", nexa_estimate:"Estimate.", nexa_recommend:"Recommendation:"
  }
};

let currentLang = localStorage.getItem('kimbara_lang') || 'pt';
function t(k){ return (I18N[currentLang] && I18N[currentLang][k]) || I18N.pt[k] || k; }

function applyI18n(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  renderGreeting();
  renderAll(); // re-render dinâmico
  updateNexaStatus();
}

/* ---------- 2. ESTADO / DADOS SIMULADOS ---------- */
const AVATAR_LIBRARY = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kimbara1&backgroundColor=3b82f6",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kimbara2&backgroundColor=10b981",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kimbara3&backgroundColor=f59e0b",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kimbara4&backgroundColor=8b5cf6",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kimbara5&backgroundColor=ef4444",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kimbara6&backgroundColor=14b8a6",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kimbara7&backgroundColor=6366f1",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Kimbara8&backgroundColor=d97706"
];
const NEXA_AVATARS = [
  "https://api.dicebear.com/7.x/bottts/svg?seed=NexaA&backgroundColor=1e40af",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NexaB&backgroundColor=3b82f6",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NexaC&backgroundColor=8b5cf6",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NexaD&backgroundColor=14b8a6",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NexaE&backgroundColor=f59e0b",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NexaF&backgroundColor=ef4444",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NexaG&backgroundColor=6366f1",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NexaH&backgroundColor=0ea5e9"
];

const ANGO_LA_PROVINCES = [
  "Bengo","Benguela","Bié","Cabinda","Cuando","Cubango","Cuanza Norte","Cuanza Sul",
  "Cunene","Huambo","Huíla","Icolo e Bengo","Luanda","Lunda Norte","Lunda Sul",
  "Malanje","Moxico","Moxico Leste","Namibe","Uíge","Zaire"
];

const DEFAULT_MUNICIPALITIES = {
  "Luanda":["Luanda","Cazenga","Cacuaco","Viana","Belas","Icolo e Bengo"],
  "Benguela":["Benguela","Lobito","Catumbela","Baía Farta","Cubal"],
  "Huíla":["Lubango","Matala","Chibia","Caconda"],
  "Huambo":["Huambo","Caála","Longonjo","Bailundo"],
  "Cabinda":["Cabinda","Cacongo","Buco-Zau"],
  "Bié":["Kuito","Camacupa","Cunhinga"],
  "Malanje":["Malanje","Cacuso","Calandula"],
  "Uíge":["Uíge","Negage","Sanza Pombo"],
  "Zaire":["Mbanza Kongo","Soyo","Tomboco"],
  "Cuanza Norte":["N'dalatando","Lucala"],
  "Cuanza Sul":["Sumbe","Porto Amboim","Gabela"],
  "Cunene":["Ondjiva","Namacunde","Curoca"],
  "Namibe":["Moçâmedes","Tômbua","Virei"],
  "Lunda Norte":["Dundo","Lucapa","Cambulo"],
  "Lunda Sul":["Saurimo","Cacolo"],
  "Moxico":["Luena","Cameia"],
  "Cuando":["Mavinga","Rivungo"],
  "Cubango":["Menongue","Cuchi","Cuito Cuanavale"],
  "Moxico Leste":["Luau","Alto Zambeze"],
  "Icolo e Bengo":["Catete","Quiçama"],
  "Bengo":["Caxito","Dande","Ambriz"]
};

let DATA = {};
const STORAGE_KEY = 'kimbara_data_v1';

function generateData(){
  const provinces = {};
  ANGO_LA_PROVINCES.forEach((p, i)=>{
    const base = 200 + Math.floor(Math.random()*1200);
    provinces[p] = {
      occurrences: base,
      priority: Math.floor(base * (0.15 + Math.random()*0.15)),
      forwarded: Math.floor(base * (0.35 + Math.random()*0.2)),
      assisted: Math.floor(base * (0.4 + Math.random()*0.25)),
      rate: Math.floor(55 + Math.random()*40),
      capacity: Math.floor(50 + Math.random()*50),   // capacidade do sistema
      outcome: Math.floor(50 + Math.random()*50),    // resultado
      lat: null, lng: null
    };
  });
  // coords aproximadas
  const COORDS = {
    "Luanda":[-8.83,13.23],"Benguela":[-12.58,13.41],"Bié":[-12.35,16.95],
    "Cabinda":[-5.55,12.20],"Cuando":[-15.0,19.5],"Cubango":[-14.66,17.69],
    "Cuanza Norte":[-9.30,14.91],"Cuanza Sul":[-11.20,14.65],"Cunene":[-16.6,15.8],
    "Huambo":[-12.77,15.74],"Huíla":[-14.92,13.49],"Icolo e Bengo":[-9.3,13.6],
    "Lunda Norte":[-7.4,20.2],"Lunda Sul":[-9.66,20.4],"Malanje":[-9.54,16.34],
    "Moxico":[-11.78,19.91],"Moxico Leste":[-12.0,21.5],"Namibe":[-15.19,12.15],
    "Uíge":[-7.61,15.05],"Zaire":[-6.27,14.24]
  };
  Object.keys(provinces).forEach(p=>{
    if(COORDS[p]){ provinces[p].lat=COORDS[p][0]; provinces[p].lng=COORDS[p][1]; }
    else { provinces[p].lat=-12+Math.random()*8-4; provinces[p].lng=13+Math.random()*10; }
  });
  const municipalities = {};
  Object.keys(DEFAULT_MUNICIPALITIES).forEach(prov=>{
    municipalities[prov] = DEFAULT_MUNICIPALITIES[prov].map(m=>{
      const occ = 30 + Math.floor(Math.random()*300);
      return {
        name:m, province:prov, occurrences:occ,
        rate: 50 + Math.floor(Math.random()*45),
        status: Math.random()>0.5 ? 'onplan' : (Math.random()>0.5?'late':'risk')
      };
    });
  });
  // tendência 12 meses
  const trends = [];
  let cur = 800;
  for(let m=0;m<12;m++){ cur += Math.floor(Math.random()*120-40); trends.push({month:m+1, value:cur}); }
  // histórico
  const history = [];
  const actions = ['Ocorrência registada','Prioridade atribuída','Encaminhamento efectuado','Assistência confirmada','Relatório gerado'];
  for(let i=0;i<12;i++){
    history.push({
      date: new Date(Date.now() - i*86400000*7).toLocaleDateString(),
      province: ANGO_LA_PROVINCES[Math.floor(Math.random()*ANGO_LA_PROVINCES.length)],
      action: actions[Math.floor(Math.random()*actions.length)]
    });
  }
  return { provinces, municipalities, trends, history, generated: Date.now() };
}

function loadData(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){ DATA = JSON.parse(raw); if(!DATA.provinces || !Object.keys(DATA.provinces).length) throw new Error(); }
    else DATA = generateData();
  }catch(e){ DATA = generateData(); saveData(); }
}
function saveData(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(DATA)); }catch(e){} }

/* ---------- 3. PERFIL / AVATAR ---------- */
let profile = {
  name: "António",
  avatar: AVATAR_LIBRARY[0]
};
try{ const s=localStorage.getItem('kimbara_profile'); if(s) profile=JSON.parse(s); }catch(e){}
function saveProfile(){ localStorage.setItem('kimbara_profile', JSON.stringify(profile)); }

let nexaCfg = {
  avatar: NEXA_AVATARS[0],
  voice: true,
  rate: 1,
  readAloud: false,
  receiveMode: 'text' // 'text' | 'audio'
};
try{ const s=localStorage.getItem('kimbara_nexa'); if(s) nexaCfg=Object.assign(nexaCfg,JSON.parse(s)); }catch(e){}
function saveNexaCfg(){ localStorage.setItem('kimbara_nexa', JSON.stringify(nexaCfg)); }

function updateAvatarsUI(){
  document.getElementById('sidebarAvatar').src = profile.avatar;
  document.getElementById('topAvatar').src = profile.avatar;
  document.getElementById('sidebarUserName').textContent = profile.name;
  document.getElementById('profilePreview').src = profile.avatar;
  document.getElementById('userNameInput').value = profile.name;
  document.getElementById('nexaAvatarImg').src = nexaCfg.avatar;
  document.getElementById('nexaPreview').src = nexaCfg.avatar;
}

/* Saudação com hora local */
function renderGreeting(){
  const h = new Date().getHours();
  let g;
  if(h<6) g=t('greeting_madrugada'); else if(h<12) g=t('greeting_dia');
  else if(h<18) g=t('greeting_tarde'); else g=t('greeting_noite');
  document.getElementById('greeting').textContent = `${g}, ${profile.name}. ${t('welcome')}`;
}

/* ---------- 4. RENDER PRINCIPAL ---------- */
function aggregate(){
  const provs = Object.values(DATA.provinces);
  const total = provs.reduce((s,p)=>s+p.occurrences,0);
  const priority = provs.reduce((s,p)=>s+p.priority,0);
  const forwarded = provs.reduce((s,p)=>s+p.forwarded,0);
  const assisted = provs.reduce((s,p)=>s+p.assisted,0);
  const rate = Math.round(provs.reduce((s,p)=>s+p.rate,0)/provs.length);
  const top = Object.entries(DATA.provinces).sort((a,b)=>b[1].occurrences-a[1].occurrences).slice(0,3).map(x=>x[0]);
  return {total,priority,forwarded,assisted,rate,top};
}

function renderKPIs(){
  const a = aggregate();
  const kpis = [
    {key:'kpi_national', val:a.total, icon:'fa-users', color:'blue', trend:'+8%', up:true},
    {key:'kpi_priority', val:a.priority, icon:'fa-triangle-exclamation', color:'red', trend:'+4%', up:true},
    {key:'kpi_forwarded', val:a.forwarded, icon:'fa-share', color:'orange', trend:'-2%', up:false},
    {key:'kpi_assisted', val:a.assisted, icon:'fa-hand-holding-heart', color:'green', trend:'+6%', up:true},
    {key:'kpi_rate', val:a.rate+'%', icon:'fa-percent', color:'purple', trend:'+3%', up:true},
    {key:'kpi_regions', val:a.top.join(', '), icon:'fa-location-dot', color:'teal', trend:'', up:true, small:true}
  ];
  const row = document.getElementById('kpiRow');
  row.innerHTML = kpis.map(k=>`
    <div class="col-lg-2 col-md-4 col-6">
      <div class="glass-panel kpi-card ${k.color}">
        <div class="kpi-icon-bg"><i class="fa-solid ${k.icon}"></i></div>
        <div class="kpi-label">${t(k.key)}</div>
        <div class="kpi-value" style="${k.small?'font-size:0.95rem;':''}">${k.val}</div>
        ${k.trend?`<div class="kpi-variation ${k.up?'trend-up':'trend-down'}"><i class="fa-solid fa-arrow-${k.up?'up':'down'}"></i> ${k.trend}</div>`:''}
      </div>
    </div>`).join('');
}

function riskLevel(v){
  if(v>1200) return {cls:'level-veryhigh', label:'Muito alto'};
  if(v>900) return {cls:'level-high', label:'Alto'};
  if(v>700) return {cls:'level-mediumhigh', label:'Médio-alto'};
  if(v>500) return {cls:'level-medium', label:'Médio'};
  if(v>300) return {cls:'level-lowmedium', label:'Baixo-médio'};
  return {cls:'level-low', label:'Baixo'};
}

let mapExec, mapProvince, mapHeat, markersLayer;
function renderMap(){
  if(typeof L === 'undefined') return;
  if(!mapExec){
    mapExec = L.map('execMap').setView([-12.5, 17.5], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18}).addTo(mapExec);
    markersLayer = L.layerGroup().addTo(mapExec);
  }
  markersLayer.clearLayers();
  Object.entries(DATA.provinces).forEach(([name,p])=>{
    if(p.lat==null) return;
    const lvl = riskLevel(p.occurrences);
    const size = 22 + Math.min(20, p.occurrences/100);
    const icon = L.divIcon({
      className:'', html:`<div class="heat-pin ${lvl.cls}" style="width:${size}px;height:${size}px;">${p.occurrences}</div>`,
      iconSize:[size,size], iconAnchor:[size/2,size/2]
    });
    const m = L.marker([p.lat,p.lng],{icon}).bindTooltip(
      `<strong>${name}</strong><br><span class="tt-level">${lvl.label}</span><br><span class="tt-occur">${p.occurrences}</span> ocorrências`,
      {className:'heat-tooltip', direction:'top'}
    );
    m.on('click',()=>selectProvince(name));
    markersLayer.addLayer(m);
  });
}

function renderSignals(){
  const a = aggregate();
  const items = [
    {t:t('kpi_rate'), v:a.rate+'%', d:t('th_rate')},
    {t:t('kpi_national'), v:a.total, d:t('th_total')},
    {t:t('kpi_priority'), v:a.priority, d:t('th_priority')},
    {t:t('kpi_assisted'), v:a.assisted, d:t('th_rate')}
  ];
  document.getElementById('signalsPanel').innerHTML = items.map(x=>`
    <div class="signal-card"><h6>${x.t}</h6><p><strong>${x.v}</strong> — ${x.d}</p></div>`).join('');
}

function renderDecisions(){
  const items = [
    {i:'fa-triangle-exclamation', t:t('kpi_priority'), d:t('sec_decisions')},
    {i:'fa-share', t:t('kpi_forwarded'), d:t('th_forwarded')},
    {i:'fa-file-lines', t:t('nav_reports'), d:t('nexa_synthesis')}
  ];
  document.getElementById('decisionsPanel').innerHTML = items.map(x=>`
    <div class="decision-item"><i class="fa-solid ${x.i} fa-lg" style="color:#3b82f6;"></i><div><strong style="font-size:0.82rem;">${x.t}</strong><div class="small text-muted">${x.d}</div></div></div>`).join('');
}

function renderNational(){
  const a = aggregate();
  document.getElementById('nationalKpis').innerHTML = [
    {k:'kpi_national',v:a.total},{k:'kpi_priority',v:a.priority},
    {k:'kpi_forwarded',v:a.forwarded},{k:'kpi_assisted',v:a.assisted},
    {k:'kpi_rate',v:a.rate+'%'}
  ].map(x=>`
    <div class="col-md-2 col-6"><div class="glass-panel p-3 text-center">
      <div class="small text-muted">${t(x.k)}</div><div style="font-size:1.5rem;font-weight:700;">${x.v}</div>
    </div></div>`).join('');

  const cats = ['Saúde','Educação','Segurança','Protecção Civil','Água e Saneamento','Energia'];
  document.getElementById('nationalTable').innerHTML = cats.map(c=>{
    const total = 100+Math.floor(Math.random()*400);
    return `<tr><td>${c}</td><td>${total}</td><td>${Math.floor(total*0.2)}</td><td>${Math.floor(total*0.45)}</td><td>${60+Math.floor(Math.random()*35)}%</td></tr>`;
  }).join('');
}

function renderProvinceTable(){
  const rows = Object.entries(DATA.provinces).map(([name,p])=>{
    const lvl = riskLevel(p.occurrences);
    return `<tr style="cursor:pointer;" onclick="selectProvince('${name}')">
      <td>${name}</td><td>${p.occurrences}</td>
      <td><span class="status-badge ${p.occurrences>900?'status-risk':p.occurrences>600?'status-late':'status-onplan'}">${lvl.label}</span></td>
    </tr>`;
  }).join('');
  document.getElementById('provinceTable').innerHTML = rows;

  const sel = document.getElementById('municipalityProvinceSelect');
  sel.innerHTML = `<option value="">${t('select_province')}</option>` +
    ANGO_LA_PROVINCES.map(p=>`<option value="${p}">${p}</option>`).join('');

  const rA = document.getElementById('radarProvinceA');
  const rB = document.getElementById('radarProvinceB');
  const opts = ANGO_LA_PROVINCES.map(p=>`<option value="${p}">${p}</option>`).join('');
  if(rA){ rA.innerHTML = opts; rA.value = ANGO_LA_PROVINCES[0]; }
  if(rB){ rB.innerHTML = opts; rB.value = ANGO_LA_PROVINCES[1] || ANGO_LA_PROVINCES[0]; }

  const rpSel = document.getElementById('reportProvinceSelect');
}

function renderProvinceMap(){
  if(typeof L === 'undefined') return;
  if(!mapProvince){
    mapProvince = L.map('provinceMap').setView([-12.5,17.5],5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18}).addTo(mapProvince);
  }
  if(!mapProvince._pl){ mapProvince._pl = L.layerGroup().addTo(mapProvince); }
  mapProvince._pl.clearLayers();
  Object.entries(DATA.provinces).forEach(([name,p])=>{
    if(p.lat==null) return;
    const lvl=riskLevel(p.occurrences);
    const c = L.circle([p.lat,p.lng],{radius:40000,color:'#3b82f6',fillOpacity:0.25});
    c.on('click',()=>selectProvince(name));
    c.bindTooltip(`${name} — ${p.occurrences}`,{className:'heat-tooltip'});
    mapProvince._pl.addLayer(c);
  });
}

function selectProvince(name){
  const p = DATA.provinces[name]; if(!p) return;
  if(mapProvince && p.lat!=null) mapProvince.setView([p.lat,p.lng],7);
  if(mapExec && p.lat!=null) mapExec.setView([p.lat,p.lng],7);
  document.querySelectorAll('.nav-link').forEach(l=>l.classList.remove('active'));
  document.querySelector('[data-view="radar"]').classList.add('active');
  showView('radar');
  const rA = document.getElementById('radarProvinceA');
  if(rA) rA.value = name;
  updateRadar();
  updateReportRadar();
  loadMunicipalitiesForProvince(name);
  renderProvinceTable();
}

function renderMunicipalities(province){
  const list = (DATA.municipalities[province]||[]);
  const tbody = document.getElementById('municipalityTable');
  if(!list.length){
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-3">${t('select_province')}</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(m=>`
    <tr><td>${m.name}</td><td>${m.province}</td><td>${m.occurrences}</td><td>${m.rate}%</td>
    <td><span class="status-badge ${m.status==='risk'?'status-risk':m.status==='late'?'status-late':'status-onplan'}">${m.status}</span></td></tr>`).join('');
}
function loadMunicipalitiesForProvince(province){
  document.getElementById('municipalityProvinceSelect').value = province;
  renderMunicipalities(province);
}

function renderCategories(){
  const cats = ['Saúde','Educação','Segurança','Protecção Civil','Água e Saneamento','Energia'];
  document.getElementById('categoriesGrid').innerHTML = cats.map(c=>{
    const n = 50+Math.floor(Math.random()*300);
    return `<div class="col-md-4"><div class="glass-panel p-3 h-100">
      <h6 style="font-size:0.9rem;">${c}</h6>
      <div class="small text-muted">${t('th_total')}: <strong>${n}</strong></div>
      <div class="progress mt-2" style="height:8px;"><div class="progress-bar" style="width:${Math.min(100,n/4)}%"></div></div>
    </div></div>`;
  }).join('');
}

function renderHeatmap(){
  if(typeof L === 'undefined') return;
  if(!mapHeat){
    mapHeat = L.map('heatMap').setView([-12.5,17.5],5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18}).addTo(mapHeat);
  }
  if(!mapHeat._hl){ mapHeat._hl = L.layerGroup().addTo(mapHeat); }
  mapHeat._hl.clearLayers();
  Object.entries(DATA.provinces).forEach(([name,p])=>{
    if(p.lat==null) return;
    const lvl=riskLevel(p.occurrences);
    const size = 24 + Math.min(22, p.occurrences/100);
    const icon = L.divIcon({
      className:'', html:`<div class="heat-pin ${lvl.cls}" style="width:${size}px;height:${size}px;">${p.occurrences}</div>`,
      iconSize:[size,size], iconAnchor:[size/2,size/2]
    });
    const m = L.marker([p.lat,p.lng],{icon}).bindTooltip(`<strong>${name}</strong><br>${p.occurrences}` ,{className:'heat-tooltip'});
    m.on('click',()=>selectProvince(name));
    mapHeat._hl.addLayer(m);
  });
}

/* ---------- 5. RADAR CHARTS ---------- */
let radarOverviewChart, radarExecChart, radarReportChart;
function radarDataFor(prov){
  const p = DATA.provinces[prov];
  if(!p) return [0,0,0,0,0];
  return [p.occurrences, p.priority, p.forwarded, p.capacity, p.outcome];
}
const RADAR_LABELS = {
  pt:['Volume','Prioritárias','Encaminhadas','Capacidade','Resultado'],
  en:['Volume','Priority','Forwarded','Capacity','Outcome'],
  fr:['Volume','Prioritaires','Transmises','Capacité','Résultat'],
  es:['Volumen','Prioritarias','Reenviadas','Capacidad','Resultado']
};
function radarLabels(){
  return RADAR_LABELS[currentLang] || RADAR_LABELS.pt;
}

function renderRadarOverview(){
  const ctx = document.getElementById('overviewRadar');
  if(!ctx) return;
  const top = aggregate().top[0] || ANGO_LA_PROVINCES[0];
  if(radarOverviewChart) radarOverviewChart.destroy();
  radarOverviewChart = new Chart(ctx, {
    type:'radar',
    data:{
      labels: radarLabels(),
      datasets:[{
        label: top,
        data: radarDataFor(top),
        backgroundColor:'rgba(59,130,246,0.25)',
        borderColor:'#3b82f6', pointBackgroundColor:'#3b82f6'
      }]
    },
    options:{responsive:true, plugins:{legend:{display:true}}, scales:{r:{beginAtZero:true}}}
  });
}

function updateRadar(){
  const ctx = document.getElementById('execRadar'); if(!ctx) return;
  const a = document.getElementById('radarProvinceA').value || ANGO_LA_PROVINCES[0];
  const b = document.getElementById('radarProvinceB').value || ANGO_LA_PROVINCES[1] || ANGO_LA_PROVINCES[0];
  if(radarExecChart) radarExecChart.destroy();
  radarExecChart = new Chart(ctx, {
    type:'radar',
    data:{
      labels: radarLabels(),
      datasets:[
        {label:a, data:radarDataFor(a), backgroundColor:'rgba(59,130,246,0.25)', borderColor:'#3b82f6'},
        {label:b, data:radarDataFor(b), backgroundColor:'rgba(245,158,11,0.25)', borderColor:'#f59e0b'}
      ]
    },
    options:{responsive:true, plugins:{legend:{position:'bottom'}}, scales:{r:{beginAtZero:true}}}
  });
}

function updateReportRadar(){
  const ctx = document.getElementById('reportRadar'); if(!ctx) return;
  const a = document.getElementById('radarProvinceA')?.value || ANGO_LA_PROVINCES[0];
  if(radarReportChart) radarReportChart.destroy();
  radarReportChart = new Chart(ctx, {
    type:'radar',
    data:{
      labels: radarLabels(),
      datasets:[{label:a, data:radarDataFor(a), backgroundColor:'rgba(16,185,129,0.25)', borderColor:'#10b981'}]
    },
    options:{responsive:true, plugins:{legend:{display:true}}, scales:{r:{beginAtZero:true}}}
  });
}

let trendChart;
function renderTrends(){
  const ctx = document.getElementById('trendChart'); if(!ctx) return;
  if(trendChart) trendChart.destroy();
  trendChart = new Chart(ctx, {
    type:'line',
    data:{
      labels: DATA.trends.map(x=>'M'+x.month),
      datasets:[{label:t('nav_trends'), data:DATA.trends.map(x=>x.value),
        borderColor:'#3b82f6', backgroundColor:'rgba(59,130,246,0.15)', fill:true, tension:0.35}]
    },
    options:{responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:false}}}
  });
}

function renderHistory(){
  document.getElementById('historyList').innerHTML = DATA.history.map(h=>`
    <div class="decision-item"><i class="fa-solid fa-clock-rotate-left" style="color:#3b82f6;"></i>
      <div><strong style="font-size:0.8rem;">${h.action}</strong>
      <div class="small text-muted">${h.province} — ${h.date}</div></div></div>`).join('');
}

function renderReportSynthesis(){
  const a = aggregate();
  const box = document.getElementById('reportSynthesis');
  box.innerHTML = `
    <div class="signal-card"><h6>${t('nexa_synthesis')}</h6>
      <p>${t('kpi_national')}: <strong>${a.total}</strong> — ${t('kpi_priority')}: <strong>${a.priority}</strong>.</p>
      <p>${t('kpi_rate')}: <strong>${a.rate}%</strong>. ${t('kpi_regions')}: <strong>${a.top.join(', ')}</strong>.</p>
    </div>
    <div class="signal-card"><h6>${t('nexa_estimate')}</h6>
      <p>${t('nexa_sources')}</p>
    </div>
    <div class="signal-card"><h6>${t('nexa_recommend')}</h6>
      <p>${t('radar_note')}</p>
    </div>`;
}

function renderAll(){
  renderKPIs();
  renderSignals();
  renderDecisions();
  renderNational();
  renderProvinceTable();
  renderProvinceMap();
  renderCategories();
  renderHeatmap();
  renderTrends();
  renderHistory();
  renderReportSynthesis();
  renderRadarOverview();
  updateRadar();
  updateReportRadar();
  renderMap();
}

/* ---------- 6. NAVEGAÇÃO ---------- */
function showView(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.add('d-none'));
  const target = document.getElementById('view-'+view);
  if(target) target.classList.remove('d-none');
  document.querySelectorAll('#sidebarNav .nav-link').forEach(l=>l.classList.toggle('active', l.dataset.view===view));
  if(view==='radar') updateRadar();
  if(view==='reports') updateReportRadar();
}
document.getElementById('sidebarNav').addEventListener('click', e=>{
  const btn = e.target.closest('.nav-link'); if(!btn) return;
  showView(btn.dataset.view);
});

/* Sidebar collapse */
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');
const mainFooter = document.getElementById('mainFooter');
document.getElementById('collapseBtn').addEventListener('click', ()=>{
  sidebar.classList.toggle('collapsed');
  mainContent.classList.toggle('expanded');
  mainFooter.classList.toggle('expanded');
});
document.getElementById('hamburgerBtn').addEventListener('click', ()=>{
  sidebar.classList.toggle('mobile-open');
  document.getElementById('sidebarOverlay').classList.toggle('visible');
});
document.getElementById('sidebarOverlay').addEventListener('click', ()=>{
  sidebar.classList.remove('mobile-open');
  document.getElementById('sidebarOverlay').classList.remove('visible');
});

/* ---------- 7. TOPBAR ---------- */
/* Tema */
const themeToggle = document.getElementById('themeToggle');
function applyTheme(theme){
  document.body.setAttribute('data-theme', theme);
  themeToggle.innerHTML = theme==='dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
applyTheme(localStorage.getItem('kimbara_theme') || 'light');
themeToggle.addEventListener('click', ()=>{
  const cur = document.body.getAttribute('data-theme');
  const nxt = cur==='dark' ? 'light' : 'dark';
  applyTheme(nxt);
  localStorage.setItem('kimbara_theme', nxt);
});

/* Idioma */
document.getElementById('langSelect').value = currentLang;
document.getElementById('langSelect').addEventListener('change', e=>{
  currentLang = e.target.value;
  localStorage.setItem('kimbara_lang', currentLang);
  applyI18n();
});

/* Período */
document.getElementById('periodSelect').addEventListener('change', ()=>{ renderAll(); });

/* Pesquisa */
document.getElementById('globalSearch').addEventListener('input', e=>{
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('#provinceTable tr').forEach(tr=>{
    tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});

/* Estado de ligação */
function updateConn(){
  const online = navigator.onLine;
  const dot = document.getElementById('connDot');
  const label = document.querySelector('#connStatus span:last-child');
  dot.classList.toggle('offline', !online);
  if(label) label.textContent = online ? t('conn_online') : t('conn_offline');
}
window.addEventListener('online', updateConn);
window.addEventListener('offline', updateConn);
updateConn();

/* Notificações */
document.getElementById('notifBtn').addEventListener('click', ()=>{
  alert(t('nav_history') + ': ' + t('kpi_priority') + ' — ' + aggregate().top.join(', '));
});

/* ---------- 8. PERFIL (MODAL) ---------- */
let bsProfileModal;
function openProfileModal(){
  const modalEl = document.getElementById('profileModal');
  if(!bsProfileModal) bsProfileModal = new bootstrap.Modal(modalEl);
  buildAvatarGalleries();
  updateAvatarsUI();
  bsProfileModal.show();
}
document.getElementById('topAvatar').addEventListener('click', openProfileModal);

function buildAvatarGalleries(){
  const ug = document.getElementById('userAvatarGallery');
  ug.innerHTML = AVATAR_LIBRARY.map(src=>`
    <img src="${src}" class="ag-item ${profile.avatar===src?'selected':''}" onclick="pickUserAvatar('${src}')">`).join('');
  const ng = document.getElementById('nexaAvatarGallery');
  ng.innerHTML = NEXA_AVATARS.map(src=>`
    <img src="${src}" class="ag-item ${nexaCfg.avatar===src?'selected':''}" onclick="pickNexaAvatar('${src}')">`).join('');
}
function pickUserAvatar(src){
  profile.avatar = src;
  document.getElementById('profilePreview').src = src;
  buildAvatarGalleries();
}
function pickNexaAvatar(src){
  nexaCfg.avatar = src;
  document.getElementById('nexaPreview').src = src;
  buildAvatarGalleries();
}
document.getElementById('userUploadInput').addEventListener('change', e=>{
  const f = e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = ev=>{ profile.avatar = ev.target.result; document.getElementById('profilePreview').src = ev.target.result; };
  r.readAsDataURL(f);
});
document.getElementById('nexaUploadInput').addEventListener('change', e=>{
  const f = e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = ev=>{ nexaCfg.avatar = ev.target.result; document.getElementById('nexaPreview').src = ev.target.result; };
  r.readAsDataURL(f);
});
document.getElementById('saveUserProfileBtn').addEventListener('click', ()=>{
  const name = document.getElementById('userNameInput').value.trim();
  if(name) profile.name = name;
  saveProfile();
  updateAvatarsUI();
  renderGreeting();
  toast(t('toast_saved'));
});
document.getElementById('removeUserAvatarBtn').addEventListener('click', ()=>{
  profile.avatar = AVATAR_LIBRARY[0];
  saveProfile(); updateAvatarsUI(); buildAvatarGalleries();
  toast(t('toast_removed'));
});
document.getElementById('saveNexaBtn').addEventListener('click', ()=>{
  nexaCfg.voice = document.getElementById('nexaVoiceEnabled').checked;
  nexaCfg.readAloud = document.getElementById('nexaReadAloud').checked;
  saveNexaCfg();
  updateAvatarsUI();
  toast(t('toast_saved'));
});

/* Tabs perfil */
document.getElementById('profileTabs').addEventListener('click', e=>{
  const btn = e.target.closest('button'); if(!btn) return;
  document.querySelectorAll('#profileTabs .nav-link').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const tab = btn.dataset.ptab;
  ['user','nexa','security'].forEach(id=>{
    document.getElementById('ptab-'+id).classList.toggle('d-none', id!==tab);
  });
});

/* Segurança */
document.getElementById('changePassBtn').addEventListener('click', ()=>{
  const a = document.getElementById('currentPass').value;
  const b = document.getElementById('newPass').value;
  const c = document.getElementById('confirmPass').value;
  if(!a || !b || b!==c){ toast(t('toast_pass_err')); return; }
  toast(t('toast_pass_ok'));
  document.getElementById('currentPass').value='';
  document.getElementById('newPass').value='';
  document.getElementById('confirmPass').value='';
});
document.getElementById('logoutBtn').addEventListener('click', ()=>{
  toast(t('toast_logout'));
  if(bsProfileModal) bsProfileModal.hide();
});

/* Toast simples */
function toast(msg){
  let el = document.getElementById('kimbaraToast');
  if(!el){
    el = document.createElement('div');
    el.id='kimbaraToast';
    el.style.cssText='position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:#1e293b;color:#fff;padding:10px 20px;border-radius:12px;font-size:0.82rem;z-index:2000;box-shadow:0 8px 24px rgba(0,0,0,0.35);opacity:0;transition:opacity .3s;';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.opacity = '1';
  clearTimeout(el._t);
  el._t = setTimeout(()=>{ el.style.opacity='0'; }, 2200);
}

/* ---------- 9. FOOTER ÂNCORAS ---------- */
function footerModal(title, body){
  const m = new bootstrap.Modal(document.getElementById('redirectModal'));
  document.getElementById('redirectTitle').textContent = title;
  document.getElementById('redirectBody').textContent = body;
  document.getElementById('redirectLink').style.display = 'none';
  m.show();
}
document.getElementById('linkPrivacy').addEventListener('click', e=>{
  e.preventDefault(); footerModal(t('footer_privacy'), t('privacy_body'));
});
document.getElementById('linkTerms').addEventListener('click', e=>{
  e.preventDefault(); footerModal(t('footer_terms'), t('terms_body'));
});
document.getElementById('linkContact').addEventListener('click', e=>{
  e.preventDefault(); footerModal(t('footer_contact'), t('contact_body'));
});

/* ---------- 10. NEXA ---------- */
const nexaWindow = document.getElementById('nexaWindow');
const chatBody = document.getElementById('chatBody');
document.getElementById('fabChat').addEventListener('click', ()=>{
  nexaWindow.classList.toggle('open');
  if(nexaWindow.classList.contains('open') && !chatBody.children.length){
    addNexaMessage(t('nexa_greeting'), false);
  }
});
document.getElementById('nexaCloseBtn').addEventListener('click', ()=> nexaWindow.classList.remove('open'));
document.getElementById('nexaSettingsBtn').addEventListener('click', ()=>{
  const m = new bootstrap.Modal(document.getElementById('profileModal'));
  m.show();
  // abrir tab NEXA
  setTimeout(()=>{
    document.querySelector('#profileTabs [data-ptab="nexa"]').click();
  }, 200);
});

function updateNexaStatus(){
  const el = document.getElementById('nexaStatus');
  if(el) el.innerHTML = `<span>${t('nexa_available')}</span>`;
}

function addNexaMessage(text, isUser=false){
  const wrap = document.createElement('div');
  wrap.className = 'msg ' + (isUser ? 'user' : 'bot');
  if(isUser){
    wrap.innerHTML = `<img class="avatar" src="${profile.avatar}"><div class="bubble">${escapeHtml(text)}</div>`;
  }else{
    wrap.innerHTML = `<img class="avatar" src="${nexaCfg.avatar}"><div class="bubble">${escapeHtml(text)}</div>`;
  }
  chatBody.appendChild(wrap);
  chatBody.scrollTop = chatBody.scrollHeight;
  if(!isUser && nexaCfg.readAloud) speak(text);
  return wrap;
}
function escapeHtml(s){ return s.replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

function nexaRespond(q){
  const lower = q.toLowerCase();
  const a = aggregate();
  let resp = '';
  if(lower.includes('província') || lower.includes('provincia') || lower.includes('province')){
    resp = `${t('kpi_regions')}: ${a.top.join(', ')}. ${t('nexa_sources')}`;
    const first = a.top[0];
    if(DATA.provinces[first] && DATA.provinces[first].lat!=null){
      showView('provinces');
      if(mapProvince) mapProvince.setView([DATA.provinces[first].lat, DATA.provinces[first].lng],7);
      resp += ` — ${t('sec_map')}: ${first}.`;
    }
  } else if(lower.includes('relatório') || lower.includes('relatorio') || lower.includes('report')){
    resp = `${t('nexa_synthesis')}: ${t('kpi_national')} ${a.total}, ${t('kpi_rate')} ${a.rate}%.`;
    showView('reports');
  } else if(lower.includes('radar')){
    resp = `${t('nav_radar')}: ${t('radar_note')}`;
    showView('radar');
  } else if(lower.includes('priorit')){
    resp = `${t('kpi_priority')}: ${a.priority}. ${t('nexa_recommend')} ${t('radar_note')}`;
  } else {
    resp = `${t('kpi_national')}: ${a.total}. ${t('kpi_rate')}: ${a.rate}%. ${t('nexa_sources')}`;
  }
  return resp;
}

function sendChat(){
  const input = document.getElementById('chatInput');
  const text = input.value.trim(); if(!text) return;
  addNexaMessage(text, true);
  input.value = '';
  document.getElementById('nexaStatus').innerHTML = `<span>${t('nexa_processing')}</span>`;
  setTimeout(()=>{
    const resp = nexaRespond(text);
    addNexaMessage(resp, false);
    document.getElementById('nexaStatus').innerHTML = `<span>${t('nexa_available')}</span>`;
  }, 500);
}
document.getElementById('sendBtn').addEventListener('click', sendChat);
document.getElementById('chatInput').addEventListener('keydown', e=>{ if(e.key==='Enter') sendChat(); });

/* Voz */
let voices = [];
function loadVoices(){
  voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
}
if(window.speechSynthesis){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function pickVoice(){
  if(!voices.length) return null;
  const langMap = {pt:'pt', en:'en', fr:'fr', es:'es'};
  const pref = langMap[currentLang] || 'pt';
  return voices.find(v=>v.lang.toLowerCase().startsWith(pref)) ||
         voices.find(v=>v.lang.toLowerCase().startsWith('pt')) ||
         voices.find(v=>v.lang.toLowerCase().startsWith('en')) || voices[0];
}
function speak(text){
  if(!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if(v){ u.voice = v; u.lang = v.lang; } else { u.lang = 'pt-PT'; }
  u.rate = parseFloat(document.getElementById('voiceRate').value) || 1;
  u.volume = 1;
  speechSynthesis.speak(u);
}
document.getElementById('toggleVoiceBtn').addEventListener('click', e=>{
  nexaCfg.voice = !nexaCfg.voice;
  e.currentTarget.classList.toggle('active', nexaCfg.voice);
  saveNexaCfg();
  if(!nexaCfg.voice && window.speechSynthesis) speechSynthesis.cancel();
});
document.getElementById('toggleTextBtn').addEventListener('click', e=>{
  nexaCfg.receiveMode = nexaCfg.receiveMode==='text' ? 'audio' : 'text';
  e.currentTarget.classList.toggle('active', nexaCfg.receiveMode==='text');
  saveNexaCfg();
});
document.getElementById('speakLastBtn').addEventListener('click', ()=>{
  const msgs = chatBody.querySelectorAll('.msg.bot .bubble');
  if(msgs.length) speak(msgs[msgs.length-1].textContent);
});
document.getElementById('voiceRate').addEventListener('input', e=>{
  nexaCfg.rate = parseFloat(e.target.value);
  saveNexaCfg();
});

/* Microfone */
let mediaRecorder, chunks=[];
document.getElementById('micBtn').addEventListener('click', async ()=>{
  const btn = document.getElementById('micBtn');
  if(btn.classList.contains('recording')){
    mediaRecorder.stop();
    btn.classList.remove('recording');
    return;
  }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    mediaRecorder = new MediaRecorder(stream);
    chunks = [];
    mediaRecorder.ondataavailable = e=> chunks.push(e.data);
    mediaRecorder.onstop = ()=>{
      const blob = new Blob(chunks,{type:'audio/webm'});
      const url = URL.createObjectURL(blob);
      const wrap = document.createElement('div');
      wrap.className = 'msg user';
      wrap.innerHTML = `<img class="avatar" src="${profile.avatar}"><div class="bubble"><div class="audio-msg"><button onclick="new Audio('${url}').play()"><i class='fa-solid fa-play'></i></button><span data-i18n="nexa_audio">🎤 Audio</span></div></div>`;
      chatBody.appendChild(wrap);
      chatBody.scrollTop = chatBody.scrollHeight;
      // resposta simulada
      setTimeout(()=>{
        const resp = nexaRespond('audio');
        addNexaMessage(resp, false);
      }, 400);
    };
    mediaRecorder.start();
    btn.classList.add('recording');
  }catch(err){
    toast('Microfone indisponível');
  }
});

/* ---------- 11. REDIRECIONAMENTO central-face.html ---------- */
function redirectToCentral(title, body){
  const m = new bootstrap.Modal(document.getElementById('redirectModal'));
  document.getElementById('redirectTitle').textContent = title;
  document.getElementById('redirectBody').textContent = body;
  const link = document.getElementById('redirectLink');
  link.style.display = 'inline-flex';
  m.show();
}

/* ---------- 12. BOTÕES VOZ/VIDEOCHAMADA ---------- */
/* Estes botões podem ser adicionados no HTML. Vou registar os handlers se existirem */
function bindAvatarActionButtons(){
  const voiceBtn = document.querySelector('[data-action="voice"]');
  const videoBtn = document.querySelector('[data-action="video"]');
  if(voiceBtn) voiceBtn.addEventListener('click', ()=> redirectToCentral(t('voice_redirect_title'), t('voice_redirect_body')));
  if(videoBtn) videoBtn.addEventListener('click', ()=> redirectToCentral(t('video_redirect_title'), t('video_redirect_body')));
}

/* ---------- 13. RESET DADOS ---------- */
document.getElementById('resetDataBtn').addEventListener('click', ()=>{
  DATA = generateData();
  saveData();
  renderAll();
  updateRadar();
  updateReportRadar();
  toast(t('data_reset'));
});

/* ---------- 14. EVENTOS RADAR ---------- */
document.getElementById('radarProvinceA').addEventListener('change', ()=>{ updateRadar(); updateReportRadar(); });
document.getElementById('radarProvinceB').addEventListener('change', ()=>{ updateRadar(); });
document.getElementById('municipalityProvinceSelect').addEventListener('change', e=>{
  renderMunicipalities(e.target.value);
});
document.getElementById('generateReportBtn').addEventListener('click', ()=>{
  renderReportSynthesis();
  toast(t('nexa_synthesis'));
});

/* ---------- 15. INICIALIZAÇÃO ---------- */
(function init(){
  loadData();
  updateAvatarsUI();
  applyI18n();
  renderGreeting();
  renderAll();
  bindAvatarActionButtons();
  updateConn();
  // observar mudanças de tema para atualizar gráficos
  console.log('KIMBARA Visão Executiva — inicializado');
})();

/* Expor funções usadas em onclick inline */
window.openProfileModal = openProfileModal;
window.pickUserAvatar = pickUserAvatar;
window.pickNexaAvatar = pickNexaAvatar;
window.selectProvince = selectProvince;
