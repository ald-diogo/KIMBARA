/* =========================================================
   1. TRADUÇÕES (7 idiomas)
   ========================================================= */
const I18N = {
  pt: {
    logo_sub:"ONG Impact Center", role_admin:"Administrador", verified:"Organização validada",
    sub_edit_profile:"Editar perfil", sub_change_password:"Alterar senha", sub_preferences:"Preferências",
    sub_security:"Segurança", sub_logout:"Terminar sessão",
    nav_panel:"Painel da organização", nav_profile:"Perfil institucional", nav_projects:"Projetos",
    nav_needs:"Necessidades", nav_resources:"Recursos disponíveis", nav_collab:"Pedidos de colaboração",
    nav_map:"Mapa de assistência", nav_beneficiaries:"Beneficiários", nav_reports:"Relatórios de impacto",
    nav_partners:"Parceiros", nav_history:"Histórico",
    card_active_projects:"Projetos ativos", card_resources:"Recursos disponíveis", card_needs:"Necessidades identificadas",
    card_collab:"Pedidos de colaboração", card_interventions:"Intervenções em curso", card_assistances:"Assistências confirmadas",
    hero_welcome:"Bem-vindo ao KIMBARA — ONG Impact Center.",
    hero_desc:"Este dashboard representa a instituição que recebe, analisa e gere as comunicações encaminhadas para a sua responsabilidade.",
    tag_angola:"Angola", tag_provinces:"províncias", tag_comm:"Comunidade",
    sec_occurrences:"Comunicações recebidas", sec_projects_overview:"Projetos em destaque",
    search_placeholder:"Pesquisar no módulo...", conn_online:"Online",
    field_org_name:"Nome da organização", field_area:"Área de atuação", field_contacts:"Contactos institucionais",
    field_municipalities:"Municípios abrangidos", field_services:"Serviços prestados", field_verified:"Organização validada",
    btn_save:"Guardar", btn_cancel:"Cancelar", btn_add:"Adicionar", btn_locate:"Localizar no mapa", btn_close:"Fechar",
    add_project:"Adicionar projeto", declare_resource:"Declarar recurso",
    col_need:"Necessidade", col_province:"Província", col_municipality:"Município", col_priority:"Prioridade", col_status:"Estado",
    res_equipment:"Equipamentos", res_materials:"Materiais", res_volunteers:"Voluntários", res_services:"Serviços profissionais",
    res_logistics:"Apoio logístico", res_food:"Apoio alimentar ou comunitário",
    select_province:"Província", select_municipality:"Município",
    legend_projects:"Projetos", legend_services:"Serviços", legend_needs:"Necessidades",
    privacy_note:"Os dados dos beneficiários são apresentados de forma agregada para respeitar a privacidade.",
    sec_impact_indicators:"Indicadores de impacto",
    btn_reset_sim:"Reinicializar dados simulados", btn_real_data:"Carregar dados reais",
    footer_privacy:"Privacidade e Proteção de Dados", footer_terms:"Termos de Utilização", footer_contact:"Fale Connosco",
    nexa_available:"Disponível", nexa_busy:"A processar", nexa_offline:"Indisponível",
    nexa_voice_enabled:"Voz ativada", nexa_volume:"Volume", nexa_rate:"Velocidade",
    nexa_reply_text:"Texto", nexa_reply_audio:"Áudio", nexa_placeholder:"Escreva a sua mensagem...",
    modal_profile_title:"Perfil do utilizador", modal_nexa_avatar:"Avatar da NEXA",
    nexa_avatar_note:"Escolha o avatar da NEXA. Este avatar é independente do avatar do utilizador.",
    upload_avatar:"Ou carregue uma imagem", gallery:"Galeria de avatares",
    field_full_name:"Nome completo", field_email:"Email", field_role:"Cargo",
    modal_change_password:"Alterar senha", modal_preferences:"Preferências", modal_security:"Segurança",
    pref_notifications:"Receber notificações", pref_sound:"Sons de interface",
    security_note:"Sessão protegida. Último acesso: hoje, 09:42. Dispositivo: navegador web.",
    privacy_text:"Os dados dos beneficiários são tratados de forma agregada. Os anexos são validados por tipo e tamanho antes do carregamento.",
    terms_text:"A utilização deste módulo pressupõe aceitação dos termos de colaboração e verificação das organizações.",
    greeting_madrugada:"Boa madrugada", greeting_dia:"Bom dia", greeting_tarde:"Boa tarde", greeting_noite:"Boa noite"
  },
  en: {
    logo_sub:"NGO Impact Center", role_admin:"Administrator", verified:"Verified organization",
    sub_edit_profile:"Edit profile", sub_change_password:"Change password", sub_preferences:"Preferences",
    sub_security:"Security", sub_logout:"Sign out",
    nav_panel:"Organization panel", nav_profile:"Institutional profile", nav_projects:"Projects",
    nav_needs:"Needs", nav_resources:"Available resources", nav_collab:"Collaboration requests",
    nav_map:"Assistance map", nav_beneficiaries:"Beneficiaries", nav_reports:"Impact reports",
    nav_partners:"Partners", nav_history:"History",
    card_active_projects:"Active projects", card_resources:"Available resources", card_needs:"Identified needs",
    card_collab:"Collaboration requests", card_interventions:"Ongoing interventions", card_assistances:"Confirmed assistance",
    hero_welcome:"Welcome to KIMBARA — NGO Impact Center.",
    hero_desc:"This dashboard represents the institution that receives, analyses and manages communications forwarded to its responsibility.",
    tag_angola:"Angola", tag_provinces:"provinces", tag_comm:"Community",
    sec_occurrences:"Received communications", sec_projects_overview:"Featured projects",
    search_placeholder:"Search in module...", conn_online:"Online",
    field_org_name:"Organization name", field_area:"Area of activity", field_contacts:"Institutional contacts",
    field_municipalities:"Covered municipalities", field_services:"Services provided", field_verified:"Verified organization",
    btn_save:"Save", btn_cancel:"Cancel", btn_add:"Add", btn_locate:"Locate on map", btn_close:"Close",
    add_project:"Add project", declare_resource:"Declare resource",
    col_need:"Need", col_province:"Province", col_municipality:"Municipality", col_priority:"Priority", col_status:"Status",
    res_equipment:"Equipment", res_materials:"Materials", res_volunteers:"Volunteers", res_services:"Professional services",
    res_logistics:"Logistics support", res_food:"Food or community support",
    select_province:"Province", select_municipality:"Municipality",
    legend_projects:"Projects", legend_services:"Services", legend_needs:"Needs",
    privacy_note:"Beneficiary data is presented in aggregate form to respect privacy.",
    sec_impact_indicators:"Impact indicators",
    btn_reset_sim:"Reset simulated data", btn_real_data:"Load real data",
    footer_privacy:"Privacy and Data Protection", footer_terms:"Terms of Use", footer_contact:"Contact Us",
    nexa_available:"Available", nexa_busy:"Processing", nexa_offline:"Unavailable",
    nexa_voice_enabled:"Voice enabled", nexa_volume:"Volume", nexa_rate:"Rate",
    nexa_reply_text:"Text", nexa_reply_audio:"Audio", nexa_placeholder:"Write your message...",
    modal_profile_title:"User profile", modal_nexa_avatar:"NEXA Avatar",
    nexa_avatar_note:"Choose NEXA's avatar. This avatar is independent of the user avatar.",
    upload_avatar:"Or upload an image", gallery:"Avatar gallery",
    field_full_name:"Full name", field_email:"Email", field_role:"Role",
    modal_change_password:"Change password", modal_preferences:"Preferences", modal_security:"Security",
    pref_notifications:"Receive notifications", pref_sound:"Interface sounds",
    security_note:"Session protected. Last access: today, 09:42. Device: web browser.",
    privacy_text:"Beneficiary data is processed in aggregate form. Attachments are validated by type and size before upload.",
    terms_text:"Use of this module implies acceptance of the collaboration terms and organization verification.",
    greeting_madrugada:"Good early morning", greeting_dia:"Good morning", greeting_tarde:"Good afternoon", greeting_noite:"Good evening"
  },
  fr: {
    logo_sub:"Centre d'Impact ONG", role_admin:"Administrateur", verified:"Organisation vérifiée",
    sub_edit_profile:"Modifier le profil", sub_change_password:"Changer le mot de passe", sub_preferences:"Préférences",
    sub_security:"Sécurité", sub_logout:"Se déconnecter",
    nav_panel:"Panneau de l'organisation", nav_profile:"Profil institutionnel", nav_projects:"Projets",
    nav_needs:"Besoins", nav_resources:"Ressources disponibles", nav_collab:"Demandes de collaboration",
    nav_map:"Carte d'assistance", nav_beneficiaries:"Bénéficiaires", nav_reports:"Rapports d'impact",
    nav_partners:"Partenaires", nav_history:"Historique",
    card_active_projects:"Projets actifs", card_resources:"Ressources disponibles", card_needs:"Besoins identifiés",
    card_collab:"Demandes de collaboration", card_interventions:"Interventions en cours", card_assistances:"Assistances confirmées",
    hero_welcome:"Bienvenue à KIMBARA — Centre d'Impact ONG.",
    hero_desc:"Ce tableau de bord représente l'institution qui reçoit, analyse et gère les communications qui lui sont transférées.",
    tag_angola:"Angola", tag_provinces:"provinces", tag_comm:"Communauté",
    sec_occurrences:"Communications reçues", sec_projects_overview:"Projets en vedette",
    search_placeholder:"Rechercher dans le module...", conn_online:"En ligne",
    field_org_name:"Nom de l'organisation", field_area:"Domaine d'activité", field_contacts:"Contacts institutionnels",
    field_municipalities:"Municipalités couvertes", field_services:"Services fournis", field_verified:"Organisation vérifiée",
    btn_save:"Enregistrer", btn_cancel:"Annuler", btn_add:"Ajouter", btn_locate:"Localiser sur la carte", btn_close:"Fermer",
    add_project:"Ajouter un projet", declare_resource:"Déclarer une ressource",
    col_need:"Besoin", col_province:"Province", col_municipality:"Municipalité", col_priority:"Priorité", col_status:"Statut",
    res_equipment:"Équipements", res_materials:"Matériaux", res_volunteers:"Bénévoles", res_services:"Services professionnels",
    res_logistics:"Soutien logistique", res_food:"Soutien alimentaire ou communautaire",
    select_province:"Province", select_municipality:"Municipalité",
    legend_projects:"Projets", legend_services:"Services", legend_needs:"Besoins",
    privacy_note:"Les données des bénéficiaires sont présentées de manière agrégée pour respecter la vie privée.",
    sec_impact_indicators:"Indicateurs d'impact",
    btn_reset_sim:"Réinitialiser les données simulées", btn_real_data:"Charger les données réelles",
    footer_privacy:"Confidentialité et Protection des Données", footer_terms:"Conditions d'Utilisation", footer_contact:"Contactez-nous",
    nexa_available:"Disponible", nexa_busy:"En traitement", nexa_offline:"Indisponible",
    nexa_voice_enabled:"Voix activée", nexa_volume:"Volume", nexa_rate:"Vitesse",
    nexa_reply_text:"Texte", nexa_reply_audio:"Audio", nexa_placeholder:"Écrivez votre message...",
    modal_profile_title:"Profil de l'utilisateur", modal_nexa_avatar:"Avatar NEXA",
    nexa_avatar_note:"Choisissez l'avatar de NEXA. Cet avatar est indépendant de l'avatar de l'utilisateur.",
    upload_avatar:"Ou téléchargez une image", gallery:"Galerie d'avatars",
    field_full_name:"Nom complet", field_email:"Email", field_role:"Rôle",
    modal_change_password:"Changer le mot de passe", modal_preferences:"Préférences", modal_security:"Sécurité",
    pref_notifications:"Recevoir des notifications", pref_sound:"Sons de l'interface",
    security_note:"Session protégée. Dernier accès : aujourd'hui, 09:42. Appareil : navigateur web.",
    privacy_text:"Les données des bénéficiaires sont traitées de manière agrégée. Les pièces jointes sont validées par type et taille avant le chargement.",
    terms_text:"L'utilisation de ce module implique l'acceptation des conditions de collaboration et la vérification des organisations.",
    greeting_madrugada:"Bonne nuit", greeting_dia:"Bonjour", greeting_tarde:"Bon après-midi", greeting_noite:"Bonsoir"
  },
  es: {
    logo_sub:"Centro de Impacto ONG", role_admin:"Administrador", verified:"Organización verificada",
    sub_edit_profile:"Editar perfil", sub_change_password:"Cambiar contraseña", sub_preferences:"Preferencias",
    sub_security:"Seguridad", sub_logout:"Cerrar sesión",
    nav_panel:"Panel de la organización", nav_profile:"Perfil institucional", nav_projects:"Proyectos",
    nav_needs:"Necesidades", nav_resources:"Recursos disponibles", nav_collab:"Solicitudes de colaboración",
    nav_map:"Mapa de asistencia", nav_beneficiaries:"Beneficiarios", nav_reports:"Informes de impacto",
    nav_partners:"Socios", nav_history:"Historial",
    card_active_projects:"Proyectos activos", card_resources:"Recursos disponibles", card_needs:"Necesidades identificadas",
    card_collab:"Solicitudes de colaboración", card_interventions:"Intervenciones en curso", card_assistances:"Asistencias confirmadas",
    hero_welcome:"Bienvenido a KIMBARA — Centro de Impacto ONG.",
    hero_desc:"Este panel representa a la institución que recibe, analiza y gestiona las comunicaciones que le son remitidas.",
    tag_angola:"Angola", tag_provinces:"provincias", tag_comm:"Comunidad",
    sec_occurrences:"Comunicaciones recibidas", sec_projects_overview:"Proyectos destacados",
    search_placeholder:"Buscar en el módulo...", conn_online:"En línea",
    field_org_name:"Nombre de la organización", field_area:"Área de actuación", field_contacts:"Contactos institucionales",
    field_municipalities:"Municipios cubiertos", field_services:"Servicios prestados", field_verified:"Organización verificada",
    btn_save:"Guardar", btn_cancel:"Cancelar", btn_add:"Añadir", btn_locate:"Localizar en el mapa", btn_close:"Cerrar",
    add_project:"Añadir proyecto", declare_resource:"Declarar recurso",
    col_need:"Necesidad", col_province:"Provincia", col_municipality:"Municipio", col_priority:"Prioridad", col_status:"Estado",
    res_equipment:"Equipos", res_materials:"Materiales", res_volunteers:"Voluntarios", res_services:"Servicios profesionales",
    res_logistics:"Apoyo logístico", res_food:"Apoyo alimentario o comunitario",
    select_province:"Provincia", select_municipality:"Municipio",
    legend_projects:"Proyectos", legend_services:"Servicios", legend_needs:"Necesidades",
    privacy_note:"Los datos de los beneficiarios se presentan de forma agregada para respetar la privacidad.",
    sec_impact_indicators:"Indicadores de impacto",
    btn_reset_sim:"Reiniciar datos simulados", btn_real_data:"Cargar datos reales",
    footer_privacy:"Privacidad y Protección de Datos", footer_terms:"Términos de Uso", footer_contact:"Contáctenos",
    nexa_available:"Disponible", nexa_busy:"Procesando", nexa_offline:"No disponible",
    nexa_voice_enabled:"Voz activada", nexa_volume:"Volumen", nexa_rate:"Velocidad",
    nexa_reply_text:"Texto", nexa_reply_audio:"Audio", nexa_placeholder:"Escriba su mensaje...",
    modal_profile_title:"Perfil del usuario", modal_nexa_avatar:"Avatar de NEXA",
    nexa_avatar_note:"Elija el avatar de NEXA. Este avatar es independiente del avatar del usuario.",
    upload_avatar:"O suba una imagen", gallery:"Galería de avatares",
    field_full_name:"Nombre completo", field_email:"Email", field_role:"Cargo",
    modal_change_password:"Cambiar contraseña", modal_preferences:"Preferencias", modal_security:"Seguridad",
    pref_notifications:"Recibir notificaciones", pref_sound:"Sonidos de la interfaz",
    security_note:"Sesión protegida. Último acceso: hoy, 09:42. Dispositivo: navegador web.",
    privacy_text:"Los datos de los beneficiarios se tratan de forma agregada. Los archivos adjuntos se validan por tipo y tamaño antes de la carga.",
    terms_text:"El uso de este módulo implica la aceptación de los términos de colaboración y la verificación de las organizaciones.",
    greeting_madrugada:"Buenas madrugadas", greeting_dia:"Buenos días", greeting_tarde:"Buenas tardes", greeting_noite:"Buenas noches"
  },
  kmb: {
    logo_sub:"KIMBARA — Kilombo ya Impacto", role_admin:"Mukuluntu", verified:"Kilombo kya kubhanga",
    sub_edit_profile:"Kudidila muntu", sub_change_password:"Kubhanga mfulu", sub_preferences:"Kusakidila",
    sub_security:"Kukinga", sub_logout:"Kubhika",
    nav_panel:"Kibanza kya kilombo", nav_profile:"Muntu wa kilombo", nav_projects:"Mikanda",
    nav_needs:"Mbakidila", nav_resources:"Bisadi", nav_collab:"Mikanda ya kubhanga",
    nav_map:"Maka ya kubhanga", nav_beneficiaries:"Muntu a kubhanga", nav_reports:"Mikanda ya impactu",
    nav_partners:"Akwa kubhanga", nav_history:"Makanda ma kala",
    card_active_projects:"Mikanda ya kubhanga", card_resources:"Bisadi", card_needs:"Mbakidila",
    card_collab:"Mikanda ya kubhanga", card_interventions:"Kubhanga", card_assistances:"Kubhanga kwa kubhanga",
    hero_welcome:"Kwiza mu KIMBARA — Kilombo ya Impacto.",
    hero_desc:"Kibanza kiki kya kilombo kya kubhanga mikanda.",
    tag_angola:"Angola", tag_provinces:"mikanda", tag_comm:"Kilombo",
    sec_occurrences:"Mikanda ya kubhanga", sec_projects_overview:"Mikanda ya kubhanga",
    search_placeholder:"Kubhanga...", conn_online:"Kubhanga",
    field_org_name:"Dina kya kilombo", field_area:"Maka a kubhanga", field_contacts:"Kubhanga",
    field_municipalities:"Mikanda ya kubhanga", field_services:"Bisadi", field_verified:"Kilombo kya kubhanga",
    btn_save:"Kubhika", btn_cancel:"Kubhika", btn_add:"Kubhanga", btn_locate:"Kubhanga mu maka", btn_close:"Kubhika",
    add_project:"Kubhanga mukanda", declare_resource:"Kubhanga kisadi",
    col_need:"Mbakidila", col_province:"Mukanda", col_municipality:"Mukanda", col_priority:"Kusakidila", col_status:"Kubhanga",
    res_equipment:"Bisadi", res_materials:"Bisadi", res_volunteers:"Akwa kubhanga", res_services:"Bisadi bya kubhanga",
    res_logistics:"Kubhanga", res_food:"Kudia",
    select_province:"Mukanda", select_municipality:"Mukanda",
    legend_projects:"Mikanda", legend_services:"Bisadi", legend_needs:"Mbakidila",
    privacy_note:"Mikanda ya muntu a kubhanga ya kubhanga.",
    sec_impact_indicators:"Mikanda ya impactu",
    btn_reset_sim:"Kubhanga pyampe", btn_real_data:"Kubhanga mikanda",
    footer_privacy:"Kukinga", footer_terms:"Mikanda ya kubhanga", footer_contact:"Kubhanga",
    nexa_available:"Kubhanga", nexa_busy:"Kubhanga", nexa_offline:"Kubhika",
    nexa_voice_enabled:"Mazu", nexa_volume:"Mazu", nexa_rate:"Kubhanga",
    nexa_reply_text:"Mikanda", nexa_reply_audio:"Mazu", nexa_placeholder:"Soneka...",
    modal_profile_title:"Muntu", modal_nexa_avatar:"Avatar ya NEXA",
    nexa_avatar_note:"Sola avatar ya NEXA.",
    upload_avatar:"Kubhanga foto", gallery:"Mikanda ya avatar",
    field_full_name:"Dina dyose", field_email:"Email", field_role:"Kibanza",
    modal_change_password:"Kubhanga mfulu", modal_preferences:"Kusakidila", modal_security:"Kukinga",
    pref_notifications:"Kubhanga mikanda", pref_sound:"Mazu",
    security_note:"Kukinga. Kubhanga: lelu, 09:42.",
    privacy_text:"Mikanda ya muntu a kubhanga ya kubhanga.",
    terms_text:"Kubhanga kwa kubhanga mikanda.",
    greeting_madrugada:"Mazu ma kubhanga", greeting_dia:"Mazu ma kubhanga", greeting_tarde:"Mazu ma kubhanga", greeting_noite:"Mazu ma kubhanga"
  },
  umb: {
    logo_sub:"KIMBARA — Ekolo lyOmbonge", role_admin:"Omukuluntu", verified:"Ekolo lyatilwa",
    sub_edit_profile:"Ondjila omunthu", sub_change_password:"Ondjila epasi", sub_preferences:"Ovisakidilo",
    sub_security:"Okukinga", sub_logout:"Okutunda",
    nav_panel:"Epandela lyekolo", nav_profile:"Omunthu wekolo", nav_projects:"Imilimo",
    nav_needs:"Ovikwete", nav_resources:"Ovisadi", nav_collab:"Imilimo yokubhanga",
    nav_map:"Omaka okubhanga", nav_beneficiaries:"Avanthu okubhanga", nav_reports:"Imilimo yimpacto",
    nav_partners:"Akwa kubhanga", nav_history:"Imilimo yakala",
    card_active_projects:"Imilimo", card_resources:"Ovisadi", card_needs:"Ovikwete",
    card_collab:"Imilimo yokubhanga", card_interventions:"Okubhanga", card_assistances:"Okubhanga kwatilwa",
    hero_welcome:"Ondjila mu KIMBARA — Ekolo lyOmbonge.",
    hero_desc:"Epandela eli lyekolo okubhanga imilimo.",
    tag_angola:"Angola", tag_provinces:"imilimo", tag_comm:"Ekolo",
    sec_occurrences:"Imilimo yokubhanga", sec_projects_overview:"Imilimo yokubhanga",
    search_placeholder:"Ondjila...", conn_online:"Okubhanga",
    field_org_name:"Ondjila yekolo", field_area:"Omaka okubhanga", field_contacts:"Okubhanga",
    field_municipalities:"Imilimo yokubhanga", field_services:"Ovisadi", field_verified:"Ekolo lyatilwa",
    btn_save:"Okubhika", btn_cancel:"Okubhika", btn_add:"Okubhanga", btn_locate:"Okubhanga momaka", btn_close:"Okubhika",
    add_project:"Okubhanga omulimo", declare_resource:"Okubhanga ekisadi",
    col_need:"Ovikwete", col_province:"Omulimo", col_municipality:"Omulimo", col_priority:"Ovisakidilo", col_status:"Okubhanga",
    res_equipment:"Ovisadi", res_materials:"Ovisadi", res_volunteers:"Avanthu", res_services:"Ovisadi vyokubhanga",
    res_logistics:"Okubhanga", res_food:"Ondya",
    select_province:"Omulimo", select_municipality:"Omulimo",
    legend_projects:"Imilimo", legend_services:"Ovisadi", legend_needs:"Ovikwete",
    privacy_note:"Ovanthu okubhanga va kumwe.",
    sec_impact_indicators:"Imilimo yimpacto",
    btn_reset_sim:"Okubhanga pyampe", btn_real_data:"Okubhanga imilimo",
    footer_privacy:"Okukinga", footer_terms:"Imilimo yokubhanga", footer_contact:"Okubhanga",
    nexa_available:"Okubhanga", nexa_busy:"Okubhanga", nexa_offline:"Okubhika",
    nexa_voice_enabled:"Omazu", nexa_volume:"Omazu", nexa_rate:"Okubhanga",
    nexa_reply_text:"Imilimo", nexa_reply_audio:"Omazu", nexa_placeholder:"Soneka...",
    modal_profile_title:"Omunthu", modal_nexa_avatar:"Avatar ya NEXA",
    nexa_avatar_note:"Sola avatar ya NEXA.",
    upload_avatar:"Okubhanga foto", gallery:"Imilimo yavatar",
    field_full_name:"Odina dyose", field_email:"Email", field_role:"Ekolo",
    modal_change_password:"Ondjila epasi", modal_preferences:"Ovisakidilo", modal_security:"Okukinga",
    pref_notifications:"Okubhanga imilimo", pref_sound:"Omazu",
    security_note:"Okukinga. Okubhanga: lelu, 09:42.",
    privacy_text:"Ovanthu okubhanga va kumwe.",
    terms_text:"Okubhanga kwimilimo.",
    greeting_madrugada:"Omazu okubhanga", greeting_dia:"Omazu okubhanga", greeting_tarde:"Omazu okubhanga", greeting_noite:"Omazu okubhanga"
  },
  tch: {
    logo_sub:"KIMBARA — Cikolo ca Impacto", role_admin:"Mukuluntu", verified:"Cikolo ca kubhanga",
    sub_edit_profile:"Kudidila muntu", sub_change_password:"Kubhanga mfulu", sub_preferences:"Kusakidila",
    sub_security:"Kukinga", sub_logout:"Kubhika",
    nav_panel:"Cibanza ca cikolo", nav_profile:"Muntu wa cikolo", nav_projects:"Mikanda",
    nav_needs:"Mbakidila", nav_resources:"Bisadi", nav_collab:"Mikanda ya kubhanga",
    nav_map:"Maka ya kubhanga", nav_beneficiaries:"Muntu a kubhanga", nav_reports:"Mikanda ya impactu",
    nav_partners:"Akwa kubhanga", nav_history:"Makanda ma kala",
    card_active_projects:"Mikanda ya kubhanga", card_resources:"Bisadi", card_needs:"Mbakidila",
    card_collab:"Mikanda ya kubhanga", card_interventions:"Kubhanga", card_assistances:"Kubhanga kwa kubhanga",
    hero_welcome:"Kwiza mu KIMBARA — Cikolo ca Impacto.",
    hero_desc:"Cibanza ciki ca cikolo ca kubhanga mikanda.",
    tag_angola:"Angola", tag_provinces:"mikanda", tag_comm:"Cikolo",
    sec_occurrences:"Mikanda ya kubhanga", sec_projects_overview:"Mikanda ya kubhanga",
    search_placeholder:"Kubhanga...", conn_online:"Kubhanga",
    field_org_name:"Dina kya cikolo", field_area:"Maka a kubhanga", field_contacts:"Kubhanga",
    field_municipalities:"Mikanda ya kubhanga", field_services:"Bisadi", field_verified:"Cikolo ca kubhanga",
    btn_save:"Kubhika", btn_cancel:"Kubhika", btn_add:"Kubhanga", btn_locate:"Kubhanga mu maka", btn_close:"Kubhika",
    add_project:"Kubhanga mukanda", declare_resource:"Kubhanga kisadi",
    col_need:"Mbakidila", col_province:"Mukanda", col_municipality:"Mukanda", col_priority:"Kusakidila", col_status:"Kubhanga",
    res_equipment:"Bisadi", res_materials:"Bisadi", res_volunteers:"Akwa kubhanga", res_services:"Bisadi bya kubhanga",
    res_logistics:"Kubhanga", res_food:"Kudia",
    select_province:"Mukanda", select_municipality:"Mukanda",
    legend_projects:"Mikanda", legend_services:"Bisadi", legend_needs:"Mbakidila",
    privacy_note:"Mikanda ya muntu a kubhanga ya kubhanga.",
    sec_impact_indicators:"Mikanda ya impactu",
    btn_reset_sim:"Kubhanga pyampe", btn_real_data:"Kubhanga mikanda",
    footer_privacy:"Kukinga", footer_terms:"Mikanda ya kubhanga", footer_contact:"Kubhanga",
    nexa_available:"Kubhanga", nexa_busy:"Kubhanga", nexa_offline:"Kubhika",
    nexa_voice_enabled:"Mazu", nexa_volume:"Mazu", nexa_rate:"Kubhanga",
    nexa_reply_text:"Mikanda", nexa_reply_audio:"Mazu", nexa_placeholder:"Soneka...",
    modal_profile_title:"Muntu", modal_nexa_avatar:"Avatar ya NEXA",
    nexa_avatar_note:"Sola avatar ya NEXA.",
    upload_avatar:"Kubhanga foto", gallery:"Mikanda ya avatar",
    field_full_name:"Dina dyose", field_email:"Email", field_role:"Cibanza",
    modal_change_password:"Kubhanga mfulu", modal_preferences:"Kusakidila", modal_security:"Kukinga",
    pref_notifications:"Kubhanga mikanda", pref_sound:"Mazu",
    security_note:"Kukinga. Kubhanga: lelu, 09:42.",
    privacy_text:"Mikanda ya muntu a kubhanga ya kubhanga.",
    terms_text:"Kubhanga kwa kubhanga mikanda.",
    greeting_madrugada:"Mazu ma kubhanga", greeting_dia:"Mazu ma kubhanga", greeting_tarde:"Mazu ma kubhanga", greeting_noite:"Mazu ma kubhanga"
  }
};

let currentLang = localStorage.getItem('kimbara_lang') || 'pt';
function t(key){ return (I18N[currentLang] && I18N[currentLang][key]) || I18N.pt[key] || key; }

function applyTranslations(){
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if(val) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if(val) el.setAttribute('placeholder', val);
  });
  updateGreeting();
  updateNexaStatus();
}

/* =========================================================
   2. ESTADO / DADOS SIMULADOS
   ========================================================= */
const state = {
  user: JSON.parse(localStorage.getItem('kimbara_user') || 'null') || {
    name:"Utilizador", email:"utilizador@kimbara.org", role:"Administrador",
    avatar:"https://ui-avatars.com/api/?name=Utilizador&background=059669&color=fff&size=128"
  },
  nexaAvatar: localStorage.getItem('kimbara_nexa_avatar') || "https://api.dicebear.com/7.x/bottts/svg?seed=KIMBARA",
  nexaMode: localStorage.getItem('kimbara_nexa_mode') || 'text',
  nexaHistory: JSON.parse(localStorage.getItem('kimbara_nexa_history') || '[]'),
  activeSection: 'panel'
};

/* Províncias de Angola — nova divisão administrativa (2024) */
const PROVINCES = {
  "Bengo": {lat:-8.35,lng:13.9,municipalities:["Caxito","Dande","Ambriz","Nambuangongo","Icolo e Bengo"]},
  "Benguela": {lat:-12.58,lng:13.4,municipalities:["Benguela","Lobito","Catumbela","Cubal","Ganda"]},
  "Bié": {lat:-12.4,lng:16.9,municipalities:["Cuíto","Camacupa","Andulo","Cunhinga","Nharêa"]},
  "Cabinda": {lat:-5.0,lng:12.3,municipalities:["Cabinda","Cacongo","Buco-Zau","Belize"]},
  "Cuando": {lat:-14.6,lng:20.0,municipalities:["Mavinga","Rivungo","Dirico"]},
  "Cubango": {lat:-14.9,lng:16.0,municipalities:["Menongue","Cuchi","Cuito Cuanavale","Longa","Nancova"]},
  "Cuanza Norte": {lat:-9.25,lng:14.7,municipalities:["N'dalatando","Cambambe","Dondo","Samba Caju"]},
  "Cuanza Sul": {lat:-10.5,lng:14.9,municipalities:["Sumbe","Porto Amboim","Gabela","Quibala","Waku Kungo"]},
  "Cunene": {lat:-16.9,lng:15.8,municipalities:["Ondjiva","Cahama","Curoca","Namacunde"]},
  "Huambo": {lat:-12.77,lng:15.74,municipalities:["Huambo","Caála","Bailundo","Ekunha","Mungo"]},
  "Huíla": {lat:-14.9,lng:13.5,municipalities:["Lubango","Matala","Caconda","Chibia","Quilengues"]},
  "Icolo e Bengo": {lat:-9.3,lng:13.7,municipalities:["Icolo e Bengo","Bom Jesus","Cabiri"]},
  "Luanda": {lat:-8.84,lng:13.23,municipalities:["Luanda","Belas","Cacuaco","Viana","Talatona","Kilamba Kiaxi"]},
  "Lunda Norte": {lat:-8.5,lng:19.5,municipalities:["Dundo","Lucapa","Cuango","Xá-Muteba","Cambulo"]},
  "Lunda Sul": {lat:-9.7,lng:20.5,municipalities:["Saurimo","Cacolo","Dala","Muconda"]},
  "Malanje": {lat:-9.54,lng:16.34,municipalities:["Malanje","Calandula","Cangandala","Marimba","Quela"]},
  "Moxico": {lat:-12.5,lng:19.8,municipalities:["Luena","Camanongue","Cameia","Léua"]},
  "Moxico Leste": {lat:-11.8,lng:22.0,municipalities:["Cazombo","Alto Zambeze","Luacano"]},
  "Namibe": {lat:-15.2,lng:12.15,municipalities:["Moçâmedes","Tômbwa","Bibala","Virei"]},
  "Uíge": {lat:-7.6,lng:15.1,municipalities:["Uíge","Negage","Damba","Songo","Puri"]},
  "Zaire": {lat:-6.3,lng:13.5,municipalities:["Mbanza Kongo","Soyo","N'zeto","Cuimba"]}
};

const occurrences = [
  {title:"Pedido de apoio alimentar", meta:"Luanda · Belas", desc:"Comunicação encaminhada para a organização.", type:"need"},
  {title:"Oferta de materiais escolares", meta:"Icolo e Bengo", desc:"Recurso disponível para correspondência.", type:"resource"},
  {title:"Necessidade de assistência médica", meta:"Huambo", desc:"Comunicação compatível com serviços prestados.", type:"need"},
  {title:"Voluntários disponíveis", meta:"Benguela", desc:"Capacidade declarada por parceiro.", type:"resource"}
];

const projects = [
  {name:"Escola para Todos", area:"Luanda · Icolo e Bengo", period:"Jan–Dez 2025", status:"active", progress:72, desc:"Distribuição de materiais escolares e formação de professores.", objective:"Reduzir abandono escolar", resources:"Materiais, voluntários", results:"500 alunos apoiados"},
  {name:"Saúde na Comunidade", area:"Huambo", period:"Mar–Nov 2025", status:"planning", progress:35, desc:"Assistência médica comunitária e sensibilização.", objective:"Melhorar acesso a cuidados básicos", resources:"Serviços profissionais, logística", results:"12 postos móveis"},
  {name:"Água Limpa", area:"Cuanza Sul", period:"2024", status:"completed", progress:100, desc:"Instalação de pontos de água.", objective:"Água segura", resources:"Equipamentos", results:"8 pontos instalados"}
];

const needs = [
  {need:"Apoio alimentar", province:"Luanda", municipality:"Belas", priority:"Alta", status:"Aberta"},
  {need:"Assistência médica", province:"Huambo", municipality:"Huambo", priority:"Alta", status:"Em análise"},
  {need:"Materiais escolares", province:"Icolo e Bengo", municipality:"Icolo e Bengo", priority:"Média", status:"Aberta"},
  {need:"Apoio logístico", province:"Benguela", municipality:"Lobito", priority:"Baixa", status:"Resolvida"}
];

const resources = [
  {type:"Voluntários", desc:"25 voluntários disponíveis", area:"Luanda · Luanda"},
  {type:"Equipamentos", desc:"2 geradores", area:"Huambo · Huambo"},
  {type:"Apoio alimentar", desc:"Cabazes semanais", area:"Benguela · Lobito"},
  {type:"Serviços profissionais", desc:"Médicos voluntários", area:"Luanda · Viana"}
];

const collaborations = [
  {from:"ONG Luz do Saber", need:"Materiais escolares", area:"Icolo e Bengo", status:"Pendente"},
  {from:"Rede Saúde Angola", need:"Assistência médica", area:"Huambo", status:"Pendente"},
  {from:"Associação Nova Vida", need:"Apoio alimentar", area:"Luanda · Belas", status:"Aceite"}
];

const partners = [
  {name:"ONG Luz do Saber", area:"Educação", status:"Ativa"},
  {name:"Rede Saúde Angola", area:"Saúde", status:"Ativa"},
  {name:"Associação Nova Vida", area:"Proteção Social", status:"Ativa"}
];

const history = [
  {date:"Hoje, 09:42", event:"Assistência confirmada — Luanda · Belas"},
  {date:"Ontem, 16:10", event:"Novo pedido de colaboração — Huambo"},
  {date:"12/02/2025", event:"Projeto “Água Limpa” concluído — Cuanza Sul"}
];

/* Mapa de assistência — pontos confirmados */
const mapPoints = [
  {name:"Projeto Escola para Todos", lat:-8.84, lng:13.23, type:"projects", province:"Luanda"},
  {name:"Serviço de assistência médica", lat:-12.77, lng:15.74, type:"services", province:"Huambo"},
  {name:"Necessidade: apoio alimentar", lat:-8.91, lng:13.18, type:"needs", province:"Luanda"},
  {name:"Projeto Água Limpa", lat:-10.5, lng:14.9, type:"projects", province:"Cuanza Sul"}
];

/* Radar data (simulado) */
let radarSimulated = true;
let radarImpactData = [78, 65, 82, 54, 71, 60];
let radarCoverageData = [70, 55, 68, 80, 62, 58];

/* =========================================================
   3. UTILIDADES
   ========================================================= */
function showToast(msg, type='success'){
  const div = document.createElement('div');
  div.className = `alert alert-${type} position-fixed`;
  div.style.cssText = 'top:20px;right:20px;z-index:2000;min-width:260px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.2);';
  div.innerHTML = msg;
  document.body.appendChild(div);
  setTimeout(()=>div.remove(), 3200);
}

function openProfileModal(){ new bootstrap.Modal(document.getElementById('profileModal')).show(); renderUserAvatarGallery(); }
function openPasswordModal(){ new bootstrap.Modal(document.getElementById('passwordModal')).show(); }
function openPreferencesModal(){ new bootstrap.Modal(document.getElementById('preferencesModal')).show(); }
function openSecurityModal(){ new bootstrap.Modal(document.getElementById('securityModal')).show(); }
function openPrivacyModal(){ new bootstrap.Modal(document.getElementById('privacyModal')).show(); }
function openTermsModal(){ new bootstrap.Modal(document.getElementById('termsModal')).show(); }
function openContactModal(){ new bootstrap.Modal(document.getElementById('contactModal')).show(); }
function logout(){ if(confirm('Terminar sessão?')){ localStorage.removeItem('kimbara_user'); location.reload(); } }

/* =========================================================
   4. SAUDAÇÃO DINÂMICA
   ========================================================= */
function getGreetingKey(){
  const h = new Date().getHours();
  if(h >= 0 && h < 6) return 'greeting_madrugada';
  if(h >= 6 && h < 12) return 'greeting_dia';
  if(h >= 12 && h < 18) return 'greeting_tarde';
  return 'greeting_noite';
}
function updateGreeting(){
  const name = state.user.name || 'Utilizador';
  const g = t(getGreetingKey());
  document.getElementById('greetingText').textContent = g;
  document.getElementById('greetingName').textContent = name;
  document.getElementById('heroGreeting').textContent = `${g}, ${name}.`;
  document.getElementById('sidebarUserName').textContent = name;
  document.getElementById('sidebarUserRole').textContent = state.user.role || t('role_admin');
}

/* =========================================================
   5. AVATAR DO UTILIZADOR
   ========================================================= */
const defaultUserAvatars = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Bruno",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Carla",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Filipe"
];

function renderUserAvatarGallery(){
  const gallery = document.getElementById('userAvatarGallery');
  gallery.innerHTML = '';
  defaultUserAvatars.forEach(src=>{
    const img = document.createElement('img');
    img.src = src;
    img.className = 'av-option' + (state.user.avatar === src ? ' selected' : '');
    img.onclick = ()=>{ state.user.avatar = src; document.getElementById('profilePreview').src = src; renderUserAvatarGallery(); };
    gallery.appendChild(img);
  });
}

function applyUserAvatar(){
  const src = state.user.avatar;
  document.getElementById('sidebarUserAvatar').src = src;
  document.getElementById('topbarUserAvatar').src = src;
  document.getElementById('profilePreview').src = src;
  localStorage.setItem('kimbara_user', JSON.stringify(state.user));
}

function saveUserProfile(){
  state.user.name = document.getElementById('profileNameInput').value || 'Utilizador';
  state.user.email = document.getElementById('profileEmailInput').value;
  state.user.role = document.getElementById('profileRoleInput').value || 'Administrador';
  applyUserAvatar();
  updateGreeting();
  bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
  showToast('Perfil atualizado.');
}

function removeUserAvatar(){
  state.user.avatar = "https://ui-avatars.com/api/?name=" + encodeURIComponent(state.user.name) + "&background=059669&color=fff&size=128";
  applyUserAvatar();
  renderUserAvatarGallery();
}

document.getElementById('profileUpload').addEventListener('change', function(e){
  const file = e.target.files[0];
  if(!file) return;
  if(!file.type.startsWith('image/')){ showToast('Apenas imagens são permitidas.','danger'); return; }
  if(file.size > 2*1024*1024){ showToast('Imagem demasiado grande (máx. 2 MB).','danger'); return; }
  const reader = new FileReader();
  reader.onload = ev=>{
    state.user.avatar = ev.target.result;
    document.getElementById('profilePreview').src = ev.target.result;
    renderUserAvatarGallery();
  };
  reader.readAsDataURL(file);
});

/* =========================================================
   6. AVATAR NEXA (independente)
   ========================================================= */
const nexaAvatars = [
  "https://api.dicebear.com/7.x/bottts/svg?seed=KIMBARA",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA1",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA2",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA3",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA4",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA5",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA6",
  "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA7"
];

function renderNexaAvatarGallery(){
  const gallery = document.getElementById('nexaAvatarGallery');
  gallery.innerHTML = '';
  nexaAvatars.forEach(src=>{
    const img = document.createElement('img');
    img.src = src;
    img.className = 'av-option' + (state.nexaAvatar === src ? ' selected' : '');
    img.onclick = ()=>{ state.nexaAvatar = src; saveNexaAvatar(); renderNexaAvatarGallery(); };
    gallery.appendChild(img);
  });
}

function saveNexaAvatar(){
  localStorage.setItem('kimbara_nexa_avatar', state.nexaAvatar);
  document.getElementById('nexaFabAvatar').src = state.nexaAvatar;
  document.getElementById('nexaHeaderAvatar').src = state.nexaAvatar;
  showToast('Avatar da NEXA atualizado.');
}

function openNexaSettings(){
  renderNexaAvatarGallery();
  new bootstrap.Modal(document.getElementById('nexaAvatarModal')).show();
}

document.getElementById('nexaAvatarUpload').addEventListener('change', function(e){
  const file = e.target.files[0];
  if(!file) return;
  if(!file.type.startsWith('image/')){ showToast('Apenas imagens.','danger'); return; }
  if(file.size > 2*1024*1024){ showToast('Máx. 2 MB.','danger'); return; }
  const reader = new FileReader();
  reader.onload = ev=>{ state.nexaAvatar = ev.target.result; saveNexaAvatar(); renderNexaAvatarGallery(); };
  reader.readAsDataURL(file);
});

/* =========================================================
   7. SIDEBAR / NAVEGAÇÃO
   ========================================================= */
document.querySelectorAll('#sidebarNav .nav-link').forEach(link=>{
  link.addEventListener('click', ()=>{
    document.querySelectorAll('#sidebarNav .nav-link').forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
    const sec = link.getAttribute('data-section');
    state.activeSection = sec;
    document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
    const target = document.getElementById('section-' + sec);
    if(target) target.classList.add('active');
    if(window.innerWidth < 992) closeMobileSidebar();
    if(sec === 'map') setTimeout(()=>map && map.invalidateSize(), 150);
    if(sec === 'reports') setTimeout(initRadars, 150);
  });
});

document.getElementById('collapseSidebarBtn').addEventListener('click', ()=>{
  const sb = document.getElementById('sidebar');
  const mc = document.getElementById('mainContent');
  sb.classList.toggle('collapsed');
  mc.classList.toggle('expanded');
});

document.getElementById('hamburgerBtn').addEventListener('click', ()=>{
  document.getElementById('sidebar').classList.add('mobile-open');
  document.getElementById('sidebarOverlay').classList.add('visible');
});
function closeMobileSidebar(){
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sidebarOverlay').classList.remove('visible');
}
document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);

/* Submenu do perfil — agora funciona sem clipping */
document.getElementById('sidebarUserAvatar').addEventListener('click', (e)=>{
  e.stopPropagation();
  document.getElementById('profileSubmenu').classList.toggle('show');
});
document.addEventListener('click', (e)=>{
  const sub = document.getElementById('profileSubmenu');
  if(!sub.contains(e.target) && e.target.id !== 'sidebarUserAvatar') sub.classList.remove('show');
});

/* =========================================================
   8. TEMA / IDIOMA / PESQUISA / NOTIFICAÇÕES
   ========================================================= */
document.getElementById('themeToggle').addEventListener('click', ()=>{
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
  localStorage.setItem('kimbara_theme', dark ? 'light' : 'dark');
});
if(localStorage.getItem('kimbara_theme') === 'dark') document.documentElement.setAttribute('data-theme','dark');

document.getElementById('langSelector').value = currentLang;
document.getElementById('langSelector').addEventListener('change', e=>{
  currentLang = e.target.value;
  localStorage.setItem('kimbara_lang', currentLang);
  applyTranslations();
});

document.getElementById('globalSearch').addEventListener('input', e=>{
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('.section.active .project-card, .section.active .occurrence-item, .section.active .campaign-card').forEach(el=>{
    el.style.display = el.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});

document.getElementById('notifBtn').addEventListener('click', ()=>{
  showToast('<b>3 notificações:</b><br>• Novo pedido de colaboração<br>• Comunicação encaminhada<br>• Relatório disponível', 'info');
  document.getElementById('notifBadge').style.display = 'none';
});

/* =========================================================
   9. RENDERIZAÇÃO DAS SECÇÕES
   ========================================================= */
function renderOccurrences(){
  const el = document.getElementById('occurrencesList');
  el.innerHTML = occurrences.map(o=>`
    <div class="occurrence-item">
      <div class="occ-header">
        <span class="occ-title">${o.title}</span>
        <span class="badge ${o.type==='need'?'bg-warning text-dark':'bg-success'}">${o.type==='need'?'Necessidade':'Recurso'}</span>
      </div>
      <div class="occ-meta"><span><i class="fa-solid fa-location-dot me-1"></i>${o.meta}</span></div>
      <div class="occ-desc">${o.desc}</div>
    </div>
  `).join('');
}

function projectCardHTML(p){
  const statusLabel = p.status==='active'?'Ativo':p.status==='planning'?'Planeamento':'Concluído';
  return `<div class="col-md-6 col-lg-4">
    <div class="project-card">
      <span class="project-status ${p.status}">${statusLabel}</span>
      <h6>${p.name}</h6>
      <div class="project-desc">${p.desc}</div>
      <div class="project-progress"><div class="bar" style="width:${p.progress}%"></div></div>
      <div class="project-meta"><span><i class="fa-solid fa-location-dot me-1"></i>${p.area}</span><span>${p.period}</span></div>
    </div>
  </div>`;
}

function renderProjects(){
  document.getElementById('overviewProjects').innerHTML = projects.slice(0,3).map(projectCardHTML).join('');
  document.getElementById('projectsList').innerHTML = projects.map(projectCardHTML).join('');
}

function renderNeeds(){
  document.getElementById('needsTableBody').innerHTML = needs.map((n,i)=>`
    <tr>
      <td>${i+1}</td><td>${n.need}</td><td>${n.province}</td><td>${n.municipality}</td>
      <td><span class="badge ${n.priority==='Alta'?'bg-danger':n.priority==='Média'?'bg-warning text-dark':'bg-secondary'}">${n.priority}</span></td>
      <td>${n.status}</td>
    </tr>`).join('');
}

function renderResources(){
  document.getElementById('resourcesList').innerHTML = resources.map(r=>`
    <div class="col-md-6 col-lg-3">
      <div class="impact-metric">
        <i class="fa-solid fa-box"></i>
        <div class="impact-metric-value" style="font-size:1rem;">${r.type}</div>
        <div class="impact-metric-label">${r.desc}<br><small>${r.area}</small></div>
      </div>
    </div>`).join('');
}

function renderCollab(){
  document.getElementById('collabList').innerHTML = collaborations.map(c=>`
    <div class="occurrence-item">
      <div class="occ-header">
        <span class="occ-title">${c.from}</span>
        <span class="badge ${c.status==='Aceite'?'bg-success':'bg-warning text-dark'}">${c.status}</span>
      </div>
      <div class="occ-meta"><span><i class="fa-solid fa-handshake me-1"></i>${c.need}</span><span><i class="fa-solid fa-location-dot me-1"></i>${c.area}</span></div>
    </div>`).join('');
}

function renderPartners(){
  document.getElementById('partnersList').innerHTML = partners.map(p=>`
    <div class="col-md-4">
      <div class="impact-metric">
        <i class="fa-solid fa-handshake-angle"></i>
        <div class="impact-metric-value" style="font-size:1.1rem;">${p.name}</div>
        <div class="impact-metric-label">${p.area} · ${p.status}</div>
      </div>
    </div>`).join('');
}

function renderHistory(){
  document.getElementById('historyList').innerHTML = history.map(h=>`
    <div class="occurrence-item">
      <div class="occ-meta"><span><i class="fa-regular fa-clock me-1"></i>${h.date}</span></div>
      <div class="occ-desc">${h.event}</div>
    </div>`).join('');
}

function renderBeneficiaries(){
  const data = [
    {label:"Famílias apoiadas", value:"1.240"},
    {label:"Crianças acompanhadas", value:"860"},
    {label:"Idosos assistidos", value:"310"},
    {label:"Formações realizadas", value:"48"}
  ];
  document.getElementById('beneficiariesSummary').innerHTML = data.map(d=>`
    <div class="col-6 col-lg-3">
      <div class="impact-metric">
        <i class="fa-solid fa-people-group"></i>
        <div class="impact-metric-value">${d.value}</div>
        <div class="impact-metric-label">${d.label}</div>
      </div>
    </div>`).join('');
}

function renderImpactMetrics(){
  const data = [
    {icon:"fa-diagram-project", value:"12", label:"Projetos ativos"},
    {icon:"fa-circle-check", value:"156", label:"Assistências confirmadas"},
    {icon:"fa-users", value:"1.240", label:"Famílias apoiadas"},
    {icon:"fa-location-dot", value:"21", label:"Províncias cobertas"}
  ];
  document.getElementById('impactMetrics').innerHTML = data.map(d=>`
    <div class="col-6 col-lg-3">
      <div class="impact-metric">
        <i class="fa-solid ${d.icon}"></i>
        <div class="impact-metric-value">${d.value}</div>
        <div class="impact-metric-label">${d.label}</div>
      </div>
    </div>`).join('');
}

/* =========================================================
   10. FORMULÁRIOS
   ========================================================= */
function saveOrgProfile(){
  showToast('Perfil institucional guardado.');
}

function addProject(){
  const name = document.getElementById('projName').value.trim();
  if(!name){ showToast('Indique o nome do projeto.','danger'); return; }
  projects.unshift({
    name,
    area: document.getElementById('projArea').value || 'Angola',
    period: document.getElementById('projPeriod').value || '2025',
    status:'planning', progress:10,
    desc: document.getElementById('projObjective').value || 'Projeto em preparação.',
    objective: document.getElementById('projObjective').value,
    resources:'—', results: document.getElementById('projResults').value || '—'
  });
  renderProjects();
  document.getElementById('projectForm').reset();
  showToast('Projeto adicionado.');
}

function addResource(){
  const desc = document.getElementById('resDesc').value.trim();
  if(!desc){ showToast('Descreva o recurso.','danger'); return; }
  const typeSel = document.getElementById('resType');
  resources.unshift({
    type: typeSel.options[typeSel.selectedIndex].textContent,
    desc,
    area: document.getElementById('resArea').value || 'Angola'
  });
  renderResources();
  document.getElementById('resourceForm').reset();
  showToast('Recurso declarado.');
}

function changePassword(){
  const p1 = document.getElementById('newPass1').value;
  const p2 = document.getElementById('newPass2').value;
  if(!p1 || p1 !== p2){ showToast('As senhas não coincidem.','danger'); return; }
  document.getElementById('newPass1').value=''; document.getElementById('newPass2').value='';
  bootstrap.Modal.getInstance(document.getElementById('passwordModal')).hide();
  showToast('Senha alterada com sucesso.');
}

/* =========================================================
   11. MAPA + GOOGLE MAPS LINK
   ========================================================= */
let map = null;
function initMap(){
  map = L.map('assistMap').setView([-12.5, 17.5], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);
  renderMapPoints();
}

function renderMapPoints(){
  if(!map) return;
  map.eachLayer(layer=>{ if(layer instanceof L.Marker) map.removeLayer(layer); });
  const colors = {projects:'#10b981', services:'#3b82f6', needs:'#f59e0b'};
  mapPoints.forEach(p=>{
    const marker = L.circleMarker([p.lat, p.lng], {
      radius: 9, color: '#fff', weight: 2, fillColor: colors[p.type] || '#10b981', fillOpacity: 0.9
    }).addTo(map);
    marker.bindPopup(`<b>${p.name}</b><br>${p.province}<br>
      <a target="_blank" href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}">Abrir no Google Maps</a>`);
  });
}

function populateProvinceSelect(){
  const sel = document.getElementById('provinceSelect');
  sel.innerHTML = '<option value="">—</option>' + Object.keys(PROVINCES).map(p=>`<option value="${p}">${p}</option>`).join('');
  sel.addEventListener('change', ()=>{
    const mSel = document.getElementById('municipalitySelect');
    const prov = sel.value;
    mSel.innerHTML = prov ? PROVINCES[prov].municipalities.map(m=>`<option value="${m}">${m}</option>`).join('') : '<option value="">—</option>';
  });
}

function locateOnMap(){
  const prov = document.getElementById('provinceSelect').value;
  const mun = document.getElementById('municipalitySelect').value;
  if(!prov){ showToast('Selecione uma província.','danger'); return; }
  const coords = PROVINCES[prov];
  if(map){ map.setView([coords.lat, coords.lng], 8); }
  showToast(`Localização: ${prov}${mun ? ' · ' + mun : ''}. <a target="_blank" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(prov + ' ' + (mun||'') + ' Angola')}">Abrir no Google Maps</a>`, 'info');
}

/* =========================================================
   12. RADAR CHARTS (Chart.js)
   ========================================================= */
let radarImpactChart = null;
let radarCoverageChart = null;

function initRadars(){
  const ctx1 = document.getElementById('radarImpact');
  const ctx2 = document.getElementById('radarCoverage');
  if(!ctx1 || !ctx2) return;

  if(radarImpactChart) radarImpactChart.destroy();
  if(radarCoverageChart) radarCoverageChart.destroy();

  radarImpactChart = new Chart(ctx1, {
    type: 'radar',
    data: {
      labels: ['Projetos','Assistências','Famílias','Voluntários','Recursos','Impacto'],
      datasets: [{
        label: radarSimulated ? 'Dados simulados' : 'Dados reais',
        data: radarImpactData,
        fill: true,
        backgroundColor: 'rgba(16,185,129,0.25)',
        borderColor: '#059669',
        pointBackgroundColor: '#059669'
      }]
    },
    options: {
      responsive: true,
      scales: { r: { beginAtZero: true, max: 100 } },
      plugins: { legend: { position: 'bottom' } }
    }
  });

  radarCoverageChart = new Chart(ctx2, {
    type: 'radar',
    data: {
      labels: ['Luanda','Huambo','Benguela','Cuanza Sul','Icolo e Bengo','Huíla'],
      datasets: [{
        label: radarSimulated ? 'Cobertura simulada' : 'Cobertura real',
        data: radarCoverageData,
        fill: true,
        backgroundColor: 'rgba(59,130,246,0.25)',
        borderColor: '#3b82f6',
        pointBackgroundColor: '#3b82f6'
      }]
    },
    options: {
      responsive: true,
      scales: { r: { beginAtZero: true, max: 100 } },
      plugins: { legend: { position: 'bottom' } }
    }
  });
}

function resetRadarData(){
  radarSimulated = true;
  radarImpactData = [78, 65, 82, 54, 71, 60];
  radarCoverageData = [70, 55, 68, 80, 62, 58];
  initRadars();
  showToast('Dados simulados reinicializados.');
}

function loadRealRadarData(){
  radarSimulated = false;
  // Exemplo: dados derivados da base (substituir por chamada real)
  radarImpactData = [88, 74, 91, 66, 79, 72];
  radarCoverageData = [85, 62, 75, 88, 70, 64];
  initRadars();
  showToast('Dados reais carregados.');
}

/* =========================================================
   13. NEXA — CHATBOT
   ========================================================= */
const nexaWindow = document.getElementById('nexaWindow');
const chatBody = document.getElementById('chatBody');
const nexaInput = document.getElementById('nexaInput');

function toggleNexaWindow(){
  nexaWindow.classList.toggle('open');
  if(nexaWindow.classList.contains('open') && chatBody.children.length === 0){
    renderNexaHistory();
  }
}

document.getElementById('nexaFab').addEventListener('click', toggleNexaWindow);

function updateNexaStatus(status){
  const el = document.getElementById('nexaStatus');
  const fab = document.getElementById('nexaFabStatus');
  el.classList.remove('busy');
  fab.classList.remove('busy','off');
  if(status === 'busy'){
    el.classList.add('busy');
    fab.classList.add('busy');
    el.innerHTML = `<span class="dot"></span> ${t('nexa_busy')}`;
  } else if(status === 'offline'){
    fab.classList.add('off');
    el.innerHTML = `<span class="dot"></span> ${t('nexa_offline')}`;
  } else {
    el.innerHTML = `<span class="dot"></span> ${t('nexa_available')}`;
  }
}

function setNexaMode(mode){
  state.nexaMode = mode;
  localStorage.setItem('kimbara_nexa_mode', mode);
  document.getElementById('modeTextBtn').classList.toggle('active', mode === 'text');
  document.getElementById('modeAudioBtn').classList.toggle('active', mode === 'audio');
}

function renderNexaHistory(){
  chatBody.innerHTML = '';
  state.nexaHistory.forEach(m=>appendNexaMessage(m.role, m.text, m.audio, false));
  if(state.nexaHistory.length === 0){
    appendNexaMessage('assistant', 'Olá! Sou a NEXA. Posso resumir projetos, identificar necessidades compatíveis, ajudar a preparar relatórios e sugerir colaborações.', null, false);
  }
  chatBody.scrollTop = chatBody.scrollHeight;
}

function appendNexaMessage(role, text, audioUrl, save = true){
  if(save){
    state.nexaHistory.push({role, text, audio: audioUrl});
    localStorage.setItem('kimbara_nexa_history', JSON.stringify(state.nexaHistory));
  }
  const msg = document.createElement('div');
  msg.className = 'msg ' + (role === 'user' ? 'user' : 'assistant');
  const avatar = role === 'user' ? state.user.avatar : state.nexaAvatar;
  msg.innerHTML = `
    <img class="msg-avatar" src="${avatar}" alt="">
    <div class="bubble">${text}${audioUrl ? `<div class="audio-msg mt-1"><audio controls src="${audioUrl}"></audio></div>` : ''}</div>
  `;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function clearNexaHistory(){
  state.nexaHistory = [];
  localStorage.removeItem('kimbara_nexa_history');
  chatBody.innerHTML = '';
  renderNexaHistory();
  showToast('Histórico da NEXA limpo.');
}

/* Voz */
function speak(text){
  if(!document.getElementById('nexaVoiceEnabled').checked) return;
  if(!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = currentLang === 'pt' ? 'pt-PT' : currentLang === 'en' ? 'en-GB' : currentLang === 'fr' ? 'fr-FR' : currentLang === 'es' ? 'es-ES' : 'pt-PT';
  utter.volume = parseFloat(document.getElementById('nexaVolume').value);
  utter.rate = parseFloat(document.getElementById('nexaRate').value);
  const voices = window.speechSynthesis.getVoices();
  const female = voices.find(v => v.lang.startsWith(utter.lang.slice(0,2)) && /female|feminina|mulher/i.test(v.name));
  if(female) utter.voice = female;
  window.speechSynthesis.speak(utter);
}

/* Resposta da NEXA */
function nexaReply(userText){
  const lower = userText.toLowerCase();
  let reply = '';

  if(lower.includes('projeto') || lower.includes('project')){
    reply = `Resumo de projetos: ${projects.length} projetos registados. ${projects.map(p=>`“${p.name}” (${p.area}) — ${p.progress}%`).join('; ')}.`;
  } else if(lower.includes('necessidade') || lower.includes('need')){
    reply = `Necessidades identificadas: ${needs.map(n=>`${n.need} em ${n.province}/${n.municipality} (${n.priority})`).join('; ')}.`;
  } else if(lower.includes('relatório') || lower.includes('report')){
    reply = 'Posso ajudar a preparar o relatório de impacto. Os indicadores principais são: 12 projetos ativos, 156 assistências confirmadas, 1.240 famílias apoiadas e cobertura em 21 províncias.';
  } else if(lower.includes('indicador') || lower.includes('impacto')){
    reply = 'Os indicadores de impacto incluem: taxa de execução dos projetos, assistências confirmadas, famílias apoiadas e cobertura provincial. Os gráficos de radar na secção de relatórios mostram a evolução.';
  } else if(lower.includes('colabora') || lower.includes('parceiro')){
    reply = `Sugestões de colaboração: ${collaborations.map(c=>`${c.from} — ${c.need} (${c.area})`).join('; ')}.`;
  } else if(lower.includes('mapa') || lower.includes('local') || lower.includes('província') || lower.includes('município')){
    reply = 'Posso abrir o mapa de assistência. Selecione a província e o município na secção “Mapa de assistência” ou peça-me para localizar um serviço.';
    const provMatch = Object.keys(PROVINCES).find(p=>lower.includes(p.toLowerCase()));
    if(provMatch){
      document.querySelector('[data-section="map"]').click();
      setTimeout(()=>{ if(map) map.setView([PROVINCES[provMatch].lat, PROVINCES[provMatch].lng], 8); }, 300);
    }
  } else if(lower.includes('olá') || lower.includes('oi') || lower.includes('hello')){
    reply = `Olá, ${state.user.name}! Como posso ajudar no KIMBARA?`;
  } else {
    reply = 'Posso ajudar com: resumo de projetos, identificação de necessidades compatíveis, preparação de relatórios, explicação de indicadores de impacto, sugestões de colaboração e localização de serviços no mapa.';
  }

  updateNexaStatus('busy');
  setTimeout(()=>{
    updateNexaStatus('available');
    const mode = state.nexaMode;
    if(mode === 'audio'){
      appendNexaMessage('assistant', reply, null, true);
      speak(reply);
    } else {
      appendNexaMessage('assistant', reply, null, true);
      speak(reply);
    }
  }, 600);
}

function sendNexaMessage(){
  const text = nexaInput.value.trim();
  if(!text) return;
  appendNexaMessage('user', text, null, true);
  nexaInput.value = '';
  nexaReply(text);
}
document.getElementById('nexaSendBtn').addEventListener('click', sendNexaMessage);
nexaInput.addEventListener('keydown', e=>{ if(e.key === 'Enter') sendNexaMessage(); });

/* Microfone */
let mediaRecorder = null;
let audioChunks = [];
document.getElementById('nexaMicBtn').addEventListener('click', async ()=>{
  const btn = document.getElementById('nexaMicBtn');
  if(mediaRecorder && mediaRecorder.state === 'recording'){
    mediaRecorder.stop();
    btn.classList.remove('recording');
    return;
  }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    mediaRecorder.ondataavailable = e=>audioChunks.push(e.data);
    mediaRecorder.onstop = ()=>{
      const blob = new Blob(audioChunks, {type:'audio/webm'});
      const url = URL.createObjectURL(blob);
      appendNexaMessage('user', '🎤 Mensagem de áudio', url, true);
      nexaReply('mensagem de áudio recebida');
      stream.getTracks().forEach(t=>t.stop());
    };
    mediaRecorder.start();
    btn.classList.add('recording');
  } catch(err){
    showToast('Microfone indisponível.','danger');
  }
});

/* =========================================================
   14. INICIALIZAÇÃO
   ========================================================= */
document.getElementById('year').textContent = new Date().getFullYear();
applyUserAvatar();
setNexaMode(state.nexaMode);
document.getElementById('nexaFabAvatar').src = state.nexaAvatar;
document.getElementById('nexaHeaderAvatar').src = state.nexaAvatar;

renderOccurrences();
renderProjects();
renderNeeds();
renderResources();
renderCollab();
renderPartners();
renderHistory();
renderBeneficiaries();
renderImpactMetrics();
populateProvinceSelect();
applyTranslations();
updateGreeting();

window.addEventListener('load', ()=>{
  initMap();
  setTimeout(()=>{ if(map) map.invalidateSize(); }, 300);
  initRadars();
  renderNexaHistory();
  if(state.nexaHistory.length === 0){
    setTimeout(()=>{ if(nexaWindow.classList.contains('open')) renderNexaHistory(); }, 100);
  }
});
