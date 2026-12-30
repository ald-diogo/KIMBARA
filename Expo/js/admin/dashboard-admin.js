/* ==========================================================================
   KIMBARA — Módulo Administrador
   Script completo: dados simulados, i18n, NEXA, radar charts, mapa, etc.
   ========================================================================== */

/* ---------- DADOS SIMULADOS EM MEMÓRIA ---------- */
const DB = {
    users: [
        { id: 1, name: 'António Silva', role: 'Super Admin', status: 'Activo', regDate: '2024-01-15', permissions: ['all'] },
        { id: 2, name: 'Maria João', role: 'Admin', status: 'Activo', regDate: '2024-02-20', permissions: ['users', 'reports'] },
        { id: 3, name: 'Carlos Mendes', role: 'Moderador', status: 'Pendente', regDate: '2024-03-10', permissions: ['content'] },
        { id: 4, name: 'Ana Paula', role: 'Utilizador', status: 'Activo', regDate: '2024-04-05', permissions: ['read'] },
        { id: 5, name: 'João Baptista', role: 'Admin', status: 'Suspenso', regDate: '2024-05-12', permissions: ['users'] }
    ],
    institutions: [
        { id: 1, name: 'ONG Esperança', type: 'ONG', status: 'Activa', validatedBy: 'Admin', validatedAt: '2024-01-20' },
        { id: 2, name: 'Ministério da Saúde', type: 'Instituição Pública', status: 'Activa', validatedBy: 'Super Admin', validatedAt: '2024-02-01' },
        { id: 3, name: 'Angola Tech', type: 'Empresa', status: 'Pendente', validatedBy: '', validatedAt: '' }
    ],
    organizations: [
        { id: 1, name: 'Rede de ONGs de Angola', type: 'Rede', status: 'Activa' },
        { id: 2, name: 'Associação Juvenil', type: 'Associação', status: 'Activa' }
    ],
    provinces: [
        { name: 'Bengo', municipalities: ['Caxito', 'Ambriz', 'Dande'] },
        { name: 'Benguela', municipalities: ['Benguela', 'Lobito', 'Catumbela'] },
        { name: 'Bié', municipalities: ['Kuito', 'Camacupa', 'Cuemba'] },
        { name: 'Cabinda', municipalities: ['Cabinda', 'Cacongo', 'Buco-Zau'] },
        { name: 'Cuando Cubango', municipalities: ['Menongue', 'Cuito Cuanavale', 'Mavinga'] },
        { name: 'Cuanza Norte', municipalities: ['Ndalatando', 'Cambambe', 'Golungo Alto'] },
        { name: 'Cuanza Sul', municipalities: ['Sumbe', 'Porto Amboim', 'Gabela'] },
        { name: 'Cunene', municipalities: ['Ondjiva', 'Cahama', 'Xangongo'] },
        { name: 'Huambo', municipalities: ['Huambo', 'Caála', 'Bailundo'] },
        { name: 'Huíla', municipalities: ['Lubango', 'Matala', 'Caconda'] },
        { name: 'Luanda', municipalities: ['Luanda', 'Cazenga', 'Talatona'] },
        { name: 'Lunda Norte', municipalities: ['Dundo', 'Lucapa', 'Cuango'] },
        { name: 'Lunda Sul', municipalities: ['Saurimo', 'Cacolo', 'Dala'] },
        { name: 'Malanje', municipalities: ['Malanje', 'Calandula', 'Cangandala'] },
        { name: 'Moxico', municipalities: ['Luena', 'Lumbala Nguimbo', 'Camanongue'] },
        { name: 'Namibe', municipalities: ['Moçâmedes', 'Tômbua', 'Virei'] },
        { name: 'Uíge', municipalities: ['Uíge', 'Negage', 'Sanza Pombo'] },
        { name: 'Zaire', municipalities: ['M\'banza Kongo', 'Soyo', 'Nóqui'] }
    ],
    categories: [
        { id: 1, name: 'Saúde', icon: 'fa-heart-pulse', color: '#ef4444', page: "../../admin/services/education.html" },
        { id: 2, name: 'Educação', icon: 'fa-graduation-cap', color: '#3b82f6' },
        { id: 3, name: 'Agricultura', icon: 'fa-seedling', color: '#10b981' },
        { id: 4, name: 'Tecnologia', icon: 'fa-microchip', color: '#8b5cf6' },
        { id: 5, name: 'Infraestrutura', icon: 'fa-road', color: '#f59e0b' },
        { id: 6, name: 'Segurança', icon: 'fa-shield-halved', color: '#6366f1' }
    ],
    modules: [
        { name: 'KIMBARA Core', version: '2.1.0', status: 'Activo', connection: 'Online', errors: 0 },
        { name: 'Autenticação', version: '1.8.2', status: 'Activo', connection: 'Online', errors: 0 },
        { name: 'Dashboards', version: '3.0.1', status: 'Activo', connection: 'Online', errors: 1 },
        { name: 'Relatórios', version: '2.4.0', status: 'Activo', connection: 'Online', errors: 0 },
        { name: 'NEXA Chat', version: '1.5.3', status: 'Activo', connection: 'Online', errors: 2 },
        { name: 'Gestão Documental', version: '1.2.0', status: 'Manutenção', connection: 'Offline', errors: 0 },
        { name: 'Notificações', version: '2.0.0', status: 'Activo', connection: 'Online', errors: 0 },
        { name: 'Auditoria', version: '1.9.0', status: 'Activo', connection: 'Online', errors: 0 },
        { name: 'Geolocalização', version: '1.1.0', status: 'Activo', connection: 'Online', errors: 0 },
        { name: 'Segurança', version: '2.2.1', status: 'Activo', connection: 'Online', errors: 1 }
    ],
    audit: [
        { date: '2024-06-01 10:30', user: 'Admin', action: 'Login', details: 'Sessão iniciada' },
        { date: '2024-06-01 11:15', user: 'Admin', action: 'Edição', details: 'Utilizador Maria João actualizado' },
        { date: '2024-06-02 09:00', user: 'Super Admin', action: 'Validação', details: 'Instituição ONG Esperança validada' }
    ],
    securityAlerts: [
        { id: 1, level: 'Alto', message: 'Tentativa de acesso não autorizado', date: '2024-06-01' },
        { id: 2, level: 'Médio', message: 'Certificado SSL a expirar', date: '2024-06-02' },
        { id: 3, level: 'Baixo', message: 'Actualização de segurança disponível', date: '2024-06-03' }
    ],
    chatHistory: [],
    currentUser: {
        name: 'Administrador',
        email: 'admin@kimbara.ao',
        avatar: 'https://ui-avatars.com/api/?name=Admin&background=3b82f6&color=fff&size=56'
    },
    nexa: {
        avatar: 'https://ui-avatars.com/api/?name=NEXA&background=3b82f6&color=fff&size=48',
        voiceEnabled: true,
        volume: 1,
        speed: 1,
        status: 'available'
    }
};

/* ---------- TRADUÇÕES (i18n) ---------- */
const I18N = {
    pt: {
        sidebar_subtitle: 'Administrador',
        sidebar_role: 'Super Admin',
        menu_home: 'Início',
        menu_users: 'Utilizadores',
        menu_institutions: 'Instituições',
        menu_organizations: 'Organizações',
        menu_provinces: 'Províncias e municípios',
        menu_categories: 'Categorias',
        menu_modules: 'Módulos',
        menu_audit: 'Auditoria',
        menu_settings: 'Configurações',
        menu_reports: 'Relatórios',
        menu_security: 'Segurança',
        search_placeholder: 'Pesquisar...',
        hero_welcome: 'Bem-vindo ao KIMBARA — Painel de Administração.',
        card_users_desc: 'Total de contas registadas',
        card_institutions_desc: 'Instituições activas',
        card_modules_desc: 'Estado dos serviços',
        card_security_desc: 'Alertas de segurança pendentes',
        dashboard_overview: 'Visão geral',
        nexa_available: 'Disponível',
        nexa_voice_ready: 'Voz portuguesa pronta',
        nexa_footer_hint: 'Pergunte-me sobre configurações, permissões ou alertas.',
        table_name: 'Nome',
        table_role: 'Perfil',
        table_status: 'Estado',
        table_reg_date: 'Data de registo',
        table_permissions: 'Permissões',
        table_actions: 'Acções',
        table_type: 'Tipo',
        table_validated_by: 'Validado por',
        table_province: 'Província',
        table_municipalities: 'Municípios',
        table_module: 'Módulo',
        table_version: 'Versão',
        table_connection: 'Ligação',
        table_recent_errors: 'Erros recentes',
        table_date: 'Data',
        table_user: 'Utilizador',
        table_action: 'Acção',
        table_details: 'Detalhes',
        btn_new_institution: 'Nova Instituição',
        org_placeholder: 'Lista de organizações e ONG registadas.',
        settings_placeholder: 'Configurações gerais do sistema.',
        security_placeholder: 'Alertas de segurança pendentes.',
        footer_privacy: 'Privacidade e Proteção de Dados',
        footer_terms: 'Termos de Utilização',
        footer_contact: 'Fale Connosco',
        footer_central: 'Central Face',
        tooltip_history: 'Histórico',
        tooltip_settings: 'Definições NEXA',
        chat_placeholder: 'Escreva a sua mensagem...',
        chat_response_type: 'Resposta:',
        chat_text: 'Texto',
        chat_audio: 'Áudio',
        nexa_avatar_gallery: 'Galeria de avatares NEXA',
        history_title: 'Histórico de Conversas',
        profile_title: 'Perfil',
        profile_change_avatar: 'Personalizar avatar',
        profile_change_password: 'Alterar senha',
        profile_edit: 'Editar perfil',
        profile_logout: 'Terminar sessão',
        avatar_modal_title: 'Escolher Avatar',
        avatar_gallery: 'Galeria',
        avatar_upload: 'Ou carregue a sua fotografia',
        btn_save: 'Guardar',
        change_password_title: 'Alterar Senha',
        current_password: 'Senha actual',
        new_password: 'Nova senha',
        confirm_password: 'Confirmar nova senha',
        edit_profile_title: 'Editar Perfil',
        profile_name: 'Nome',
        profile_email: 'Email',
        user_details_title: 'Detalhes do Utilizador',
        institution_modal_title: 'Instituição',
        nexa_settings_title: 'Definições NEXA',
        nexa_volume: 'Volume',
        nexa_speed: 'Velocidade da fala',
        nexa_enable_voice: 'Activar voz',
        greeting_madrugada: 'Boa madrugada',
        greeting_dia: 'Bom dia',
        greeting_tarde: 'Boa tarde',
        greeting_noite: 'Boa noite'
    },
    en: {
        sidebar_subtitle: 'Administrator',
        sidebar_role: 'Super Admin',
        menu_home: 'Home',
        menu_users: 'Users',
        menu_institutions: 'Institutions',
        menu_organizations: 'Organizations',
        menu_provinces: 'Provinces and municipalities',
        menu_categories: 'Categories',
        menu_modules: 'Modules',
        menu_audit: 'Audit',
        menu_settings: 'Settings',
        menu_reports: 'Reports',
        menu_security: 'Security',
        search_placeholder: 'Search...',
        hero_welcome: 'Welcome to KIMBARA — Administration Panel.',
        card_users_desc: 'Total registered accounts',
        card_institutions_desc: 'Active institutions',
        card_modules_desc: 'Services status',
        card_security_desc: 'Pending security alerts',
        dashboard_overview: 'Overview',
        nexa_available: 'Available',
        nexa_voice_ready: 'Portuguese voice ready',
        nexa_footer_hint: 'Ask me about settings, permissions or alerts.',
        table_name: 'Name',
        table_role: 'Role',
        table_status: 'Status',
        table_reg_date: 'Registration date',
        table_permissions: 'Permissions',
        table_actions: 'Actions',
        table_type: 'Type',
        table_validated_by: 'Validated by',
        table_province: 'Province',
        table_municipalities: 'Municipalities',
        table_module: 'Module',
        table_version: 'Version',
        table_connection: 'Connection',
        table_recent_errors: 'Recent errors',
        table_date: 'Date',
        table_user: 'User',
        table_action: 'Action',
        table_details: 'Details',
        btn_new_institution: 'New Institution',
        org_placeholder: 'List of registered organizations and NGOs.',
        settings_placeholder: 'General system settings.',
        security_placeholder: 'Pending security alerts.',
        footer_privacy: 'Privacy and Data Protection',
        footer_terms: 'Terms of Use',
        footer_contact: 'Contact Us',
        footer_central: 'Central Face',
        tooltip_history: 'History',
        tooltip_settings: 'NEXA Settings',
        chat_placeholder: 'Type your message...',
        chat_response_type: 'Response:',
        chat_text: 'Text',
        chat_audio: 'Audio',
        nexa_avatar_gallery: 'NEXA avatar gallery',
        history_title: 'Chat History',
        profile_title: 'Profile',
        profile_change_avatar: 'Customize avatar',
        profile_change_password: 'Change password',
        profile_edit: 'Edit profile',
        profile_logout: 'Log out',
        avatar_modal_title: 'Choose Avatar',
        avatar_gallery: 'Gallery',
        avatar_upload: 'Or upload your photo',
        btn_save: 'Save',
        change_password_title: 'Change Password',
        current_password: 'Current password',
        new_password: 'New password',
        confirm_password: 'Confirm new password',
        edit_profile_title: 'Edit Profile',
        profile_name: 'Name',
        profile_email: 'Email',
        user_details_title: 'User Details',
        institution_modal_title: 'Institution',
        nexa_settings_title: 'NEXA Settings',
        nexa_volume: 'Volume',
        nexa_speed: 'Speech speed',
        nexa_enable_voice: 'Enable voice',
        greeting_madrugada: 'Good early morning',
        greeting_dia: 'Good morning',
        greeting_tarde: 'Good afternoon',
        greeting_noite: 'Good evening'
    },
    fr: {
        sidebar_subtitle: 'Administrateur',
        sidebar_role: 'Super Admin',
        menu_home: 'Accueil',
        menu_users: 'Utilisateurs',
        menu_institutions: 'Institutions',
        menu_organizations: 'Organisations',
        menu_provinces: 'Provinces et municipalités',
        menu_categories: 'Catégories',
        menu_modules: 'Modules',
        menu_audit: 'Audit',
        menu_settings: 'Paramètres',
        menu_reports: 'Rapports',
        menu_security: 'Sécurité',
        search_placeholder: 'Rechercher...',
        hero_welcome: 'Bienvenue à KIMBARA — Panneau d\'Administration.',
        card_users_desc: 'Total des comptes enregistrés',
        card_institutions_desc: 'Institutions actives',
        card_modules_desc: 'État des services',
        card_security_desc: 'Alertes de sécurité en attente',
        dashboard_overview: 'Aperçu',
        nexa_available: 'Disponible',
        nexa_voice_ready: 'Voix portugaise prête',
        nexa_footer_hint: 'Demandez-moi des paramètres, permissions ou alertes.',
        table_name: 'Nom',
        table_role: 'Rôle',
        table_status: 'Statut',
        table_reg_date: 'Date d\'inscription',
        table_permissions: 'Permissions',
        table_actions: 'Actions',
        table_type: 'Type',
        table_validated_by: 'Validé par',
        table_province: 'Province',
        table_municipalities: 'Municipalités',
        table_module: 'Module',
        table_version: 'Version',
        table_connection: 'Connexion',
        table_recent_errors: 'Erreurs récentes',
        table_date: 'Date',
        table_user: 'Utilisateur',
        table_action: 'Action',
        table_details: 'Détails',
        btn_new_institution: 'Nouvelle Institution',
        org_placeholder: 'Liste des organisations et ONG enregistrées.',
        settings_placeholder: 'Paramètres généraux du système.',
        security_placeholder: 'Alertes de sécurité en attente.',
        footer_privacy: 'Confidentialité et Protection des Données',
        footer_terms: 'Conditions d\'Utilisation',
        footer_contact: 'Contactez-nous',
        footer_central: 'Central Face',
        tooltip_history: 'Historique',
        tooltip_settings: 'Paramètres NEXA',
        chat_placeholder: 'Écrivez votre message...',
        chat_response_type: 'Réponse:',
        chat_text: 'Texte',
        chat_audio: 'Audio',
        nexa_avatar_gallery: 'Galerie d\'avatars NEXA',
        history_title: 'Historique des Conversations',
        profile_title: 'Profil',
        profile_change_avatar: 'Personnaliser l\'avatar',
        profile_change_password: 'Changer le mot de passe',
        profile_edit: 'Modifier le profil',
        profile_logout: 'Déconnexion',
        avatar_modal_title: 'Choisir un Avatar',
        avatar_gallery: 'Galerie',
        avatar_upload: 'Ou téléchargez votre photo',
        btn_save: 'Enregistrer',
        change_password_title: 'Changer le Mot de Passe',
        current_password: 'Mot de passe actuel',
        new_password: 'Nouveau mot de passe',
        confirm_password: 'Confirmer le nouveau mot de passe',
        edit_profile_title: 'Modifier le Profil',
        profile_name: 'Nom',
        profile_email: 'Email',
        user_details_title: 'Détails de l\'Utilisateur',
        institution_modal_title: 'Institution',
        nexa_settings_title: 'Paramètres NEXA',
        nexa_volume: 'Volume',
        nexa_speed: 'Vitesse de la parole',
        nexa_enable_voice: 'Activer la voix',
        greeting_madrugada: 'Bon petit matin',
        greeting_dia: 'Bonjour',
        greeting_tarde: 'Bon après-midi',
        greeting_noite: 'Bonsoir'
    },
    es: {
        sidebar_subtitle: 'Administrador',
        sidebar_role: 'Super Admin',
        menu_home: 'Inicio',
        menu_users: 'Usuarios',
        menu_institutions: 'Instituciones',
        menu_organizations: 'Organizaciones',
        menu_provinces: 'Provincias y municipios',
        menu_categories: 'Categorías',
        menu_modules: 'Módulos',
        menu_audit: 'Auditoría',
        menu_settings: 'Configuración',
        menu_reports: 'Informes',
        menu_security: 'Seguridad',
        search_placeholder: 'Buscar...',
        hero_welcome: 'Bienvenido a KIMBARA — Panel de Administración.',
        card_users_desc: 'Total de cuentas registradas',
        card_institutions_desc: 'Instituciones activas',
        card_modules_desc: 'Estado de los servicios',
        card_security_desc: 'Alertas de seguridad pendientes',
        dashboard_overview: 'Visión general',
        nexa_available: 'Disponible',
        nexa_voice_ready: 'Voz portuguesa lista',
        nexa_footer_hint: 'Pregúntame sobre configuración, permisos o alertas.',
        table_name: 'Nombre',
        table_role: 'Perfil',
        table_status: 'Estado',
        table_reg_date: 'Fecha de registro',
        table_permissions: 'Permisos',
        table_actions: 'Acciones',
        table_type: 'Tipo',
        table_validated_by: 'Validado por',
        table_province: 'Provincia',
        table_municipalities: 'Municipios',
        table_module: 'Módulo',
        table_version: 'Versión',
        table_connection: 'Conexión',
        table_recent_errors: 'Errores recientes',
        table_date: 'Fecha',
        table_user: 'Usuario',
        table_action: 'Acción',
        table_details: 'Detalles',
        btn_new_institution: 'Nueva Institución',
        org_placeholder: 'Lista de organizaciones y ONG registradas.',
        settings_placeholder: 'Configuración general del sistema.',
        security_placeholder: 'Alertas de seguridad pendientes.',
        footer_privacy: 'Privacidad y Protección de Datos',
        footer_terms: 'Términos de Uso',
        footer_contact: 'Contáctenos',
        footer_central: 'Central Face',
        tooltip_history: 'Historial',
        tooltip_settings: 'Configuración NEXA',
        chat_placeholder: 'Escribe tu mensaje...',
        chat_response_type: 'Respuesta:',
        chat_text: 'Texto',
        chat_audio: 'Audio',
        nexa_avatar_gallery: 'Galería de avatares NEXA',
        history_title: 'Historial de Conversaciones',
        profile_title: 'Perfil',
        profile_change_avatar: 'Personalizar avatar',
        profile_change_password: 'Cambiar contraseña',
        profile_edit: 'Editar perfil',
        profile_logout: 'Cerrar sesión',
        avatar_modal_title: 'Elegir Avatar',
        avatar_gallery: 'Galería',
        avatar_upload: 'O sube tu foto',
        btn_save: 'Guardar',
        change_password_title: 'Cambiar Contraseña',
        current_password: 'Contraseña actual',
        new_password: 'Nueva contraseña',
        confirm_password: 'Confirmar nueva contraseña',
        edit_profile_title: 'Editar Perfil',
        profile_name: 'Nombre',
        profile_email: 'Email',
        user_details_title: 'Detalles del Usuario',
        institution_modal_title: 'Institución',
        nexa_settings_title: 'Configuración NEXA',
        nexa_volume: 'Volumen',
        nexa_speed: 'Velocidad del habla',
        nexa_enable_voice: 'Activar voz',
        greeting_madrugada: 'Buenas madrugadas',
        greeting_dia: 'Buenos días',
        greeting_tarde: 'Buenas tardes',
        greeting_noite: 'Buenas noches'
    },
    kmb: {
        sidebar_subtitle: 'Mukulu wa Sistema',
        sidebar_role: 'Super Admin',
        menu_home: 'Kixi',
        menu_users: 'Alangidisi',
        menu_institutions: 'Mavulu',
        menu_organizations: 'Mabundu',
        menu_provinces: 'Mabanga ni Misongo',
        menu_categories: 'Mabanga',
        menu_modules: 'Mikanda',
        menu_audit: 'Kusota',
        menu_settings: 'Kukota',
        menu_reports: 'Mikanda ya Kusota',
        menu_security: 'Kukinga',
        search_placeholder: 'Kusota...',
        hero_welcome: 'Kixi kwa KIMBARA — Mukulu wa Kulonga.',
        card_users_desc: 'Alangidisi oso',
        card_institutions_desc: 'Mavulu a kukota',
        card_modules_desc: 'Mikanda ya kudia',
        card_security_desc: 'Makanda a kukinga',
        dashboard_overview: 'Kusota kwa mise',
        nexa_available: 'Ixi kudia',
        nexa_voice_ready: 'Mazu a Putukesu',
        nexa_footer_hint: 'Boka kwami kukota, mavulu ni makanda.',
        table_name: 'Jina',
        table_role: 'Mukanda',
        table_status: 'Kudia',
        table_reg_date: 'Dia ya kusoneka',
        table_permissions: 'Mavulu',
        table_actions: 'Mabanga',
        table_type: 'Muxi',
        table_validated_by: 'Wa kukota',
        table_province: 'Mbangá',
        table_municipalities: 'Misongo',
        table_module: 'Mukanda',
        table_version: 'Vesau',
        table_connection: 'Kukota',
        table_recent_errors: 'Makanda a maku',
        table_date: 'Dia',
        table_user: 'Mukwa',
        table_action: 'Kubanga',
        table_details: 'Mazu',
        btn_new_institution: 'Muvulu wa kusoneka',
        org_placeholder: 'Mabundu ni ONG a kusoneka.',
        settings_placeholder: 'Kukota kwa sistema.',
        security_placeholder: 'Makanda a kukinga.',
        footer_privacy: 'Kukinga ni Kukota',
        footer_terms: 'Mazu a Kudia',
        footer_contact: 'Boka Kwetu',
        footer_central: 'Central Face',
        tooltip_history: 'Mukanda wa Mazu',
        tooltip_settings: 'Kukota NEXA',
        chat_placeholder: 'Soneka mazu...',
        chat_response_type: 'Kudia:',
        chat_text: 'Mazu',
        chat_audio: 'Mazu a kuvula',
        nexa_avatar_gallery: 'Mavulu a NEXA',
        history_title: 'Mukanda wa Mazu',
        profile_title: 'Mukanda',
        profile_change_avatar: 'Kota muvulu',
        profile_change_password: 'Kota mazu a kukota',
        profile_edit: 'Kota mukanda',
        profile_logout: 'Kubula',
        avatar_modal_title: 'Kota Muvulu',
        avatar_gallery: 'Mavulu',
        avatar_upload: 'Panga foto yê',
        btn_save: 'Kukota',
        change_password_title: 'Kota Mazu a Kukota',
        current_password: 'Mazu a kukota',
        new_password: 'Mazu a kukota a kusoneka',
        confirm_password: 'Kukota mazu a kukota',
        edit_profile_title: 'Kota Mukanda',
        profile_name: 'Jina',
        profile_email: 'Email',
        user_details_title: 'Mazu a Mukwa',
        institution_modal_title: 'Muvulu',
        nexa_settings_title: 'Kukota NEXA',
        nexa_volume: 'Mazu',
        nexa_speed: 'Kudia kwa mazu',
        nexa_enable_voice: 'Kota mazu',
        greeting_madrugada: 'Kixi kwa madrugada',
        greeting_dia: 'Kixi kwa dia',
        greeting_tarde: 'Kixi kwa tarde',
        greeting_noite: 'Kixi kwa noite'
    },
    umb: {
        sidebar_subtitle: 'Mukulu wa Sistema',
        sidebar_role: 'Super Admin',
        menu_home: 'Ekumbi',
        menu_users: 'Alangidisi',
        menu_institutions: 'Mavulu',
        menu_organizations: 'Mabundu',
        menu_provinces: 'Mabanga ni Misongo',
        menu_categories: 'Mabanga',
        menu_modules: 'Mikanda',
        menu_audit: 'Kusota',
        menu_settings: 'Kukota',
        menu_reports: 'Mikanda ya Kusota',
        menu_security: 'Kukinga',
        search_placeholder: 'Kusota...',
        hero_welcome: 'Ekumbi kwa KIMBARA — Mukulu wa Kulonga.',
        card_users_desc: 'Alangidisi oso',
        card_institutions_desc: 'Mavulu a kukota',
        card_modules_desc: 'Mikanda ya kudia',
        card_security_desc: 'Makanda a kukinga',
        dashboard_overview: 'Kusota kwa mise',
        nexa_available: 'Ixi kudia',
        nexa_voice_ready: 'Mazu a Putukesu',
        nexa_footer_hint: 'Boka kwami kukota, mavulu ni makanda.',
        table_name: 'Jina',
        table_role: 'Mukanda',
        table_status: 'Kudia',
        table_reg_date: 'Dia ya kusoneka',
        table_permissions: 'Mavulu',
        table_actions: 'Mabanga',
        table_type: 'Muxi',
        table_validated_by: 'Wa kukota',
        table_province: 'Mbangá',
        table_municipalities: 'Misongo',
        table_module: 'Mukanda',
        table_version: 'Vesau',
        table_connection: 'Kukota',
        table_recent_errors: 'Makanda a maku',
        table_date: 'Dia',
        table_user: 'Mukwa',
        table_action: 'Kubanga',
        table_details: 'Mazu',
        btn_new_institution: 'Muvulu wa kusoneka',
        org_placeholder: 'Mabundu ni ONG a kusoneka.',
        settings_placeholder: 'Kukota kwa sistema.',
        security_placeholder: 'Makanda a kukinga.',
        footer_privacy: 'Kukinga ni Kukota',
        footer_terms: 'Mazu a Kudia',
        footer_contact: 'Boka Kwetu',
        footer_central: 'Central Face',
        tooltip_history: 'Mukanda wa Mazu',
        tooltip_settings: 'Kukota NEXA',
        chat_placeholder: 'Soneka mazu...',
        chat_response_type: 'Kudia:',
        chat_text: 'Mazu',
        chat_audio: 'Mazu a kuvula',
        nexa_avatar_gallery: 'Mavulu a NEXA',
        history_title: 'Mukanda wa Mazu',
        profile_title: 'Mukanda',
        profile_change_avatar: 'Kota muvulu',
        profile_change_password: 'Kota mazu a kukota',
        profile_edit: 'Kota mukanda',
        profile_logout: 'Kubula',
        avatar_modal_title: 'Kota Muvulu',
        avatar_gallery: 'Mavulu',
        avatar_upload: 'Panga foto yê',
        btn_save: 'Kukota',
        change_password_title: 'Kota Mazu a Kukota',
        current_password: 'Mazu a kukota',
        new_password: 'Mazu a kukota a kusoneka',
        confirm_password: 'Kukota mazu a kukota',
        edit_profile_title: 'Kota Mukanda',
        profile_name: 'Jina',
        profile_email: 'Email',
        user_details_title: 'Mazu a Mukwa',
        institution_modal_title: 'Muvulu',
        nexa_settings_title: 'Kukota NEXA',
        nexa_volume: 'Mazu',
        nexa_speed: 'Kudia kwa mazu',
        nexa_enable_voice: 'Kota mazu',
        greeting_madrugada: 'Ekumbi kwa madrugada',
        greeting_dia: 'Ekumbi kwa dia',
        greeting_tarde: 'Ekumbi kwa tarde',
        greeting_noite: 'Ekumbi kwa noite'
    },
    tch: {
        sidebar_subtitle: 'Mukulu wa Sistema',
        sidebar_role: 'Super Admin',
        menu_home: 'Kuxi',
        menu_users: 'Alangidisi',
        menu_institutions: 'Mavulu',
        menu_organizations: 'Mabundu',
        menu_provinces: 'Mabanga ni Misongo',
        menu_categories: 'Mabanga',
        menu_modules: 'Mikanda',
        menu_audit: 'Kusota',
        menu_settings: 'Kukota',
        menu_reports: 'Mikanda ya Kusota',
        menu_security: 'Kukinga',
        search_placeholder: 'Kusota...',
        hero_welcome: 'Kuxi kwa KIMBARA — Mukulu wa Kulonga.',
        card_users_desc: 'Alangidisi oso',
        card_institutions_desc: 'Mavulu a kukota',
        card_modules_desc: 'Mikanda ya kudia',
        card_security_desc: 'Makanda a kukinga',
        dashboard_overview: 'Kusota kwa mise',
        nexa_available: 'Ixi kudia',
        nexa_voice_ready: 'Mazu a Putukesu',
        nexa_footer_hint: 'Boka kwami kukota, mavulu ni makanda.',
        table_name: 'Jina',
        table_role: 'Mukanda',
        table_status: 'Kudia',
        table_reg_date: 'Dia ya kusoneka',
        table_permissions: 'Mavulu',
        table_actions: 'Mabanga',
        table_type: 'Muxi',
        table_validated_by: 'Wa kukota',
        table_province: 'Mbangá',
        table_municipalities: 'Misongo',
        table_module: 'Mukanda',
        table_version: 'Vesau',
        table_connection: 'Kukota',
        table_recent_errors: 'Makanda a maku',
        table_date: 'Dia',
        table_user: 'Mukwa',
        table_action: 'Kubanga',
        table_details: 'Mazu',
        btn_new_institution: 'Muvulu wa kusoneka',
        org_placeholder: 'Mabundu ni ONG a kusoneka.',
        settings_placeholder: 'Kukota kwa sistema.',
        security_placeholder: 'Makanda a kukinga.',
        footer_privacy: 'Kukinga ni Kukota',
        footer_terms: 'Mazu a Kudia',
        footer_contact: 'Boka Kwetu',
        footer_central: 'Central Face',
        tooltip_history: 'Mukanda wa Mazu',
        tooltip_settings: 'Kukota NEXA',
        chat_placeholder: 'Soneka mazu...',
        chat_response_type: 'Kudia:',
        chat_text: 'Mazu',
        chat_audio: 'Mazu a kuvula',
        nexa_avatar_gallery: 'Mavulu a NEXA',
        history_title: 'Mukanda wa Mazu',
        profile_title: 'Mukanda',
        profile_change_avatar: 'Kota muvulu',
        profile_change_password: 'Kota mazu a kukota',
        profile_edit: 'Kota mukanda',
        profile_logout: 'Kubula',
        avatar_modal_title: 'Kota Muvulu',
        avatar_gallery: 'Mavulu',
        avatar_upload: 'Panga foto yê',
        btn_save: 'Kukota',
        change_password_title: 'Kota Mazu a Kukota',
        current_password: 'Mazu a kukota',
        new_password: 'Mazu a kukota a kusoneka',
        confirm_password: 'Kukota mazu a kukota',
        edit_profile_title: 'Kota Mukanda',
        profile_name: 'Jina',
        profile_email: 'Email',
        user_details_title: 'Mazu a Mukwa',
        institution_modal_title: 'Muvulu',
        nexa_settings_title: 'Kukota NEXA',
        nexa_volume: 'Mazu',
        nexa_speed: 'Kudia kwa mazu',
        nexa_enable_voice: 'Kota mazu',
        greeting_madrugada: 'Kuxi kwa madrugada',
        greeting_dia: 'Kuxi kwa dia',
        greeting_tarde: 'Kuxi kwa tarde',
        greeting_noite: 'Kuxi kwa noite'
    }
};

/* ---------- ESTADO GLOBAL ---------- */
let currentLang = 'pt';
let radarCharts = {};

/* ---------- FUNÇÕES DE INICIALIZAÇÃO ---------- */
document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
    initTopbar();
    initGreeting();
    initStats();
    initUsersPage();
    initInstitutionsPage();
    initOrganizationsPage();
    initProvincesPage();
    initCategoriesPage();
    initModulesPage();
    initAuditPage();
    initSecurityPage();
    initNexa();
    initChat();
    initRadarCharts();
    initMap();
    initAvatarGalleries();
    applyLanguage('pt');
});

/* ---------- SIDEBAR ---------- */
function initSidebar() {
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    const hamburger = document.getElementById('hamburgerBtn');
    const overlay = document.getElementById('sidebarOverlay');

    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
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

function switchPage(page) {
    document.querySelectorAll('.page-section').forEach(s => s.style.display = 'none');
    const target = document.getElementById('page-' + page);
    if (target) target.style.display = 'block';

    document.querySelectorAll('#sidebarNav .nav-link').forEach(l => l.classList.remove('active'));
    const link = document.querySelector(`#sidebarNav .nav-link[data-page="${page}"]`);
    if (link) link.classList.add('active');

    // Fechar sidebar mobile
    if (window.innerWidth <= 992) {
        document.getElementById('sidebar').classList.remove('mobile-open');
        document.getElementById('sidebarOverlay').classList.remove('visible');
    }

    // Redimensionar radar charts quando a página de relatórios é aberta
    if (page === 'relatorios') {
        setTimeout(() => {
            Object.values(radarCharts).forEach(chart => {
                if (chart && chart.resize) chart.resize();
            });
        }, 100);
    }
}

/* ---------- TOPBAR ---------- */
function initTopbar() {
    // Tema
    document.getElementById('themeToggle').addEventListener('click', () => {
        const html = document.documentElement;
        const current = html.getAttribute('data-theme');
        if (current === 'dark') {
            html.removeAttribute('data-theme');
        } else {
            html.setAttribute('data-theme', 'dark');
        }
    });

    // Idioma
    const langSelector = document.getElementById('langSelector');
    const langMenu = document.getElementById('langDropdownMenu');

    langSelector.addEventListener('click', (e) => {
        e.stopPropagation();
        langMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        langMenu.classList.remove('show');
    });

    langMenu.querySelectorAll('.lang-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = item.getAttribute('data-lang');
            applyLanguage(lang);
            langMenu.classList.remove('show');
        });
    });
}

function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.pt;

    // Bandeira e label
    const flags = { pt: '🇦🇴', en: '🇬🇧', fr: '🇫🇷', es: '🇪🇸', kmb: '🇦🇴', umb: '🇦🇴', tch: '🇦🇴' };
    const labels = { pt: 'Português', en: 'English', fr: 'Français', es: 'Español', kmb: 'Kimbundu', umb: 'Umbundu', tch: 'Tchokwe' };
    document.getElementById('currentLangFlag').textContent = flags[lang] || '🇦🇴';
    document.getElementById('currentLangLabel').textContent = labels[lang] || 'Português';

    // Traduzir todos os elementos com data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    // Actualizar greeting
    updateGreeting();

    // Marcar item activo
    document.querySelectorAll('.lang-item').forEach(i => i.classList.remove('active'));
    const activeItem = document.querySelector(`.lang-item[data-lang="${lang}"]`);
    if (activeItem) activeItem.classList.add('active');
}

/* ---------- SAUDAÇÃO ---------- */
function initGreeting() {
    updateGreeting();
}

function updateGreeting() {
    const dict = I18N[currentLang] || I18N.pt;
    const now = new Date();
    const hour = now.getHours();
    let greetingKey;
    if (hour >= 0 && hour < 6) greetingKey = 'greeting_madrugada';
    else if (hour >= 6 && hour < 12) greetingKey = 'greeting_dia';
    else if (hour >= 12 && hour < 18) greetingKey = 'greeting_tarde';
    else greetingKey = 'greeting_noite';

    const greeting = dict[greetingKey] || 'Bom dia';
    const name = DB.currentUser.name;
    document.getElementById('greetingText').textContent = `${greeting}, ${name}.`;
}

/* ---------- STATS ---------- */
function initStats() {
    document.getElementById('statUsersCount').textContent = DB.users.length;
    document.getElementById('statInstitutionsCount').textContent = DB.institutions.filter(i => i.status === 'Activa').length;
    document.getElementById('statModulesCount').textContent = DB.modules.filter(m => m.status === 'Activo').length;
    document.getElementById('statSecurityCount').textContent = DB.securityAlerts.length;
    document.getElementById('notificationBadge').textContent = DB.securityAlerts.length;
}

/* ---------- UTILIZADORES ---------- */
function initUsersPage() {
    renderUsersTable();
}

function renderUsersTable() {
    const dict = I18N[currentLang] || I18N.pt;
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';

    DB.users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.role}</td>
            <td><span class="badge ${user.status === 'Activo' ? 'bg-success' : user.status === 'Pendente' ? 'bg-warning text-dark' : 'bg-danger'}">${user.status}</span></td>
            <td>${user.regDate}</td>
            <td>${user.permissions.join(', ')}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="openUserDetail(${user.id})">
                    <i class="fa-solid fa-eye"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openUserDetail(userId) {
    const user = DB.users.find(u => u.id === userId);
    if (!user) return;
    const dict = I18N[currentLang] || I18N.pt;
    const body = document.getElementById('userDetailBody');
    body.innerHTML = `
        <h6>${dict.user_details_title || 'Detalhes do Utilizador'}</h6>
        <p><strong>${dict.table_name}:</strong> ${user.name}</p>
        <p><strong>${dict.table_role}:</strong> ${user.role}</p>
        <p><strong>${dict.table_status}:</strong> ${user.status}</p>
        <p><strong>${dict.table_permissions}:</strong> ${user.permissions.join(', ')}</p>
        <p><strong>${dict.table_reg_date}:</strong> ${user.regDate}</p>
        <hr>
        <h6>Histórico de Actividade</h6>
        <ul>
            <li>Login em 2024-06-01 10:30</li>
            <li>Alteração de perfil em 2024-06-02 14:00</li>
        </ul>
    `;
    new bootstrap.Modal(document.getElementById('userDetailModal')).show();
}

/* ---------- INSTITUIÇÕES ---------- */
function initInstitutionsPage() {
    renderInstitutionsTable();
}

function renderInstitutionsTable() {
    const tbody = document.getElementById('institutionsTableBody');
    tbody.innerHTML = '';
    DB.institutions.forEach(inst => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${inst.name}</td>
            <td>${inst.type}</td>
            <td><span class="badge ${inst.status === 'Activa' ? 'bg-success' : 'bg-warning text-dark'}">${inst.status}</span></td>
            <td>${inst.validatedBy || '—'}</td>
            <td>
                <button class="btn btn-sm btn-outline-success" onclick="validateInstitution(${inst.id})">
                    <i class="fa-solid fa-check"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="suspendInstitution(${inst.id})">
                    <i class="fa-solid fa-ban"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openInstitutionModal() {
    new bootstrap.Modal(document.getElementById('institutionModal')).show();
}

function saveInstitution() {
    const name = document.getElementById('instName').value.trim();
    const type = document.getElementById('instType').value;
    if (!name) return;
    const newInst = {
        id: DB.institutions.length + 1,
        name,
        type,
        status: 'Pendente',
        validatedBy: '',
        validatedAt: ''
    };
    DB.institutions.push(newInst);
    renderInstitutionsTable();
    initStats();
    bootstrap.Modal.getInstance(document.getElementById('institutionModal')).hide();
    document.getElementById('instName').value = '';
}

function validateInstitution(id) {
    const inst = DB.institutions.find(i => i.id === id);
    if (inst) {
        inst.status = 'Activa';
        inst.validatedBy = DB.currentUser.name;
        inst.validatedAt = new Date().toISOString().slice(0, 10);
        renderInstitutionsTable();
        initStats();
    }
}

function suspendInstitution(id) {
    const inst = DB.institutions.find(i => i.id === id);
    if (inst) {
        inst.status = 'Suspensa';
        renderInstitutionsTable();
        initStats();
    }
}

/* ---------- ORGANIZAÇÕES ---------- */
function initOrganizationsPage() {
    const tbody = document.getElementById('organizationsTableBody');
    tbody.innerHTML = '';
    DB.organizations.forEach(org => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${org.name}</td>
            <td>${org.type}</td>
            <td><span class="badge bg-success">${org.status}</span></td>
            <td><button class="btn btn-sm btn-outline-primary"><i class="fa-solid fa-eye"></i></button></td>
        `;
        tbody.appendChild(tr);
    });
}

/* ---------- PROVÍNCIAS E MUNICÍPIOS ---------- */
function initProvincesPage() {
    const tbody = document.getElementById('provincesTableBody');
    tbody.innerHTML = '';
    DB.provinces.forEach(prov => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${prov.name}</td>
            <td>${prov.municipalities.length}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="showProvinceOnMap('${prov.name}')">
                    <i class="fa-solid fa-map-pin"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

let leafletMap = null;
function initMap() {
    const mapDiv = document.getElementById('map');
    if (!mapDiv || leafletMap) return;
    leafletMap = L.map('map').setView([-11.2027, 17.8739], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(leafletMap);

    // Adicionar marcadores para algumas províncias (coordenadas aproximadas)
    const coords = {
        'Luanda': [-8.8368, 13.2343],
        'Benguela': [-12.5763, 13.4055],
        'Huambo': [-12.7667, 15.7333],
        'Huíla': [-14.9167, 13.5],
        'Cabinda': [-5.55, 12.2],
        'Malanje': [-9.5402, 16.3410],
        'Uíge': [-7.6087, 15.0613],
        'Bié': [-12.3833, 16.9333]
    };
    DB.provinces.forEach(prov => {
        if (coords[prov.name]) {
            L.marker(coords[prov.name]).addTo(leafletMap).bindPopup(`<b>${prov.name}</b><br>${prov.municipalities.length} municípios`);
        }
    });
}

function showProvinceOnMap(provName) {
    const coords = {
        'Luanda': [-8.8368, 13.2343],
        'Benguela': [-12.5763, 13.4055],
        'Huambo': [-12.7667, 15.7333],
        'Huíla': [-14.9167, 13.5],
        'Cabinda': [-5.55, 12.2],
        'Malanje': [-9.5402, 16.3410],
        'Uíge': [-7.6087, 15.0613],
        'Bié': [-12.3833, 16.9333]
    };
    if (leafletMap && coords[provName]) {
        leafletMap.setView(coords[provName], 8);
    }
}

/* ---------- CATEGORIAS ---------- */
function initCategoriesPage() {
    const grid = document.getElementById('categoriesGrid');
    grid.innerHTML = '';
    DB.categories.forEach(cat => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-lg-3';
        col.innerHTML = `
            <div class="category-card glass-panel p-3 text-center">
                <i class="fa-solid ${cat.icon}" style="font-size:2rem;color:${cat.color};"></i>
                <h6 class="mt-2">${cat.name}</h6>
            </div>
        `;
        grid.appendChild(col);
    });
}

/* ---------- MÓDULOS ---------- */
function initModulesPage() {
    const tbody = document.getElementById('modulesTableBody');
    tbody.innerHTML = '';
    DB.modules.forEach(mod => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${mod.name}</td>
            <td>${mod.version}</td>
            <td><span class="badge ${mod.status === 'Activo' ? 'bg-success' : 'bg-warning text-dark'}">${mod.status}</span></td>
            <td><span class="badge ${mod.connection === 'Online' ? 'bg-success' : 'bg-danger'}">${mod.connection}</span></td>
            <td>${mod.errors}</td>
        `;
        tbody.appendChild(tr);
    });
}

/* ---------- AUDITORIA ---------- */
function initAuditPage() {
    const tbody = document.getElementById('auditTableBody');
    tbody.innerHTML = '';
    DB.audit.forEach(entry => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${entry.date}</td>
            <td>${entry.user}</td>
            <td>${entry.action}</td>
            <td>${entry.details}</td>
        `;
        tbody.appendChild(tr);
    });
}

/* ---------- SEGURANÇA ---------- */
function initSecurityPage() {
    // Já é mostrado nos cards; nada extra
}

/* ---------- RADAR CHARTS ---------- */
function initRadarCharts() {
    const ctx1 = document.getElementById('radarDashboard');
    if (ctx1) {
        radarCharts.dashboard = new Chart(ctx1, {
            type: 'radar',
            data: {
                labels: ['Utilizadores', 'Instituições', 'Módulos', 'Segurança', 'Relatórios', 'Auditoria'],
                datasets: [{
                    label: 'Estado Actual',
                    data: [85, 70, 90, 60, 75, 80],
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderColor: '#3b82f6',
                    pointBackgroundColor: '#3b82f6'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { stepSize: 20 }
                    }
                }
            }
        });
    }

    const ctx2 = document.getElementById('radarReports1');
    if (ctx2) {
        radarCharts.reports1 = new Chart(ctx2, {
            type: 'radar',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Utilizadores Activos',
                    data: [50, 60, 70, 65, 80, 90],
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderColor: '#10b981',
                    pointBackgroundColor: '#10b981'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: { beginAtZero: true, max: 100 }
                }
            }
        });
    }

    const ctx3 = document.getElementById('radarReports2');
    if (ctx3) {
        radarCharts.reports2 = new Chart(ctx3, {
            type: 'radar',
            data: {
                labels: ['Segurança', 'Desempenho', 'Disponibilidade', 'Satisfação', 'Conformidade'],
                datasets: [{
                    label: 'Indicadores',
                    data: [80, 70, 95, 85, 75],
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                    borderColor: '#f59e0b',
                    pointBackgroundColor: '#f59e0b'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: { beginAtZero: true, max: 100 }
                }
            }
        });
    }
}

/* ---------- NEXA ---------- */
function initNexa() {
    // Avatar NEXA no cabeçalho e chat
    const nexaAvatar = DB.nexa.avatar;
    document.getElementById('nexaAvatarHeader').src = nexaAvatar;
    document.getElementById('nexaChatAvatar').src = nexaAvatar;

    // Galeria de avatares NEXA
    const nexaGrid = document.getElementById('nexaAvatarGrid');
    const nexaAvatars = [
        'https://ui-avatars.com/api/?name=NEXA&background=3b82f6&color=fff&size=64',
        'https://ui-avatars.com/api/?name=NEXA&background=8b5cf6&color=fff&size=64',
        'https://ui-avatars.com/api/?name=NEXA&background=10b981&color=fff&size=64',
        'https://ui-avatars.com/api/?name=NEXA&background=f59e0b&color=fff&size=64',
        'https://ui-avatars.com/api/?name=NEXA&background=ef4444&color=fff&size=64'
    ];
    nexaGrid.innerHTML = '';
    nexaAvatars.forEach(url => {
        const img = document.createElement('img');
        img.src = url;
        img.className = 'avatar-option';
        img.onclick = () => {
            DB.nexa.avatar = url;
            document.getElementById('nexaAvatarHeader').src = url;
            document.getElementById('nexaChatAvatar').src = url;
            nexaGrid.querySelectorAll('.avatar-option').forEach(i => i.classList.remove('selected'));
            img.classList.add('selected');
        };
        nexaGrid.appendChild(img);
    });

    // Upload avatar NEXA
    document.getElementById('nexaAvatarUpload').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            DB.nexa.avatar = ev.target.result;
            document.getElementById('nexaAvatarHeader').src = ev.target.result;
            document.getElementById('nexaChatAvatar').src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });
}

/* ---------- CHAT / NEXA ---------- */
function initChat() {
    const fab = document.getElementById('fabChat');
    const chatModalEl = document.getElementById('chatModal');
    const chatModal = new bootstrap.Modal(chatModalEl);

    fab.addEventListener('click', () => {
        chatModal.show();
        document.getElementById('chatBody').scrollTop = document.getElementById('chatBody').scrollHeight;
    });

    // Enviar mensagem
    document.getElementById('sendBtn').addEventListener('click', sendMessage);
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Microfone
    document.getElementById('micBtn').addEventListener('click', () => {
        const btn = document.getElementById('micBtn');
        btn.classList.toggle('listening');
    });

    // Tipo de resposta
    document.getElementById('responseType').addEventListener('change', () => {});

    // Botão voz
    document.getElementById('toggleVoiceBtn').addEventListener('click', () => {
        DB.nexa.voiceEnabled = !DB.nexa.voiceEnabled;
        document.getElementById('toggleVoiceBtn').innerHTML = DB.nexa.voiceEnabled
            ? '<i class="fa-solid fa-volume-high"></i>'
            : '<i class="fa-solid fa-volume-xmark"></i>';
    });

    // Histórico
    document.getElementById('fabHistoryBtn').addEventListener('click', () => {
        renderChatHistory();
        new bootstrap.Modal(document.getElementById('chatHistoryModal')).show();
    });

    // Definições NEXA
    document.getElementById('fabSettingsBtn').addEventListener('click', () => {
        new bootstrap.Modal(document.getElementById('nexaSettingsModal')).show();
    });

    // Stack de botões flutuantes (mostrar ao hover no fab)
    fab.addEventListener('mouseenter', () => {
        document.getElementById('chatFabStack').classList.add('visible');
    });
    document.getElementById('chatFabStack').addEventListener('mouseleave', () => {
        document.getElementById('chatFabStack').classList.remove('visible');
    });

    // Mensagem inicial da NEXA
    addBotMessage('Olá! Sou a NEXA. Em que posso ajudar?');
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = '';

    // Simular resposta da NEXA
    setTimeout(() => {
        let reply = 'Compreendi. Estou a processar a sua solicitação.';
        const lower = text.toLowerCase();
        if (lower.includes('configura')) reply = 'As configurações estão disponíveis no menu lateral. Posso ajudá-lo a localizar uma opção específica?';
        else if (lower.includes('permiss')) reply = 'As permissões são geridas na secção Utilizadores. Cada perfil tem acesso a diferentes módulos.';
        else if (lower.includes('alerta')) reply = 'Existem 3 alertas de segurança pendentes. Recomendo consultar a secção Segurança.';
        else if (lower.includes('olá') || lower.includes('ola')) reply = 'Olá! Como posso ajudar hoje?';
        else if (lower.includes('mapa') || lower.includes('província')) reply = 'Posso abrir o mapa na secção Províncias e municípios. Deseja que o faça?';

        addBotMessage(reply);
        if (DB.nexa.voiceEnabled) speakText(reply);
    }, 600);
}

function addUserMessage(text) {
    const chatBody = document.getElementById('chatBody');
    const msgDiv = document.createElement('div');
    msgDiv.className = 'msg user';
    msgDiv.innerHTML = `<div class="bubble">${text}</div>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    DB.chatHistory.push({ type: 'user', text, date: new Date().toISOString() });
}

function addBotMessage(text) {
    const chatBody = document.getElementById('chatBody');
    const avatar = DB.nexa.avatar;
    const msgDiv = document.createElement('div');
    msgDiv.className = 'msg bot';
    msgDiv.innerHTML = `
        <img src="${avatar}" class="mini-avatar" alt="NEXA">
        <div class="bubble">${text}</div>
    `;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    DB.chatHistory.push({ type: 'bot', text, date: new Date().toISOString() });
}

function speakText(text) {
    if (!('speechSynthesis' in window)) return;
    if (!DB.nexa.voiceEnabled) return;
    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = { pt: 'pt-PT', en: 'en-US', fr: 'fr-FR', es: 'es-ES', kmb: 'pt-PT', umb: 'pt-PT', tch: 'pt-PT' };
    utterance.lang = langMap[currentLang] || 'pt-PT';
    utterance.volume = DB.nexa.volume;
    utterance.rate = DB.nexa.speed;
    // Tentar voz feminina portuguesa
    const voices = speechSynthesis.getVoices();
    const ptVoice = voices.find(v => v.lang.startsWith('pt') && v.name.toLowerCase().includes('female')) ||
                    voices.find(v => v.lang.startsWith('pt'));
    if (ptVoice) utterance.voice = ptVoice;
    speechSynthesis.speak(utterance);
}

/* ---------- HISTÓRICO CHAT ---------- */
function renderChatHistory() {
    const list = document.getElementById('chatHistoryList');
    list.innerHTML = '';
    if (DB.chatHistory.length === 0) {
        list.innerHTML = '<li class="empty-history">Sem histórico</li>';
        return;
    }
    DB.chatHistory.forEach((entry, idx) => {
        const li = document.createElement('li');
        li.className = 'chat-history-item';
        li.innerHTML = `
            <span>${entry.type === 'user' ? '👤' : '🤖'} ${entry.text.substring(0, 40)}...</span>
            <span class="date">${new Date(entry.date).toLocaleTimeString()}</span>
        `;
        list.appendChild(li);
    });
}

/* ---------- AVATARES DO UTILIZADOR ---------- */
function initAvatarGalleries() {
    // Galeria de avatares do utilizador
    const userGrid = document.getElementById('userAvatarGrid');
    const userAvatars = [
        'https://ui-avatars.com/api/?name=Admin&background=3b82f6&color=fff&size=64',
        'https://ui-avatars.com/api/?name=Admin&background=10b981&color=fff&size=64',
        'https://ui-avatars.com/api/?name=Admin&background=f59e0b&color=fff&size=64',
        'https://ui-avatars.com/api/?name=Admin&background=ef4444&color=fff&size=64',
        'https://ui-avatars.com/api/?name=Admin&background=8b5cf6&color=fff&size=64'
    ];
    userGrid.innerHTML = '';
    userAvatars.forEach(url => {
        const img = document.createElement('img');
        img.src = url;
        img.className = 'avatar-option';
        img.onclick = () => {
            userGrid.querySelectorAll('.avatar-option').forEach(i => i.classList.remove('selected'));
            img.classList.add('selected');
            document.getElementById('avatarPreview').src = url;
            document.getElementById('avatarPreview').style.display = 'block';
            DB.currentUser.tempAvatar = url;
        };
        userGrid.appendChild(img);
    });

    // Upload avatar utilizador
    document.getElementById('userAvatarUpload').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            document.getElementById('avatarPreview').src = ev.target.result;
            document.getElementById('avatarPreview').style.display = 'block';
            DB.currentUser.tempAvatar = ev.target.result;
        };
        reader.readAsDataURL(file);
    });
}

function openAvatarModal() {
    // Fechar perfil
    bootstrap.Modal.getInstance(document.getElementById('profileModal'))?.hide();
    setTimeout(() => {
        new bootstrap.Modal(document.getElementById('avatarModal')).show();
    }, 300);
}

function saveUserAvatar() {
    if (DB.currentUser.tempAvatar) {
        DB.currentUser.avatar = DB.currentUser.tempAvatar;
        document.getElementById('sidebarUserAvatar').src = DB.currentUser.avatar;
        document.getElementById('topbarUserAvatar').src = DB.currentUser.avatar;
        document.getElementById('profileAvatarPreview').src = DB.currentUser.avatar;
    }
    bootstrap.Modal.getInstance(document.getElementById('avatarModal'))?.hide();
}

/* ---------- PERFIL: ALTERAR SENHA ---------- */
function openChangePasswordModal() {
    bootstrap.Modal.getInstance(document.getElementById('profileModal'))?.hide();
    setTimeout(() => {
        new bootstrap.Modal(document.getElementById('changePasswordModal')).show();
    }, 300);
}

function savePassword() {
    const current = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirm = document.getElementById('confirmPassword').value;
    if (!current || !newPass || newPass !== confirm) {
        alert('Preencha correctamente os campos.');
        return;
    }
    bootstrap.Modal.getInstance(document.getElementById('changePasswordModal'))?.hide();
    alert('Senha alterada com sucesso!');
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
}

/* ---------- PERFIL: EDITAR ---------- */
function openEditProfileModal() {
    bootstrap.Modal.getInstance(document.getElementById('profileModal'))?.hide();
    setTimeout(() => {
        new bootstrap.Modal(document.getElementById('editProfileModal')).show();
    }, 300);
}

function saveProfile() {
    const name = document.getElementById('editProfileName').value.trim();
    const email = document.getElementById('editProfileEmail').value.trim();
    if (name) DB.currentUser.name = name;
    if (email) DB.currentUser.email = email;
    document.getElementById('sidebarUserName').textContent = DB.currentUser.name;
    updateGreeting();
    bootstrap.Modal.getInstance(document.getElementById('editProfileModal'))?.hide();
}

/* ---------- LOGOUT ---------- */
function logout() {
    bootstrap.Modal.getInstance(document.getElementById('profileModal'))?.hide();
    if (confirm('Deseja terminar sessão?')) {
        window.location.href = 'central-face.html';
    }
}

/* ---------- DEFINIÇÕES NEXA ---------- */
function saveNexaSettings() {
    DB.nexa.volume = parseFloat(document.getElementById('nexaVolume').value);
    DB.nexa.speed = parseFloat(document.getElementById('nexaSpeed').value);
    DB.nexa.voiceEnabled = document.getElementById('nexaVoiceEnabled').checked;
    bootstrap.Modal.getInstance(document.getElementById('nexaSettingsModal'))?.hide();
}

/* ---------- PESQUISA GLOBAL ---------- */
document.getElementById('globalSearch').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (!query) return;
    // Filtrar utilizadores na tabela se estiver na página de utilizadores
    const usersPage = document.getElementById('page-utilizadores');
    if (usersPage && usersPage.style.display !== 'none') {
        const rows = document.querySelectorAll('#usersTableBody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query) ? '' : 'none';
        });
    }
});

/* ---------- REDIRECIONAMENTOS DO RODAPÉ ---------- */
document.querySelectorAll('.footer span[data-i18n]').forEach(span => {
    const key = span.getAttribute('data-i18n');
    span.style.cursor = 'pointer';
    span.addEventListener('click', () => {
        if (key === 'footer_privacy') window.open('../public/citizen/privacy.html', '_blank');
        else if (key === 'footer_terms') window.open('../public/citizen/term.html', '_blank');
        else if (key === 'footer_contact') window.open('../public/citizen/contact-us.html', '_blank');
    });
});

/* ---------- EVENTOS ADICIONAIS ---------- */
// Garantir que os modais de perfil funcionam mesmo com Bootstrap
document.getElementById('profileAvatarPreview')?.addEventListener('click', openAvatarModal);

// Fechar dropdown de idioma ao clicar fora
document.addEventListener('click', (e) => {
    const langDropdown = document.querySelector('.lang-dropdown');
    if (langDropdown && !langDropdown.contains(e.target)) {
        document.getElementById('langDropdownMenu').classList.remove('show');
    }
});

// Inicializar vozes do speechSynthesis
if ('speechSynthesis' in window) {
    speechSynthesis.onvoiceschanged = () => {};
}
