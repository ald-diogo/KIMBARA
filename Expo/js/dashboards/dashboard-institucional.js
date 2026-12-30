/* ============================================================
   KIMBARA — MÓDULO GESTOR DE EQUIPA
   Tudo num único ficheiro, funcional e fiel ao design.
   ============================================================ */

/* ---------- DADOS SIMULADOS (substituíveis por reais) ---------- */
const KIMBARA = {
    user: {
        name: "António",
        avatar: "https://ui-avatars.com/api/?name=Ant%C3%B3nio&background=3b82f6&color=fff&rounded=true",
        role: "Gestor de Equipa"
    },
    nexa: {
        avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA",
        voiceEnabled: true,
        volume: 0.9,
        speed: 1,
        responseMode: "text",
        state: "available"
    },
    teams: [
        { id: "EQ-01", name: "Equipa Alfa", resp: "Ana Sousa", members: 6, specialty: "Emergência Médica", area: "Luanda", availability: "Disponível", contacts: "alfa@kimbara.ao" },
        { id: "EQ-02", name: "Equipa Bravo", resp: "Carlos Pinto", members: 5, specialty: "Combate a Incêndios", area: "Benguela", availability: "Em serviço", contacts: "bravo@kimbara.ao" },
        { id: "EQ-03", name: "Equipa Charlie", resp: "Marta Lopes", members: 7, specialty: "Proteção Civil", area: "Huambo", availability: "Disponível", contacts: "charlie@kimbara.ao" },
        { id: "EQ-04", name: "Equipa Delta", resp: "João Manuel", members: 4, specialty: "Logística", area: "Huíla", availability: "Indisponível", contacts: "delta@kimbara.ao" },
        { id: "EQ-05", name: "Equipa Echo", resp: "Rita Bento", members: 6, specialty: "Resgate", area: "Cabinda", availability: "Disponível", contacts: "echo@kimbara.ao" }
    ],
    tasks: [
        { ref: "TAR-101", desc: "Intervenção em zona inundada", priority: "Alta", location: "Luanda", deadline: "2026-01-20", team: "EQ-01", status: "Pendente" },
        { ref: "TAR-102", desc: "Combate a incêndio florestal", priority: "Crítica", location: "Benguela", deadline: "2026-01-18", team: "EQ-02", status: "Em execução" },
        { ref: "TAR-103", desc: "Distribuição de mantimentos", priority: "Média", location: "Huambo", deadline: "2026-01-25", team: "EQ-03", status: "Concluída" },
        { ref: "TAR-104", desc: "Resgate em zona montanhosa", priority: "Alta", location: "Huíla", deadline: "2026-01-22", team: "", status: "Sem responsável" },
        { ref: "TAR-105", desc: "Apoio logístico em Cabinda", priority: "Baixa", location: "Cabinda", deadline: "2026-01-30", team: "EQ-05", status: "Pendente" },
        { ref: "TAR-106", desc: "Vistoria de infraestruturas", priority: "Média", location: "Luanda", deadline: "2026-01-19", team: "EQ-01", status: "Atribuída" }
    ],
    /* 18 províncias de Angola com coordenadas e municípios (amostra real) */
    provinces: [
        { name: "Bengo", lat: -8.5, lng: 13.7, risk: "low", municipalities: ["Caxito", "Ambriz", "Dande", "Icolo e Bengo", "Muxima"] },
        { name: "Benguela", lat: -12.58, lng: 13.41, risk: "high", municipalities: ["Benguela", "Lobito", "Catumbela", "Cubal", "Ganda"] },
        { name: "Bié", lat: -12.5, lng: 17.5, risk: "medium", municipalities: ["Kuito", "Camacupa", "Chitembo", "Cuemba"] },
        { name: "Cabinda", lat: -5.55, lng: 12.2, risk: "medium", municipalities: ["Cabinda", "Cacongo", "Buco Zau", "Belize"] },
        { name: "Cuando Cubango", lat: -15.5, lng: 19.0, risk: "low", municipalities: ["Menongue", "Cuito Cuanavale", "Mavinga", "Rivungo"] },
        { name: "Cuanza Norte", lat: -9.3, lng: 14.9, risk: "medium", municipalities: ["N'dalatando", "Cambambe", "Golungo Alto", "Lucala"] },
        { name: "Cuanza Sul", lat: -10.5, lng: 14.7, risk: "medium", municipalities: ["Sumbe", "Porto Amboim", "Gabela", "Waku Kungo"] },
        { name: "Cunene", lat: -16.5, lng: 15.5, risk: "low", municipalities: ["Ondjiva", "Cahama", "Namacunde", "Cuvelai"] },
        { name: "Huambo", lat: -12.77, lng: 15.74, risk: "high", municipalities: ["Huambo", "Caála", "Longonjo", "Bailundo"] },
        { name: "Huíla", lat: -14.9, lng: 14.5, risk: "mediumhigh", municipalities: ["Lubango", "Matala", "Kuvango", "Humpata"] },
        { name: "Luanda", lat: -8.84, lng: 13.23, risk: "veryhigh", municipalities: ["Luanda", "Cazenga", "Viana", "Cacuaco", "Icolo e Bengo"] },
        { name: "Lunda Norte", lat: -8.5, lng: 19.5, risk: "low", municipalities: ["Dundo", "Lucapa", "Cuango", "Lubalo"] },
        { name: "Lunda Sul", lat: -10.0, lng: 20.5, risk: "low", municipalities: ["Saurimo", "Cacolo", "Dala", "Muconda"] },
        { name: "Malanje", lat: -9.54, lng: 16.34, risk: "medium", municipalities: ["Malanje", "Cacuso", "Calandula", "Massango"] },
        { name: "Moxico", lat: -13.5, lng: 21.5, risk: "low", municipalities: ["Luena", "Cameia", "Luchazes", "Luau"] },
        { name: "Namibe", lat: -15.2, lng: 12.15, risk: "medium", municipalities: ["Moçâmedes", "Tômbua", "Bibala", "Virei"] },
        { name: "Uíge", lat: -7.6, lng: 15.05, risk: "medium", municipalities: ["Uíge", "Negage", "Songo", "Damba"] },
        { name: "Zaire", lat: -6.27, lng: 14.24, risk: "low", municipalities: ["M'banza Kongo", "Soyo", "N'zeto", "Cuimba"] }
    ],
    notifications: [
        { id: 1, title: "Nova tarefa atribuída", desc: "TAR-101 atribuída à Equipa Alfa", time: "há 5 min" },
        { id: 2, title: "Prazo a aproximar-se", desc: "TAR-102 termina em 2 dias", time: "há 1 h" },
        { id: 3, title: "Equipa indisponível", desc: "Equipa Delta está indisponível", time: "há 3 h" }
    ],
    radarData: {
        labels: ["Emergência Médica", "Incêndios", "Proteção Civil", "Logística", "Resgate"],
        values: [85, 70, 90, 60, 78]
    }
};

/* ---------- TRADUÇÕES (todos os idiomas) ---------- */
const I18N = {
    pt: {
        logo_subtitle: "Gestor de Equipa",
        search_placeholder: "Pesquisar...",
        nav_overview: "Visão geral", nav_teams: "Equipas", nav_members: "Membros",
        nav_availability: "Disponibilidade", nav_tasks: "Tarefas", nav_assignments: "Atribuições",
        nav_schedules: "Escalas", nav_areas: "Áreas de actuação", nav_map: "Mapa",
        nav_performance: "Desempenho", nav_reports: "Relatórios",
        card_teams_registered: "Equipas registadas", card_teams_available: "Equipas disponíveis",
        card_tasks_pending: "Tarefas pendentes", card_tasks_assigned: "Tarefas atribuídas",
        card_interventions_ongoing: "Intervenções em curso", card_tasks_completed: "Tarefas concluídas",
        status_stable: "Estável",
        badge_center: "Centro de Comando",
        greeting_default: "Bom dia, Utilizador. Bem-vindo ao KIMBARA.",
        greeting_madrugada: "Boa madrugada", greeting_dia: "Bom dia",
        greeting_tarde: "Boa tarde", greeting_noite: "Boa noite",
        greeting_welcome: "Bem-vindo ao KIMBARA.",
        hero_subtitle: "Dashboard de gestão de equipas responsáveis pela execução de tarefas atribuídas.",
        map_operational: "Mapa Operacional", map_all_provinces: "Todas as províncias",
        map_legend_low: "Baixa", map_legend_high: "Alta",
        map_privacy_note: "A localização operacional respeita autorização, finalidade e política de privacidade. Não existe rastreamento oculto dos membros.",
        reports_title: "Relatórios — Desempenho por Especialidade", reports_reset: "Reinicializar dados",
        footer_privacy: "Privacidade e Proteção de Dados", footer_terms: "Termos de Utilização",
        footer_contact: "Fale Connosco", footer_connection: "Ligação ao núcleo KIMBARA",
        nexa_available: "Disponível", nexa_processing: "A processar", nexa_unavailable: "Indisponível",
        nexa_voice_enabled: "Voz activada", nexa_volume: "Volume", nexa_speed: "Velocidade",
        nexa_response_mode: "Resposta", nexa_mode_text: "Texto", nexa_mode_audio: "Áudio",
        nexa_history: "Histórico", close: "Fechar",
        nexa_placeholder: "Escreva uma mensagem...",
        nexa_avatar_gallery: "Galeria de avatares da NEXA", nexa_upload_avatar: "Carregar avatar próprio",
        profile_settings: "Perfil e Personalização", profile_upload: "Carregar fotografia",
        profile_remove: "Remover avatar", save: "Guardar",
        profile_view: "Ver Perfil", profile_avatar: "Alterar Avatar",
        profile_password: "Alterar Senha", profile_prefs: "Preferências", profile_logout: "Terminar Sessão",
        password_redirect_note: "Será redirecionado para a página de alteração de senha do KIMBARA.",
        cancel: "Cancelar", continue: "Continuar",
        notifications_title: "Notificações",
        av_voice: "Voz", av_video: "Videochamada",
        section_overview: "Visão geral", section_teams: "Equipas registadas",
        section_members: "Membros", section_availability: "Disponibilidade",
        section_tasks: "Tarefas", section_assignments: "Atribuições",
        section_schedules: "Escalas", section_areas: "Áreas de actuação",
        section_map: "Mapa", section_performance: "Desempenho", section_reports: "Relatórios",
        team_id: "Identificação", team_resp: "Responsável", team_members: "Membros",
        team_specialty: "Especialidade", team_area: "Área de actuação",
        team_availability: "Disponibilidade", team_contacts: "Contactos institucionais",
        task_ref: "Referência", task_desc: "Descrição", task_priority: "Prioridade",
        task_location: "Localização", task_deadline: "Prazo", task_team: "Equipa responsável",
        task_status: "Estado",
        nexa_greeting: "Olá! Sou a NEXA, assistente do KIMBARA. Como posso ajudar?",
        nexa_unknown: "Ainda estou a aprender sobre isso. Posso ajudar com equipas, tarefas, mapa e relatórios.",
        nexa_map_hint: "A abrir o mapa para a localização indicada...",
        nexa_teams_hint: "As equipas disponíveis são: ",
        nexa_tasks_hint: "Existem tarefas sem responsável. Recomendo atribuir a Equipa Alfa.",
        nexa_radar_hint: "O relatório de desempenho mostra os seguintes valores por especialidade: ",
        nexa_voice_female: "voz feminina em português",
        mic_started: "Microfone activado. Fale agora.",
        mic_stopped: "Microfone desactivado.",
        attach_invalid: "Anexo inválido. Apenas imagens, PDF, DOC ou DOCX até 5MB.",
        attach_ok: "Anexo protegido e validado.",
        saved: "Guardado com sucesso.",
        password_redirecting: "A redirecionar para alteração de senha...",
        logout_redirecting: "A terminar sessão...",
        central_redirect: "A redirecionar para a Central Face..."
    },
    en: {
        logo_subtitle: "Team Manager",
        search_placeholder: "Search...",
        nav_overview: "Overview", nav_teams: "Teams", nav_members: "Members",
        nav_availability: "Availability", nav_tasks: "Tasks", nav_assignments: "Assignments",
        nav_schedules: "Schedules", nav_areas: "Operating Areas", nav_map: "Map",
        nav_performance: "Performance", nav_reports: "Reports",
        card_teams_registered: "Registered teams", card_teams_available: "Available teams",
        card_tasks_pending: "Pending tasks", card_tasks_assigned: "Assigned tasks",
        card_interventions_ongoing: "Ongoing interventions", card_tasks_completed: "Completed tasks",
        status_stable: "Stable",
        badge_center: "Command Center",
        greeting_default: "Good morning, User. Welcome to KIMBARA.",
        greeting_madrugada: "Good early morning", greeting_dia: "Good morning",
        greeting_tarde: "Good afternoon", greeting_noite: "Good evening",
        greeting_welcome: "Welcome to KIMBARA.",
        hero_subtitle: "Dashboard for managing teams responsible for executing assigned tasks.",
        map_operational: "Operational Map", map_all_provinces: "All provinces",
        map_legend_low: "Low", map_legend_high: "High",
        map_privacy_note: "Operational location respects authorization, purpose and privacy policy. There is no hidden tracking of members.",
        reports_title: "Reports — Performance by Specialty", reports_reset: "Reset data",
        footer_privacy: "Privacy and Data Protection", footer_terms: "Terms of Use",
        footer_contact: "Contact Us", footer_connection: "Connection to KIMBARA core",
        nexa_available: "Available", nexa_processing: "Processing", nexa_unavailable: "Unavailable",
        nexa_voice_enabled: "Voice enabled", nexa_volume: "Volume", nexa_speed: "Speed",
        nexa_response_mode: "Response", nexa_mode_text: "Text", nexa_mode_audio: "Audio",
        nexa_history: "History", close: "Close",
        nexa_placeholder: "Type a message...",
        nexa_avatar_gallery: "NEXA avatar gallery", nexa_upload_avatar: "Upload own avatar",
        profile_settings: "Profile and Personalization", profile_upload: "Upload photo",
        profile_remove: "Remove avatar", save: "Save",
        profile_view: "View Profile", profile_avatar: "Change Avatar",
        profile_password: "Change Password", profile_prefs: "Preferences", profile_logout: "Log Out",
        password_redirect_note: "You will be redirected to the KIMBARA password change page.",
        cancel: "Cancel", continue: "Continue",
        notifications_title: "Notifications",
        av_voice: "Voice", av_video: "Video call",
        section_overview: "Overview", section_teams: "Registered teams",
        section_members: "Members", section_availability: "Availability",
        section_tasks: "Tasks", section_assignments: "Assignments",
        section_schedules: "Schedules", section_areas: "Operating Areas",
        section_map: "Map", section_performance: "Performance", section_reports: "Reports",
        team_id: "ID", team_resp: "Responsible", team_members: "Members",
        team_specialty: "Specialty", team_area: "Operating Area",
        team_availability: "Availability", team_contacts: "Institutional contacts",
        task_ref: "Reference", task_desc: "Description", task_priority: "Priority",
        task_location: "Location", task_deadline: "Deadline", task_team: "Responsible team",
        task_status: "Status",
        nexa_greeting: "Hello! I am NEXA, KIMBARA assistant. How can I help?",
        nexa_unknown: "I am still learning about that. I can help with teams, tasks, map and reports.",
        nexa_map_hint: "Opening the map for the indicated location...",
        nexa_teams_hint: "Available teams are: ",
        nexa_tasks_hint: "There are unassigned tasks. I recommend assigning Team Alpha.",
        nexa_radar_hint: "The performance report shows the following values by specialty: ",
        nexa_voice_female: "female Portuguese voice",
        mic_started: "Microphone on. Speak now.",
        mic_stopped: "Microphone off.",
        attach_invalid: "Invalid attachment. Only images, PDF, DOC or DOCX up to 5MB.",
        attach_ok: "Attachment protected and validated.",
        saved: "Saved successfully.",
        password_redirecting: "Redirecting to password change...",
        logout_redirecting: "Logging out...",
        central_redirect: "Redirecting to Central Face..."
    },
    fr: {
        logo_subtitle: "Gestionnaire d'Équipe",
        search_placeholder: "Rechercher...",
        nav_overview: "Vue d'ensemble", nav_teams: "Équipes", nav_members: "Membres",
        nav_availability: "Disponibilité", nav_tasks: "Tâches", nav_assignments: "Attributions",
        nav_schedules: "Horaires", nav_areas: "Zones d'action", nav_map: "Carte",
        nav_performance: "Performance", nav_reports: "Rapports",
        card_teams_registered: "Équipes enregistrées", card_teams_available: "Équipes disponibles",
        card_tasks_pending: "Tâches en attente", card_tasks_assigned: "Tâches attribuées",
        card_interventions_ongoing: "Interventions en cours", card_tasks_completed: "Tâches terminées",
        status_stable: "Stable",
        badge_center: "Centre de Commandement",
        greeting_default: "Bonjour, Utilisateur. Bienvenue sur KIMBARA.",
        greeting_madrugada: "Bonne nuit", greeting_dia: "Bonjour",
        greeting_tarde: "Bon après-midi", greeting_noite: "Bonsoir",
        greeting_welcome: "Bienvenue sur KIMBARA.",
        hero_subtitle: "Tableau de bord de gestion des équipes responsables de l'exécution des tâches attribuées.",
        map_operational: "Carte Opérationnelle", map_all_provinces: "Toutes les provinces",
        map_legend_low: "Faible", map_legend_high: "Élevée",
        map_privacy_note: "La localisation opérationnelle respecte l'autorisation, la finalité et la politique de confidentialité. Aucun suivi caché des membres.",
        reports_title: "Rapports — Performance par Spécialité", reports_reset: "Réinitialiser les données",
        footer_privacy: "Confidentialité et Protection des Données", footer_terms: "Conditions d'Utilisation",
        footer_contact: "Nous Contacter", footer_connection: "Connexion au noyau KIMBARA",
        nexa_available: "Disponible", nexa_processing: "En traitement", nexa_unavailable: "Indisponible",
        nexa_voice_enabled: "Voix activée", nexa_volume: "Volume", nexa_speed: "Vitesse",
        nexa_response_mode: "Réponse", nexa_mode_text: "Texte", nexa_mode_audio: "Audio",
        nexa_history: "Historique", close: "Fermer",
        nexa_placeholder: "Écrivez un message...",
        nexa_avatar_gallery: "Galerie d'avatars NEXA", nexa_upload_avatar: "Téléverser un avatar",
        profile_settings: "Profil et Personnalisation", profile_upload: "Téléverser une photo",
        profile_remove: "Supprimer l'avatar", save: "Enregistrer",
        profile_view: "Voir le Profil", profile_avatar: "Changer d'Avatar",
        profile_password: "Changer le Mot de Passe", profile_prefs: "Préférences", profile_logout: "Déconnexion",
        password_redirect_note: "Vous serez redirigé vers la page de changement de mot de passe KIMBARA.",
        cancel: "Annuler", continue: "Continuer",
        notifications_title: "Notifications",
        av_voice: "Voix", av_video: "Appel vidéo",
        section_overview: "Vue d'ensemble", section_teams: "Équipes enregistrées",
        section_members: "Membres", section_availability: "Disponibilité",
        section_tasks: "Tâches", section_assignments: "Attributions",
        section_schedules: "Horaires", section_areas: "Zones d'action",
        section_map: "Carte", section_performance: "Performance", section_reports: "Rapports",
        team_id: "Identification", team_resp: "Responsable", team_members: "Membres",
        team_specialty: "Spécialité", team_area: "Zone d'action",
        team_availability: "Disponibilité", team_contacts: "Contacts institutionnels",
        task_ref: "Référence", task_desc: "Description", task_priority: "Priorité",
        task_location: "Localisation", task_deadline: "Échéance", task_team: "Équipe responsable",
        task_status: "Statut",
        nexa_greeting: "Bonjour ! Je suis NEXA, assistante KIMBARA. Comment puis-je aider ?",
        nexa_unknown: "J'apprends encore cela. Je peux aider avec les équipes, tâches, carte et rapports.",
        nexa_map_hint: "Ouverture de la carte pour la localisation indiquée...",
        nexa_teams_hint: "Les équipes disponibles sont : ",
        nexa_tasks_hint: "Il y a des tâches sans responsable. Je recommande d'attribuer à l'Équipe Alpha.",
        nexa_radar_hint: "Le rapport de performance montre les valeurs suivantes par spécialité : ",
        nexa_voice_female: "voix féminine en portugais",
        mic_started: "Microphone activé. Parlez maintenant.",
        mic_stopped: "Microphone désactivé.",
        attach_invalid: "Pièce jointe invalide. Images, PDF, DOC ou DOCX jusqu'à 5Mo.",
        attach_ok: "Pièce jointe protégée et validée.",
        saved: "Enregistré avec succès.",
        password_redirecting: "Redirection vers le changement de mot de passe...",
        logout_redirecting: "Déconnexion...",
        central_redirect: "Redirection vers Central Face..."
    },
    es: {
        logo_subtitle: "Gestor de Equipo",
        search_placeholder: "Buscar...",
        nav_overview: "Visión general", nav_teams: "Equipos", nav_members: "Miembros",
        nav_availability: "Disponibilidad", nav_tasks: "Tareas", nav_assignments: "Asignaciones",
        nav_schedules: "Horarios", nav_areas: "Áreas de actuación", nav_map: "Mapa",
        nav_performance: "Desempeño", nav_reports: "Informes",
        card_teams_registered: "Equipos registrados", card_teams_available: "Equipos disponibles",
        card_tasks_pending: "Tareas pendientes", card_tasks_assigned: "Tareas asignadas",
        card_interventions_ongoing: "Intervenciones en curso", card_tasks_completed: "Tareas completadas",
        status_stable: "Estable",
        badge_center: "Centro de Comando",
        greeting_default: "Buenos días, Usuario. Bienvenido a KIMBARA.",
        greeting_madrugada: "Buenas madrugadas", greeting_dia: "Buenos días",
        greeting_tarde: "Buenas tardes", greeting_noite: "Buenas noches",
        greeting_welcome: "Bienvenido a KIMBARA.",
        hero_subtitle: "Panel de gestión de equipos responsables de la ejecución de tareas asignadas.",
        map_operational: "Mapa Operacional", map_all_provinces: "Todas las provincias",
        map_legend_low: "Baja", map_legend_high: "Alta",
        map_privacy_note: "La ubicación operativa respeta la autorización, finalidad y política de privacidad. No hay seguimiento oculto de los miembros.",
        reports_title: "Informes — Desempeño por Especialidad", reports_reset: "Reiniciar datos",
        footer_privacy: "Privacidad y Protección de Datos", footer_terms: "Términos de Uso",
        footer_contact: "Contáctenos", footer_connection: "Conexión al núcleo KIMBARA",
        nexa_available: "Disponible", nexa_processing: "Procesando", nexa_unavailable: "No disponible",
        nexa_voice_enabled: "Voz activada", nexa_volume: "Volumen", nexa_speed: "Velocidad",
        nexa_response_mode: "Respuesta", nexa_mode_text: "Texto", nexa_mode_audio: "Audio",
        nexa_history: "Historial", close: "Cerrar",
        nexa_placeholder: "Escribe un mensaje...",
        nexa_avatar_gallery: "Galería de avatares NEXA", nexa_upload_avatar: "Subir avatar propio",
        profile_settings: "Perfil y Personalización", profile_upload: "Subir fotografía",
        profile_remove: "Eliminar avatar", save: "Guardar",
        profile_view: "Ver Perfil", profile_avatar: "Cambiar Avatar",
        profile_password: "Cambiar Contraseña", profile_prefs: "Preferencias", profile_logout: "Cerrar Sesión",
        password_redirect_note: "Será redirigido a la página de cambio de contraseña de KIMBARA.",
        cancel: "Cancelar", continue: "Continuar",
        notifications_title: "Notificaciones",
        av_voice: "Voz", av_video: "Videollamada",
        section_overview: "Visión general", section_teams: "Equipos registrados",
        section_members: "Miembros", section_availability: "Disponibilidad",
        section_tasks: "Tareas", section_assignments: "Asignaciones",
        section_schedules: "Horarios", section_areas: "Áreas de actuación",
        section_map: "Mapa", section_performance: "Desempeño", section_reports: "Informes",
        team_id: "Identificación", team_resp: "Responsable", team_members: "Miembros",
        team_specialty: "Especialidad", team_area: "Área de actuación",
        team_availability: "Disponibilidad", team_contacts: "Contactos institucionales",
        task_ref: "Referencia", task_desc: "Descripción", task_priority: "Prioridad",
        task_location: "Ubicación", task_deadline: "Plazo", task_team: "Equipo responsable",
        task_status: "Estado",
        nexa_greeting: "¡Hola! Soy NEXA, asistente de KIMBARA. ¿Cómo puedo ayudar?",
        nexa_unknown: "Aún estoy aprendiendo sobre eso. Puedo ayudar con equipos, tareas, mapa e informes.",
        nexa_map_hint: "Abriendo el mapa para la ubicación indicada...",
        nexa_teams_hint: "Los equipos disponibles son: ",
        nexa_tasks_hint: "Hay tareas sin responsable. Recomiendo asignar al Equipo Alpha.",
        nexa_radar_hint: "El informe de desempeño muestra los siguientes valores por especialidad: ",
        nexa_voice_female: "voz femenina en portugués",
        mic_started: "Micrófono activado. Hable ahora.",
        mic_stopped: "Micrófono desactivado.",
        attach_invalid: "Adjunto inválido. Imágenes, PDF, DOC o DOCX hasta 5MB.",
        attach_ok: "Adjunto protegido y validado.",
        saved: "Guardado con éxito.",
        password_redirecting: "Redirigiendo al cambio de contraseña...",
        logout_redirecting: "Cerrando sesión...",
        central_redirect: "Redirigiendo a Central Face..."
    },
    kmb: {
        logo_subtitle: "Kilongesa dia Jindando",
        search_placeholder: "Kusaka...",
        nav_overview: "Kizembu kioso", nav_teams: "Jindando", nav_members: "Jindandu",
        nav_availability: "Kukala ni jindando", nav_tasks: "Jisalu", nav_assignments: "Kutuma jisalu",
        nav_schedules: "Jiphangu", nav_areas: "Jizandu ja kubanga", nav_map: "Mape",
        nav_performance: "Kubanga kimbote", nav_reports: "Jipapelo",
        card_teams_registered: "Jindando ji lembi", card_teams_available: "Jindando ji kala",
        card_tasks_pending: "Jisalu ji jingila", card_tasks_assigned: "Jisalu ji tumwa",
        card_interventions_ongoing: "Jisalu ji kubanga", card_tasks_completed: "Jisalu ji mana",
        status_stable: "Kikalakala",
        badge_center: "Kizembu kia Mukonda",
        greeting_default: "Kiambote, Muthu. Wabheja mu KIMBARA.",
        greeting_madrugada: "Kiambote kia madrugada", greeting_dia: "Kiambote kia mutondo",
        greeting_tarde: "Kiambote kia thandu", greeting_noite: "Kiambote kia thandu",
        greeting_welcome: "Wabheja mu KIMBARA.",
        hero_subtitle: "Dipangadilu dia jindando ji kubanga jisalu ji tumwa.",
        map_operational: "Mape wa Jisalu", map_all_provinces: "Jiprovínsia joso",
        map_legend_low: "Kiji", map_legend_high: "Kikola",
        map_privacy_note: "Kukala kwa jisalu kwa lembu kwa autorizasaun, mukonda ni politika ya kubhanga. Kukala ni kulonga muthu mu kisu.",
        reports_title: "Jipapelo — Kubanga kwa Jindando", reports_reset: "Kutangula ni jisalu",
        footer_privacy: "Kubhanga ni Kubhanga Dados", footer_terms: "Jiphangu ja Kubhanga",
        footer_contact: "Kusolola ni jindandu", footer_connection: "Kukwata ni KIMBARA",
        nexa_available: "Kukala", nexa_processing: "Kubanga", nexa_unavailable: "Kukala ko",
        nexa_voice_enabled: "Mukolo wa kubhanga", nexa_volume: "Volumeni", nexa_speed: "Velosidade",
        nexa_response_mode: "Kubhanga", nexa_mode_text: "Kusoneka", nexa_mode_audio: "Mukolo",
        nexa_history: "Kusoneka kwa jisalu", close: "Kujikina",
        nexa_placeholder: "Soneka munjimbu...",
        nexa_avatar_gallery: "Galeria ya jiavatar ja NEXA", nexa_upload_avatar: "Kutwala avatar",
        profile_settings: "Muthu ni Kubhanga", profile_upload: "Kutwala foto",
        profile_remove: "Kujimula avatar", save: "Kubhika",
        profile_view: "Kumona Muthu", profile_avatar: "Kubhanga Avatar",
        profile_password: "Kubhanga Senha", profile_prefs: "Jiphangu", profile_logout: "Kubhika Sessão",
        password_redirect_note: "O kubhanga ku redirejona ku página ya senha ya KIMBARA.",
        cancel: "Kujikina", continue: "Kubhanga",
        notifications_title: "Jisualo",
        av_voice: "Mukolo", av_video: "Videochamada",
        section_overview: "Kizembu kioso", section_teams: "Jindando ji lembi",
        section_members: "Jindandu", section_availability: "Kukala ni jindando",
        section_tasks: "Jisalu", section_assignments: "Kutuma jisalu",
        section_schedules: "Jiphangu", section_areas: "Jizandu ja kubanga",
        section_map: "Mape", section_performance: "Kubanga kimbote", section_reports: "Jipapelo",
        team_id: "Kilembi", team_resp: "Mukonda", team_members: "Jindandu",
        team_specialty: "Kubanga", team_area: "Kizandu ja kubanga",
        team_availability: "Kukala", team_contacts: "Kusolola",
        task_ref: "Kilembi", task_desc: "Kusoneka", task_priority: "Kusota",
        task_location: "Kizandu", task_deadline: "Thandu", task_team: "Ndando ya kubanga",
        task_status: "Kukala",
        nexa_greeting: "Kiambote! Ngi NEXA, mukonda wa KIMBARA. Ngi kubhanga?",
        nexa_unknown: "Ngi kazeya. Ngi kubhanga ni jindando, jisalu, mape ni jipapelo.",
        nexa_map_hint: "Kukwata mape ku kizandu...",
        nexa_teams_hint: "Jindando ji kala: ",
        nexa_tasks_hint: "Kukala ni jisalu ji kala ni mukonda. Kubhanga ndando Alpha.",
        nexa_radar_hint: "Papelo ya kubanga: ",
        nexa_voice_female: "mukolo wa kento wa putugêsi",
        mic_started: "Mikrofone wa kubhanga. Soneka.",
        mic_stopped: "Mikrofone wa kujikina.",
        attach_invalid: "Anexo ka kala. Foto, PDF, DOC ka DOCX to 5MB.",
        attach_ok: "Anexo wa kubhanga ni kubhanga.",
        saved: "Kubhika kimbote.",
        password_redirecting: "Kubhanga senha...",
        logout_redirecting: "Kubhika sessão...",
        central_redirect: "Kukwata Central Face..."
    },
    umb: {
        logo_subtitle: "Olongendela Olopanga",
        search_placeholder: "Okakasana...",
        nav_overview: "Eci cimosi", nav_teams: "Olongendela", nav_members: "Ovandu",
        nav_availability: "Okuwako", nav_tasks: "Oilonga", nav_assignments: "Okupewa oilonga",
        nav_schedules: "Efimbo", nav_areas: "Ominda yokupanga", nav_map: "Omapi",
        nav_performance: "Okupanga kua mema", nav_reports: "Aihamo",
        card_teams_registered: "Olongendela ololembi", card_teams_available: "Olongendela oliwako",
        card_tasks_pending: "Oilonga yikwete", card_tasks_assigned: "Oilonga yapewa",
        card_interventions_ongoing: "Oilonga yikwete okupanga", card_tasks_completed: "Oilonga yamana",
        status_stable: "Yikalamosi",
        badge_center: "Ondjo yOlongendela",
        greeting_default: "Wakolola, Onye. Ukale mu KIMBARA.",
        greeting_madrugada: "Wakolola kumadrugada", greeting_dia: "Wakolola komutundo",
        greeting_tarde: "Wakolola kothandu", greeting_noite: "Wakolola kuthandu",
        greeting_welcome: "Ukale mu KIMBARA.",
        hero_subtitle: "Ombongolo yokupanga olongendela.",
        map_operational: "Omapi wOilonga", map_all_provinces: "Oprovínsia ayonso",
        map_legend_low: "Kalunga", map_legend_high: "Kalunga",
        map_privacy_note: "Okuwako kwovandu kwa yela. Kapo omunthu omulondiwa.",
        reports_title: "Aihamo — Okupanga kwOlongendela", reports_reset: "Okutangula",
        footer_privacy: "Ukamba no Okusoneka", footer_terms: "Efimbo lyOkupanga",
        footer_contact: "Okusolola", footer_connection: "Okuwako no KIMBARA",
        nexa_available: "Okuwako", nexa_processing: "Okupanga", nexa_unavailable: "Kapo okuwako",
        nexa_voice_enabled: "Onjila yokupanga", nexa_volume: "Volumeni", nexa_speed: "Velosidade",
        nexa_response_mode: "Okupanga", nexa_mode_text: "Okusoneka", nexa_mode_audio: "Onjila",
        nexa_history: "Okusoneka", close: "Okufeka",
        nexa_placeholder: "Soneka onjimbu...",
        nexa_avatar_gallery: "Ogaleria yOavatar ya NEXA", nexa_upload_avatar: "Okutwala avatar",
        profile_settings: "Onye no Okupanga", profile_upload: "Okutwala foto",
        profile_remove: "Okujimula avatar", save: "Okuteka",
        profile_view: "Okumona Onye", profile_avatar: "Okupanga Avatar",
        profile_password: "Okupanga Senha", profile_prefs: "Efimbo", profile_logout: "Okufeka Sessão",
        password_redirect_note: "O kupanga ku redirejona ku página ya senha ya KIMBARA.",
        cancel: "Okufeka", continue: "Okupanga",
        notifications_title: "Ovisualo",
        av_voice: "Onjila", av_video: "Videochamada",
        section_overview: "Eci cimosi", section_teams: "Olongendela ololembi",
        section_members: "Ovandu", section_availability: "Okuwako",
        section_tasks: "Oilonga", section_assignments: "Okupewa oilonga",
        section_schedules: "Efimbo", section_areas: "Ominda yokupanga",
        section_map: "Omapi", section_performance: "Okupanga kua mema", section_reports: "Aihamo",
        team_id: "Olembi", team_resp: "Omukonda", team_members: "Ovandu",
        team_specialty: "Okupanga", team_area: "Ominda yokupanga",
        team_availability: "Okuwako", team_contacts: "Okusolola",
        task_ref: "Olembi", task_desc: "Okusoneka", task_priority: "Okusota",
        task_location: "Ominda", task_deadline: "Efimbo", task_team: "Olongendela",
        task_status: "Okuwako",
        nexa_greeting: "Wakolola! Ami NEXA, omukonda wa KIMBARA. Ngi okupanga?",
        nexa_unknown: "Nda kazeya. Ngi okupanga no olongendela, oilonga, omapi no aihamo.",
        nexa_map_hint: "Okukwata omapi...",
        nexa_teams_hint: "Olongendela oliwako: ",
        nexa_tasks_hint: "Kuli oilonga yikwete. Tuma olongendela Alpha.",
        nexa_radar_hint: "Aihamo yokupanga: ",
        nexa_voice_female: "onjila yokento ya putugêsi",
        mic_started: "Mikrofone wa kubhanga. Soneka.",
        mic_stopped: "Mikrofone wa kujikina.",
        attach_invalid: "Anexo ka kala. Foto, PDF, DOC ka DOCX to 5MB.",
        attach_ok: "Anexo wa kubhanga.",
        saved: "Okuteka kimbote.",
        password_redirecting: "Okupanga senha...",
        logout_redirecting: "Okufeka sessão...",
        central_redirect: "Okukwata Central Face..."
    },
    tch: {
        logo_subtitle: "Mukumbu wa Jindando",
        search_placeholder: "Kusaka...",
        nav_overview: "Chinapwile", nav_teams: "Jindando", nav_members: "Jindandu",
        nav_availability: "Kukala", nav_tasks: "Jisalu", nav_assignments: "Kutuma jisalu",
        nav_schedules: "Jiphangu", nav_areas: "Jizandu", nav_map: "Mape",
        nav_performance: "Kubanga kimbote", nav_reports: "Jipapelo",
        card_teams_registered: "Jindando ji lembi", card_teams_available: "Jindando ji kala",
        card_tasks_pending: "Jisalu ji jingila", card_tasks_assigned: "Jisalu ji tumwa",
        card_interventions_ongoing: "Jisalu ji kubanga", card_tasks_completed: "Jisalu ji mana",
        status_stable: "Kikalakala",
        badge_center: "Chizembu cha Mukonda",
        greeting_default: "Mwane, Muthu. Wabheja mu KIMBARA.",
        greeting_madrugada: "Mwane kwa madrugada", greeting_dia: "Mwane kwa mutondo",
        greeting_tarde: "Mwane kwa thandu", greeting_noite: "Mwane kwa thandu",
        greeting_welcome: "Wabheja mu KIMBARA.",
        hero_subtitle: "Dipangadilu dia jindando ji kubanga jisalu.",
        map_operational: "Mape wa Jisalu", map_all_provinces: "Jiprovínsia joso",
        map_legend_low: "Kiji", map_legend_high: "Kikola",
        map_privacy_note: "Kukala kwa jisalu kwa lembu. Kapo kulonga muthu mu kisu.",
        reports_title: "Jipapelo — Kubanga kwa Jindando", reports_reset: "Kutangula",
        footer_privacy: "Kubhanga Dados", footer_terms: "Jiphangu ja Kubhanga",
        footer_contact: "Kusolola", footer_connection: "Kukwata ni KIMBARA",
        nexa_available: "Kukala", nexa_processing: "Kubanga", nexa_unavailable: "Kukala ko",
        nexa_voice_enabled: "Mukolo wa kubhanga", nexa_volume: "Volumeni", nexa_speed: "Velosidade",
        nexa_response_mode: "Kubhanga", nexa_mode_text: "Kusoneka", nexa_mode_audio: "Mukolo",
        nexa_history: "Kusoneka", close: "Kujikina",
        nexa_placeholder: "Soneka munjimbu...",
        nexa_avatar_gallery: "Galeria ya jiavatar ja NEXA", nexa_upload_avatar: "Kutwala avatar",
        profile_settings: "Muthu ni Kubhanga", profile_upload: "Kutwala foto",
        profile_remove: "Kujimula avatar", save: "Kubhika",
        profile_view: "Kumona Muthu", profile_avatar: "Kubhanga Avatar",
        profile_password: "Kubhanga Senha", profile_prefs: "Jiphangu", profile_logout: "Kubhika Sessão",
        password_redirect_note: "Kubhanga ku redirejona ku página ya senha ya KIMBARA.",
        cancel: "Kujikina", continue: "Kubhanga",
        notifications_title: "Jisualo",
        av_voice: "Mukolo", av_video: "Videochamada",
        section_overview: "Chinapwile", section_teams: "Jindando ji lembi",
        section_members: "Jindandu", section_availability: "Kukala",
        section_tasks: "Jisalu", section_assignments: "Kutuma jisalu",
        section_schedules: "Jiphangu", section_areas: "Jizandu",
        section_map: "Mape", section_performance: "Kubanga kimbote", section_reports: "Jipapelo",
        team_id: "Kilembi", team_resp: "Mukonda", team_members: "Jindandu",
        team_specialty: "Kubanga", team_area: "Kizandu",
        team_availability: "Kukala", team_contacts: "Kusolola",
        task_ref: "Kilembi", task_desc: "Kusoneka", task_priority: "Kusota",
        task_location: "Kizandu", task_deadline: "Thandu", task_team: "Ndando",
        task_status: "Kukala",
        nexa_greeting: "Mwane! Ngi NEXA, mukonda wa KIMBARA. Ngi kubhanga?",
        nexa_unknown: "Ngi kazeya. Ngi kubhanga ni jindando, jisalu, mape ni jipapelo.",
        nexa_map_hint: "Kukwata mape...",
        nexa_teams_hint: "Jindando ji kala: ",
        nexa_tasks_hint: "Kukala ni jisalu ji kala ni mukonda. Kubhanga ndando Alpha.",
        nexa_radar_hint: "Papelo ya kubanga: ",
        nexa_voice_female: "mukolo wa kento wa putugêsi",
        mic_started: "Mikrofone wa kubhanga. Soneka.",
        mic_stopped: "Mikrofone wa kujikina.",
        attach_invalid: "Anexo ka kala. Foto, PDF, DOC ka DOCX to 5MB.",
        attach_ok: "Anexo wa kubhanga.",
        saved: "Kubhika kimbote.",
        password_redirecting: "Kubhanga senha...",
        logout_redirecting: "Kubhika sessão...",
        central_redirect: "Kukwata Central Face..."
    }
};

/* ---------- ESTADO GLOBAL ---------- */
let currentLang = "pt";
let currentSection = "overview";
let map = null;
let radarChart = null;
let chatHistory = [];
let nexaAvatarFile = null;
let userAvatarFile = null;
let recognition = null;
let micListening = false;

/* ---------- UTILITÁRIOS ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
function t(key) { return (I18N[currentLang] && I18N[currentLang][key]) || I18N.pt[key] || key; }

/* ---------- SAUDAÇÃO DINÂMICA ---------- */
function updateGreeting() {
    const now = new Date();
    const h = now.getHours();
    let greetKey = "greeting_dia";
    if (h >= 0 && h < 6) greetKey = "greeting_madrugada";
    else if (h >= 6 && h < 12) greetKey = "greeting_dia";
    else if (h >= 12 && h < 18) greetKey = "greeting_tarde";
    else greetKey = "greeting_noite";
    const name = KIMBARA.user.name || "Utilizador";
    const greeting = `${t(greetKey)}, ${name}. ${t("greeting_welcome")}`;
    const el = $("#greetingText");
    if (el) el.textContent = greeting;
}

/* ---------- APLICAR IDIOMA ---------- */
function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (t(key)) el.textContent = t(key);
    });
    $$("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (t(key)) el.setAttribute("placeholder", t(key));
    });
    updateGreeting();
    renderSection(currentSection);
    renderNotifications();
    if (radarChart) updateRadarLabels();
}

/* ---------- TEMA ---------- */
function applyTheme(theme) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("kimbara_theme", theme);
}

/* ---------- SIDEBAR ---------- */
function toggleSidebar() {
    const sb = $("#sidebar");
    const mc = $("#mainContent");
    sb.classList.toggle("collapsed");
    mc.classList.toggle("expanded");
    const icon = $("#sidebarCollapseBtn i");
    if (icon) icon.className = sb.classList.contains("collapsed") ? "fa-solid fa-angles-right" : "fa-solid fa-angles-left";
}
function openMobileSidebar() {
    $("#sidebar").classList.add("mobile-open");
    $("#sidebarOverlay").classList.add("visible");
}
function closeMobileSidebar() {
    $("#sidebar").classList.remove("mobile-open");
    $("#sidebarOverlay").classList.remove("visible");
}

/* ---------- AVATARES ---------- */
const NEXA_AVATARS = [
    "https://api.dicebear.com/7.x/bottts/svg?seed=NEXA",
    "https://api.dicebear.com/7.x/bottts/svg?seed=KIMBARA",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Assistente",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Voz",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Central",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Nexa2"
];
const USER_AVATARS = [
    "https://ui-avatars.com/api/?name=Ant%C3%B3nio&background=3b82f6&color=fff&rounded=true",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Antonio",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Joao",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Rita",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos"
];

function renderUserAvatarGallery() {
    const container = $("#userAvatarOptions");
    if (!container) return;
    container.innerHTML = USER_AVATARS.map((url, i) =>
        `<img src="${url}" class="avatar-option ${KIMBARA.user.avatar === url ? 'selected' : ''}" data-url="${url}" alt="Avatar ${i+1}">`
    ).join("");
    container.querySelectorAll(".avatar-option").forEach(img => {
        img.addEventListener("click", () => {
            container.querySelectorAll(".avatar-option").forEach(x => x.classList.remove("selected"));
            img.classList.add("selected");
            $("#profilePreview").src = img.dataset.url;
            userAvatarFile = null;
        });
    });
    $("#profilePreview").src = KIMBARA.user.avatar;
}

function renderNexaAvatarGallery() {
    const container = $("#nexaAvatarOptions");
    if (!container) return;
    container.innerHTML = NEXA_AVATARS.map((url, i) =>
        `<img src="${url}" class="avatar-option ${KIMBARA.nexa.avatar === url ? 'selected' : ''}" data-url="${url}" alt="NEXA ${i+1}">`
    ).join("");
    container.querySelectorAll(".avatar-option").forEach(img => {
        img.addEventListener("click", () => {
            container.querySelectorAll(".avatar-option").forEach(x => x.classList.remove("selected"));
            img.classList.add("selected");
            KIMBARA.nexa.avatar = img.dataset.url;
            nexaAvatarFile = null;
            updateNexaAvatarUI();
        });
    });
}

function updateNexaAvatarUI() {
    $("#nexaChatAvatar").src = KIMBARA.nexa.avatar;
    const fab = $("#fabChat");
    if (fab) fab.innerHTML = `<img src="${KIMBARA.nexa.avatar}" alt="NEXA" style="width:38px;height:38px;border-radius:50%;object-fit:cover;background:#fff;">`;
}

function updateUserAvatarUI() {
    $("#sidebarAvatar").src = KIMBARA.user.avatar;
    $("#topbarAvatar").src = KIMBARA.user.avatar;
    $("#sidebarUserName").textContent = KIMBARA.user.name;
}

/* ---------- MAPA + PROVÍNCIAS ---------- */
function initMap() {
    if (map) return;
    map = L.map("execMap").setView([-12.5, 18.5], 6);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap"
    }).addTo(map);

    KIMBARA.provinces.forEach(p => {
        const colorMap = {
            low: "#22c55e", lowmedium: "#84cc16", medium: "#eab308",
            mediumhigh: "#f97316", high: "#dc2626", veryhigh: "#991b1b"
        };
        const circle = L.circle([p.lat, p.lng], {
            radius: 30000,
            color: colorMap[p.risk] || "#22c55e",
            fillColor: colorMap[p.risk] || "#22c55e",
            fillOpacity: 0.45
        }).addTo(map);
        const municipalitiesHtml = p.municipalities.map(m => `<li>${m}</li>`).join("");
        circle.bindTooltip(`
            <div class="heat-tooltip">
                <strong>${p.name}</strong><br>
                <span class="tt-level">${p.risk}</span><br>
                <span class="tt-occur">Municípios:</span>
                <ul style="margin:4px 0 0 14px;padding:0;font-size:0.72rem;">${municipalitiesHtml}</ul>
            </div>
        `, { className: "heat-tooltip", direction: "top", sticky: true });
        circle.on("click", () => {
            map.setView([p.lat, p.lng], 8);
            appendChatMessage("bot", `${p.name}: ${p.municipalities.join(", ")}.`);
        });
    });

    KIMBARA.tasks.forEach(task => {
        const prov = KIMBARA.provinces.find(p => p.name === task.location);
        if (!prov) return;
        L.marker([prov.lat + (Math.random()-0.5)*0.4, prov.lng + (Math.random()-0.5)*0.4])
            .addTo(map)
            .bindPopup(`<b>${task.ref}</b><br>${task.desc}<br><small>${task.location} · ${task.status}</small>`);
    });
}

function populateProvinceSelect() {
    const sel = $("#provinceSelect");
    if (!sel) return;
    KIMBARA.provinces.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.name;
        opt.textContent = p.name;
        sel.appendChild(opt);
    });
    sel.addEventListener("change", () => {
        const val = sel.value;
        if (!val) { map.setView([-12.5, 18.5], 6); return; }
        const prov = KIMBARA.provinces.find(p => p.name === val);
        if (prov) map.setView([prov.lat, prov.lng], 8);
    });
}

/* ---------- RADAR CHART ---------- */
function initRadarChart() {
    const ctx = document.getElementById("radarChart");
    if (!ctx) return;
    radarChart = new Chart(ctx, {
        type: "radar",
        data: {
            labels: KIMBARA.radarData.labels.map((_, i) => t("radar_" + i) || KIMBARA.radarData.labels[i]),
            datasets: [{
                label: t("reports_title"),
                data: KIMBARA.radarData.values,
                backgroundColor: "rgba(59,130,246,0.25)",
                borderColor: "#3b82f6",
                pointBackgroundColor: "#3b82f6"
            }]
        },
        options: {
            responsive: true,
            scales: { r: { beginAtZero: true, max: 100 } },
            plugins: { legend: { display: true } }
        }
    });
}
function updateRadarLabels() {
    if (!radarChart) return;
    radarChart.data.datasets[0].label = t("reports_title");
    radarChart.data.labels = KIMBARA.radarData.labels.map((l, i) => t("radar_" + i) || l);
    radarChart.update();
}
function resetRadarData() {
    if (!radarChart) return;
    KIMBARA.radarData.values = KIMBARA.radarData.values.map(() => Math.floor(Math.random() * 60) + 40);
    radarChart.data.datasets[0].data = KIMBARA.radarData.values;
    radarChart.update();
}

/* ---------- SECÇÕES DINÂMICAS ---------- */
function renderSection(section) {
    currentSection = section;
    const container = $("#dynamicSection");
    if (!container) return;
    let html = "";
    const titleMap = {
        overview: "section_overview", teams: "section_teams", members: "section_members",
        availability: "section_availability", tasks: "section_tasks", assignments: "section_assignments",
        schedules: "section_schedules", areas: "section_areas", map: "section_map",
        performance: "section_performance", reports: "section_reports"
    };
    html += `<h5 class="mb-3"><i class="fa-solid fa-folder-open me-2"></i>${t(titleMap[section] || "section_overview")}</h5>`;

    if (section === "teams") {
        html += `<div class="table-responsive"><table class="table project-table glass-panel p-2">
            <thead><tr>
                <th>${t("team_id")}</th><th>${t("team_resp")}</th><th>${t("team_members")}</th>
                <th>${t("team_specialty")}</th><th>${t("team_area")}</th><th>${t("team_availability")}</th>
                <th>${t("team_contacts")}</th>
            </tr></thead><tbody>`;
        KIMBARA.teams.forEach(team => {
            html += `<tr>
                <td>${team.id}</td><td>${team.resp}</td><td>${team.members}</td>
                <td>${team.specialty}</td><td>${team.area}</td>
                <td><span class="status-badge ${team.availability === "Disponível" ? "status-onplan" : (team.availability === "Em serviço" ? "status-late" : "status-risk")}">${team.availability}</span></td>
                <td>${team.contacts}</td>
            </tr>`;
        });
        html += `</tbody></table></div>`;
    }
    else if (section === "members") {
        html += `<div class="glass-panel p-3"><p>${t("section_members")}: ${KIMBARA.teams.reduce((s,t)=>s+t.members,0)}</p></div>`;
    }
    else if (section === "availability") {
        html += `<div class="glass-panel p-3">`;
        KIMBARA.teams.forEach(team => {
            html += `<div class="d-flex justify-content-between align-items-center border-bottom py-2">
                <span>${team.name}</span>
                <span class="status-badge ${team.availability === "Disponível" ? "status-onplan" : (team.availability === "Em serviço" ? "status-late" : "status-risk")}">${team.availability}</span>
            </div>`;
        });
        html += `</div>`;
    }
    else if (section === "tasks" || section === "assignments") {
        html += `<div class="table-responsive"><table class="table project-table glass-panel p-2">
            <thead><tr>
                <th>${t("task_ref")}</th><th>${t("task_desc")}</th><th>${t("task_priority")}</th>
                <th>${t("task_location")}</th><th>${t("task_deadline")}</th><th>${t("task_team")}</th>
                <th>${t("task_status")}</th>
            </tr></thead><tbody>`;
        KIMBARA.tasks.forEach(task => {
            html += `<tr>
                <td>${task.ref}</td><td>${task.desc}</td><td>${task.priority}</td>
                <td>${task.location}</td><td>${task.deadline}</td>
                <td>${task.team || "—"}</td><td>${task.status}</td>
            </tr>`;
        });
        html += `</tbody></table></div>`;
    }
    else if (section === "schedules") {
        html += `<div class="glass-panel p-3">${t("section_schedules")} — ${KIMBARA.teams.map(t => t.name).join(" · ")}</div>`;
    }
    else if (section === "areas") {
        html += `<div class="glass-panel p-3">`;
        KIMBARA.provinces.slice(0, 18).forEach(p => {
            html += `<div class="mb-2">
                <strong>${p.name}</strong>
                <div class="province-list">${p.municipalities.map(m => `<span class="province-chip">${m}</span>`).join("")}</div>
            </div>`;
        });
        html += `</div>`;
    }
    else if (section === "performance") {
        html += `<div class="row g-3">`;
        KIMBARA.teams.forEach(team => {
            const pct = Math.floor(Math.random() * 40) + 55;
            html += `<div class="col-md-4"><div class="glass-panel goal-card">
                <div class="goal-title">${team.name}</div>
                <div class="goal-row"><span>${team.specialty}</span><span>${pct}%</span></div>
                <div class="goal-progress-track"><div class="fill ${pct > 85 ? 'ok' : pct > 70 ? '' : 'warn'}" style="width:${pct}%"></div></div>
            </div></div>`;
        });
        html += `</div>`;
    }
    else if (section === "reports") {
        html += `<div class="glass-panel p-3"><p>${t("reports_title")}</p></div>`;
    }
    else {
        html += `<div class="glass-panel p-3"><p>${t("section_overview")} — KIMBARA.</p></div>`;
    }
    container.innerHTML = html;

    $$("#sidebarNav .nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.section === section);
    });
    if (section === "map" && map) setTimeout(() => map.invalidateSize(), 200);
}

/* ---------- NOTIFICAÇÕES ---------- */
function renderNotifications() {
    const body = $("#notificationsBody");
    if (!body) return;
    body.innerHTML = KIMBARA.notifications.map(n => `
        <div class="decision-item">
            <div class="decision-icon"><i class="fa-solid fa-bell"></i></div>
            <div class="decision-body">
                <div class="d-title">${n.title}</div>
                <div class="d-desc">${n.desc}</div>
                <div class="d-meta">${n.time}</div>
            </div>
        </div>
    `).join("");
}

/* ---------- NEXA CHAT ---------- */
function setNexaState(state) {
    KIMBARA.nexa.state = state;
    const dot = $("#nexaStateDot");
    const txt = $("#nexaStateText");
    if (!dot || !txt) return;
    dot.className = "dot " + (state === "available" ? "available" : state === "processing" ? "processing" : "unavailable");
    txt.textContent = t(state === "available" ? "nexa_available" : state === "processing" ? "nexa_processing" : "nexa_unavailable");
}

function appendChatMessage(sender, text, isAudio = false) {
    const body = $("#chatBody");
    if (!body) return;
    const msg = document.createElement("div");
    msg.className = "msg " + (sender === "bot" ? "bot" : "user");
    const avatar = sender === "bot" ? KIMBARA.nexa.avatar : KIMBARA.user.avatar;
    msg.innerHTML = `
        <img src="${avatar}" class="mini-avatar" alt="${sender}">
        <div class="bubble">${isAudio ? `<div class="audio-msg"><button class="play-btn"><i class="fa-solid fa-play"></i></button><span>${text}</span></div>` : text}</div>
    `;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
    chatHistory.push({ sender, text, time: new Date().toLocaleString() });
}

function speakText(text) {
    if (!KIMBARA.nexa.voiceEnabled) return;
    if (!("speechSynthesis" in window)) return;
    const utter = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices();
    const langMap = { pt: "pt-PT", en: "en-US", fr: "fr-FR", es: "es-ES", kmb: "pt-PT", umb: "pt-PT", tch: "pt-PT" };
    const targetLang = langMap[currentLang] || "pt-PT";
    let voice = voices.find(v => v.lang === targetLang && /female|fem|maria|ana|joana|ines/i.test(v.name));
    if (!voice) voice = voices.find(v => v.lang === targetLang);
    if (voice) utter.voice = voice;
    utter.lang = targetLang;
    utter.volume = KIMBARA.nexa.volume;
    utter.rate = KIMBARA.nexa.speed;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
}

function nexaReply(userText) {
    const txt = userText.toLowerCase();
    setNexaState("processing");
    let reply = t("nexa_unknown");

    if (txt.includes("mapa") || txt.includes("província") || txt.includes("provincia") || txt.includes("luanda") || txt.includes("benguela") || txt.includes("município")) {
        reply = t("nexa_map_hint");
        const prov = KIMBARA.provinces.find(p => txt.includes(p.name.toLowerCase()));
        if (prov && map) {
            map.setView([prov.lat, prov.lng], 8);
            reply += ` ${prov.name}: ${prov.municipalities.join(", ")}.`;
        }
    } else if (txt.includes("equipa") || txt.includes("team") || txt.includes("équipe")) {
        reply = t("nexa_teams_hint") + KIMBARA.teams.filter(t => t.availability === "Disponível").map(t => t.name).join(", ");
    } else if (txt.includes("tarefa") || txt.includes("task") || txt.includes("tâche")) {
        reply = t("nexa_tasks_hint");
    } else if (txt.includes("relatório") || txt.includes("relatorio") || txt.includes("radar") || txt.includes("desempenho")) {
        reply = t("nexa_radar_hint") + KIMBARA.radarData.labels.map((l, i) => `${l}: ${KIMBARA.radarData.values[i]}%`).join("; ");
    } else if (txt.includes("olá") || txt.includes("ola") || txt.includes("bom dia") || txt.includes("boa tarde") || txt.includes("hi")) {
        reply = t("nexa_greeting");
    }

    setTimeout(() => {
        setNexaState("available");
        appendChatMessage("bot", reply);
        if (KIMBARA.nexa.responseMode === "audio" || KIMBARA.nexa.voiceEnabled) {
            speakText(reply);
        }
    }, 600);
}

function sendChat() {
    const input = $("#chatInput");
    const text = input.value.trim();
    if (!text) return;
    appendChatMessage("user", text);
    input.value = "";
    nexaReply(text);
}

function renderChatHistory() {
    const list = $("#chatHistoryList");
    if (!list) return;
    if (chatHistory.length === 0) {
        list.innerHTML = `<li class="empty-history">${t("nexa_history")} — 0</li>`;
        return;
    }
    list.innerHTML = chatHistory.map((h, i) => `
        <li class="chat-history-item">
            <span>${h.sender === "bot" ? "NEXA" : KIMBARA.user.name}: ${h.text.substring(0, 40)}${h.text.length > 40 ? "…" : ""}</span>
            <span class="date">${h.time}</span>
            <button class="delete-btn" data-index="${i}"><i class="fa-solid fa-trash"></i></button>
        </li>
    `).join("");
    list.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const idx = parseInt(btn.dataset.index);
            chatHistory.splice(idx, 1);
            renderChatHistory();
        });
    });
}

/* ---------- MICROFONE ---------- */
function toggleMic() {
    const btn = $("#micBtn");
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
        alert(t("mic_stopped"));
        return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!recognition) {
        recognition = new SpeechRecognition();
        recognition.lang = currentLang === "pt" ? "pt-PT" : (currentLang === "en" ? "en-US" : currentLang === "fr" ? "fr-FR" : currentLang === "es" ? "es-ES" : "pt-PT");
        recognition.interimResults = false;
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            $("#chatInput").value = transcript;
            sendChat();
        };
        recognition.onend = () => {
            micListening = false;
            btn.classList.remove("listening");
        };
    }
    if (micListening) {
        recognition.stop();
        micListening = false;
        btn.classList.remove("listening");
    } else {
        recognition.start();
        micListening = true;
        btn.classList.add("listening");
    }
}

/* ---------- ANEXOS (PROTEÇÃO) ---------- */
function handleAttachment(file) {
    const warning = $("#attachWarning");
    if (!file) return;
    const allowed = ["image/png", "image/jpeg", "image/gif", "application/pdf",
        "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    const maxSize = 5 * 1024 * 1024;
    if (!allowed.includes(file.type) || file.size > maxSize) {
        warning.textContent = t("attach_invalid");
        warning.style.color = "#dc3545";
        return;
    }
    warning.textContent = t("attach_ok");
    warning.style.color = "#10b981";
    appendChatMessage("user", `📎 ${file.name}`);
}

/* ---------- REDIRECIONAMENTOS ---------- */
function redirectCentralFace() {
    window.location.href = "../public/citizen/central-face.html";
}
function redirectPassword() {
    window.location.href = "../public/validator/change-password.html";
}
function redirectLogout() {
    window.location.href = "login.html";
}
function redirectPrivacy() { window.location.href = "../public/citizen/privacy.html"; }
function redirectTerms() { window.location.href = "../public/citizen/term.html"; }
function redirectContact() { window.location.href = "../public/citizen/contact-us.html"; }

/* ---------- INICIALIZAÇÃO ---------- */
document.addEventListener("DOMContentLoaded", () => {
    /* Tema */
    const savedTheme = localStorage.getItem("kimbara_theme") || "light";
    applyTheme(savedTheme);
    $("#themeToggle").addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        applyTheme(isDark ? "light" : "dark");
    });

    /* Idioma */
    const savedLang = localStorage.getItem("kimbara_lang") || "pt";
    currentLang = savedLang;
    $("#langSelector").value = savedLang;
    applyLanguage(savedLang);
    $("#langSelector").addEventListener("change", (e) => {
        currentLang = e.target.value;
        localStorage.setItem("kimbara_lang", currentLang);
        applyLanguage(currentLang);
    });

    /* Sidebar */
    $("#sidebarCollapseBtn").addEventListener("click", toggleSidebar);
    $("#hamburgerBtn").addEventListener("click", openMobileSidebar);
    $("#sidebarOverlay").addEventListener("click", closeMobileSidebar);
    $$("#sidebarNav .nav-link").forEach(link => {
        link.addEventListener("click", () => {
            renderSection(link.dataset.section);
            closeMobileSidebar();
        });
    });

    /* Perfil / submenu via modal */
    const submenu = $("#profileSubmenu");
    $("#profileMenuBtn").addEventListener("click", (e) => {
        e.stopPropagation();
        submenu.classList.toggle("show");
    });
    document.addEventListener("click", () => submenu.classList.remove("show"));
    $("#submenuProfile").addEventListener("click", () => {
        submenu.classList.remove("show");
        renderUserAvatarGallery();
        new bootstrap.Modal("#profileModal").show();
    });
    $("#submenuAvatar").addEventListener("click", () => {
        submenu.classList.remove("show");
        renderUserAvatarGallery();
        new bootstrap.Modal("#profileModal").show();
    });
    $("#submenuPassword").addEventListener("click", () => {
        submenu.classList.remove("show");
        new bootstrap.Modal("#passwordModal").show();
    });
    $("#submenuPrefs").addEventListener("click", () => {
        submenu.classList.remove("show");
        renderUserAvatarGallery();
        new bootstrap.Modal("#profileModal").show();
    });
    $("#submenuLogout").addEventListener("click", () => {
        submenu.classList.remove("show");
        redirectLogout();
    });
    $("#confirmPasswordRedirect").addEventListener("click", () => {
        bootstrap.Modal.getInstance("#passwordModal")?.hide();
        redirectPassword();
    });

    /* Avatar do utilizador */
    $("#saveAvatarBtn").addEventListener("click", () => {
        const preview = $("#profilePreview").src;
        KIMBARA.user.avatar = preview;
        updateUserAvatarUI();
        bootstrap.Modal.getInstance("#profileModal")?.hide();
    });
    $("#removeAvatarBtn").addEventListener("click", () => {
        KIMBARA.user.avatar = USER_AVATARS[0];
        updateUserAvatarUI();
        renderUserAvatarGallery();
    });
    $("#userUploadInput").addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            $("#profilePreview").src = ev.target.result;
            KIMBARA.user.avatar = ev.target.result;
            userAvatarFile = file;
        };
        reader.readAsDataURL(file);
    });

    /* Topbar central face */
    $("#centralFaceBtn").addEventListener("click", redirectCentralFace);

    /* Notificações */
    $("#notificationBtn").addEventListener("click", () => {
        renderNotifications();
        new bootstrap.Modal("#notificationsModal").show();
    });

    /* Footer */
    $$("#footer span[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (key === "footer_privacy") el.addEventListener("click", redirectPrivacy);
        if (key === "footer_terms") el.addEventListener("click", redirectTerms);
        if (key === "footer_contact") el.addEventListener("click", redirectContact);
    });

    /* NEXA */
    $("#fabChat").addEventListener("click", () => {
        new bootstrap.Modal("#chatModal").show();
        if ($("#chatBody").children.length === 0) {
            appendChatMessage("bot", t("nexa_greeting"));
            speakText(t("nexa_greeting"));
        }
    });
    $("#sendBtn").addEventListener("click", sendChat);
    $("#chatInput").addEventListener("keydown", (e) => { if (e.key === "Enter") sendChat(); });
    $("#micBtn").addEventListener("click", toggleMic);
    $("#historyBtn").addEventListener("click", () => {
        renderChatHistory();
        $("#chatHistoryPanel").classList.add("visible");
    });
    $("#closeHistoryBtn").addEventListener("click", () => {
        $("#chatHistoryPanel").classList.remove("visible");
    });
    $("#avatarGalleryBtn").addEventListener("click", () => {
        const gal = $("#nexaAvatarGallery");
        gal.classList.toggle("d-none");
        renderNexaAvatarGallery();
    });
    $("#nexaUploadInput").addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            KIMBARA.nexa.avatar = ev.target.result;
            nexaAvatarFile = file;
            updateNexaAvatarUI();
        };
        reader.readAsDataURL(file);
    });
    $("#nexaVoiceEnabled").addEventListener("change", (e) => { KIMBARA.nexa.voiceEnabled = e.target.checked; });
    $("#nexaVolume").addEventListener("input", (e) => { KIMBARA.nexa.volume = parseFloat(e.target.value); });
    $("#nexaSpeed").addEventListener("input", (e) => { KIMBARA.nexa.speed = parseFloat(e.target.value); });
    $("#nexaResponseMode").addEventListener("change", (e) => { KIMBARA.nexa.responseMode = e.target.value; });
    $("#attachInput").addEventListener("change", (e) => handleAttachment(e.target.files[0]));

    /* Mapa */
    initMap();
    populateProvinceSelect();

    /* Radar */
    initRadarChart();
    $("#resetRadarBtn").addEventListener("click", resetRadarData);

    /* Saudação dinâmica */
    updateGreeting();
    setInterval(updateGreeting, 60000);

    /* Render inicial */
    renderSection("overview");
    renderNotifications();
    updateNexaAvatarUI();
    updateUserAvatarUI();
    setNexaState("available");

    /* Pesquisa contextual */
    $("#searchInput").addEventListener("input", (e) => {
        const q = e.target.value.toLowerCase();
        const rows = $$("#dynamicSection table tbody tr");
        if (!rows.length) return;
        rows.forEach(tr => {
            tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
        });
    });
});
