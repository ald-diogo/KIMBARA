/* ============================================================
   KIMBARA — CIDADÃO (MÓDULO INDEPENDENTE)
   ============================================================ */

/* ================== DADOS GEOGRÁFICOS (ANGOLA) ================== */
const ANGOLA = {
  "Bengo": ["Ambriz","Bula Atumba","Dande","Dembos","Nambuangongo","Pango Aluquém"],
  "Benguela": ["Baía Farta","Balombo","Benguela","Bocoio","Caimbambo","Catumbela","Chongoroi","Cubal","Ganda","Lobito"],
  "Bié": ["Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Kuito","Nharea"],
  "Cabinda": ["Belize","Buco-Zau","Cabinda","Cacongo"],
  "Cuando Cubango": ["Calai","Cuangar","Cuchi","Cuito Cuanavale","Dirico","Mavinga","Menongue","Nancova","Rivungo"],
  "Cuanza Norte": ["Ambaca","Banga","Bolongongo","Cambambe","Cazengo","Golungo Alto","Gonguembo","Lucala","Quiculungo","Samba Caju"],
  "Cuanza Sul": ["Amboim","Cassongue","Cela","Conda","Ebo","Libolo","Lubango","Mussende","Porto Amboim","Quibala","Quilenda","Seles","Sumbe"],
  "Cunene": ["Cahama","Cuanhama","Curoca","Cuvelai","Namacunde","Ombadja"],
  "Huambo": ["Bailundo","Caála","Catchiungo","Ekunha","Huambo","Londuimbali","Longonjo","Mungo","Tchicala-Tcholoanga","Tchindjenje","Ucuma"],
  "Huíla": ["Caconda","Cacula","Caluquembe","Chiange","Chibia","Chicomba","Chipindo","Cuvango","Humpata","Jamba","Lubango","Matala","Quilengues","Quipungo"],
  "Luanda": ["Belas","Cacuaco","Cazenga","Icolo e Bengo","Luanda","Quiçama","Talatona","Viana"],
  "Lunda Norte": ["Cambulo","Capenda-Camulemba","Caungula","Chitato","Cuango","Cuílo","Lubalo","Lucapa","Xá-Muteba"],
  "Lunda Sul": ["Cacolo","Dala","Muconda","Saurimo"],
  "Malanje": ["Cacuso","Calandula","Cambundi-Catembo","Cangandala","Caombo","Cuaba Nzogo","Cunda-Dia-Baze","Luquembo","Malanje","Marimba","Massango","Mucari","Quela","Quirima"],
  "Moxico": ["Alto Zambeze","Bundas","Camanongue","Léua","Luau","Luena","Luchazes","Cameia"],
  "Namibe": ["Bibala","Camucuio","Moçâmedes","Tômbwa","Virei"],
  "Uíge": ["Ambuíla","Bembe","Buengas","Bungo","Damba","Ícolo","Maquela do Zombo","Mucaba","Negage","Puri","Quimbele","Quitexe","Sanza Pombo","Songo","Uíge"],
  "Zaire": ["Cuimba","Mbanza Kongo","Noqui","Nzeto","Soyo","Tomboco"]
};

/* ================== SERVIÇOS DE ASSISTÊNCIA (SIMULADOS) ================== */
const SERVICES = [
  { name: "Hospital Provincial de Luanda", province: "Luanda", municipality: "Luanda", category: "health", available: true, lat: -8.838, lng: 13.234 },
  { name: "Centro de Saúde de Talatona", province: "Luanda", municipality: "Talatona", category: "health", available: true, lat: -8.917, lng: 13.185 },
  { name: "Centro de Acolhimento de Benguela", province: "Benguela", municipality: "Benguela", category: "shelter", available: true, lat: -12.576, lng: 13.405 },
  { name: "Delegacia de Polícia do Huambo", province: "Huambo", municipality: "Huambo", category: "police", available: true, lat: -12.776, lng: 15.739 },
  { name: "Assistência Social do Lubango", province: "Huíla", municipality: "Lubango", category: "social", available: false, lat: -14.917, lng: 13.492 },
  { name: "Hospital Central do Kuito", province: "Bié", municipality: "Kuito", category: "health", available: true, lat: -12.383, lng: 16.933 },
  { name: "Centro de Apoio de Cabinda", province: "Cabinda", municipality: "Cabinda", category: "social", available: true, lat: -5.55, lng: 12.2 }
];

/* ================== TRADUÇÕES ================== */
const I18N = {
  pt: {
    brand_sub: "Cidadão",
    role_citizen: "Cidadão",
    nav_home: "Início", nav_communicate: "Comunicar", nav_map: "Mapa de Assistência",
    nav_reports: "Relatórios", nav_history: "Histórico", nav_profile: "Perfil",
    profile_menu: "Menu do Perfil",
    search_placeholder: "Pesquisar...",
    hero_sub: "Bem-vindo ao KIMBARA. Como podemos ajudar?",
    status_connected: "Ligado ao núcleo KIMBARA",
    home_title: "Como podemos ajudar?",
    home_desc: "Selecione uma categoria para iniciar a sua comunicação.",
    cat_emergency: "Emergência", cat_emergency_desc: "Comunicar uma situação urgente.",
    cat_assistance: "Assistência", cat_assistance_desc: "Registar uma necessidade de apoio.",
    cat_vulnerable: "Pessoas vulneráveis", cat_vulnerable_desc: "Comunicar uma necessidade de protecção.",
    cat_community: "Problemas comunitários", cat_community_desc: "Registar problemas locais.",
    btn_start: "Iniciar",
    stat_total: "Comunicações", stat_resolved: "Resolvidas", stat_progress: "Em andamento", stat_urgent: "Urgentes",
    nexa_available: "Disponível", nexa_open: "Abrir",
    nexa_home_desc: "A NEXA pode ajudar a preencher comunicações, orientar sobre localizações e explicar referências. Use o botão flutuante para conversar.",
    nexa_disclaimer: "A NEXA não substitui profissionais de emergência, saúde ou assistência social.",
    tips_title: "Dicas e Orientações",
    tip1: "Em caso de emergência ligue 112 ou utilize o botão de comunicação urgente.",
    tip2: "Partilhe a sua localização para uma resposta mais rápida.",
    tip3: "Pode anexar fotos, vídeos, PDF ou áudio com protecção de privacidade.",
    tip4: "Acompanhe o estado do seu pedido na secção Histórico.",
    form_title: "Nova Comunicação", form_subtitle: "Preencha os passos abaixo. Pode navegar entre etapas.",
    step1: "Tipo", step2: "Risco", step3: "Localização", step4: "Anexos", step5: "Privacidade", step6: "Confirmação",
    step1_title: "1. Tipo de comunicação", category_label: "Categoria", description_label: "Descrição da situação",
    description_placeholder: "Descreva a situação...",
    step2_title: "2. Classificação de risco", risk_q1: "Existe risco imediato para a vida?", risk_q2: "Há pessoas feridas ou em perigo?",
    risk_no: "Não", risk_yes: "Sim",
    risk_urgent_alert: "Situação urgente. Ligue 112 imediatamente. A classificação sugerida é apenas indicativa e será revista por uma pessoa autorizada.",
    step3_title: "3. Localização", use_gps: "Usar GPS", pick_map: "Selecionar no mapa",
    province_label: "Província", municipality_label: "Município", reference_label: "Referência local",
    reference_placeholder: "Ex.: Bairro, rua, ponto de referência...",
    step4_title: "4. Anexos", attachments_desc: "Fotografias, vídeos, PDF e áudio. Limite: 25 MB por ficheiro.",
    upload_click: "Clique para selecionar ficheiros ou arraste para aqui",
    step5_title: "5. Privacidade e Proteção de Dados",
    privacy_desc: "Reveja os anexos antes do envio. Pode ocultar informação sensível, pixelizar rostos e remover metadados.",
    pixel_faces: "Pixelizar rostos nas imagens", remove_metadata: "Remover metadados (localização, câmara, etc.)",
    confirm_share: "Confirmo que pretendo partilhar estes anexos.",
    step6_title: "6. Confirmação", ref_number: "Número de referência:", ref_date: "Data e hora:",
    ref_status: "Estado inicial:", status_received: "Comunicação recebida", ref_category: "Categoria:",
    ref_next: "Próxima etapa prevista:", next_validation: "Em validação", ref_track: "Forma de acompanhar:", track_history: "Secção Histórico",
    btn_next: "Seguinte", btn_prev: "Anterior", btn_submit: "Enviar Comunicação", btn_go_history: "Ir para Histórico", btn_new: "Nova Comunicação",
    timeline_title: "Timeline de Acompanhamento",
    tl_received: "Recebida", tl_validation: "Em validação", tl_forwarded: "Encaminhada", tl_followup: "Em acompanhamento", tl_closed: "Concluída",
    map_title: "Mapa de Assistência", all_provinces: "Todas as províncias", all_municipalities: "Todos os municípios",
    all_services: "Todos os serviços", svc_health: "Saúde", svc_social: "Assistência Social", svc_shelter: "Abrigo", svc_police: "Polícia",
    all_availability: "Disponibilidade", avail_available: "Disponível", avail_busy: "Ocupado",
    map_note: "A localização privada de beneficiários nunca é exposta publicamente.",
    reports_title: "Relatórios", reports_desc: "Dados simulados. Os gráficos serão reinicializados quando dados reais estiverem disponíveis.",
    radar_1_title: "Distribuição por Categoria", radar_2_title: "Tempo Médio de Resposta (dias)",
    history_title: "Histórico de Ocorrências", th_ref: "Referência", th_category: "Categoria", th_date: "Data", th_status: "Estado",
    profile_title: "Perfil do Utilizador", remove_avatar: "Remover", gallery_title: "Galeria de Avatares",
    upload_avatar: "Ou carregue uma fotografia", profile_info: "Informação da Conta",
    profile_name: "Nome:", profile_email: "Email:",
    footer_privacy: "Privacidade e Proteção de Dados", footer_terms: "Termos de Utilização", footer_contact: "Fale Connosco",
    nexa_voice_toggle: "Voz", nexa_volume: "Volume", nexa_rate: "Velocidade",
    nexa_mode_text: "Resposta em texto", nexa_mode_audio: "Resposta em áudio",
    nexa_avatar_settings: "Avatar NEXA", nexa_gallery_title: "Escolha o avatar da NEXA", nexa_upload_avatar: "Ou carregue um avatar",
    chat_placeholder: "Escreva a sua mensagem...",
    profile_menu_title: "Menu do Perfil", menu_edit_profile: "Editar Perfil", menu_change_password: "Alterar Senha",
    menu_avatar: "Avatar", menu_notifications: "Notificações", menu_logout: "Terminar Sessão",
    change_password_title: "Alterar Senha", current_password: "Senha atual", new_password: "Nova senha", confirm_password: "Confirmar nova senha",
    btn_cancel: "Cancelar", btn_save: "Guardar"
  },
  en: {
    brand_sub: "Citizen", role_citizen: "Citizen",
    nav_home: "Home", nav_communicate: "Communicate", nav_map: "Assistance Map",
    nav_reports: "Reports", nav_history: "History", nav_profile: "Profile",
    profile_menu: "Profile Menu", search_placeholder: "Search...",
    hero_sub: "Welcome to KIMBARA. How can we help?",
    status_connected: "Connected to KIMBARA core",
    home_title: "How can we help?",
    home_desc: "Select a category to start your communication.",
    cat_emergency: "Emergency", cat_emergency_desc: "Report an urgent situation.",
    cat_assistance: "Assistance", cat_assistance_desc: "Register a need for support.",
    cat_vulnerable: "Vulnerable people", cat_vulnerable_desc: "Report a protection need.",
    cat_community: "Community issues", cat_community_desc: "Report local issues.",
    btn_start: "Start",
    stat_total: "Communications", stat_resolved: "Resolved", stat_progress: "In progress", stat_urgent: "Urgent",
    nexa_available: "Available", nexa_open: "Open",
    nexa_home_desc: "NEXA can help fill in communications, guide you on locations and explain references. Use the floating button to chat.",
    nexa_disclaimer: "NEXA does not replace emergency, health or social assistance professionals.",
    tips_title: "Tips and Guidance",
    tip1: "In an emergency call 112 or use the urgent communication button.",
    tip2: "Share your location for a faster response.",
    tip3: "You can attach photos, videos, PDF or audio with privacy protection.",
    tip4: "Track your request status in the History section.",
    form_title: "New Communication", form_subtitle: "Fill in the steps below. You can navigate between steps.",
    step1: "Type", step2: "Risk", step3: "Location", step4: "Attachments", step5: "Privacy", step6: "Confirmation",
    step1_title: "1. Communication type", category_label: "Category", description_label: "Situation description",
    description_placeholder: "Describe the situation...",
    step2_title: "2. Risk classification", risk_q1: "Is there immediate danger to life?", risk_q2: "Are there injured or endangered people?",
    risk_no: "No", risk_yes: "Yes",
    risk_urgent_alert: "Urgent situation. Call 112 immediately. The suggested classification is indicative only and will be reviewed by an authorised person.",
    step3_title: "3. Location", use_gps: "Use GPS", pick_map: "Pick on map",
    province_label: "Province", municipality_label: "Municipality", reference_label: "Local reference",
    reference_placeholder: "E.g.: Neighbourhood, street, landmark...",
    step4_title: "4. Attachments", attachments_desc: "Photos, videos, PDF and audio. Limit: 25 MB per file.",
    upload_click: "Click to select files or drag here",
    step5_title: "5. Privacy and Data Protection",
    privacy_desc: "Review attachments before sending. You can hide sensitive information, pixelate faces and remove metadata.",
    pixel_faces: "Pixelate faces in images", remove_metadata: "Remove metadata (location, camera, etc.)",
    confirm_share: "I confirm I want to share these attachments.",
    step6_title: "6. Confirmation", ref_number: "Reference number:", ref_date: "Date and time:",
    ref_status: "Initial status:", status_received: "Communication received", ref_category: "Category:",
    ref_next: "Next expected step:", next_validation: "Under validation", ref_track: "How to track:", track_history: "History section",
    btn_next: "Next", btn_prev: "Previous", btn_submit: "Send Communication", btn_go_history: "Go to History", btn_new: "New Communication",
    timeline_title: "Tracking Timeline",
    tl_received: "Received", tl_validation: "Under validation", tl_forwarded: "Forwarded", tl_followup: "Under follow-up", tl_closed: "Closed",
    map_title: "Assistance Map", all_provinces: "All provinces", all_municipalities: "All municipalities",
    all_services: "All services", svc_health: "Health", svc_social: "Social Assistance", svc_shelter: "Shelter", svc_police: "Police",
    all_availability: "Availability", avail_available: "Available", avail_busy: "Busy",
    map_note: "Private beneficiary location is never publicly exposed.",
    reports_title: "Reports", reports_desc: "Simulated data. Charts will be reset when real data is available.",
    radar_1_title: "Distribution by Category", radar_2_title: "Average Response Time (days)",
    history_title: "Occurrence History", th_ref: "Reference", th_category: "Category", th_date: "Date", th_status: "Status",
    profile_title: "User Profile", remove_avatar: "Remove", gallery_title: "Avatar Gallery",
    upload_avatar: "Or upload a photo", profile_info: "Account Information",
    profile_name: "Name:", profile_email: "Email:",
    footer_privacy: "Privacy and Data Protection", footer_terms: "Terms of Use", footer_contact: "Contact Us",
    nexa_voice_toggle: "Voice", nexa_volume: "Volume", nexa_rate: "Rate",
    nexa_mode_text: "Text response", nexa_mode_audio: "Audio response",
    nexa_avatar_settings: "NEXA Avatar", nexa_gallery_title: "Choose NEXA's avatar", nexa_upload_avatar: "Or upload an avatar",
    chat_placeholder: "Write your message...",
    profile_menu_title: "Profile Menu", menu_edit_profile: "Edit Profile", menu_change_password: "Change Password",
    menu_avatar: "Avatar", menu_notifications: "Notifications", menu_logout: "Log Out",
    change_password_title: "Change Password", current_password: "Current password", new_password: "New password", confirm_password: "Confirm new password",
    btn_cancel: "Cancel", btn_save: "Save"
  },
  fr: {
    brand_sub: "Citoyen", role_citizen: "Citoyen",
    nav_home: "Accueil", nav_communicate: "Communiquer", nav_map: "Carte d'Assistance",
    nav_reports: "Rapports", nav_history: "Historique", nav_profile: "Profil",
    profile_menu: "Menu du Profil", search_placeholder: "Rechercher...",
    hero_sub: "Bienvenue à KIMBARA. Comment pouvons-nous aider ?",
    status_connected: "Connecté au noyau KIMBARA",
    home_title: "Comment pouvons-nous aider ?",
    home_desc: "Sélectionnez une catégorie pour commencer votre communication.",
    cat_emergency: "Urgence", cat_emergency_desc: "Signaler une situation urgente.",
    cat_assistance: "Assistance", cat_assistance_desc: "Enregistrer un besoin de soutien.",
    cat_vulnerable: "Personnes vulnérables", cat_vulnerable_desc: "Signaler un besoin de protection.",
    cat_community: "Problèmes communautaires", cat_community_desc: "Signaler des problèmes locaux.",
    btn_start: "Démarrer",
    stat_total: "Communications", stat_resolved: "Résolues", stat_progress: "En cours", stat_urgent: "Urgentes",
    nexa_available: "Disponible", nexa_open: "Ouvrir",
    nexa_home_desc: "NEXA peut aider à remplir les communications, guider sur les localisations et expliquer les références. Utilisez le bouton flottant pour discuter.",
    nexa_disclaimer: "NEXA ne remplace pas les professionnels d'urgence, de santé ou d'assistance sociale.",
    tips_title: "Conseils et Orientations",
    tip1: "En cas d'urgence, appelez le 112 ou utilisez le bouton de communication urgente.",
    tip2: "Partagez votre localisation pour une réponse plus rapide.",
    tip3: "Vous pouvez joindre des photos, vidéos, PDF ou audio avec protection de la vie privée.",
    tip4: "Suivez l'état de votre demande dans la section Historique.",
    form_title: "Nouvelle Communication", form_subtitle: "Remplissez les étapes ci-dessous. Vous pouvez naviguer entre les étapes.",
    step1: "Type", step2: "Risque", step3: "Localisation", step4: "Pièces jointes", step5: "Confidentialité", step6: "Confirmation",
    step1_title: "1. Type de communication", category_label: "Catégorie", description_label: "Description de la situation",
    description_placeholder: "Décrivez la situation...",
    step2_title: "2. Classification du risque", risk_q1: "Y a-t-il un danger immédiat pour la vie ?", risk_q2: "Y a-t-il des personnes blessées ou en danger ?",
    risk_no: "Non", risk_yes: "Oui",
    risk_urgent_alert: "Situation urgente. Appelez le 112 immédiatement. La classification suggérée est indicative et sera revue par une personne autorisée.",
    step3_title: "3. Localisation", use_gps: "Utiliser GPS", pick_map: "Sélectionner sur la carte",
    province_label: "Province", municipality_label: "Municipalité", reference_label: "Référence locale",
    reference_placeholder: "Ex. : Quartier, rue, point de repère...",
    step4_title: "4. Pièces jointes", attachments_desc: "Photos, vidéos, PDF et audio. Limite : 25 Mo par fichier.",
    upload_click: "Cliquez pour sélectionner des fichiers ou glissez ici",
    step5_title: "5. Confidentialité et Protection des Données",
    privacy_desc: "Révisez les pièces jointes avant l'envoi. Vous pouvez masquer des informations sensibles, pixéliser les visages et supprimer les métadonnées.",
    pixel_faces: "Pixéliser les visages sur les images", remove_metadata: "Supprimer les métadonnées (localisation, caméra, etc.)",
    confirm_share: "Je confirme vouloir partager ces pièces jointes.",
    step6_title: "6. Confirmation", ref_number: "Numéro de référence :", ref_date: "Date et heure :",
    ref_status: "Statut initial :", status_received: "Communication reçue", ref_category: "Catégorie :",
    ref_next: "Prochaine étape prévue :", next_validation: "En validation", ref_track: "Comment suivre :", track_history: "Section Historique",
    btn_next: "Suivant", btn_prev: "Précédent", btn_submit: "Envoyer la Communication", btn_go_history: "Aller à l'Historique", btn_new: "Nouvelle Communication",
    timeline_title: "Chronologie de Suivi",
    tl_received: "Reçue", tl_validation: "En validation", tl_forwarded: "Transmise", tl_followup: "En suivi", tl_closed: "Clôturée",
    map_title: "Carte d'Assistance", all_provinces: "Toutes les provinces", all_municipalities: "Toutes les municipalités",
    all_services: "Tous les services", svc_health: "Santé", svc_social: "Assistance Sociale", svc_shelter: "Hébergement", svc_police: "Police",
    all_availability: "Disponibilité", avail_available: "Disponible", avail_busy: "Occupé",
    map_note: "La localisation privée des bénéficiaires n'est jamais exposée publiquement.",
    reports_title: "Rapports", reports_desc: "Données simulées. Les graphiques seront réinitialisés lorsque des données réelles seront disponibles.",
    radar_1_title: "Répartition par Catégorie", radar_2_title: "Temps Moyen de Réponse (jours)",
    history_title: "Historique des Occurrences", th_ref: "Référence", th_category: "Catégorie", th_date: "Date", th_status: "Statut",
    profile_title: "Profil de l'Utilisateur", remove_avatar: "Supprimer", gallery_title: "Galerie d'Avatars",
    upload_avatar: "Ou téléchargez une photo", profile_info: "Informations du Compte",
    profile_name: "Nom :", profile_email: "Email :",
    footer_privacy: "Confidentialité et Protection des Données", footer_terms: "Conditions d'Utilisation", footer_contact: "Contactez-nous",
    nexa_voice_toggle: "Voix", nexa_volume: "Volume", nexa_rate: "Vitesse",
    nexa_mode_text: "Réponse en texte", nexa_mode_audio: "Réponse en audio",
    nexa_avatar_settings: "Avatar NEXA", nexa_gallery_title: "Choisissez l'avatar de NEXA", nexa_upload_avatar: "Ou téléchargez un avatar",
    chat_placeholder: "Écrivez votre message...",
    profile_menu_title: "Menu du Profil", menu_edit_profile: "Modifier le Profil", menu_change_password: "Changer le Mot de Passe",
    menu_avatar: "Avatar", menu_notifications: "Notifications", menu_logout: "Se Déconnecter",
    change_password_title: "Changer le Mot de Passe", current_password: "Mot de passe actuel", new_password: "Nouveau mot de passe", confirm_password: "Confirmer le nouveau mot de passe",
    btn_cancel: "Annuler", btn_save: "Enregistrer"
  },
  es: {
    brand_sub: "Ciudadano", role_citizen: "Ciudadano",
    nav_home: "Inicio", nav_communicate: "Comunicar", nav_map: "Mapa de Asistencia",
    nav_reports: "Informes", nav_history: "Historial", nav_profile: "Perfil",
    profile_menu: "Menú del Perfil", search_placeholder: "Buscar...",
    hero_sub: "Bienvenido a KIMBARA. ¿Cómo podemos ayudar?",
    status_connected: "Conectado al núcleo KIMBARA",
    home_title: "¿Cómo podemos ayudar?",
    home_desc: "Seleccione una categoría para iniciar su comunicación.",
    cat_emergency: "Emergencia", cat_emergency_desc: "Comunicar una situación urgente.",
    cat_assistance: "Asistencia", cat_assistance_desc: "Registrar una necesidad de apoyo.",
    cat_vulnerable: "Personas vulnerables", cat_vulnerable_desc: "Comunicar una necesidad de protección.",
    cat_community: "Problemas comunitarios", cat_community_desc: "Registrar problemas locales.",
    btn_start: "Iniciar",
    stat_total: "Comunicaciones", stat_resolved: "Resueltas", stat_progress: "En curso", stat_urgent: "Urgentes",
    nexa_available: "Disponible", nexa_open: "Abrir",
    nexa_home_desc: "NEXA puede ayudar a completar comunicaciones, orientar sobre ubicaciones y explicar referencias. Use el botón flotante para conversar.",
    nexa_disclaimer: "NEXA no sustituye a profesionales de emergencia, salud o asistencia social.",
    tips_title: "Consejos y Orientaciones",
    tip1: "En caso de emergencia llame al 112 o use el botón de comunicación urgente.",
    tip2: "Comparta su ubicación para una respuesta más rápida.",
    tip3: "Puede adjuntar fotos, videos, PDF o audio con protección de privacidad.",
    tip4: "Siga el estado de su solicitud en la sección Historial.",
    form_title: "Nueva Comunicación", form_subtitle: "Complete los pasos a continuación. Puede navegar entre etapas.",
    step1: "Tipo", step2: "Riesgo", step3: "Ubicación", step4: "Adjuntos", step5: "Privacidad", step6: "Confirmación",
    step1_title: "1. Tipo de comunicación", category_label: "Categoría", description_label: "Descripción de la situación",
    description_placeholder: "Describa la situación...",
    step2_title: "2. Clasificación de riesgo", risk_q1: "¿Existe peligro inmediato para la vida?", risk_q2: "¿Hay personas heridas o en peligro?",
    risk_no: "No", risk_yes: "Sí",
    risk_urgent_alert: "Situación urgente. Llame al 112 inmediatamente. La clasificación sugerida es solo indicativa y será revisada por una persona autorizada.",
    step3_title: "3. Ubicación", use_gps: "Usar GPS", pick_map: "Seleccionar en el mapa",
    province_label: "Provincia", municipality_label: "Municipio", reference_label: "Referencia local",
    reference_placeholder: "Ej.: Barrio, calle, punto de referencia...",
    step4_title: "4. Adjuntos", attachments_desc: "Fotos, videos, PDF y audio. Límite: 25 MB por archivo.",
    upload_click: "Haga clic para seleccionar archivos o arrastre aquí",
    step5_title: "5. Privacidad y Protección de Datos",
    privacy_desc: "Revise los adjuntos antes del envío. Puede ocultar información sensible, pixelar rostros y eliminar metadatos.",
    pixel_faces: "Pixelar rostros en las imágenes", remove_metadata: "Eliminar metadatos (ubicación, cámara, etc.)",
    confirm_share: "Confirmo que deseo compartir estos adjuntos.",
    step6_title: "6. Confirmación", ref_number: "Número de referencia:", ref_date: "Fecha y hora:",
    ref_status: "Estado inicial:", status_received: "Comunicación recibida", ref_category: "Categoría:",
    ref_next: "Próxima etapa prevista:", next_validation: "En validación", ref_track: "Cómo hacer seguimiento:", track_history: "Sección Historial",
    btn_next: "Siguiente", btn_prev: "Anterior", btn_submit: "Enviar Comunicación", btn_go_history: "Ir al Historial", btn_new: "Nueva Comunicación",
    timeline_title: "Línea de Seguimiento",
    tl_received: "Recibida", tl_validation: "En validación", tl_forwarded: "Encaminada", tl_followup: "En seguimiento", tl_closed: "Cerrada",
    map_title: "Mapa de Asistencia", all_provinces: "Todas las provincias", all_municipalities: "Todos los municipios",
    all_services: "Todos los servicios", svc_health: "Salud", svc_social: "Asistencia Social", svc_shelter: "Albergue", svc_police: "Policía",
    all_availability: "Disponibilidad", avail_available: "Disponible", avail_busy: "Ocupado",
    map_note: "La ubicación privada de los beneficiarios nunca se expone públicamente.",
    reports_title: "Informes", reports_desc: "Datos simulados. Los gráficos se reiniciarán cuando haya datos reales disponibles.",
    radar_1_title: "Distribución por Categoría", radar_2_title: "Tiempo Medio de Respuesta (días)",
    history_title: "Historial de Ocurrencias", th_ref: "Referencia", th_category: "Categoría", th_date: "Fecha", th_status: "Estado",
    profile_title: "Perfil del Usuario", remove_avatar: "Eliminar", gallery_title: "Galería de Avatares",
    upload_avatar: "O suba una fotografía", profile_info: "Información de la Cuenta",
    profile_name: "Nombre:", profile_email: "Correo:",
    footer_privacy: "Privacidad y Protección de Datos", footer_terms: "Términos de Uso", footer_contact: "Contáctenos",
    nexa_voice_toggle: "Voz", nexa_volume: "Volumen", nexa_rate: "Velocidad",
    nexa_mode_text: "Respuesta en texto", nexa_mode_audio: "Respuesta en audio",
    nexa_avatar_settings: "Avatar NEXA", nexa_gallery_title: "Elija el avatar de NEXA", nexa_upload_avatar: "O suba un avatar",
    chat_placeholder: "Escriba su mensaje...",
    profile_menu_title: "Menú del Perfil", menu_edit_profile: "Editar Perfil", menu_change_password: "Cambiar Contraseña",
    menu_avatar: "Avatar", menu_notifications: "Notificaciones", menu_logout: "Cerrar Sesión",
    change_password_title: "Cambiar Contraseña", current_password: "Contraseña actual", new_password: "Nueva contraseña", confirm_password: "Confirmar nueva contraseña",
    btn_cancel: "Cancelar", btn_save: "Guardar"
  },
  kmb: {
    brand_sub: "Mukwa", role_citizen: "Mukwa",
    nav_home: "Kuteka", nav_communicate: "Kusoneka", nav_map: "Mapa wa Kukwatela",
    nav_reports: "Misolo", nav_history: "Mukanda", nav_profile: "Mutu",
    profile_menu: "Menu wa Mutu", search_placeholder: "Kusaka...",
    hero_sub: "Kikale kyambote ku KIMBARA. Twatukwatela ngó?",
    status_connected: "Wakwatele ku KIMBARA",
    home_title: "Twatukwatela ngó?",
    home_desc: "Sola kitangwa kala kusoneka.",
    cat_emergency: "Kixilu", cat_emergency_desc: "Kusoneka kixilu.",
    cat_assistance: "Kukwatela", cat_assistance_desc: "Kusoneka kukwatela.",
    cat_vulnerable: "Anthu a kukwatela", cat_vulnerable_desc: "Kusoneka kukwatela.",
    cat_community: "Makanu a kibalã", cat_community_desc: "Kusoneka makanu a kibalã.",
    btn_start: "Kutanga",
    stat_total: "Misoneko", stat_resolved: "Yamana", stat_progress: "Yilenda", stat_urgent: "Yixilu",
    nexa_available: "Wakwatele", nexa_open: "Kukibula",
    nexa_home_desc: "NEXA wakukwatela kusoneka, kulanga mujimbu ni kulonga misoneko. Toma butawu kukibula.",
    nexa_disclaimer: "NEXA kakele kukwatela kixilu, ukulukutu ni kukwatela anthu.",
    tips_title: "Mijimbu ni Milonga",
    tip1: "Kixilu kitona 112 to toma butawu wa kixilu.",
    tip2: "Toma mujimbu wé kubhita kixilu.",
    tip3: "Wakukwatela kusoneka mikanda, video, PDF to audio.",
    tip4: "Tala mukanda wa misoneko mu Mukanda.",
    form_title: "Kusoneka Kukwambote", form_subtitle: "Wanza mabuku. Wakukwatela kubhita.",
    step1: "Kitangwa", step2: "Kixilu", step3: "Mujimbu", step4: "Mikanda", step5: "Kukwatela", step6: "Kukibula",
    step1_title: "1. Kitangwa kya kusoneka", category_label: "Kitangwa", description_label: "Kulonga kwa kixilu",
    description_placeholder: "Longa kixilu...",
    step2_title: "2. Kukwatela kwa kixilu", risk_q1: "Kixilu kya kufwa?", risk_q2: "Anthu a kukwatela?",
    risk_no: "Kana", risk_yes: "Ewa",
    risk_urgent_alert: "Kixilu. Tona 112. Kukwatela kwa kubhita ni kwa kulonga.",
    step3_title: "3. Mujimbu", use_gps: "Toma GPS", pick_map: "Sola mu mapa",
    province_label: "Província", municipality_label: "Município", reference_label: "Mujimbu",
    reference_placeholder: "Ex.: Bairro, rua...",
    step4_title: "4. Mikanda", attachments_desc: "Mikanda, video, PDF ni audio. 25 MB kwa mukanda.",
    upload_click: "Toma mikanda to twala kwá",
    step5_title: "5. Kukwatela ni Kukwambote",
    privacy_desc: "Tala mikanda kala kutumisa. Wakukwatela kusokela mijimbu, kupixela ni kubhula metadados.",
    pixel_faces: "Kupixela anthu mu mikanda", remove_metadata: "Kubhula metadados",
    confirm_share: "Nakukwatela kutuma mikanda.",
    step6_title: "6. Kukibula", ref_number: "Número de referência:", ref_date: "Data ni hora:",
    ref_status: "Kukwambote:", status_received: "Kisoneko kyatambula", ref_category: "Kitangwa:",
    ref_next: "Kukwambote kulonda:", next_validation: "Kulonga", ref_track: "Kutala:", track_history: "Mukanda",
    btn_next: "Kulonda", btn_prev: "Kubhita", btn_submit: "Tuma", btn_go_history: "Ku Mukanda", btn_new: "Kusoneka Kukwambote",
    timeline_title: "Mukanda wa Kutala",
    tl_received: "Kya tambula", tl_validation: "Kulonga", tl_forwarded: "Kya tuma", tl_followup: "Kutala", tl_closed: "Kya mana",
    map_title: "Mapa wa Kukwatela", all_provinces: "Províncias koso", all_municipalities: "Municípios koso",
    all_services: "Mukanda koso", svc_health: "Ukulukutu", svc_social: "Kukwatela", svc_shelter: "Kubhata", svc_police: "Polícia",
    all_availability: "Kukwatela", avail_available: "Kukwatela", avail_busy: "Kukwatela",
    map_note: "Mujimbu wa anthu kawulangalala.",
    reports_title: "Misolo", reports_desc: "Dados simulados. Misolo ilenda kubhita ni dados reais.",
    radar_1_title: "Kitangwa", radar_2_title: "Kukwatela (mazuwa)",
    history_title: "Mukanda wa Misoneko", th_ref: "Referência", th_category: "Kitangwa", th_date: "Data", th_status: "Kukwambote",
    profile_title: "Mutu", remove_avatar: "Bhula", gallery_title: "Mikanda ya Mutu",
    upload_avatar: "Toma kanda", profile_info: "Mujimbu wa Mutu",
    profile_name: "Jina:", profile_email: "Email:",
    footer_privacy: "Kukwatela ni Dados", footer_terms: "Mibukwa", footer_contact: "Tusoneke",
    nexa_voice_toggle: "Ijwi", nexa_volume: "Ijwi", nexa_rate: "Kubhita",
    nexa_mode_text: "Kanda", nexa_mode_audio: "Ijwi",
    nexa_avatar_settings: "Avatar NEXA", nexa_gallery_title: "Sola avatar ya NEXA", nexa_upload_avatar: "Toma avatar",
    chat_placeholder: "Soneka mujimbu...",
    profile_menu_title: "Menu wa Mutu", menu_edit_profile: "Longa Mutu", menu_change_password: "Bhula Senha",
    menu_avatar: "Avatar", menu_notifications: "Mijimbu", menu_logout: "Bhula",
    change_password_title: "Bhula Senha", current_password: "Senha ya lelu", new_password: "Senha kukwambote", confirm_password: "Kukwatela senha",
    btn_cancel: "Kana", btn_save: "Toma"
  },
  umb: {
    brand_sub: "Onjila", role_citizen: "Onjila",
    nav_home: "Olupale", nav_communicate: "Okulemba", nav_map: "Omukanda w'Okukwata",
    nav_reports: "Ombiali", nav_history: "Ombiali", nav_profile: "Ukulu",
    profile_menu: "Ombiali y'Ukulu", search_placeholder: "Okukanda...",
    hero_sub: "Ondaka ku KIMBARA. Tulinga ngó?",
    status_connected: "Wa kwata ku KIMBARA",
    home_title: "Tulinga ngó?",
    home_desc: "Tundisa esakulo kala okulemba.",
    cat_emergency: "Enyongola", cat_emergency_desc: "Okulemba enyongola.",
    cat_assistance: "Okukwata", cat_assistance_desc: "Okulemba okukwata.",
    cat_vulnerable: "Anu okukwata", cat_vulnerable_desc: "Okulemba okukwata.",
    cat_community: "Ombiali y'ovilã", cat_community_desc: "Okulemba ombiali y'ovilã.",
    btn_start: "Okutanga",
    stat_total: "Emilembo", stat_resolved: "Ya mana", stat_progress: "Yilenda", stat_urgent: "Enyongola",
    nexa_available: "Wa kwata", nexa_open: "Okukibula",
    nexa_home_desc: "NEXA u kukwata okulemba, okulanga omukanda ni okulonga emilembo. Toma epandu okukibula.",
    nexa_disclaimer: "NEXA ka kwata enyongola, ukulukutu ni okukwata anu.",
    tips_title: "Ombiali ni Elongiso",
    tip1: "Enyongola tona 112 to toma epandu lyenyongola.",
    tip2: "Toma omukanda wé kuhita enyongola.",
    tip3: "Wa kukwata okulemba mikanda, video, PDF to audio.",
    tip4: "Tala ombiali wemilembo mu Ombiali.",
    form_title: "Okulemba Okwambote", form_subtitle: "Wanza emilembo. Wa kukwata kuhita.",
    step1: "Esakulo", step2: "Enyongola", step3: "Omukanda", step4: "Mikanda", step5: "Okukwata", step6: "Okukibula",
    step1_title: "1. Esakulo lyokulemba", category_label: "Esakulo", description_label: "Okulonga enyongola",
    description_placeholder: "Longa enyongola...",
    step2_title: "2. Okukwata enyongola", risk_q1: "Enyongola yokufwa?", risk_q2: "Anu okukwata?",
    risk_no: "Kana", risk_yes: "Ewa",
    risk_urgent_alert: "Enyongola. Tona 112. Okukwata kwa kuhita ni okulonga.",
    step3_title: "3. Omukanda", use_gps: "Toma GPS", pick_map: "Tundisa mu mapa",
    province_label: "Província", municipality_label: "Município", reference_label: "Omukanda",
    reference_placeholder: "Ex.: Bairro, rua...",
    step4_title: "4. Mikanda", attachments_desc: "Mikanda, video, PDF ni audio. 25 MB kwa mukanda.",
    upload_click: "Toma mikanda to twala kwá",
    step5_title: "5. Okukwata ni Okwambote",
    privacy_desc: "Tala mikanda kala okutumisa. Wa kukwata okusokela emilembo, kupixela ni okubhula metadados.",
    pixel_faces: "Kupixela anu mu mikanda", remove_metadata: "Okubhula metadados",
    confirm_share: "Nakukwata okutuma mikanda.",
    step6_title: "6. Okukibula", ref_number: "Número de referência:", ref_date: "Data ni hora:",
    ref_status: "Okwambote:", status_received: "Elembo lyatambula", ref_category: "Esakulo:",
    ref_next: "Okwambote kulonda:", next_validation: "Okulonga", ref_track: "Okutala:", track_history: "Ombiali",
    btn_next: "Kulonda", btn_prev: "Kuhita", btn_submit: "Tuma", btn_go_history: "Ku Ombiali", btn_new: "Okulemba Okwambote",
    timeline_title: "Ombiali y'Okutala",
    tl_received: "Kya tambula", tl_validation: "Okulonga", tl_forwarded: "Kya tuma", tl_followup: "Okutala", tl_closed: "Kya mana",
    map_title: "Omukanda w'Okukwata", all_provinces: "Províncias koso", all_municipalities: "Municípios koso",
    all_services: "Mikanda koso", svc_health: "Ukulukutu", svc_social: "Okukwata", svc_shelter: "Okubhata", svc_police: "Polícia",
    all_availability: "Okukwata", avail_available: "Okukwata", avail_busy: "Okukwata",
    map_note: "Omukanda w'anu ka ulangalala.",
    reports_title: "Ombiali", reports_desc: "Dados simulados. Ombiali ilenda kuhita ni dados reais.",
    radar_1_title: "Esakulo", radar_2_title: "Okukwata (olumbu)",
    history_title: "Ombiali y'Emilembo", th_ref: "Referência", th_category: "Esakulo", th_date: "Data", th_status: "Okwambote",
    profile_title: "Ukulu", remove_avatar: "Bhula", gallery_title: "Mikanda y'Ukulu",
    upload_avatar: "Toma kanda", profile_info: "Ombiali y'Ukulu",
    profile_name: "Onduko:", profile_email: "Email:",
    footer_privacy: "Okukwata ni Dados", footer_terms: "Emibukwa", footer_contact: "Tulembe",
    nexa_voice_toggle: "Onjwi", nexa_volume: "Onjwi", nexa_rate: "Okuhita",
    nexa_mode_text: "Mukanda", nexa_mode_audio: "Onjwi",
    nexa_avatar_settings: "Avatar NEXA", nexa_gallery_title: "Tundisa avatar ya NEXA", nexa_upload_avatar: "Toma avatar",
    chat_placeholder: "Lemba omukanda...",
    profile_menu_title: "Ombiali y'Ukulu", menu_edit_profile: "Longa Ukulu", menu_change_password: "Bhula Senha",
    menu_avatar: "Avatar", menu_notifications: "Emilembo", menu_logout: "Bhula",
    change_password_title: "Bhula Senha", current_password: "Senha ya lelu", new_password: "Senha yokwambote", confirm_password: "Kukwata senha",
    btn_cancel: "Kana", btn_save: "Toma"
  },
  tch: {
    brand_sub: "Muntu", role_citizen: "Muntu",
    nav_home: "Kutala", nav_communicate: "Kusoneka", nav_map: "Mapa wa Kukwatela",
    nav_reports: "Misolo", nav_history: "Mukanda", nav_profile: "Muntu",
    profile_menu: "Menu wa Muntu", search_placeholder: "Kusaka...",
    hero_sub: "Mwane ku KIMBARA. Twatukwatela ngó?",
    status_connected: "Wakwatele ku KIMBARA",
    home_title: "Twatukwatela ngó?",
    home_desc: "Sola kitangwa kala kusoneka.",
    cat_emergency: "Kixilu", cat_emergency_desc: "Kusoneka kixilu.",
    cat_assistance: "Kukwatela", cat_assistance_desc: "Kusoneka kukwatela.",
    cat_vulnerable: "Anthu a kukwatela", cat_vulnerable_desc: "Kusoneka kukwatela.",
    cat_community: "Makanu a kibalã", cat_community_desc: "Kusoneka makanu a kibalã.",
    btn_start: "Kutanga",
    stat_total: "Misoneko", stat_resolved: "Yamana", stat_progress: "Yilenda", stat_urgent: "Yixilu",
    nexa_available: "Wakwatele", nexa_open: "Kukibula",
    nexa_home_desc: "NEXA wakukwatela kusoneka, kulanga mujimbu ni kulonga misoneko. Toma butawu kukibula.",
    nexa_disclaimer: "NEXA kakele kukwatela kixilu, ukulukutu ni kukwatela anthu.",
    tips_title: "Mijimbu ni Milonga",
    tip1: "Kixilu kitona 112 to toma butawu wa kixilu.",
    tip2: "Toma mujimbu wé kubhita kixilu.",
    tip3: "Wakukwatela kusoneka mikanda, video, PDF to audio.",
    tip4: "Tala mukanda wa misoneko mu Mukanda.",
    form_title: "Kusoneka Kukwambote", form_subtitle: "Wanza mabuku. Wakukwatela kubhita.",
    step1: "Kitangwa", step2: "Kixilu", step3: "Mujimbu", step4: "Mikanda", step5: "Kukwatela", step6: "Kukibula",
    step1_title: "1. Kitangwa kya kusoneka", category_label: "Kitangwa", description_label: "Kulonga kwa kixilu",
    description_placeholder: "Longa kixilu...",
    step2_title: "2. Kukwatela kwa kixilu", risk_q1: "Kixilu kya kufwa?", risk_q2: "Anthu a kukwatela?",
    risk_no: "Kana", risk_yes: "Ewa",
    risk_urgent_alert: "Kixilu. Tona 112. Kukwatela kwa kubhita ni kwa kulonga.",
    step3_title: "3. Mujimbu", use_gps: "Toma GPS", pick_map: "Sola mu mapa",
    province_label: "Província", municipality_label: "Município", reference_label: "Mujimbu",
    reference_placeholder: "Ex.: Bairro, rua...",
    step4_title: "4. Mikanda", attachments_desc: "Mikanda, video, PDF ni audio. 25 MB kwa mukanda.",
    upload_click: "Toma mikanda to twala kwá",
    step5_title: "5. Kukwatela ni Kukwambote",
    privacy_desc: "Tala mikanda kala kutumisa. Wakukwatela kusokela mijimbu, kupixela ni kubhula metadados.",
    pixel_faces: "Kupixela anthu mu mikanda", remove_metadata: "Kubhula metadados",
    confirm_share: "Nakukwatela kutuma mikanda.",
    step6_title: "6. Kukibula", ref_number: "Número de referência:", ref_date: "Data ni hora:",
    ref_status: "Kukwambote:", status_received: "Kisoneko kyatambula", ref_category: "Kitangwa:",
    ref_next: "Kukwambote kulonda:", next_validation: "Kulonga", ref_track: "Kutala:", track_history: "Mukanda",
    btn_next: "Kulonda", btn_prev: "Kubhita", btn_submit: "Tuma", btn_go_history: "Ku Mukanda", btn_new: "Kusoneka Kukwambote",
    timeline_title: "Mukanda wa Kutala",
    tl_received: "Kya tambula", tl_validation: "Kulonga", tl_forwarded: "Kya tuma", tl_followup: "Kutala", tl_closed: "Kya mana",
    map_title: "Mapa wa Kukwatela", all_provinces: "Províncias koso", all_municipalities: "Municípios koso",
    all_services: "Mukanda koso", svc_health: "Ukulukutu", svc_social: "Kukwatela", svc_shelter: "Kubhata", svc_police: "Polícia",
    all_availability: "Kukwatela", avail_available: "Kukwatela", avail_busy: "Kukwatela",
    map_note: "Mujimbu wa anthu kawulangalala.",
    reports_title: "Misolo", reports_desc: "Dados simulados. Misolo ilenda kubhita ni dados reais.",
    radar_1_title: "Kitangwa", radar_2_title: "Kukwatela (mazuwa)",
    history_title: "Mukanda wa Misoneko", th_ref: "Referência", th_category: "Kitangwa", th_date: "Data", th_status: "Kukwambote",
    profile_title: "Muntu", remove_avatar: "Bhula", gallery_title: "Mikanda ya Muntu",
    upload_avatar: "Toma kanda", profile_info: "Mujimbu wa Muntu",
    profile_name: "Jina:", profile_email: "Email:",
    footer_privacy: "Kukwatela ni Dados", footer_terms: "Mibukwa", footer_contact: "Tusoneke",
    nexa_voice_toggle: "Ijwi", nexa_volume: "Ijwi", nexa_rate: "Kubhita",
    nexa_mode_text: "Kanda", nexa_mode_audio: "Ijwi",
    nexa_avatar_settings: "Avatar NEXA", nexa_gallery_title: "Sola avatar ya NEXA", nexa_upload_avatar: "Toma avatar",
    chat_placeholder: "Soneka mujimbu...",
    profile_menu_title: "Menu wa Muntu", menu_edit_profile: "Longa Muntu", menu_change_password: "Bhula Senha",
    menu_avatar: "Avatar", menu_notifications: "Mijimbu", menu_logout: "Bhula",
    change_password_title: "Bhula Senha", current_password: "Senha ya lelu", new_password: "Senha kukwambote", confirm_password: "Kukwatela senha",
    btn_cancel: "Kana", btn_save: "Toma"
  }
};

/* ================== ESTADO ================== */
let currentLang = 'pt';
let currentTheme = 'light';
let currentStep = 1;
let attachments = [];
let nexaVoiceEnabled = true;
let nexaResponseMode = 'text';
let nexaVolume = 0.8;
let nexaRate = 1;
let nexaAvatarURL = 'https://ui-avatars.com/api/?name=NEXA&background=0d6efd&color=fff';
let userAvatarURL = 'https://ui-avatars.com/api/?name=Utilizador&background=3b82f6&color=fff';
let userName = 'Utilizador';
let map = null;
let mapMarkers = [];
let radarChart1Instance = null;
let radarChart2Instance = null;
let mapPickerMode = false;
let mapPickerInstance = null;

/* ================== INICIALIZAÇÃO ================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLang();
  initGreeting();
  initClock();
  initSidebar();
  initTopbar();
  initTabs();
  initForm();
  initMap();
  initReports();
  initNexa();
  initProfile();
  initFooter();
  initNotifications();
});

/* ================== TEMA ================== */
function initTheme() {
  const saved = localStorage.getItem('kimbara_theme') || 'light';
  currentTheme = saved;
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon();
  document.getElementById('themeToggle').addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('kimbara_theme', currentTheme);
    updateThemeIcon();
  });
}
function updateThemeIcon() {
  const icon = document.querySelector('#themeToggle i');
  icon.className = currentTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

/* ================== IDIOMA ================== */
function initLang() {
  const saved = localStorage.getItem('kimbara_lang') || 'pt';
  currentLang = saved;
  const sel = document.getElementById('langSelect');
  sel.value = saved;
  applyTranslations();
  sel.addEventListener('change', () => {
    currentLang = sel.value;
    localStorage.setItem('kimbara_lang', currentLang);
    applyTranslations();
  });
}
function applyTranslations() {
  const dict = I18N[currentLang] || I18N.pt;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });
  // Atualizar saudação e relógio
  updateGreeting();
  updateClock();
  // Atualizar opções do mapa
  populateProvinceSelects();
}

/* ================== SAUDAÇÃO ================== */
function initGreeting() {
  userName = localStorage.getItem('kimbara_username') || 'Utilizador';
  updateGreeting();
  setInterval(updateGreeting, 60000);
}
function updateGreeting() {
  const now = new Date();
  const h = now.getHours();
  let prefix;
  const dict = I18N[currentLang] || I18N.pt;
  if (h >= 0 && h < 6) prefix = currentLang === 'pt' ? 'Boa madrugada' : currentLang === 'en' ? 'Good early morning' : currentLang === 'fr' ? 'Bonne nuit' : currentLang === 'es' ? 'Buenas madrugadas' : dict.hero_sub;
  else if (h >= 6 && h < 12) prefix = currentLang === 'pt' ? 'Bom dia' : currentLang === 'en' ? 'Good morning' : currentLang === 'fr' ? 'Bonjour' : currentLang === 'es' ? 'Buenos días' : dict.hero_sub;
  else if (h >= 12 && h < 18) prefix = currentLang === 'pt' ? 'Boa tarde' : currentLang === 'en' ? 'Good afternoon' : currentLang === 'fr' ? 'Bon après-midi' : currentLang === 'es' ? 'Buenas tardes' : dict.hero_sub;
  else prefix = currentLang === 'pt' ? 'Boa noite' : currentLang === 'en' ? 'Good evening' : currentLang === 'fr' ? 'Bonsoir' : currentLang === 'es' ? 'Buenas noches' : dict.hero_sub;
  const title = document.getElementById('greetingTitle');
  if (currentLang === 'pt') title.textContent = `${prefix}, ${userName}.`;
  else if (currentLang === 'en') title.textContent = `${prefix}, ${userName}.`;
  else title.textContent = `${prefix}, ${userName}.`;
  document.getElementById('sidebarUserName').textContent = userName;
  document.getElementById('profileNameDisplay').textContent = userName;
  document.getElementById('profileEmail').textContent = userName.toLowerCase().replace(/\s/g, '.') + '@kimbara.ao';
}
function initClock() {
  updateClock();
  setInterval(updateClock, 1000);
}
function updateClock() {
  const el = document.getElementById('localTime');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString(currentLang === 'en' ? 'en-US' : 'pt-PT');
}

/* ================== SIDEBAR ================== */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('sidebarToggleBtn');
  const hamburger = document.getElementById('hamburgerBtn');
  const overlay = document.getElementById('sidebarOverlay');
  const main = document.getElementById('mainContent');

  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    const collapsed = sidebar.classList.contains('collapsed');
    main.classList.toggle('expanded', collapsed);
    toggleBtn.innerHTML = collapsed ? '<i class="fa-solid fa-angles-right"></i>' : '<i class="fa-solid fa-angles-left"></i>';
  });

  hamburger.addEventListener('click', () => {
    sidebar.classList.add('mobile-open');
    overlay.classList.add('visible');
  });
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('visible');
  });
}

/* ================== TOPBAR ================== */
function initTopbar() {
  // Avatar do topo abre modal de perfil
  document.getElementById('topUserAvatar').addEventListener('click', () => {
    new bootstrap.Modal(document.getElementById('profileModal')).show();
  });
  // Notificações
  document.getElementById('notifBtn').addEventListener('click', () => {
    const badge = document.getElementById('notifBadge');
    badge.textContent = '0';
    badge.style.display = 'none';
    alert(currentLang === 'pt' ? 'Notificações marcadas como lidas.' : currentLang === 'en' ? 'Notifications marked as read.' : 'Notifications marquées comme lues.');
  });
}

/* ================== TABS ================== */
function initTabs() {
  document.querySelectorAll('#sidebarNav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const tab = link.getAttribute('data-tab');
      switchTab(tab);
      // fechar mobile
      document.getElementById('sidebar').classList.remove('mobile-open');
      document.getElementById('sidebarOverlay').classList.remove('visible');
    });
  });
}
function switchTab(tab) {
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('tab-' + tab);
  if (target) target.classList.add('active');
  document.querySelectorAll('#sidebarNav .nav-link').forEach(l => l.classList.toggle('active', l.getAttribute('data-tab') === tab));
  if (tab === 'map') {
    setTimeout(() => { if (map) map.invalidateSize(); }, 200);
  }
  if (tab === 'reports') {
    setTimeout(() => { if (radarChart1Instance) radarChart1Instance.resize(); if (radarChart2Instance) radarChart2Instance.resize(); }, 200);
  }
}

/* ================== FORMULÁRIO ================== */
function initForm() {
  document.querySelectorAll('.next-step').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = parseInt(btn.getAttribute('data-next'));
      goToStep(next);
    });
  });
  document.querySelectorAll('.prev-step').forEach(btn => {
    btn.addEventListener('click', () => {
      const prev = parseInt(btn.getAttribute('data-prev'));
      goToStep(prev);
    });
  });
  // Risk alert
  document.getElementById('riskQ1').addEventListener('change', checkRisk);
  document.getElementById('riskQ2').addEventListener('change', checkRisk);
  // GPS
  document.getElementById('useGpsBtn').addEventListener('click', useGPS);
  document.getElementById('pickOnMapBtn').addEventListener('click', pickOnMap);
  // Upload
  initUpload();
  // Submit
  document.getElementById('submitCommunicationBtn').addEventListener('click', submitCommunication);
  // Popular províncias
  populateProvinceSelects();
}
function goToStep(step) {
  currentStep = step;
  document.querySelectorAll('.form-step').forEach(el => {
    el.classList.toggle('hidden', parseInt(el.getAttribute('data-step')) !== step);
  });
  // atualizar indicador
  document.querySelectorAll('#formStepsIndicator .badge').forEach((b, i) => {
    b.className = 'badge ' + (i + 1 === step ? 'bg-primary' : (i + 1 < step ? 'bg-success' : 'bg-secondary'));
  });
}
function checkRisk() {
  const q1 = document.getElementById('riskQ1').value;
  const q2 = document.getElementById('riskQ2').value;
  document.getElementById('riskAlert').style.display = (q1 === 'yes' || q2 === 'yes') ? 'block' : 'none';
}
function populateProvinceSelects() {
  const provSelects = ['provinceSelect', 'mapProvinceFilter'];
  provSelects.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const current = sel.value;
    sel.innerHTML = '';
    const first = document.createElement('option');
    first.value = '';
    first.textContent = id === 'provinceSelect' ? '—' : (I18N[currentLang].all_provinces || 'Todas');
    sel.appendChild(first);
    Object.keys(ANGOLA).forEach(p => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p;
      sel.appendChild(opt);
    });
    sel.value = current;
  });
  // municípios
  const prov = document.getElementById('provinceSelect');
  const mun = document.getElementById('municipalitySelect');
  if (prov && mun) {
    prov.addEventListener('change', () => {
      mun.innerHTML = '<option value="">—</option>';
      if (ANGOLA[prov.value]) {
        ANGOLA[prov.value].forEach(m => {
          const o = document.createElement('option');
          o.value = m; o.textContent = m; mun.appendChild(o);
        });
      }
    });
  }
  const mapProv = document.getElementById('mapProvinceFilter');
  const mapMun = document.getElementById('mapMunicipalityFilter');
  if (mapProv && mapMun) {
    mapProv.addEventListener('change', () => {
      mapMun.innerHTML = '';
      const first = document.createElement('option');
      first.value = ''; first.textContent = I18N[currentLang].all_municipalities || 'Todos';
      mapMun.appendChild(first);
      if (ANGOLA[mapProv.value]) {
        ANGOLA[mapProv.value].forEach(m => {
          const o = document.createElement('option'); o.value = m; o.textContent = m; mapMun.appendChild(o);
        });
      }
      renderMapMarkers();
    });
  }
}

/* ================== GPS ================== */
function useGPS() {
  const status = document.getElementById('locationStatus');
  if (!navigator.geolocation) {
    status.textContent = 'GPS não disponível.';
    return;
  }
  status.textContent = currentLang === 'pt' ? 'A obter localização...' : 'Getting location...';
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      status.textContent = `${currentLang === 'pt' ? 'Localização obtida' : 'Location obtained'}: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      // Encontrar província/município aproximados (simulado)
      document.getElementById('localReference').value = `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    },
    err => {
      status.textContent = (currentLang === 'pt' ? 'Erro ao obter GPS: ' : 'GPS error: ') + err.message;
    }
  );
}
function pickOnMap() {
  // Abre o mapa na tab map e permite selecionar
  switchTab('map');
  mapPickerMode = true;
  if (map) {
    map.once('click', e => {
      const { lat, lng } = e.latlng;
      document.getElementById('localReference').value = `Mapa: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
      // Marcador temporário
      const marker = L.marker([lat, lng]).addTo(map).bindPopup('Local selecionado').openPopup();
      setTimeout(() => map.removeLayer(marker), 4000);
      mapPickerMode = false;
    });
  }
}

/* ================== UPLOAD ================== */
function initUpload() {
  const area = document.getElementById('uploadArea');
  const input = document.getElementById('fileInput');
  area.addEventListener('click', () => input.click());
  area.addEventListener('dragover', e => { e.preventDefault(); area.style.borderColor = '#3b82f6'; });
  area.addEventListener('dragleave', () => { area.style.borderColor = '#cbd5e1'; });
  area.addEventListener('drop', e => {
    e.preventDefault();
    area.style.borderColor = '#cbd5e1';
    handleFiles(e.dataTransfer.files);
  });
  input.addEventListener('change', () => {
    handleFiles(input.files);
    input.value = '';
  });
}
function handleFiles(files) {
  const list = document.getElementById('filePreviewList');
  Array.from(files).forEach(file => {
    if (file.size > 25 * 1024 * 1024) {
      alert((currentLang === 'pt' ? 'Ficheiro demasiado grande: ' : 'File too large: ') + file.name);
      return;
    }
    const url = URL.createObjectURL(file);
    const item = document.createElement('div');
    item.className = 'd-flex align-items-center gap-2 mb-2 p-2 glass-panel';
    item.innerHTML = `
      <i class="fa-solid ${file.type.startsWith('image') ? 'fa-image' : file.type.startsWith('video') ? 'fa-video' : file.type === 'application/pdf' ? 'fa-file-pdf' : 'fa-file-audio'}"></i>
      <span class="flex-grow-1 small">${file.name}</span>
      <span class="small-muted">${(file.size / 1024).toFixed(1)} KB</span>
      <button class="btn btn-sm btn-outline-danger"><i class="fa-solid fa-trash"></i></button>
    `;
    item.querySelector('button').addEventListener('click', () => {
      attachments = attachments.filter(a => a.name !== file.name);
      item.remove();
    });
    list.appendChild(item);
    attachments.push({ name: file.name, type: file.type, size: file.size, url });
  });
  updatePrivacyPreview();
}
function updatePrivacyPreview() {
  const prev = document.getElementById('privacyPreview');
  if (!prev) return;
  if (attachments.length === 0) {
    prev.innerHTML = '<span class="small-muted">' + (currentLang === 'pt' ? 'Nenhum anexo selecionado.' : 'No attachments selected.') + '</span>';
    return;
  }
  prev.innerHTML = attachments.map(a => `
    <div class="d-flex align-items-center gap-2 small mb-1">
      <i class="fa-solid fa-paperclip"></i> <span>${a.name}</span>
    </div>
  `).join('');
}

/* ================== SUBMETER COMUNICAÇÃO ================== */
function submitCommunication() {
  if (!document.getElementById('confirmShare').checked) {
    alert(currentLang === 'pt' ? 'Confirme que pretende partilhar os anexos.' : 'Confirm that you want to share the attachments.');
    return;
  }
  const ref = 'KMB-' + Date.now().toString(36).toUpperCase();
  const now = new Date();
  document.getElementById('refNumber').textContent = ref;
  document.getElementById('refDate').textContent = now.toLocaleString();
  document.getElementById('refCategory').textContent = document.getElementById('commCategory').selectedOptions[0].textContent;
  goToStep(6);
  // Adicionar ao histórico
  addHistoryEntry(ref, document.getElementById('commCategory').selectedOptions[0].textContent, now, I18N[currentLang].status_received);
  // Avançar timeline (simulado)
  advanceTimeline();
}
function resetForm() {
  document.getElementById('commDescription').value = '';
  document.getElementById('localReference').value = '';
  document.getElementById('filePreviewList').innerHTML = '';
  attachments = [];
  document.getElementById('confirmShare').checked = false;
  document.getElementById('riskQ1').value = 'no';
  document.getElementById('riskQ2').value = 'no';
  document.getElementById('riskAlert').style.display = 'none';
  goToStep(1);
}
function addHistoryEntry(ref, category, date, status) {
  const body = document.getElementById('historyBody');
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${ref}</td>
    <td>${category}</td>
    <td>${date.toLocaleString()}</td>
    <td><span class="badge bg-primary">${status}</span></td>
  `;
  body.prepend(tr);
}
let timelineIndex = 0;
function advanceTimeline() {
  const steps = document.querySelectorAll('#timeline .timeline-step');
  steps.forEach(s => { s.classList.remove('active'); s.classList.add('pending'); });
  timelineIndex = Math.min(timelineIndex + 1, steps.length - 1);
  for (let i = 0; i <= timelineIndex; i++) {
    steps[i].classList.remove('pending');
    steps[i].classList.add('active');
  }
}

/* ================== MAPA ================== */
function initMap() {
  const mapEl = document.getElementById('map');
  if (!mapEl) return;
  map = L.map('map').setView([-11.2027, 17.8739], 5); // Angola
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  renderMapMarkers();
  ['mapProvinceFilter','mapMunicipalityFilter','mapServiceFilter','mapAvailabilityFilter'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', renderMapMarkers);
  });
}
function renderMapMarkers() {
  if (!map) return;
  mapMarkers.forEach(m => map.removeLayer(m));
  mapMarkers = [];
  const prov = document.getElementById('mapProvinceFilter')?.value || '';
  const mun = document.getElementById('mapMunicipalityFilter')?.value || '';
  const svc = document.getElementById('mapServiceFilter')?.value || '';
  const avail = document.getElementById('mapAvailabilityFilter')?.value || '';
  SERVICES.forEach(s => {
    if (prov && s.province !== prov) return;
    if (mun && s.municipality !== mun) return;
    if (svc && s.category !== svc) return;
    if (avail === 'available' && !s.available) return;
    if (avail === 'busy' && s.available) return;
    const marker = L.marker([s.lat, s.lng]).addTo(map)
      .bindPopup(`<strong>${s.name}</strong><br>${s.province} — ${s.municipality}<br>${s.available ? '✅ ' + I18N[currentLang].avail_available : '⏳ ' + I18N[currentLang].avail_busy}`);
    mapMarkers.push(marker);
  });
}

/* ================== RELATÓRIOS (RADAR CHARTS) ================== */
function initReports() {
  const ctx1 = document.getElementById('radarChart1');
  const ctx2 = document.getElementById('radarChart2');
  if (!ctx1 || !ctx2) return;
  const dict = I18N[currentLang] || I18N.pt;
  const labels = [
    dict.cat_emergency || 'Emergência',
    dict.cat_assistance || 'Assistência',
    dict.cat_vulnerable || 'Vulneráveis',
    dict.cat_community || 'Comunitários'
  ];
  radarChart1Instance = new Chart(ctx1, {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        label: dict.stat_total || 'Comunicações',
        data: [45, 30, 20, 15],
        backgroundColor: 'rgba(59,130,246,0.25)',
        borderColor: '#3b82f6',
        pointBackgroundColor: '#3b82f6'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { r: { beginAtZero: true } }
    }
  });
  radarChart2Instance = new Chart(ctx2, {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        label: dict.radar_2_title || 'Tempo Médio (dias)',
        data: [1.2, 3.5, 2.8, 5.1],
        backgroundColor: 'rgba(16,185,129,0.25)',
        borderColor: '#10b981',
        pointBackgroundColor: '#10b981'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { r: { beginAtZero: true } }
    }
  });
}

/* ================== NEXA (CHATBOT) ================== */
function initNexa() {
  const fab = document.getElementById('fabChat');
  const modalEl = document.getElementById('chatModal');
  const modal = new bootstrap.Modal(modalEl);
  fab.addEventListener('click', () => modal.show());
  document.getElementById('nexaOpenFromHome').addEventListener('click', () => modal.show());

  // Voz toggle
  document.getElementById('nexaToggleVoiceChat').addEventListener('click', toggleNexaVoice);
  document.getElementById('nexaToggleVoiceHome').addEventListener('click', toggleNexaVoice);
  document.getElementById('nexaVolume').addEventListener('input', e => { nexaVolume = parseFloat(e.target.value); });
  document.getElementById('nexaRate').addEventListener('input', e => { nexaRate = parseFloat(e.target.value); });
  document.getElementById('nexaResponseMode').addEventListener('change', e => { nexaResponseMode = e.target.value; });

  // Enviar
  document.getElementById('chatSendBtn').addEventListener('click', sendChat);
  document.getElementById('chatInput').addEventListener('keypress', e => { if (e.key === 'Enter') sendChat(); });

  // Microfone (simulado)
  document.getElementById('chatMicBtn').addEventListener('click', () => {
    addMessage('user', '🎤 ' + (currentLang === 'pt' ? 'Mensagem de voz enviada.' : 'Voice message sent.'));
  });

  // Mapa dentro do chat
  document.getElementById('chatMapBtn').addEventListener('click', () => {
    modal.hide();
    switchTab('map');
  });

  // Encaminhar para central-face.html
  document.getElementById('chatCentralBtn').addEventListener('click', () => {
    window.location.href = '../public/citizen/central-face.html';
  });

  // Avatar NEXA
  initNexaAvatarGallery();
  document.getElementById('nexaAvatarSettingsBtn').addEventListener('click', () => {
    document.getElementById('nexaAvatarGalleryPanel').classList.toggle('hidden');
  });
  document.getElementById('nexaAvatarUpload').addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setNexaAvatar(url);
    }
  });

  // Mensagem inicial
  addMessage('nexa', getNexaWelcome());
  // Estado
  setNexaStatus('available');
}
function toggleNexaVoice() {
  nexaVoiceEnabled = !nexaVoiceEnabled;
  document.querySelectorAll('#nexaToggleVoiceChat i, #nexaToggleVoiceHome i').forEach(i => {
    i.className = nexaVoiceEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
  });
}
function getNexaWelcome() {
  if (currentLang === 'pt') return 'Olá! Sou a NEXA. Posso ajudar a preencher comunicações, orientar sobre localizações e explicar referências. Em que posso ajudar?';
  if (currentLang === 'en') return 'Hello! I am NEXA. I can help fill in communications, guide you on locations and explain references. How can I help?';
  if (currentLang === 'fr') return 'Bonjour ! Je suis NEXA. Je peux aider à remplir les communications, guider sur les localisations et expliquer les références. Comment puis-je aider ?';
  if (currentLang === 'es') return '¡Hola! Soy NEXA. Puedo ayudar a completar comunicaciones, orientar sobre ubicaciones y explicar referencias. ¿Cómo puedo ayudar?';
  return 'Olá! Sou a NEXA. Em que posso ajudar?';
}
function addMessage(sender, text) {
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  const avatar = sender === 'nexa' ? nexaAvatarURL : userAvatarURL;
  div.innerHTML = `
    <img class="avatar" src="${avatar}" alt="${sender}">
    <div class="bubble">${text}</div>
  `;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
  if (sender === 'nexa' && nexaVoiceEnabled && nexaResponseMode === 'audio') {
    speak(text);
  }
}
function sendChat() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addMessage('user', text);
  input.value = '';
  setNexaStatus('processing');
  setTimeout(() => {
    const reply = generateNexaReply(text);
    addMessage('nexa', reply);
    setNexaStatus('available');
  }, 700);
}
function generateNexaReply(text) {
  const t = text.toLowerCase();
  if (t.includes('mapa') || t.includes('localiza')) {
    return currentLang === 'pt' ? 'Posso abrir o mapa de assistência. Use o botão do mapa na conversa.' : 'I can open the assistance map. Use the map button in the chat.';
  }
  if (t.includes('emergência') || t.includes('emergency')) {
    return currentLang === 'pt' ? 'Em caso de emergência ligue 112 imediatamente.' : 'In case of emergency call 112 immediately.';
  }
  if (t.includes('referência') || t.includes('reference')) {
    return currentLang === 'pt' ? 'A referência é o número único gerado após o envio da comunicação.' : 'The reference is the unique number generated after sending the communication.';
  }
  return currentLang === 'pt' ? 'Compreendi. Posso orientar sobre o preenchimento, localização ou estado do pedido.' : 'Understood. I can guide you on filling in, location or request status.';
}
function setNexaStatus(status) {
  document.querySelectorAll('.nexa-status .status-dot').forEach(dot => {
    dot.className = 'status-dot ' + status;
  });
  const dict = I18N[currentLang] || I18N.pt;
  const labels = { available: dict.nexa_available, processing: currentLang === 'pt' ? 'A processar' : 'Processing', offline: currentLang === 'pt' ? 'Indisponível' : 'Offline' };
  document.querySelectorAll('.nexa-status span[data-i18n="nexa_available"], .nexa-status span:not(.status-dot)').forEach(s => {
    if (s.textContent && (s.textContent.includes('Disponível') || s.textContent.includes('Available') || s.textContent.includes('Disponible'))) {
      s.textContent = labels[status] || labels.available;
    }
  });
}
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = currentLang === 'en' ? 'en-US' : currentLang === 'fr' ? 'fr-FR' : currentLang === 'es' ? 'es-ES' : 'pt-PT';
  utter.volume = nexaVolume;
  utter.rate = nexaRate;
  // Tentar voz feminina
  const voices = window.speechSynthesis.getVoices();
  const female = voices.find(v => v.lang.startsWith(utter.lang.split('-')[0]) && /female|maria|joana|helena|zira|samantha/i.test(v.name));
  if (female) utter.voice = female;
  window.speechSynthesis.speak(utter);
}
/* Galeria de avatares NEXA */
function initNexaAvatarGallery() {
  const gallery = document.getElementById('nexaAvatarGallery');
  const avatars = [
    'https://ui-avatars.com/api/?name=NEXA&background=0d6efd&color=fff',
    'https://ui-avatars.com/api/?name=Nexa&background=8b5cf6&color=fff',
    'https://ui-avatars.com/api/?name=NEXA&background=10b981&color=fff',
    'https://ui-avatars.com/api/?name=NEXA&background=f59e0b&color=fff',
    'https://ui-avatars.com/api/?name=NEXA&background=ef4444&color=fff',
    'https://ui-avatars.com/api/?name=NEXA&background=06b6d4&color=fff',
    'https://ui-avatars.com/api/?name=NEXA&background=ec4899&color=fff',
    'https://ui-avatars.com/api/?name=NEXA&background=64748b&color=fff'
  ];
  gallery.innerHTML = '';
  avatars.forEach(url => {
    const img = document.createElement('img');
    img.src = url;
    img.className = url === nexaAvatarURL ? 'selected' : '';
    img.addEventListener('click', () => {
      setNexaAvatar(url);
      gallery.querySelectorAll('img').forEach(i => i.classList.remove('selected'));
      img.classList.add('selected');
    });
    gallery.appendChild(img);
  });
}
function setNexaAvatar(url) {
  nexaAvatarURL = url;
  document.getElementById('nexaChatAvatar').src = url;
  document.getElementById('nexaHomeAvatar').src = url;
  localStorage.setItem('kimbara_nexa_avatar', url);
  // Atualizar mensagens existentes
  document.querySelectorAll('#chatBody .msg.nexa .avatar').forEach(img => img.src = url);
}

/* ================== PERFIL E AVATAR DO UTILIZADOR ================== */
function initProfile() {
  const savedAvatar = localStorage.getItem('kimbara_user_avatar');
  if (savedAvatar) {
    userAvatarURL = savedAvatar;
    updateUserAvatars();
  }
  // Galeria de avatares do utilizador
  const gallery = document.getElementById('userAvatarGallery');
  const avatars = [
    'https://ui-avatars.com/api/?name=Utilizador&background=3b82f6&color=fff',
    'https://ui-avatars.com/api/?name=Utilizador&background=10b981&color=fff',
    'https://ui-avatars.com/api/?name=Utilizador&background=f59e0b&color=fff',
    'https://ui-avatars.com/api/?name=Utilizador&background=8b5cf6&color=fff',
    'https://ui-avatars.com/api/?name=Utilizador&background=ef4444&color=fff',
    'https://ui-avatars.com/api/?name=Utilizador&background=06b6d4&color=fff',
    'https://ui-avatars.com/api/?name=Utilizador&background=ec4899&color=fff',
    'https://ui-avatars.com/api/?name=Utilizador&background=64748b&color=fff'
  ];
  gallery.innerHTML = '';
  avatars.forEach(url => {
    const img = document.createElement('img');
    img.src = url;
    img.className = url === userAvatarURL ? 'selected' : '';
    img.addEventListener('click', () => {
      setUserAvatar(url);
      gallery.querySelectorAll('img').forEach(i => i.classList.remove('selected'));
      img.classList.add('selected');
    });
    gallery.appendChild(img);
  });
  // Upload
  document.getElementById('userAvatarUpload').addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUserAvatar(url);
    }
  });
  // Remover
  document.getElementById('profileRemoveAvatar').addEventListener('click', () => {
    setUserAvatar('https://ui-avatars.com/api/?name=' + encodeURIComponent(userName) + '&background=3b82f6&color=fff');
  });
  // Modal de perfil
  document.getElementById('openProfileModalBtn').addEventListener('click', () => {
    new bootstrap.Modal(document.getElementById('profileModal')).show();
  });
  document.getElementById('menuEditProfile').addEventListener('click', () => {
    bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
    switchTab('profile');
  });
  document.getElementById('menuAvatarSettings').addEventListener('click', () => {
    bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
    switchTab('profile');
  });
  document.getElementById('menuChangePassword').addEventListener('click', () => {
    bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
    new bootstrap.Modal(document.getElementById('passwordModal')).show();
  });
  document.getElementById('menuNotifications').addEventListener('click', () => {
    bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
    alert(currentLang === 'pt' ? 'As suas preferências de notificação foram guardadas.' : 'Your notification preferences have been saved.');
  });
  document.getElementById('menuLogout').addEventListener('click', () => {
    bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
    if (confirm(currentLang === 'pt' ? 'Deseja terminar sessão?' : 'Do you want to log out?')) {
      localStorage.removeItem('kimbara_username');
      location.reload();
    }
  });
  // Guardar senha
  document.getElementById('savePasswordBtn').addEventListener('click', () => {
    const p1 = document.getElementById('newPassword').value;
    const p2 = document.getElementById('confirmPassword').value;
    if (p1 !== p2) { alert('As senhas não coincidem.'); return; }
    alert(currentLang === 'pt' ? 'Senha alterada com sucesso (simulado).' : 'Password changed successfully (simulated).');
    bootstrap.Modal.getInstance(document.getElementById('passwordModal')).hide();
  });
}
function setUserAvatar(url) {
  userAvatarURL = url;
  localStorage.setItem('kimbara_user_avatar', url);
  updateUserAvatars();
}
function updateUserAvatars() {
  document.getElementById('topUserAvatar').src = userAvatarURL;
  document.getElementById('sidebarUserAvatar').src = userAvatarURL;
  document.getElementById('profileAvatarPreview').src = userAvatarURL;
  document.querySelectorAll('#chatBody .msg.user .avatar').forEach(img => img.src = userAvatarURL);
}

/* ================== RODAPÉ ================== */
function initFooter() {
  document.getElementById('footerPrivacy').addEventListener('click', e => {
    e.preventDefault();
    alert(currentLang === 'pt' ? 'Página de Privacidade e Proteção de Dados (simulada).' : 'Privacy and Data Protection page (simulated).');
  });
  document.getElementById('footerTerms').addEventListener('click', e => {
    e.preventDefault();
    alert(currentLang === 'pt' ? 'Termos de Utilização (simulados).' : 'Terms of Use (simulated).');
  });
  document.getElementById('footerContact').addEventListener('click', e => {
    e.preventDefault();
    window.location.href = '../public/citizen/central-face.html';
  });
}

/* ================== NOTIFICAÇÕES ================== */
function initNotifications() {
  // Simulado
  setTimeout(() => {
    const badge = document.getElementById('notifBadge');
    if (badge) badge.textContent = '3';
  }, 1000);
}

/* ================== START CATEGORY (atalhos) ================== */
function startCategory(cat) {
  switchTab('communicate');
  document.getElementById('commCategory').value = cat;
  goToStep(1);
}

/* ================== BOTÕES DE VOZ/VIDEOCHAMADA (redirecionamento) ================== */
// Inseridos via HTML em secção própria abaixo
