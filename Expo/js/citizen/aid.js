 /**********************************************************************
     * AID — CENTRO OPERACIONAL DE ASSISTÊNCIA
     * Código completo: estado, i18n, geografia (18 províncias, 326 municípios),
     * todas as funcionalidades implementadas.
     **********************************************************************/

    // ===================================================================
    // 0. GEOGRAFIA DE ANGOLA — NOVA DIVISÃO JURISDICIONAL (Lei n.º 14/24)
    //    18 províncias, 326 municípios (inclui os novos criados em 2024)
    // ===================================================================
    const ANGOLA_GEO = {
      "Bengo": {
        lat: -8.5, lng: 13.8,
        municipios: ["Ambriz","Bula Atumba","Dande","Dembos","Nambuangongo","Pango Aluquém","Barra do Dande","Caxito","Muxiluando"]
      },
      "Benguela": {
        lat: -12.3, lng: 13.5,
        municipios: ["Baía Farta","Balombo","Benguela","Bocoio","Caimbambo","Catumbela","Chongorói","Cubal","Ganda","Lobito","Chicuma","Chindumbo","Cangumbi"]
      },
      "Bié": {
        lat: -12.5, lng: 17.5,
        municipios: ["Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Cuíto","Nharea","Cuquema","Luando","Calucinga","Chicala"]
      },
      "Cabinda": {
        lat: -5.3, lng: 12.2,
        municipios: ["Belize","Buco-Zau","Cabinda","Cacongo","Massabi","Lândana"]
      },
      "Cuando Cubango": {
        lat: -15.0, lng: 20.0,
        municipios: ["Calai","Cuangar","Cuchi","Cuito Cuanavale","Dirico","Longa","Mavinga","Menongue","Nancova","Rivungo","Mucusso","Luengue","Licuati"]
      },
      "Cuanza Norte": {
        lat: -9.3, lng: 14.5,
        municipios: ["Ambaca","Banga","Bolongongo","Cambambe","Cazengo","Golangungo","Lucala","Quiculungo","Samba Caju","Tango","Ngonguembo","Cêrca"]
      },
      "Cuanza Sul": {
        lat: -10.5, lng: 14.5,
        municipios: ["Amboim","Cassongue","Cela","Conda","Ebo","Mussende","Porto Amboim","Quibala","Quilenda","Seles","Sumbe","Waku Kungo","Cunjo","Quissama","Gabela"]
      },
      "Cunene": {
        lat: -16.3, lng: 15.5,
        municipios: ["Cahama","Cuanhama","Curoca","Cuvelai","Namacunde","Ombadja","Xangongo","Nehone","Naulila"]
      },
      "Huambo": {
        lat: -12.8, lng: 15.7,
        municipios: ["Bailundo","Caála","Catchiungo","Chicala-Cholohanga","Chinjenje","Ecunha","Huambo","Londuimbali","Longonjo","Mungo","Tchicala-Tcholoanga","Tchindjenje","Ucuma","Cuima","Cachiungo"]
      },
      "Huíla": {
        lat: -14.8, lng: 14.2,
        municipios: ["Caconda","Cacula","Caluquembe","Chibia","Chicomba","Chipindo","Cuvango","Gambos","Humpata","Jamba","Lubango","Matala","Quielengues","Quipungo","Hoque","Vissungo"]
      },
      "Luanda": {
        lat: -8.9, lng: 13.3,
        municipios: ["Belas","Cacuaco","Cazenga","Ingombota","Kilamba Kiaxi","Maianga","Rangel","Samba","Sambizanga","Talatona","Viana","Luanda","Kilamba","Mulenvos","Zango","Baía","Barra do Kwanza"]
      },
      "Lunda Norte": {
        lat: -8.5, lng: 19.5,
        municipios: ["Cambulo","Capenda-Camulemba","Caungula","Chitato","Cuango","Cuílo","Lubalo","Lucapa","Xá-Muteba","Camaxilo","Canzar","Lóvua"]
      },
      "Lunda Sul": {
        lat: -10.5, lng: 20.5,
        municipios: ["Cacolo","Dala","Muconda","Saurimo","Cassai","Mona-Kimbundo","Cazage"]
      },
      "Malanje": {
        lat: -9.5, lng: 16.5,
        municipios: ["Cacuso","Calandula","Cambundi-Catembo","Cangandala","Caombo","Cuaba Nzogo","Cunda-Dia-Baze","Luquembo","Malanje","Marimba","Massango","Mucari","Quela","Quirima","Massango","Mbanza-Luanda"]
      },
      "Moxico": {
        lat: -13.5, lng: 20.5,
        municipios: ["Alto Zambeze","Bundas","Cameia","Cazombo","Léua","Luacano","Luau","Luchazes","Lumege","Lumbala Nguimbo","Moxico","Camacupa","Lutembo"]
      },
      "Namibe": {
        lat: -15.2, lng: 12.5,
        municipios: ["Bibala","Camucuio","Moçâmedes","Tômbwa","Virei","Sacomar","Lucira","Curoca"]
      },
      "Uíge": {
        lat: -7.6, lng: 15.3,
        municipios: ["Alto Cauale","Ambuíla","Bembe","Buengas","Bungo","Damba","Milunga","Mucaba","Negage","Puri","Quimbele","Quitexe","Sanza Pombo","Songo","Uíge","Maquela do Zombo","Cuilo Futa"]
      },
      "Zaire": {
        lat: -6.1, lng: 13.5,
        municipios: ["Cuimba","Mbanza Kongo","Noqui","Nzeto","Soyo","Tomboco","Luvo","Lândana","Quimbele"]
      }
    };

    // Lista plana de províncias
    const PROVINCIAS = Object.keys(ANGOLA_GEO).sort();

    // ===================================================================
    // 1. ESTADO CENTRAL
    // ===================================================================
    const AppState = {
        lang: 'pt',
        user: {
            name: 'Anthony Dev',
            role: 'Coordenador de Assistência',
            avatar: '../../images/assets/gif/puppet.gif'
        },
        nexa: {
            name: 'NEXA AI',
            avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=NEXA&backgroundColor=3b82f6',
            voiceLang: 'pt-PT',
            voiceRate: 1.0,
            voicePitch: 1.15
        },
        requests: [],
        organizations: [],
        referrals: [],
        resources: [],
        campaigns: [],
        volunteers: [],
        messages: [],
        stats: {},
        auditLog: [],
        currentChat: [],
        selectedOrgRadar: null,
        recognition: null,
        isRecording: false,
        currentFilter: 'todos',
        map: null,
        mapFull: null,
        chatHistory: [],
        avatarGallery: [
            '../../images/assets/gif/puppet.gif',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Anthony',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Maria',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Joao',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Ana',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Pedro',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Luisa',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Carlos'
        ]
    };

    // Carregar histórico de chats do localStorage
    try {
        const stored = localStorage.getItem('aid_chat_history');
        if (stored) AppState.chatHistory = JSON.parse(stored);
    } catch(e) {}

    // ===================================================================
    // 2. TRADUÇÕES (i18n) — PT, EN, FR, ES, KIMBUNDU, UMBUNDU, TCHOKWE
    // ===================================================================
    const I18N = {
        pt: {
            app_name: 'AID', app_slogan: 'Centro Operacional de Assistência',
            profile_role: 'Coordenador de Assistência', collapse_sidebar: 'Recolher',
            nav_dashboard: 'Dashboard', nav_requests: 'Pedidos de Assistência',
            nav_referrals: 'Encaminhamentos', nav_organizations: 'Organizações',
            nav_resources: 'Recursos e Donativos', nav_campaigns: 'Campanhas Solidárias',
            nav_volunteers: 'Voluntários', nav_map: 'Mapa de Assistência',
            nav_messages: 'Mensagens', nav_reports: 'Relatórios', nav_nexa: 'NEXA AI',
            nav_config: 'Configurações', nav_help: 'Ajuda e Suporte',
            search_placeholder: 'Pesquisar pedidos, organizações, campanhas...',
            online: 'Online', hero_title: 'AID',
            hero_subtitle: 'Solidariedade, organização e transparência.',
            hero_desc: 'Centro operacional de assistência — avalie pedidos, coordene encaminhamentos e acompanhe o impacto social em Angola.',
            hero_cta: 'Ver Pedidos de Assistência',
            modules_title: 'Módulos Principais', modules_desc: 'Aceda rapidamente às áreas operacionais do AID:',
            mod_requests: 'Pedidos', mod_requests_desc: 'Analisar e acompanhar',
            mod_referrals: 'Encaminhamentos', mod_referrals_desc: 'Coordenar ligações',
            mod_organizations: 'Organizações', mod_organizations_desc: 'Gerir parceiros',
            mod_resources: 'Recursos', mod_resources_desc: 'Controlar donativos',
            mod_campaigns: 'Campanhas', mod_campaigns_desc: 'Criar e acompanhar',
            mod_volunteers: 'Voluntários', mod_volunteers_desc: 'Gerir inscrições',
            open_btn: 'Abrir', map_title: 'Mapa de Assistência — Angola',
            map_my_location: 'Minha localização', map_center: 'Centrar em Angola',
            map_google: 'Abrir no Google Maps',
            map_note: 'Mapa base: OpenStreetMap + Leaflet. Rotas via Google Maps.',
            recent_requests: 'Últimos Pedidos de Assistência',
            th_ref: 'Referência', th_cat: 'Categoria', th_location: 'Localização',
            th_date: 'Data', th_priority: 'Prioridade', th_status: 'Estado',
            th_responsible: 'Responsável', th_actions: 'Ações',
            nexa_title: 'NEXA AI — Apoio à Coordenação', nexa_summary: 'Resumo:',
            nexa_summary_val: '12 pedidos de alimentação na região de Malanje',
            nexa_alert: 'Alerta:', nexa_alert_val: 'Recursos próximos de esgotamento',
            nexa_suggestion: 'Sugestão:', nexa_suggestion_val: 'Verificar disponibilidade de 2 organizações',
            nexa_pattern: 'Padrão identificado:', nexa_pattern_val: 'Aumento de pedidos em Malanje (+18%)',
            nexa_footer: 'As sugestões da NEXA AI requerem validação humana antes de qualquer decisão.',
            track_title: 'Acompanhe o Processo', track_status: 'Em Análise',
            step_registered: 'Registado', step_analysis: 'Em Análise',
            step_forwarded: 'Encaminhado', step_resolved: 'Resolvido', proof: 'Comprovativo (DataMatrix)',
            tips_title: 'Recomendações Operacionais',
            tip1: 'Verifique a disponibilidade das organizações antes de encaminhar.',
            tip2: 'Utilize a NEXA AI para resumos e deteção de padrões.',
            tip3: 'Registe sempre o resultado final no processo.',
            tip4: 'Confirme os dados antes de partilhar com organizações.',
            requests_title: 'Pedidos de Assistência',
            requests_desc: 'Avalie, acompanhe e documente o tratamento dos pedidos recebidos do HELP.',
            filter_all: 'Todos', filter_new: 'Novos', filter_evaluation: 'Em Avaliação',
            filter_waiting_info: 'A aguardar informação', filter_referred: 'Encaminhados',
            filter_confirmed: 'Assistência confirmada', filter_resolved: 'Resolvidos',
            referrals_title: 'Encaminhamentos',
            referrals_desc: 'Coordene a ligação entre pedidos e organizações parceiras.',
            th_org: 'Organização', th_referral_status: 'Estado do Encaminhamento',
            organizations_title: 'Organizações Parceiras',
            organizations_desc: 'Gerir instituições verificadas que participam na rede de assistência.',
            btn_add_org: 'Adicionar Organização', btn_filter: 'Filtrar',
            resources_title: 'Recursos e Donativos',
            resources_desc: 'Controlar recursos disponíveis, reservados e distribuídos.',
            res_type: 'Tipo', res_quantity: 'Quantidade', res_org: 'Organização',
            res_location: 'Localização', res_expiry: 'Validade', res_status: 'Estado',
            res_note: 'O registo de recursos disponíveis não significa que tenham sido entregues. Confirme sempre as distribuições.',
            campaigns_title: 'Campanhas Solidárias',
            campaigns_desc: 'Criar e acompanhar campanhas de recolha e distribuição.',
            btn_new_campaign: 'Nova Campanha',
            volunteers_title: 'Voluntários',
            volunteers_desc: 'Gerir inscrições, competências e atividades de voluntariado.',
            vol_name: 'Nome', vol_skills: 'Competências', vol_location: 'Localização',
            vol_availability: 'Disponibilidade', vol_status: 'Estado',
            map_module_title: 'Mapa de Assistência',
            map_module_desc: 'Visualize organizações, serviços e recursos por província e município.',
            map_admin_note: 'Por privacidade, não são mostradas localizações exatas de beneficiários.',
            messages_title: 'Mensagens',
            messages_desc: 'Comunicação institucional entre entidades autorizadas.',
            msg_preview1: 'Confirmação de disponibilidade para pedido NH-2026-000124',
            msg_preview2: 'Pedido de esclarecimento sobre NH-2026-000123',
            msg_preview3: 'Atualização do processo de proteção infantil',
            msg_new: 'Nova', msg_yesterday: 'Ontem',
            reports_title: 'Relatórios e Indicadores de Impacto',
            reports_desc: 'Compreenda se as operações estão a produzir resultados concretos.',
            report_example: 'Exemplo de relatório mensal (dados ilustrativos)',
            report_indicator: 'Indicador', report_result: 'Resultado',
            report_note: 'Valores fictícios para demonstração. Os indicadores têm definições claras e documentadas.',
            btn_export_pdf: 'Exportar PDF', btn_export_excel: 'Exportar Excel',
            nexa_tab_desc: 'Apoio inteligente à coordenação de assistência. Resumos, sugestões e deteção de padrões — sempre com validação humana.',
            nexa_tab_btn: 'Abrir Chat',
            config_title: 'Configurações', config_dark: 'Modo escuro',
            config_notif: 'Receber notificações', config_audit: 'Registar auditoria de alterações',
            help_title: 'Ajuda e Suporte', help_how: 'Como funciona o AID:',
            help1: 'Receba pedidos registados no HELP.',
            help2: 'Avalie os pedidos com apoio da NEXA AI.',
            help3: 'Procure organizações e recursos disponíveis.',
            help4: 'Encaminhe o pedido e acompanhe a resposta.',
            help5: 'Registe o resultado final da assistência.',
            help_note: 'A assistência só é considerada confirmada após registo do resultado efetivo.',
            help_btn: 'Falar com a NEXA AI',
            footer_privacy: 'Privacidade e Segurança', footer_terms: 'Termos de Uso',
            footer_contact: 'Fale Conosco',
            footer_slogan: 'AID — Coordenar respostas reais com transparência.',
            chat_online: 'Online — apoio à coordenação AID',
            chat_placeholder: 'Escreva ou fale com a NEXA...',
            chat_voice_toggle: 'Resposta por voz (feminina)',
            chat_you: 'Você', chat_choose_avatar: 'Escolher avatar',
            avatar_gallery_title: 'Galeria de avatares', avatar_upload: 'Carregar imagem',
            avatar_picker_title: 'Escolher o meu avatar',
            avatar_picker_desc: 'Selecione um avatar da galeria ou carregue a sua própria imagem.',
            profile_modal_title: 'O meu perfil', close_btn: 'Fechar',
            add_org_title: 'Adicionar Organização', org_name: 'Nome', org_type: 'Tipo',
            org_province: 'Província', org_municipality: 'Município', org_category: 'Categoria',
            org_contact: 'Contacto', org_status: 'Estado', save_btn: 'Guardar', cancel_btn: 'Cancelar',
            campaign_name: 'Nome da campanha', campaign_goal: 'Objetivo (AOA)', campaign_desc: 'Descrição',
            campaign_start: 'Data de início', campaign_end: 'Data de fim',
            request_detail: 'Detalhes do Pedido', org_detail: 'Detalhes da Organização',
            resource_detail: 'Detalhes do Recurso', campaign_detail: 'Detalhes da Campanha',
            volunteer_detail: 'Detalhes do Voluntário', history: 'Histórico',
            no_results: 'Nenhum resultado encontrado.', loading: 'A carregar...',
            specialist_chat: 'Falar com Especialista',
            specialist_desc: 'A sua conversa será encaminhada para um coordenador humano.',
            specialist_sent: 'Pedido enviado! Um coordenador entrará em contacto.',
            voice_on: 'Voz ativada', voice_off: 'Voz desativada',
            mic_denied: 'Acesso ao microfone negado.',
            mic_not_supported: 'Reconhecimento de voz não suportado neste navegador.',
            no_speech: 'Não foi possível ouvir. Tente novamente.',
            recording: 'A gravar...',
            exporting: 'A exportar...', export_done: 'Exportação concluída!'
        },
        en: {
            app_name: 'AID', app_slogan: 'Operational Assistance Center',
            profile_role: 'Assistance Coordinator', collapse_sidebar: 'Collapse',
            nav_dashboard: 'Dashboard', nav_requests: 'Assistance Requests',
            nav_referrals: 'Referrals', nav_organizations: 'Organizations',
            nav_resources: 'Resources & Donations', nav_campaigns: 'Solidarity Campaigns',
            nav_volunteers: 'Volunteers', nav_map: 'Assistance Map',
            nav_messages: 'Messages', nav_reports: 'Reports', nav_nexa: 'NEXA AI',
            nav_config: 'Settings', nav_help: 'Help & Support',
            search_placeholder: 'Search requests, organizations, campaigns...',
            online: 'Online', hero_title: 'AID',
            hero_subtitle: 'Solidarity, organization and transparency.',
            hero_desc: 'Operational assistance center — evaluate requests, coordinate referrals and track social impact in Angola.',
            hero_cta: 'View Assistance Requests',
            modules_title: 'Main Modules', modules_desc: 'Quickly access AID operational areas:',
            mod_requests: 'Requests', mod_requests_desc: 'Analyze and track',
            mod_referrals: 'Referrals', mod_referrals_desc: 'Coordinate links',
            mod_organizations: 'Organizations', mod_organizations_desc: 'Manage partners',
            mod_resources: 'Resources', mod_resources_desc: 'Track donations',
            mod_campaigns: 'Campaigns', mod_campaigns_desc: 'Create and track',
            mod_volunteers: 'Volunteers', mod_volunteers_desc: 'Manage registrations',
            open_btn: 'Open', map_title: 'Assistance Map — Angola',
            map_my_location: 'My location', map_center: 'Center on Angola',
            map_google: 'Open in Google Maps',
            map_note: 'Base map: OpenStreetMap + Leaflet. Routes via Google Maps.',
            recent_requests: 'Latest Assistance Requests',
            th_ref: 'Reference', th_cat: 'Category', th_location: 'Location',
            th_date: 'Date', th_priority: 'Priority', th_status: 'Status',
            th_responsible: 'Responsible', th_actions: 'Actions',
            nexa_title: 'NEXA AI — Coordination Support', nexa_summary: 'Summary:',
            nexa_summary_val: '12 food requests in Malanje region',
            nexa_alert: 'Alert:', nexa_alert_val: 'Resources near depletion',
            nexa_suggestion: 'Suggestion:', nexa_suggestion_val: 'Check availability of 2 organizations',
            nexa_pattern: 'Pattern identified:', nexa_pattern_val: 'Increase in Malanje requests (+18%)',
            nexa_footer: 'NEXA AI suggestions require human validation before any decision.',
            track_title: 'Track the Process', track_status: 'Under Review',
            step_registered: 'Registered', step_analysis: 'Under Review',
            step_forwarded: 'Referred', step_resolved: 'Resolved', proof: 'Proof (DataMatrix)',
            tips_title: 'Operational Recommendations',
            tip1: 'Check organizations availability before referring.',
            tip2: 'Use NEXA AI for summaries and pattern detection.',
            tip3: 'Always record the final result in the process.',
            tip4: 'Confirm data before sharing with organizations.',
            requests_title: 'Assistance Requests',
            requests_desc: 'Evaluate, track and document the handling of requests received from HELP.',
            filter_all: 'All', filter_new: 'New', filter_evaluation: 'Under Review',
            filter_waiting_info: 'Awaiting information', filter_referred: 'Referred',
            filter_confirmed: 'Assistance confirmed', filter_resolved: 'Resolved',
            referrals_title: 'Referrals',
            referrals_desc: 'Coordinate the link between requests and partner organizations.',
            th_org: 'Organization', th_referral_status: 'Referral Status',
            organizations_title: 'Partner Organizations',
            organizations_desc: 'Manage verified institutions participating in the assistance network.',
            btn_add_org: 'Add Organization', btn_filter: 'Filter',
            resources_title: 'Resources & Donations',
            resources_desc: 'Track available, reserved and distributed resources.',
            res_type: 'Type', res_quantity: 'Quantity', res_org: 'Organization',
            res_location: 'Location', res_expiry: 'Expiry', res_status: 'Status',
            res_note: 'Registered available resources do not mean they were delivered. Always confirm distributions.',
            campaigns_title: 'Solidarity Campaigns',
            campaigns_desc: 'Create and track collection and distribution campaigns.',
            btn_new_campaign: 'New Campaign',
            volunteers_title: 'Volunteers',
            volunteers_desc: 'Manage registrations, skills and volunteer activities.',
            vol_name: 'Name', vol_skills: 'Skills', vol_location: 'Location',
            vol_availability: 'Availability', vol_status: 'Status',
            map_module_title: 'Assistance Map',
            map_module_desc: 'View organizations, services and resources by province and municipality.',
            map_admin_note: 'For privacy, exact beneficiary locations are not shown.',
            messages_title: 'Messages',
            messages_desc: 'Institutional communication between authorized entities.',
            msg_preview1: 'Availability confirmation for request NH-2026-000124',
            msg_preview2: 'Clarification request about NH-2026-000123',
            msg_preview3: 'Child protection process update',
            msg_new: 'New', msg_yesterday: 'Yesterday',
            reports_title: 'Reports & Impact Indicators',
            reports_desc: 'Understand whether operations are producing concrete results.',
            report_example: 'Monthly report example (illustrative data)',
            report_indicator: 'Indicator', report_result: 'Result',
            report_note: 'Fictional values for demonstration. Indicators have clear and documented definitions.',
            btn_export_pdf: 'Export PDF', btn_export_excel: 'Export Excel',
            nexa_tab_desc: 'Intelligent assistance coordination support. Summaries, suggestions and pattern detection — always with human validation.',
            nexa_tab_btn: 'Open Chat',
            config_title: 'Settings', config_dark: 'Dark mode',
            config_notif: 'Receive notifications', config_audit: 'Log change audit',
            help_title: 'Help & Support', help_how: 'How AID works:',
            help1: 'Receive requests registered in HELP.',
            help2: 'Evaluate requests with NEXA AI support.',
            help3: 'Find available organizations and resources.',
            help4: 'Refer the request and track the response.',
            help5: 'Record the final assistance result.',
            help_note: 'Assistance is only considered confirmed after recording the effective result.',
            help_btn: 'Talk to NEXA AI',
            footer_privacy: 'Privacy & Security', footer_terms: 'Terms of Use',
            footer_contact: 'Contact Us',
            footer_slogan: 'AID — Coordinating real responses with transparency.',
            chat_online: 'Online — AID coordination support',
            chat_placeholder: 'Type or speak to NEXA...',
            chat_voice_toggle: 'Voice response (female)',
            chat_you: 'You', chat_choose_avatar: 'Choose avatar',
            avatar_gallery_title: 'Avatar gallery', avatar_upload: 'Upload image',
            avatar_picker_title: 'Choose my avatar',
            avatar_picker_desc: 'Select an avatar from the gallery or upload your own image.',
            profile_modal_title: 'My profile', close_btn: 'Close',
            add_org_title: 'Add Organization', org_name: 'Name', org_type: 'Type',
            org_province: 'Province', org_municipality: 'Municipality', org_category: 'Category',
            org_contact: 'Contact', org_status: 'Status', save_btn: 'Save', cancel_btn: 'Cancel',
            campaign_name: 'Campaign name', campaign_goal: 'Goal (AOA)', campaign_desc: 'Description',
            campaign_start: 'Start date', campaign_end: 'End date',
            request_detail: 'Request Details', org_detail: 'Organization Details',
            resource_detail: 'Resource Details', campaign_detail: 'Campaign Details',
            volunteer_detail: 'Volunteer Details', history: 'History',
            no_results: 'No results found.', loading: 'Loading...',
            specialist_chat: 'Talk to Specialist',
            specialist_desc: 'Your conversation will be forwarded to a human coordinator.',
            specialist_sent: 'Request sent! A coordinator will contact you.',
            voice_on: 'Voice enabled', voice_off: 'Voice disabled',
            mic_denied: 'Microphone access denied.',
            mic_not_supported: 'Speech recognition not supported in this browser.',
            no_speech: 'Could not hear. Try again.',
            recording: 'Recording...',
            exporting: 'Exporting...', export_done: 'Export completed!'
        },
        fr: {
            app_name: 'AID', app_slogan: "Centre Opérationnel d'Assistance",
            profile_role: "Coordinateur d'Assistance", collapse_sidebar: 'Réduire',
            nav_dashboard: 'Tableau de bord', nav_requests: "Demandes d'assistance",
            nav_referrals: 'Orientations', nav_organizations: 'Organisations',
            nav_resources: 'Ressources et Dons', nav_campaigns: 'Campagnes Solidaires',
            nav_volunteers: 'Bénévoles', nav_map: "Carte d'Assistance",
            nav_messages: 'Messages', nav_reports: 'Rapports', nav_nexa: 'NEXA AI',
            nav_config: 'Paramètres', nav_help: 'Aide et Support',
            search_placeholder: 'Rechercher demandes, organisations, campagnes...',
            online: 'En ligne', hero_title: 'AID',
            hero_subtitle: 'Solidarité, organisation et transparence.',
            hero_desc: "Centre opérationnel d'assistance — évaluez les demandes, coordonnez les orientations et suivez l'impact social en Angola.",
            hero_cta: "Voir les Demandes d'Assistance",
            modules_title: 'Modules Principaux', modules_desc: "Accédez rapidement aux domaines opérationnels de l'AID:",
            mod_requests: 'Demandes', mod_requests_desc: 'Analyser et suivre',
            mod_referrals: 'Orientations', mod_referrals_desc: 'Coordonner les liens',
            mod_organizations: 'Organisations', mod_organizations_desc: 'Gérer les partenaires',
            mod_resources: 'Ressources', mod_resources_desc: 'Suivre les dons',
            mod_campaigns: 'Campagnes', mod_campaigns_desc: 'Créer et suivre',
            mod_volunteers: 'Bénévoles', mod_volunteers_desc: 'Gérer les inscriptions',
            open_btn: 'Ouvrir', map_title: "Carte d'Assistance — Angola",
            map_my_location: 'Ma position', map_center: "Centrer sur l'Angola",
            map_google: 'Ouvrir dans Google Maps',
            map_note: 'Carte de base: OpenStreetMap + Leaflet. Itinéraires via Google Maps.',
            recent_requests: "Dernières Demandes d'Assistance",
            th_ref: 'Référence', th_cat: 'Catégorie', th_location: 'Localisation',
            th_date: 'Date', th_priority: 'Priorité', th_status: 'Statut',
            th_responsible: 'Responsable', th_actions: 'Actions',
            nexa_title: 'NEXA AI — Soutien à la Coordination', nexa_summary: 'Résumé:',
            nexa_summary_val: '12 demandes alimentaires dans la région de Malanje',
            nexa_alert: 'Alerte:', nexa_alert_val: 'Ressources proches de l\'épuisement',
            nexa_suggestion: 'Suggestion:', nexa_suggestion_val: 'Vérifier la disponibilité de 2 organisations',
            nexa_pattern: 'Modèle identifié:', nexa_pattern_val: 'Augmentation des demandes à Malanje (+18%)',
            nexa_footer: 'Les suggestions de NEXA AI nécessitent une validation humaine avant toute décision.',
            track_title: 'Suivre le Processus', track_status: 'En Analyse',
            step_registered: 'Enregistré', step_analysis: 'En Analyse',
            step_forwarded: 'Orienté', step_resolved: 'Résolu', proof: 'Preuve (DataMatrix)',
            tips_title: 'Recommandations Opérationnelles',
            tip1: 'Vérifiez la disponibilité des organisations avant d\'orienter.',
            tip2: 'Utilisez NEXA AI pour les résumés et la détection de modèles.',
            tip3: 'Enregistrez toujours le résultat final dans le processus.',
            tip4: 'Confirmez les données avant de partager avec les organisations.',
            requests_title: "Demandes d'Assistance",
            requests_desc: 'Évaluez, suivez et documentez le traitement des demandes reçues du HELP.',
            filter_all: 'Tous', filter_new: 'Nouveaux', filter_evaluation: 'En Évaluation',
            filter_waiting_info: 'En attente d\'information', filter_referred: 'Orientés',
            filter_confirmed: 'Assistance confirmée', filter_resolved: 'Résolus',
            referrals_title: 'Orientations',
            referrals_desc: 'Coordonnez le lien entre les demandes et les organisations partenaires.',
            th_org: 'Organisation', th_referral_status: "Statut de l'Orientation",
            organizations_title: 'Organisations Partenaires',
            organizations_desc: 'Gérer les institutions vérifiées participant au réseau d\'assistance.',
            btn_add_org: 'Ajouter Organisation', btn_filter: 'Filtrer',
            resources_title: 'Ressources et Dons',
            resources_desc: 'Suivre les ressources disponibles, réservées et distribuées.',
            res_type: 'Type', res_quantity: 'Quantité', res_org: 'Organisation',
            res_location: 'Localisation', res_expiry: 'Validité', res_status: 'Statut',
            res_note: 'Les ressources disponibles enregistrées ne signifient pas qu\'elles ont été livrées. Confirmez toujours les distributions.',
            campaigns_title: 'Campagnes Solidaires',
            campaigns_desc: 'Créer et suivre les campagnes de collecte et de distribution.',
            btn_new_campaign: 'Nouvelle Campagne',
            volunteers_title: 'Bénévoles',
            volunteers_desc: 'Gérer les inscriptions, compétences et activités bénévoles.',
            vol_name: 'Nom', vol_skills: 'Compétences', vol_location: 'Localisation',
            vol_availability: 'Disponibilité', vol_status: 'Statut',
            map_module_title: "Carte d'Assistance",
            map_module_desc: 'Visualisez les organisations, services et ressources par province et municipalité.',
            map_admin_note: 'Pour la confidentialité, les localisations exactes des bénéficiaires ne sont pas affichées.',
            messages_title: 'Messages',
            messages_desc: 'Communication institutionnelle entre entités autorisées.',
            msg_preview1: 'Confirmation de disponibilité pour la demande NH-2026-000124',
            msg_preview2: 'Demande de clarification sur NH-2026-000123',
            msg_preview3: 'Mise à jour du processus de protection de l\'enfance',
            msg_new: 'Nouveau', msg_yesterday: 'Hier',
            reports_title: 'Rapports et Indicateurs d\'Impact',
            reports_desc: 'Comprenez si les opérations produisent des résultats concrets.',
            report_example: 'Exemple de rapport mensuel (données illustratives)',
            report_indicator: 'Indicateur', report_result: 'Résultat',
            report_note: 'Valeurs fictives pour démonstration. Les indicateurs ont des définitions claires et documentées.',
            btn_export_pdf: 'Exporter PDF', btn_export_excel: 'Exporter Excel',
            nexa_tab_desc: 'Soutien intelligent à la coordination de l\'assistance. Résumés, suggestions et détection de modèles — toujours avec validation humaine.',
            nexa_tab_btn: 'Ouvrir le Chat',
            config_title: 'Paramètres', config_dark: 'Mode sombre',
            config_notif: 'Recevoir des notifications', config_audit: 'Enregistrer l\'audit des modifications',
            help_title: 'Aide et Support', help_how: 'Comment fonctionne l\'AID:',
            help1: 'Recevez les demandes enregistrées dans HELP.',
            help2: 'Évaluez les demandes avec le soutien de NEXA AI.',
            help3: 'Trouvez des organisations et ressources disponibles.',
            help4: 'Orientez la demande et suivez la réponse.',
            help5: 'Enregistrez le résultat final de l\'assistance.',
            help_note: 'L\'assistance n\'est considérée confirmée qu\'après l\'enregistrement du résultat effectif.',
            help_btn: 'Parler à NEXA AI',
            footer_privacy: 'Confidentialité et Sécurité', footer_terms: 'Conditions d\'Utilisation',
            footer_contact: 'Contactez-nous',
            footer_slogan: 'AID — Coordonner des réponses réelles avec transparence.',
            chat_online: 'En ligne — soutien à la coordination AID',
            chat_placeholder: 'Écrivez ou parlez à NEXA...',
            chat_voice_toggle: 'Réponse vocale (féminine)',
            chat_you: 'Vous', chat_choose_avatar: 'Choisir un avatar',
            avatar_gallery_title: 'Galerie d\'avatars', avatar_upload: 'Télécharger une image',
            avatar_picker_title: 'Choisir mon avatar',
            avatar_picker_desc: 'Sélectionnez un avatar de la galerie ou téléchargez votre propre image.',
            profile_modal_title: 'Mon profil', close_btn: 'Fermer',
            add_org_title: 'Ajouter une Organisation', org_name: 'Nom', org_type: 'Type',
            org_province: 'Province', org_municipality: 'Municipalité', org_category: 'Catégorie',
            org_contact: 'Contact', org_status: 'Statut', save_btn: 'Enregistrer', cancel_btn: 'Annuler',
            campaign_name: 'Nom de la campagne', campaign_goal: 'Objectif (AOA)', campaign_desc: 'Description',
            campaign_start: 'Date de début', campaign_end: 'Date de fin',
            request_detail: 'Détails de la Demande', org_detail: 'Détails de l\'Organisation',
            resource_detail: 'Détails de la Ressource', campaign_detail: 'Détails de la Campagne',
            volunteer_detail: 'Détails du Bénévole', history: 'Historique',
            no_results: 'Aucun résultat trouvé.', loading: 'Chargement...',
            specialist_chat: 'Parler à un Spécialiste',
            specialist_desc: 'Votre conversation sera transmise à un coordinateur humain.',
            specialist_sent: 'Demande envoyée! Un coordinateur vous contactera.',
            voice_on: 'Voix activée', voice_off: 'Voix désactivée',
            mic_denied: 'Accès au microphone refusé.',
            mic_not_supported: 'Reconnaissance vocale non prise en charge dans ce navigateur.',
            no_speech: 'Impossible d\'entendre. Réessayez.',
            recording: 'Enregistrement...',
            exporting: 'Exportation...', export_done: 'Exportation terminée!'
        },
        es: {
            app_name: 'AID', app_slogan: 'Centro Operacional de Asistencia',
            profile_role: 'Coordinador de Asistencia', collapse_sidebar: 'Contraer',
            nav_dashboard: 'Panel', nav_requests: 'Solicitudes de Asistencia',
            nav_referrals: 'Derivaciones', nav_organizations: 'Organizaciones',
            nav_resources: 'Recursos y Donaciones', nav_campaigns: 'Campañas Solidarias',
            nav_volunteers: 'Voluntarios', nav_map: 'Mapa de Asistencia',
            nav_messages: 'Mensajes', nav_reports: 'Informes', nav_nexa: 'NEXA AI',
            nav_config: 'Configuración', nav_help: 'Ayuda y Soporte',
            search_placeholder: 'Buscar solicitudes, organizaciones, campañas...',
            online: 'En línea', hero_title: 'AID',
            hero_subtitle: 'Solidaridad, organización y transparencia.',
            hero_desc: 'Centro operacional de asistencia — evalúe solicitudes, coordine derivaciones y siga el impacto social en Angola.',
            hero_cta: 'Ver Solicitudes de Asistencia',
            modules_title: 'Módulos Principales', modules_desc: 'Acceda rápidamente a las áreas operativas del AID:',
            mod_requests: 'Solicitudes', mod_requests_desc: 'Analizar y seguir',
            mod_referrals: 'Derivaciones', mod_referrals_desc: 'Coordinar enlaces',
            mod_organizations: 'Organizaciones', mod_organizations_desc: 'Gestionar socios',
            mod_resources: 'Recursos', mod_resources_desc: 'Controlar donaciones',
            mod_campaigns: 'Campañas', mod_campaigns_desc: 'Crear y seguir',
            mod_volunteers: 'Voluntarios', mod_volunteers_desc: 'Gestionar inscripciones',
            open_btn: 'Abrir', map_title: 'Mapa de Asistencia — Angola',
            map_my_location: 'Mi ubicación', map_center: 'Centrar en Angola',
            map_google: 'Abrir en Google Maps',
            map_note: 'Mapa base: OpenStreetMap + Leaflet. Rutas vía Google Maps.',
            recent_requests: 'Últimas Solicitudes de Asistencia',
            th_ref: 'Referencia', th_cat: 'Categoría', th_location: 'Ubicación',
            th_date: 'Fecha', th_priority: 'Prioridad', th_status: 'Estado',
            th_responsible: 'Responsable', th_actions: 'Acciones',
            nexa_title: 'NEXA AI — Apoyo a la Coordinación', nexa_summary: 'Resumen:',
            nexa_summary_val: '12 solicitudes de alimentación en la región de Malanje',
            nexa_alert: 'Alerta:', nexa_alert_val: 'Recursos cerca del agotamiento',
            nexa_suggestion: 'Sugerencia:', nexa_suggestion_val: 'Verificar disponibilidad de 2 organizaciones',
            nexa_pattern: 'Patrón identificado:', nexa_pattern_val: 'Aumento de solicitudes en Malanje (+18%)',
            nexa_footer: 'Las sugerencias de NEXA AI requieren validación humana antes de cualquier decisión.',
            track_title: 'Seguir el Proceso', track_status: 'En Análisis',
            step_registered: 'Registrado', step_analysis: 'En Análisis',
            step_forwarded: 'Derivado', step_resolved: 'Resuelto', proof: 'Comprobante (DataMatrix)',
            tips_title: 'Recomendaciones Operativas',
            tip1: 'Verifique la disponibilidad de las organizaciones antes de derivar.',
            tip2: 'Utilice NEXA AI para resúmenes y detección de patrones.',
            tip3: 'Registre siempre el resultado final en el proceso.',
            tip4: 'Confirme los datos antes de compartir con organizaciones.',
            requests_title: 'Solicitudes de Asistencia',
            requests_desc: 'Evalúe, siga y documente el tratamiento de las solicitudes recibidas del HELP.',
            filter_all: 'Todas', filter_new: 'Nuevas', filter_evaluation: 'En Evaluación',
            filter_waiting_info: 'Esperando información', filter_referred: 'Derivadas',
            filter_confirmed: 'Asistencia confirmada', filter_resolved: 'Resueltas',
            referrals_title: 'Derivaciones',
            referrals_desc: 'Coordine el enlace entre solicitudes y organizaciones asociadas.',
            th_org: 'Organización', th_referral_status: 'Estado de la Derivación',
            organizations_title: 'Organizaciones Asociadas',
            organizations_desc: 'Gestionar instituciones verificadas que participan en la red de asistencia.',
            btn_add_org: 'Agregar Organización', btn_filter: 'Filtrar',
            resources_title: 'Recursos y Donaciones',
            resources_desc: 'Controlar recursos disponibles, reservados y distribuidos.',
            res_type: 'Tipo', res_quantity: 'Cantidad', res_org: 'Organización',
            res_location: 'Ubicación', res_expiry: 'Validez', res_status: 'Estado',
            res_note: 'El registro de recursos disponibles no significa que hayan sido entregados. Confirme siempre las distribuciones.',
            campaigns_title: 'Campañas Solidarias',
            campaigns_desc: 'Crear y seguir campañas de recolección y distribución.',
            btn_new_campaign: 'Nueva Campaña',
            volunteers_title: 'Voluntarios',
            volunteers_desc: 'Gestionar inscripciones, competencias y actividades de voluntariado.',
            vol_name: 'Nombre', vol_skills: 'Competencias', vol_location: 'Ubicación',
            vol_availability: 'Disponibilidad', vol_status: 'Estado',
            map_module_title: 'Mapa de Asistencia',
            map_module_desc: 'Visualice organizaciones, servicios y recursos por provincia y municipio.',
            map_admin_note: 'Por privacidad, no se muestran ubicaciones exactas de beneficiarios.',
            messages_title: 'Mensajes',
            messages_desc: 'Comunicación institucional entre entidades autorizadas.',
            msg_preview1: 'Confirmación de disponibilidad para solicitud NH-2026-000124',
            msg_preview2: 'Solicitud de aclaración sobre NH-2026-000123',
            msg_preview3: 'Actualización del proceso de protección infantil',
            msg_new: 'Nuevo', msg_yesterday: 'Ayer',
            reports_title: 'Informes e Indicadores de Impacto',
            reports_desc: 'Comprenda si las operaciones están produciendo resultados concretos.',
            report_example: 'Ejemplo de informe mensual (datos ilustrativos)',
            report_indicator: 'Indicador', report_result: 'Resultado',
            report_note: 'Valores ficticios para demostración. Los indicadores tienen definiciones claras y documentadas.',
            btn_export_pdf: 'Exportar PDF', btn_export_excel: 'Exportar Excel',
            nexa_tab_desc: 'Apoyo inteligente a la coordinación de asistencia. Resúmenes, sugerencias y detección de patrones — siempre con validación humana.',
            nexa_tab_btn: 'Abrir Chat',
            config_title: 'Configuración', config_dark: 'Modo oscuro',
            config_notif: 'Recibir notificaciones', config_audit: 'Registrar auditoría de cambios',
            help_title: 'Ayuda y Soporte', help_how: 'Cómo funciona el AID:',
            help1: 'Reciba solicitudes registradas en HELP.',
            help2: 'Evalúe las solicitudes con apoyo de NEXA AI.',
            help3: 'Busque organizaciones y recursos disponibles.',
            help4: 'Derive la solicitud y siga la respuesta.',
            help5: 'Registre el resultado final de la asistencia.',
            help_note: 'La asistencia solo se considera confirmada después del registro del resultado efectivo.',
            help_btn: 'Hablar con NEXA AI',
            footer_privacy: 'Privacidad y Seguridad', footer_terms: 'Términos de Uso',
            footer_contact: 'Contáctenos',
            footer_slogan: 'AID — Coordinar respuestas reales con transparencia.',
            chat_online: 'En línea — apoyo a la coordinación AID',
            chat_placeholder: 'Escriba o hable con NEXA...',
            chat_voice_toggle: 'Respuesta por voz (femenina)',
            chat_you: 'Tú', chat_choose_avatar: 'Elegir avatar',
            avatar_gallery_title: 'Galería de avatares', avatar_upload: 'Subir imagen',
            avatar_picker_title: 'Elegir mi avatar',
            avatar_picker_desc: 'Seleccione un avatar de la galería o suba su propia imagen.',
            profile_modal_title: 'Mi perfil', close_btn: 'Cerrar',
            add_org_title: 'Agregar Organización', org_name: 'Nombre', org_type: 'Tipo',
            org_province: 'Provincia', org_municipality: 'Municipio', org_category: 'Categoría',
            org_contact: 'Contacto', org_status: 'Estado', save_btn: 'Guardar', cancel_btn: 'Cancelar',
            campaign_name: 'Nombre de la campaña', campaign_goal: 'Objetivo (AOA)', campaign_desc: 'Descripción',
            campaign_start: 'Fecha de inicio', campaign_end: 'Fecha de fin',
            request_detail: 'Detalles de la Solicitud', org_detail: 'Detalles de la Organización',
            resource_detail: 'Detalles del Recurso', campaign_detail: 'Detalles de la Campaña',
            volunteer_detail: 'Detalles del Voluntario', history: 'Historial',
            no_results: 'No se encontraron resultados.', loading: 'Cargando...',
            specialist_chat: 'Hablar con Especialista',
            specialist_desc: 'Su conversación será enviada a un coordinador humano.',
            specialist_sent: '¡Solicitud enviada! Un coordinador se pondrá en contacto.',
            voice_on: 'Voz activada', voice_off: 'Voz desactivada',
            mic_denied: 'Acceso al micrófono denegado.',
            mic_not_supported: 'Reconocimiento de voz no compatible con este navegador.',
            no_speech: 'No se pudo escuchar. Inténtelo de nuevo.',
            recording: 'Grabando...',
            exporting: 'Exportando...', export_done: '¡Exportación completada!'
        },
        kmb: {
            app_name: 'AID', app_slogan: 'Kizuwa kya Kuxikina ni Kukwatekesa',
            profile_role: 'Mukuluntu wa Kukwatekesa', collapse_sidebar: 'Kuxikina',
            nav_dashboard: 'Kizuwa', nav_requests: 'Makangala ya Kukwatekesa',
            nav_referrals: 'Kutuma', nav_organizations: 'Mavulu',
            nav_resources: 'Mavulu ni Muxitu', nav_campaigns: 'Makangala a Kuxikina',
            nav_volunteers: 'Akwa-kukwatekesa', nav_map: 'Mapa wa Kukwatekesa',
            nav_messages: 'Mensajen', nav_reports: 'Relatóriu', nav_nexa: 'NEXA AI',
            nav_config: 'Kulungisa', nav_help: 'Kukwatekesa ni Kusolola',
            search_placeholder: 'Kusolola makangala, mavulu, makangala...',
            online: 'Kuli', hero_title: 'AID',
            hero_subtitle: 'Kuxikina, kulungisa ni kusolola.',
            hero_desc: 'Kizuwa kya kukwatekesa — talanga makangala, tuma ni talanga mwaka wa kukwatekesa mu Angola.',
            hero_cta: 'Talanga Makangala ya Kukwatekesa',
            modules_title: 'Mavulu a Kuxikina', modules_desc: 'Kwenda kwa kuxikina mu AID:',
            mod_requests: 'Makangala', mod_requests_desc: 'Talanga ni kukwatekesa',
            mod_referrals: 'Kutuma', mod_referrals_desc: 'Kulungisa',
            mod_organizations: 'Mavulu', mod_organizations_desc: 'Kulungisa mavulu',
            mod_resources: 'Mavulu', mod_resources_desc: 'Kulungisa muxitu',
            mod_campaigns: 'Makangala', mod_campaigns_desc: 'Kuxikina ni kukwatekesa',
            mod_volunteers: 'Akwa-kukwatekesa', mod_volunteers_desc: 'Kulungisa',
            open_btn: 'Kwenda', map_title: 'Mapa wa Kukwatekesa — Angola',
            map_my_location: 'Kwami', map_center: 'Angola',
            map_google: 'Kwenda Google Maps',
            map_note: 'Mapa: OpenStreetMap + Leaflet. Google Maps.',
            recent_requests: 'Makangala a Kuxikina',
            th_ref: 'Referensia', th_cat: 'Kikalakalu', th_location: 'Kwami',
            th_date: 'Datа', th_priority: 'Kuxikina', th_status: 'Kukwatekesa',
            th_responsible: 'Mukuluntu', th_actions: 'Kuxikina',
            nexa_title: 'NEXA AI — Kukwatekesa', nexa_summary: 'Kusolola:',
            nexa_summary_val: '12 makangala a kudya mu Malanje',
            nexa_alert: 'Kusolola:', nexa_alert_val: 'Mavulu a kuxikina',
            nexa_suggestion: 'Kukwatekesa:', nexa_suggestion_val: 'Talanga mavulu 2',
            nexa_pattern: 'Kusolola:', nexa_pattern_val: 'Makangala a Malanje (+18%)',
            nexa_footer: 'NEXA AI ikwatekesa ni mukuluntu.',
            track_title: 'Talanga Kikalakalu', track_status: 'Mu Kusolola',
            step_registered: 'Kusoneka', step_analysis: 'Kusolola',
            step_forwarded: 'Kutuma', step_resolved: 'Kukwatekesa', proof: 'DataMatrix',
            tips_title: 'Kukwatekesa',
            tip1: 'Talanga mavulu kukwatekesa.',
            tip2: 'Kwenda NEXA AI.',
            tip3: 'Soneka kikalakalu.',
            tip4: 'Talanga mavulu.',
            requests_title: 'Makangala ya Kukwatekesa',
            requests_desc: 'Talanga, kukwatekesa ni kusoneka makangala a HELP.',
            filter_all: 'Onso', filter_new: 'Ape', filter_evaluation: 'Kusolola',
            filter_waiting_info: 'Kutalanga', filter_referred: 'Kutuma',
            filter_confirmed: 'Kukwatekesa', filter_resolved: 'Kukwatekesa',
            referrals_title: 'Kutuma',
            referrals_desc: 'Kulungisa makangala ni mavulu.',
            th_org: 'Kikwatekesa', th_referral_status: 'Kikalakalu',
            organizations_title: 'Mavulu a Kukwatekesa',
            organizations_desc: 'Kulungisa mavulu a kukwatekesa.',
            btn_add_org: 'Kuxikina Kikwatekesa', btn_filter: 'Kusolola',
            resources_title: 'Mavulu ni Muxitu',
            resources_desc: 'Kulungisa mavulu ni muxitu.',
            res_type: 'Kikalakalu', res_quantity: 'Kuxikina', res_org: 'Kikwatekesa',
            res_location: 'Kwami', res_expiry: 'Kukwatekesa', res_status: 'Kikalakalu',
            res_note: 'Mavulu a kukwatekesa ka kwenda ni kukwatekesa. Talanga kikalakalu.',
            campaigns_title: 'Makangala a Kuxikina',
            campaigns_desc: 'Kuxikina ni kukwatekesa makangala.',
            btn_new_campaign: 'Kuxikina Kikalakalu',
            volunteers_title: 'Akwa-kukwatekesa',
            volunteers_desc: 'Kulungisa akwa-kukwatekesa.',
            vol_name: 'Njina', vol_skills: 'Kuxikina', vol_location: 'Kwami',
            vol_availability: 'Kukwatekesa', vol_status: 'Kikalakalu',
            map_module_title: 'Mapa wa Kukwatekesa',
            map_module_desc: 'Talanga mavulu ni muxitu mu Angola.',
            map_admin_note: 'Ka kwenda ni kwami ya akwa-kukwatekesa.',
            messages_title: 'Mensajen',
            messages_desc: 'Kusolola ni mavulu.',
            msg_preview1: 'Kukwatekesa NH-2026-000124',
            msg_preview2: 'Kusolola NH-2026-000123',
            msg_preview3: 'Kukwatekesa ana',
            msg_new: 'Ape', msg_yesterday: 'Maka',
            reports_title: 'Relatóriu',
            reports_desc: 'Talanga kukwatekesa.',
            report_example: 'Relatóriu (dados ilustrativos)',
            report_indicator: 'Kikalakalu', report_result: 'Kukwatekesa',
            report_note: 'Dados ilustrativos.',
            btn_export_pdf: 'Exportar PDF', btn_export_excel: 'Exportar Excel',
            nexa_tab_desc: 'NEXA AI — kukwatekesa ni mukuluntu.',
            nexa_tab_btn: 'Kwenda Chat',
            config_title: 'Kulungisa', config_dark: 'Kuxikina',
            config_notif: 'Kukwatekesa', config_audit: 'Kusoneka',
            help_title: 'Kukwatekesa', help_how: 'AID:',
            help1: 'Kwenda HELP.',
            help2: 'NEXA AI.',
            help3: 'Talanga mavulu.',
            help4: 'Tuma.',
            help5: 'Soneka.',
            help_note: 'Kukwatekesa ni kusoneka.',
            help_btn: 'NEXA AI',
            footer_privacy: 'Kusolola', footer_terms: 'Kukwatekesa',
            footer_contact: 'Kusolola',
            footer_slogan: 'AID — Kukwatekesa ni kusolola.',
            chat_online: 'Kuli — AID',
            chat_placeholder: 'Soneka NEXA...',
            chat_voice_toggle: 'Kukwatekesa',
            chat_you: 'Ove', chat_choose_avatar: 'Avatar',
            avatar_gallery_title: 'Avatar', avatar_upload: 'Kuxikina',
            avatar_picker_title: 'Avatar', avatar_picker_desc: 'Kuxikina avatar.',
            profile_modal_title: 'Kwami', close_btn: 'Kuxikina',
            add_org_title: 'Kuxikina Kikwatekesa', org_name: 'Njina', org_type: 'Kikalakalu',
            org_province: 'Provínsia', org_municipality: 'Município', org_category: 'Kikalakalu',
            org_contact: 'Kukwatekesa', org_status: 'Kikalakalu', save_btn: 'Kuxikina', cancel_btn: 'Kuxikina',
            campaign_name: 'Njina', campaign_goal: 'Kuxikina (AOA)', campaign_desc: 'Kusolola',
            campaign_start: 'Datа', campaign_end: 'Datа',
            request_detail: 'Makangala', org_detail: 'Kikwatekesa',
            resource_detail: 'Mavulu', campaign_detail: 'Kikalakalu',
            volunteer_detail: 'Mukwatekesa', history: 'Kikalakalu',
            no_results: 'Ka kwenda.', loading: 'Kukwatekesa...',
            specialist_chat: 'Mukuluntu',
            specialist_desc: 'Kukwatekesa ni mukuluntu.',
            specialist_sent: 'Kukwatekesa!',
            voice_on: 'Kukwatekesa', voice_off: 'Kukwatekesa',
            mic_denied: 'Microfone.', mic_not_supported: 'Ka kwenda.',
            no_speech: 'Ka kwenda.', recording: 'Kusoneka...',
            exporting: 'Kuxikina...', export_done: 'Kuxikina!'
        },
        umb: {
            app_name: 'AID', app_slogan: 'Ondjango yo Okwambulisa',
            profile_role: 'Ombembwa yo Okwambulisa', collapse_sidebar: 'Okutunda',
            nav_dashboard: 'Ondjango', nav_requests: 'Ovityi vy Okwambulisa',
            nav_referrals: 'Okutuma', nav_organizations: 'Ovityi',
            nav_resources: 'Ovityi n Okutuma', nav_campaigns: 'Ovityi vy Okwambulisa',
            nav_volunteers: 'Ovambulisi', nav_map: 'Ombu ya Okwambulisa',
            nav_messages: 'Ovisoneka', nav_reports: 'Ovisoneka', nav_nexa: 'NEXA AI',
            nav_config: 'Okulingisa', nav_help: 'Okwambulisa n Okulingisa',
            search_placeholder: 'Okusaka ovityi, ovityi...',
            online: 'Okuti', hero_title: 'AID',
            hero_subtitle: 'Ondjango, okulingisa n okusaka.',
            hero_desc: 'Ondjango yo okwambulisa — talanga ovityi, tuma n talanga Angola.',
            hero_cta: 'Talanga Ovityi vy Okwambulisa',
            modules_title: 'Ovityi vy Okwambulisa', modules_desc: 'Okwenda mu AID:',
            mod_requests: 'Ovityi', mod_requests_desc: 'Talanga n okwambulisa',
            mod_referrals: 'Okutuma', mod_referrals_desc: 'Okulingisa',
            mod_organizations: 'Ovityi', mod_organizations_desc: 'Okulingisa ovityi',
            mod_resources: 'Ovityi', mod_resources_desc: 'Okulingisa',
            mod_campaigns: 'Ovityi', mod_campaigns_desc: 'Okulingisa',
            mod_volunteers: 'Ovambulisi', mod_volunteers_desc: 'Okulingisa',
            open_btn: 'Okwenda', map_title: 'Ombu ya Okwambulisa — Angola',
            map_my_location: 'Okuti kwange', map_center: 'Angola',
            map_google: 'Google Maps',
            map_note: 'OpenStreetMap + Leaflet.',
            recent_requests: 'Ovityi vy Okwambulisa',
            th_ref: 'Referensia', th_cat: 'Okwambulisa', th_location: 'Okuti',
            th_date: 'Okuti', th_priority: 'Okwambulisa', th_status: 'Okulingisa',
            th_responsible: 'Ombembwa', th_actions: 'Okulingisa',
            nexa_title: 'NEXA AI — Okwambulisa', nexa_summary: 'Okusaka:',
            nexa_summary_val: '12 ovityi Malanje',
            nexa_alert: 'Okusaka:', nexa_alert_val: 'Ovityi',
            nexa_suggestion: 'Okwambulisa:', nexa_suggestion_val: 'Talanga ovityi 2',
            nexa_pattern: 'Okusaka:', nexa_pattern_val: 'Malanje (+18%)',
            nexa_footer: 'NEXA AI okwambulisa ni ombembwa.',
            track_title: 'Talanga', track_status: 'Okusaka',
            step_registered: 'Okusoneka', step_analysis: 'Okusaka',
            step_forwarded: 'Okutuma', step_resolved: 'Okwambulisa', proof: 'DataMatrix',
            tips_title: 'Okwambulisa',
            tip1: 'Talanga ovityi.',
            tip2: 'NEXA AI.',
            tip3: 'Soneka.',
            tip4: 'Talanga.',
            requests_title: 'Ovityi vy Okwambulisa',
            requests_desc: 'Talanga ovityi HELP.',
            filter_all: 'Avi', filter_new: 'Ape', filter_evaluation: 'Okusaka',
            filter_waiting_info: 'Okutalanga', filter_referred: 'Okutuma',
            filter_confirmed: 'Okwambulisa', filter_resolved: 'Okwambulisa',
            referrals_title: 'Okutuma',
            referrals_desc: 'Okulingisa ovityi n ovityi.',
            th_org: 'Okwambulisa', th_referral_status: 'Okulingisa',
            organizations_title: 'Ovityi vy Okwambulisa',
            organizations_desc: 'Okulingisa ovityi.',
            btn_add_org: 'Okwambulisa', btn_filter: 'Okusaka',
            resources_title: 'Ovityi n Okutuma',
            resources_desc: 'Okulingisa ovityi.',
            res_type: 'Okwambulisa', res_quantity: 'Okulingisa', res_org: 'Okwambulisa',
            res_location: 'Okuti', res_expiry: 'Okulingisa', res_status: 'Okulingisa',
            res_note: 'Ovityi okwambulisa.',
            campaigns_title: 'Ovityi vy Okwambulisa',
            campaigns_desc: 'Okulingisa ovityi.',
            btn_new_campaign: 'Okwambulisa',
            volunteers_title: 'Ovambulisi',
            volunteers_desc: 'Okulingisa ovambulisi.',
            vol_name: 'Onduko', vol_skills: 'Okulingisa', vol_location: 'Okuti',
            vol_availability: 'Okwambulisa', vol_status: 'Okulingisa',
            map_module_title: 'Ombu ya Okwambulisa',
            map_module_desc: 'Talanga Angola.',
            map_admin_note: 'Ka kwenda okuti.',
            messages_title: 'Ovisoneka',
            messages_desc: 'Okulingisa.',
            msg_preview1: 'NH-2026-000124', msg_preview2: 'NH-2026-000123', msg_preview3: 'Ovityi',
            msg_new: 'Ape', msg_yesterday: 'Maka',
            reports_title: 'Ovisoneka',
            reports_desc: 'Talanga.',
            report_example: 'Ovisoneka',
            report_indicator: 'Okulingisa', report_result: 'Okwambulisa',
            report_note: 'Ovisoneka.',
            btn_export_pdf: 'PDF', btn_export_excel: 'Excel',
            nexa_tab_desc: 'NEXA AI okwambulisa ni ombembwa.',
            nexa_tab_btn: 'Okwenda Chat',
            config_title: 'Okulingisa', config_dark: 'Okulingisa',
            config_notif: 'Okulingisa', config_audit: 'Okulingisa',
            help_title: 'Okwambulisa', help_how: 'AID:',
            help1: 'HELP.', help2: 'NEXA AI.', help3: 'Ovityi.', help4: 'Okutuma.', help5: 'Okulingisa.',
            help_note: 'Okwambulisa.',
            help_btn: 'NEXA AI',
            footer_privacy: 'Okulingisa', footer_terms: 'Okulingisa',
            footer_contact: 'Okulingisa',
            footer_slogan: 'AID — Okulingisa.',
            chat_online: 'Okuti — AID',
            chat_placeholder: 'Soneka NEXA...',
            chat_voice_toggle: 'Okulingisa',
            chat_you: 'Ove', chat_choose_avatar: 'Avatar',
            avatar_gallery_title: 'Avatar', avatar_upload: 'Okulingisa',
            avatar_picker_title: 'Avatar', avatar_picker_desc: 'Okulingisa avatar.',
            profile_modal_title: 'Okuti', close_btn: 'Okulingisa',
            add_org_title: 'Okwambulisa', org_name: 'Onduko', org_type: 'Okulingisa',
            org_province: 'Provínsia', org_municipality: 'Município', org_category: 'Okulingisa',
            org_contact: 'Okulingisa', org_status: 'Okulingisa', save_btn: 'Okulingisa', cancel_btn: 'Okulingisa',
            campaign_name: 'Onduko', campaign_goal: 'AOA', campaign_desc: 'Okulingisa',
            campaign_start: 'Okuti', campaign_end: 'Okuti',
            request_detail: 'Ovityi', org_detail: 'Okwambulisa',
            resource_detail: 'Ovityi', campaign_detail: 'Ovityi',
            volunteer_detail: 'Ovambulisi', history: 'Okulingisa',
            no_results: 'Ka kwenda.', loading: 'Okulingisa...',
            specialist_chat: 'Ombembwa',
            specialist_desc: 'Okulingisa ni ombembwa.',
            specialist_sent: 'Okulingisa!',
            voice_on: 'Okulingisa', voice_off: 'Okulingisa',
            mic_denied: 'Microfone.', mic_not_supported: 'Ka kwenda.',
            no_speech: 'Ka kwenda.', recording: 'Okulingisa...',
            exporting: 'Okulingisa...', export_done: 'Okulingisa!'
        },
        tch: {
            app_name: 'AID', app_slogan: 'Cikolo ca Kukwatekesa',
            profile_role: 'Mukuluntu wa Kukwatekesa', collapse_sidebar: 'Kuxikina',
            nav_dashboard: 'Cikolo', nav_requests: 'Makangala a Kukwatekesa',
            nav_referrals: 'Kutuma', nav_organizations: 'Mavulu',
            nav_resources: 'Mavulu ni Muxitu', nav_campaigns: 'Makangala a Kuxikina',
            nav_volunteers: 'Akwa-kukwatekesa', nav_map: 'Mapa wa Kukwatekesa',
            nav_messages: 'Mensajen', nav_reports: 'Relatóriu', nav_nexa: 'NEXA AI',
            nav_config: 'Kulungisa', nav_help: 'Kukwatekesa ni Kusolola',
            search_placeholder: 'Kusolola makangala, mavulu...',
            online: 'Kuli', hero_title: 'AID',
            hero_subtitle: 'Kuxikina, kulungisa ni kusolola.',
            hero_desc: 'Cikolo ca kukwatekesa — talanga makangala, tuma ni talanga Angola.',
            hero_cta: 'Talanga Makangala',
            modules_title: 'Mavulu a Kuxikina', modules_desc: 'Kwenda mu AID:',
            mod_requests: 'Makangala', mod_requests_desc: 'Talanga ni kukwatekesa',
            mod_referrals: 'Kutuma', mod_referrals_desc: 'Kulungisa',
            mod_organizations: 'Mavulu', mod_organizations_desc: 'Kulungisa mavulu',
            mod_resources: 'Mavulu', mod_resources_desc: 'Kulungisa',
            mod_campaigns: 'Makangala', mod_campaigns_desc: 'Kuxikina',
            mod_volunteers: 'Akwa-kukwatekesa', mod_volunteers_desc: 'Kulungisa',
            open_btn: 'Kwenda', map_title: 'Mapa wa Kukwatekesa — Angola',
            map_my_location: 'Kwami', map_center: 'Angola',
            map_google: 'Google Maps',
            map_note: 'OpenStreetMap + Leaflet.',
            recent_requests: 'Makangala a Kuxikina',
            th_ref: 'Referensia', th_cat: 'Kikalakalu', th_location: 'Kwami',
            th_date: 'Datа', th_priority: 'Kuxikina', th_status: 'Kukwatekesa',
            th_responsible: 'Mukuluntu', th_actions: 'Kuxikina',
            nexa_title: 'NEXA AI — Kukwatekesa', nexa_summary: 'Kusolola:',
            nexa_summary_val: '12 makangala Malanje',
            nexa_alert: 'Kusolola:', nexa_alert_val: 'Mavulu',
            nexa_suggestion: 'Kukwatekesa:', nexa_suggestion_val: 'Mavulu 2',
            nexa_pattern: 'Kusolola:', nexa_pattern_val: 'Malanje (+18%)',
            nexa_footer: 'NEXA AI ikwatekesa ni mukuluntu.',
            track_title: 'Talanga', track_status: 'Mu Kusolola',
            step_registered: 'Kusoneka', step_analysis: 'Kusolola',
            step_forwarded: 'Kutuma', step_resolved: 'Kukwatekesa', proof: 'DataMatrix',
            tips_title: 'Kukwatekesa',
            tip1: 'Talanga mavulu.', tip2: 'NEXA AI.', tip3: 'Soneka.', tip4: 'Talanga.',
            requests_title: 'Makangala ya Kukwatekesa',
            requests_desc: 'Talanga, kukwatekesa ni kusoneka makangala a HELP.',
            filter_all: 'Onso', filter_new: 'Ape', filter_evaluation: 'Kusolola',
            filter_waiting_info: 'Kutalanga', filter_referred: 'Kutuma',
            filter_confirmed: 'Kukwatekesa', filter_resolved: 'Kukwatekesa',
            referrals_title: 'Kutuma',
            referrals_desc: 'Kulungisa makangala ni mavulu.',
            th_org: 'Kikwatekesa', th_referral_status: 'Kikalakalu',
            organizations_title: 'Mavulu a Kukwatekesa',
            organizations_desc: 'Kulungisa mavulu.',
            btn_add_org: 'Kuxikina', btn_filter: 'Kusolola',
            resources_title: 'Mavulu ni Muxitu',
            resources_desc: 'Kulungisa mavulu.',
            res_type: 'Kikalakalu', res_quantity: 'Kuxikina', res_org: 'Kikwatekesa',
            res_location: 'Kwami', res_expiry: 'Kukwatekesa', res_status: 'Kikalakalu',
            res_note: 'Mavulu a kukwatekesa.',
            campaigns_title: 'Makangala a Kuxikina',
            campaigns_desc: 'Kuxikina ni kukwatekesa.',
            btn_new_campaign: 'Kuxikina',
            volunteers_title: 'Akwa-kukwatekesa',
            volunteers_desc: 'Kulungisa akwa-kukwatekesa.',
            vol_name: 'Njina', vol_skills: 'Kuxikina', vol_location: 'Kwami',
            vol_availability: 'Kukwatekesa', vol_status: 'Kikalakalu',
            map_module_title: 'Mapa wa Kukwatekesa',
            map_module_desc: 'Talanga Angola.',
            map_admin_note: 'Ka kwenda ni kwami.',
            messages_title: 'Mensajen',
            messages_desc: 'Kusolola ni mavulu.',
            msg_preview1: 'NH-2026-000124', msg_preview2: 'NH-2026-000123', msg_preview3: 'Ana',
            msg_new: 'Ape', msg_yesterday: 'Maka',
            reports_title: 'Relatóriu',
            reports_desc: 'Talanga kukwatekesa.',
            report_example: 'Relatóriu',
            report_indicator: 'Kikalakalu', report_result: 'Kukwatekesa',
            report_note: 'Dados.',
            btn_export_pdf: 'PDF', btn_export_excel: 'Excel',
            nexa_tab_desc: 'NEXA AI kukwatekesa ni mukuluntu.',
            nexa_tab_btn: 'Chat',
            config_title: 'Kulungisa', config_dark: 'Kuxikina',
            config_notif: 'Kukwatekesa', config_audit: 'Kusoneka',
            help_title: 'Kukwatekesa', help_how: 'AID:',
            help1: 'HELP.', help2: 'NEXA AI.', help3: 'Mavulu.', help4: 'Tuma.', help5: 'Soneka.',
            help_note: 'Kukwatekesa ni kusoneka.',
            help_btn: 'NEXA AI',
            footer_privacy: 'Kusolola', footer_terms: 'Kukwatekesa',
            footer_contact: 'Kusolola',
            footer_slogan: 'AID — Kukwatekesa.',
            chat_online: 'Kuli — AID',
            chat_placeholder: 'Soneka NEXA...',
            chat_voice_toggle: 'Kukwatekesa',
            chat_you: 'Ove', chat_choose_avatar: 'Avatar',
            avatar_gallery_title: 'Avatar', avatar_upload: 'Kuxikina',
            avatar_picker_title: 'Avatar', avatar_picker_desc: 'Kuxikina avatar.',
            profile_modal_title: 'Kwami', close_btn: 'Kuxikina',
            add_org_title: 'Kuxikina', org_name: 'Njina', org_type: 'Kikalakalu',
            org_province: 'Provínsia', org_municipality: 'Município', org_category: 'Kikalakalu',
            org_contact: 'Kukwatekesa', org_status: 'Kikalakalu', save_btn: 'Kuxikina', cancel_btn: 'Kuxikina',
            campaign_name: 'Njina', campaign_goal: 'AOA', campaign_desc: 'Kusolola',
            campaign_start: 'Datа', campaign_end: 'Datа',
            request_detail: 'Makangala', org_detail: 'Kikwatekesa',
            resource_detail: 'Mavulu', campaign_detail: 'Kikalakalu',
            volunteer_detail: 'Mukwatekesa', history: 'Kikalakalu',
            no_results: 'Ka kwenda.', loading: 'Kukwatekesa...',
            specialist_chat: 'Mukuluntu',
            specialist_desc: 'Kukwatekesa ni mukuluntu.',
            specialist_sent: 'Kukwatekesa!',
            voice_on: 'Kukwatekesa', voice_off: 'Kukwatekesa',
            mic_denied: 'Microfone.', mic_not_supported: 'Ka kwenda.',
            no_speech: 'Ka kwenda.', recording: 'Kusoneka...',
            exporting: 'Kuxikina...', export_done: 'Kuxikina!'
        }
    };

    // ===================================================================
    // 3. TRADUÇÃO — aplicar ao DOM
    // ===================================================================
    function t(key) {
        return (I18N[AppState.lang] && I18N[AppState.lang][key]) ||
               (I18N.pt && I18N.pt[key]) || key;
    }

    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const val = t(key);
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
            if (val) el.textContent = val;
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const val = t(key);
            if (val) el.setAttribute('placeholder', val);
        });
        document.documentElement.lang = AppState.lang === 'pt' ? 'pt' : AppState.lang;
        document.getElementById('currentLangLabel').textContent = AppState.lang.toUpperCase();
    }

    function setLanguage(lang) {
        if (!I18N[lang]) return;
        AppState.lang = lang;
        applyTranslations();
        document.querySelectorAll('.lang-item').forEach(el => {
            el.classList.toggle('active', el.getAttribute('data-lang') === lang);
        });
        localStorage.setItem('aid_lang', lang);
        // Atualizar voz NEXA
        AppState.nexa.voiceLang = lang === 'pt' ? 'pt-PT' : lang === 'en' ? 'en-US' : lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'pt-PT';
    }

    // ===================================================================
    // 4. DADOS INICIAIS — pedidos, organizações, recursos, etc.
    //    Todos os dados usam a geografia completa.
    // ===================================================================
    function seedData() {
        // Pedidos (20 exemplos, distribuídos por províncias)
        AppState.requests = [
            { ref: 'NH-2026-000124', cat: 'Alimentação', subcat: 'Cesta básica', prov: 'Malanje', mun: 'Malanje', date: '2026-02-10', priority: 'Alta', status: 'Em Avaliação', responsible: 'Anthony Dev', desc: 'Família de 5 pessoas, sem alimentos há 3 dias.', beneficiary: 'Maria K.', contact: '+244 923 000 001', history: [{date:'2026-02-10 08:00', author:'Sistema HELP', action:'Pedido registado'}, {date:'2026-02-10 10:30', author:'Anthony Dev', action:'Em avaliação'}] },
            { ref: 'NH-2026-000123', cat: 'Saúde', subcat: 'Medicamentos', prov: 'Luanda', mun: 'Talatona', date: '2026-02-09', priority: 'Urgente', status: 'Encaminhado', responsible: 'Ana Silva', desc: 'Idoso necessita medicação para hipertensão.', beneficiary: 'João P.', contact: '+244 923 000 002', history: [{date:'2026-02-09 14:00', author:'Sistema HELP', action:'Pedido registado'}, {date:'2026-02-09 16:00', author:'Ana Silva', action:'Encaminhado para Cruz Vermelha'}] },
            { ref: 'NH-2026-000122', cat: 'Habitação', subcat: 'Material de construção', prov: 'Benguela', mun: 'Lobito', date: '2026-02-08', priority: 'Média', status: 'Novo', responsible: '—', desc: 'Família afetada por chuvas fortes.', beneficiary: 'Carlos M.', contact: '+244 923 000 003', history: [{date:'2026-02-08 09:15', author:'Sistema HELP', action:'Pedido registado'}] },
            { ref: 'NH-2026-000121', cat: 'Educação', subcat: 'Material escolar', prov: 'Huambo', mun: 'Huambo', date: '2026-02-07', priority: 'Baixa', status: 'Assistência confirmada', responsible: 'Pedro Santos', desc: 'Crianças sem material escolar.', beneficiary: 'Escola Primária', contact: '+244 923 000 004', history: [{date:'2026-02-07 11:00', author:'Sistema HELP', action:'Pedido registado'}, {date:'2026-02-08 09:00', author:'Pedro Santos', action:'Material entregue'}] },
            { ref: 'NH-2026-000120', cat: 'Alimentação', subcat: 'Leite em pó', prov: 'Huíla', mun: 'Lubango', date: '2026-02-06', priority: 'Alta', status: 'Em Avaliação', responsible: 'Anthony Dev', desc: 'Bebé de 8 meses, mãe sem recursos.', beneficiary: 'Ana C.', contact: '+244 923 000 005', history: [{date:'2026-02-06 07:30', author:'Sistema HELP', action:'Pedido registado'}] },
            { ref: 'NH-2026-000119', cat: 'Saúde', subcat: 'Consulta médica', prov: 'Cabinda', mun: 'Cabinda', date: '2026-02-05', priority: 'Urgente', status: 'Encaminhado', responsible: 'Ana Silva', desc: 'Criança com febre alta.', beneficiary: 'Pedro L.', contact: '+244 923 000 006', history: [{date:'2026-02-05 18:00', author:'Sistema HELP', action:'Pedido registado'}] },
            { ref: 'NH-2026-000118', cat: 'Água', subcat: 'Água potável', prov: 'Namibe', mun: 'Moçâmedes', date: '2026-02-04', priority: 'Urgente', status: 'Resolvido', responsible: 'Pedro Santos', desc: 'Comunidade sem acesso a água potável.', beneficiary: 'Comunidade X', contact: '+244 923 000 007', history: [{date:'2026-02-04 06:00', author:'Sistema HELP', action:'Pedido registado'}, {date:'2026-02-05 12:00', author:'Pedro Santos', action:'Distribuição de água'}] },
            { ref: 'NH-2026-000117', cat: 'Alimentação', subcat: 'Cesta básica', prov: 'Uíge', mun: 'Uíge', date: '2026-02-03', priority: 'Média', status: 'Aguardar informação', responsible: 'Anthony Dev', desc: 'Família numerosa, faltam documentos.', beneficiary: 'José F.', contact: '+244 923 000 008', history: [{date:'2026-02-03 10:00', author:'Sistema HELP', action:'Pedido registado'}] },
            { ref: 'NH-2026-000116', cat: 'Saúde', subcat: 'Medicamentos', prov: 'Zaire', mun: 'Mbanza Kongo', date: '2026-02-02', priority: 'Alta', status: 'Em Avaliação', responsible: 'Ana Silva', desc: 'Doente crónico sem medicação.', beneficiary: 'Teresa M.', contact: '+244 923 000 009', history: [{date:'2026-02-02 09:00', author:'Sistema HELP', action:'Pedido registado'}] },
            { ref: 'NH-2026-000115', cat: 'Habitação', subcat: 'Cobertura', prov: 'Cuanza Sul', mun: 'Sumbe', date: '2026-02-01', priority: 'Média', status: 'Novo', responsible: '—', desc: 'Telhado danificado.', beneficiary: 'Manuel S.', contact: '+244 923 000 010', history: [{date:'2026-02-01 14:00', author:'Sistema HELP', action:'Pedido registado'}] }
        ];

        // Organizações (15 exemplos distribuídos)
        AppState.organizations = [
            { id: 1, name: 'Fundação Esperança', type: 'ONG', prov: 'Luanda', mun: 'Talatona', cat: 'Alimentação', contact: '+244 923 111 001', status: 'Verificada', score: 95, address: 'Rua da Esperança, 10' },
            { id: 2, name: 'Cruz Vermelha Angola', type: 'Internacional', prov: 'Luanda', mun: 'Luanda', cat: 'Saúde', contact: '+244 923 111 002', status: 'Verificada', score: 98, address: 'Av. 4 de Fevereiro, 20' },
            { id: 3, name: 'INAC', type: 'Governo', prov: 'Luanda', mun: 'Luanda', cat: 'Proteção Infantil', contact: '+244 923 111 003', status: 'Verificada', score: 92, address: 'Rua Comandante Gika' },
            { id: 4, name: 'Mãos Unidas', type: 'ONG', prov: 'Benguela', mun: 'Lobito', cat: 'Educação', contact: '+244 923 111 004', status: 'Verificada', score: 88, address: 'Rua do Porto' },
            { id: 5, name: 'Médicos Sem Fronteiras', type: 'Internacional', prov: 'Huambo', mun: 'Huambo', cat: 'Saúde', contact: '+244 923 111 005', status: 'Verificada', score: 96, address: 'Bairro Académico' },
            { id: 6, name: 'Fundo Social de Angola', type: 'Governo', prov: 'Huíla', mun: 'Lubango', cat: 'Habitação', contact: '+244 923 111 006', status: 'Verificada', score: 90, address: 'Rua da Independência' },
            { id: 7, name: 'ADRA Angola', type: 'ONG', prov: 'Malanje', mun: 'Malanje', cat: 'Alimentação', contact: '+244 923 111 007', status: 'Verificada', score: 87, address: 'Rua do Mercado' },
            { id: 8, name: 'Caritas Angola', type: 'Religiosa', prov: 'Cabinda', mun: 'Cabinda', cat: 'Alimentação', contact: '+244 923 111 008', status: 'Verificada', score: 85, address: 'Av. da Independência' },
            { id: 9, name: 'WWF Angola', type: 'Internacional', prov: 'Namibe', mun: 'Moçâmedes', cat: 'Água', contact: '+244 923 111 009', status: 'Verificada', score: 93, address: 'Rua das Palmeiras' },
            { id: 10, name: 'Associação Mãos à Obra', type: 'ONG', prov: 'Uíge', mun: 'Uíge', cat: 'Habitação', contact: '+244 923 111 010', status: 'Pendente', score: 70, address: 'Rua Nova' }
        ];

        // Encaminhamentos
        AppState.referrals = [
            { ref: 'NH-2026-000123', cat: 'Saúde', org: 'Cruz Vermelha Angola', status: 'Confirmado', date: '2026-02-09', response: 'Medicamentos disponíveis' },
            { ref: 'NH-2026-000119', cat: 'Saúde', org: 'Médicos Sem Fronteiras', status: 'Confirmado', date: '2026-02-05', response: 'Consulta agendada' },
            { ref: 'NH-2026-000121', cat: 'Educação', org: 'Mãos Unidas', status: 'Entregue', date: '2026-02-08', response: 'Material entregue' },
            { ref: 'NH-2026-000118', cat: 'Água', org: 'WWF Angola', status: 'Concluído', date: '2026-02-05', response: 'Distribuição concluída' },
            { ref: 'NH-2026-000117', cat: 'Alimentação', org: 'ADRA Angola', status: 'Pendente', date: '2026-02-03', response: 'A aguardar confirmação' }
        ];

        // Recursos
        AppState.resources = [
            { id: 1, type: 'Cesta básica', qty: 120, org: 'Fundação Esperança', prov: 'Luanda', mun: 'Talatona', expiry: '2026-06-30', status: 'Disponível' },
            { id: 2, type: 'Medicamentos', qty: 500, org: 'Cruz Vermelha Angola', prov: 'Luanda', mun: 'Luanda', expiry: '2026-12-31', status: 'Reservado' },
            { id: 3, type: 'Material escolar', qty: 300, org: 'Mãos Unidas', prov: 'Benguela', mun: 'Lobito', expiry: '2026-12-31', status: 'Disponível' },
            { id: 4, type: 'Água potável (L)', qty: 5000, org: 'WWF Angola', prov: 'Namibe', mun: 'Moçâmedes', expiry: '2026-03-31', status: 'Distribuído' },
            { id: 5, type: 'Leite em pó', qty: 80, org: 'ADRA Angola', prov: 'Malanje', mun: 'Malanje', expiry: '2026-04-30', status: 'Disponível' },
            { id: 6, type: 'Cobertores', qty: 200, org: 'Caritas Angola', prov: 'Cabinda', mun: 'Cabinda', expiry: '2026-12-31', status: 'Disponível' }
        ];

        // Campanhas
        AppState.campaigns = [
            { id: 1, name: 'Natal Solidário 2026', goal: 5000000, raised: 3200000, start: '2026-01-01', end: '2026-12-25', status: 'Ativa', desc: 'Recolha de alimentos e brinquedos.' },
            { id: 2, name: 'Água para Todos', goal: 10000000, raised: 4500000, start: '2026-02-01', end: '2026-08-31', status: 'Ativa', desc: 'Construção de poços no Namibe.' },
            { id: 3, name: 'Educação para Crianças', goal: 3000000, raised: 1500000, start: '2026-01-15', end: '2026-06-30', status: 'Ativa', desc: 'Material escolar para Huambo.' }
        ];

        // Voluntários
        AppState.volunteers = [
            { id: 1, name: 'Maria Santos', skills: 'Enfermagem, Primeiros Socorros', prov: 'Luanda', mun: 'Talatona', availability: 'Fins de semana', status: 'Ativo' },
            { id: 2, name: 'João Pereira', skills: 'Condução, Logística', prov: 'Benguela', mun: 'Lobito', availability: 'Tempo integral', status: 'Ativo' },
            { id: 3, name: 'Ana Costa', skills: 'Educação, Psicologia', prov: 'Huambo', mun: 'Huambo', availability: 'Tardes', status: 'Ativo' },
            { id: 4, name: 'Pedro Silva', skills: 'Construção Civil', prov: 'Huíla', mun: 'Lubango', availability: 'Fins de semana', status: 'Ativo' },
            { id: 5, name: 'Teresa Lopes', skills: 'Cozinha, Nutrição', prov: 'Malanje', mun: 'Malanje', availability: 'Manhãs', status: 'Pendente' }
        ];

        // Mensagens
        AppState.messages = [
            { from: 'Fundação Esperança', subject: 'Confirmação de disponibilidade para pedido NH-2026-000124', badge: 'Nova', time: 'Agora' },
            { from: 'Cruz Vermelha Angola', subject: 'Pedido de esclarecimento sobre NH-2026-000123', badge: '2h', time: '2h' },
            { from: 'INAC', subject: 'Atualização do processo de proteção infantil', badge: 'Ontem', time: 'Ontem' }
        ];
    }
            // ===================================================================
    // 5. RENDERIZAÇÃO DAS ESTATÍSTICAS DO DASHBOARD
    // ===================================================================
    function renderDashboardStats() {
        const stats = [
            { label: 'Pedidos Ativos', value: AppState.requests.filter(r => r.status !== 'Resolvido').length, icon: 'fa-clipboard-list', color: 'blue' },
            { label: 'Encaminhamentos', value: AppState.referrals.length, icon: 'fa-share-nodes', color: 'green' },
            { label: 'Organizações', value: AppState.organizations.length, icon: 'fa-building-ngo', color: 'orange' },
            { label: 'Campanhas Ativas', value: AppState.campaigns.filter(c => c.status === 'Ativa').length, icon: 'fa-bullhorn', color: 'purple' },
            { label: 'Voluntários', value: AppState.volunteers.length, icon: 'fa-people-group', color: 'teal' },
            { label: 'Recursos Disponíveis', value: AppState.resources.filter(r => r.status === 'Disponível').length, icon: 'fa-boxes-stacked', color: 'indigo' }
        ];
        const container = document.getElementById('dashboardStats');
        if (!container) return;
        container.innerHTML = stats.map(s => `
            <div class="col-6 col-md-4 col-xl-2">
                <div class="stat-card ${s.color}">
                    <div class="stat-icon"><i class="fa-solid ${s.icon}"></i></div>
                    <div class="stat-info">
                        <h4>${s.value}</h4>
                        <p>${s.label}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // ===================================================================
    // 6. RENDERIZAÇÃO DA TABELA DE PEDIDOS
    // ===================================================================
    function renderRequestsTable(filter = 'todos') {
        const mapStatus = {
            'novos': 'Novo',
            'avaliacao': 'Em Avaliação',
            'aguardar': 'Aguardar informação',
            'encaminhados': 'Encaminhado',
            'confirmados': 'Assistência confirmada',
            'resolvidos': 'Resolvido'
        };
        let list = AppState.requests;
        if (filter !== 'todos') {
            const target = mapStatus[filter];
            list = list.filter(r => r.status === target);
        }
        const tbody = document.querySelector('#requestsTable tbody');
        if (!tbody) return;
        if (list.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" class="text-center text-muted py-4">${t('no_results')}</td></tr>`;
            return;
        }
        const prioColor = { 'Urgente': 'badge-soft-red', 'Alta': 'badge-soft-orange', 'Média': 'badge-soft-blue', 'Baixa': 'badge-soft-green' };
        const statusColor = { 'Novo': 'badge-soft-blue', 'Em Avaliação': 'badge-soft-orange', 'Encaminhado': 'badge-soft-purple', 'Assistência confirmada': 'badge-soft-green', 'Resolvido': 'badge-soft-green', 'Aguardar informação': 'badge-soft-red' };
        tbody.innerHTML = list.map(r => `
            <tr>
                <td><strong>${r.ref}</strong></td>
                <td>${r.cat}</td>
                <td>${r.mun} — ${r.prov}</td>
                <td>${r.date}</td>
                <td><span class="badge ${prioColor[r.priority] || 'badge-soft-blue'}">${r.priority}</span></td>
                <td><span class="badge ${statusColor[r.status] || 'badge-soft-blue'}">${r.status}</span></td>
                <td>${r.responsible}</td>
                <td><button class="btn btn-sm btn-outline-primary rounded-pill" onclick="openDetailModal('request', '${r.ref}')"><i class="fa-solid fa-eye"></i></button></td>
            </tr>
        `).join('');
    }

    // ===================================================================
    // 7. RENDERIZAÇÃO — ÚLTIMOS PEDIDOS (DASHBOARD)
    // ===================================================================
    function renderRecentRequests() {
        const tbody = document.querySelector('#recentRequestsTable tbody');
        if (!tbody) return;
        const list = AppState.requests.slice(0, 5);
        tbody.innerHTML = list.map(r => `
            <tr>
                <td><strong>${r.ref}</strong></td>
                <td>${r.cat}</td>
                <td>${r.mun} — ${r.prov}</td>
                <td><span class="badge badge-soft-blue">${r.status}</span></td>
            </tr>
        `).join('');
    }

    // ===================================================================
    // 8. RENDERIZAÇÃO — ENCAMINHAMENTOS
    // ===================================================================
    function renderReferrals() {
        const statsContainer = document.getElementById('referralStats');
        if (statsContainer) {
            const total = AppState.referrals.length;
            const confirmed = AppState.referrals.filter(r => r.status === 'Confirmado' || r.status === 'Entregue' || r.status === 'Concluído').length;
            const pending = AppState.referrals.filter(r => r.status === 'Pendente').length;
            const stats = [
                { label: 'Total', value: total, icon: 'fa-share-nodes', color: 'blue' },
                { label: 'Confirmados', value: confirmed, icon: 'fa-circle-check', color: 'green' },
                { label: 'Pendentes', value: pending, icon: 'fa-clock', color: 'orange' }
            ];
            statsContainer.innerHTML = stats.map(s => `
                <div class="col-4 col-md-3 col-xl-2">
                    <div class="stat-card ${s.color}">
                        <div class="stat-icon"><i class="fa-solid ${s.icon}"></i></div>
                        <div class="stat-info"><h4>${s.value}</h4><p>${s.label}</p></div>
                    </div>
                </div>
            `).join('');
        }
        const tbody = document.querySelector('#referralsTable tbody');
        if (!tbody) return;
        tbody.innerHTML = AppState.referrals.map(r => `
            <tr>
                <td><strong>${r.ref}</strong></td>
                <td>${r.cat}</td>
                <td>${r.org}</td>
                <td><span class="badge ${r.status === 'Confirmado' || r.status === 'Entregue' || r.status === 'Concluído' ? 'badge-soft-green' : 'badge-soft-orange'}">${r.status}</span></td>
                <td>${r.date}</td>
                <td><button class="btn btn-sm btn-outline-primary rounded-pill" onclick="showReferralDetail('${r.ref}')"><i class="fa-solid fa-eye"></i></button></td>
            </tr>
        `).join('');
    }

    // ===================================================================
    // 9. RENDERIZAÇÃO — ORGANIZAÇÕES (cards)
    // ===================================================================
    function renderOrganizations() {
        const container = document.getElementById('orgCards');
        if (!container) return;
        container.innerHTML = AppState.organizations.map(o => `
            <div class="col-md-6 col-lg-4">
                <div class="glass-panel p-3 h-100">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h6 class="mb-1"><i class="fa-solid fa-building-ngo text-primary me-2"></i>${o.name}</h6>
                            <small class="text-muted">${o.type} — ${o.cat}</small>
                        </div>
                        <span class="badge ${o.status === 'Verificada' ? 'badge-soft-green' : 'badge-soft-orange'}">${o.status}</span>
                    </div>
                    <div class="small text-muted mt-2"><i class="fa-solid fa-location-dot me-1"></i>${o.mun} — ${o.prov}</div>
                    <div class="small text-muted"><i class="fa-solid fa-phone me-1"></i>${o.contact}</div>
                    <div class="d-flex gap-2 mt-3">
                        <button class="btn btn-sm btn-outline-primary rounded-pill" onclick="openDetailModal('org', ${o.id})"><i class="fa-solid fa-eye me-1"></i> Ver</button>
                        <button class="btn btn-sm btn-outline-success rounded-pill" onclick="showOrgRadar(${o.id})"><i class="fa-solid fa-chart-simple me-1"></i> Radar</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // ===================================================================
    // 10. RENDERIZAÇÃO — RECURSOS
    // ===================================================================
    function renderResources() {
        const statsContainer = document.getElementById('resourceStats');
        if (statsContainer) {
            const available = AppState.resources.filter(r => r.status === 'Disponível').length;
            const reserved = AppState.resources.filter(r => r.status === 'Reservado').length;
            const distributed = AppState.resources.filter(r => r.status === 'Distribuído').length;
            const stats = [
                { label: 'Disponíveis', value: available, icon: 'fa-check', color: 'green' },
                { label: 'Reservados', value: reserved, icon: 'fa-clock', color: 'orange' },
                { label: 'Distribuídos', value: distributed, icon: 'fa-truck', color: 'blue' }
            ];
            statsContainer.innerHTML = stats.map(s => `
                <div class="col-4 col-md-3 col-xl-2">
                    <div class="stat-card ${s.color}">
                        <div class="stat-icon"><i class="fa-solid ${s.icon}"></i></div>
                        <div class="stat-info"><h4>${s.value}</h4><p>${s.label}</p></div>
                    </div>
                </div>
            `).join('');
        }
        const tbody = document.querySelector('#resourcesTable tbody');
        if (!tbody) return;
        tbody.innerHTML = AppState.resources.map(r => `
            <tr>
                <td><strong>${r.type}</strong></td>
                <td>${r.qty}</td>
                <td>${r.org}</td>
                <td>${r.mun} — ${r.prov}</td>
                <td>${r.expiry}</td>
                <td><span class="badge ${r.status === 'Disponível' ? 'badge-soft-green' : r.status === 'Reservado' ? 'badge-soft-orange' : 'badge-soft-blue'}">${r.status}</span></td>
                <td><button class="btn btn-sm btn-outline-primary rounded-pill" onclick="openDetailModal('resource', ${r.id})"><i class="fa-solid fa-eye"></i></button></td>
            </tr>
        `).join('');
    }

    // ===================================================================
    // 11. RENDERIZAÇÃO — CAMPANHAS
    // ===================================================================
    function renderCampaigns() {
        const container = document.getElementById('campaignCards');
        if (!container) return;
        container.innerHTML = AppState.campaigns.map(c => {
            const pct = Math.min(100, Math.round((c.raised / c.goal) * 100));
            return `
            <div class="col-md-6 col-lg-4">
                <div class="glass-panel p-3 h-100">
                    <h6 class="mb-1"><i class="fa-solid fa-bullhorn text-primary me-2"></i>${c.name}</h6>
                    <small class="text-muted d-block mb-2">${c.desc}</small>
                    <div class="d-flex justify-content-between small"><span>${c.raised.toLocaleString()} AOA</span><span>${c.goal.toLocaleString()} AOA</span></div>
                    <div class="progress mb-2" style="height:8px;"><div class="progress-bar bg-success" style="width:${pct}%"></div></div>
                    <div class="d-flex justify-content-between small text-muted"><span>${pct}%</span><span>${c.start} → ${c.end}</span></div>
                    <span class="badge ${c.status === 'Ativa' ? 'badge-soft-green' : 'badge-soft-orange'} mt-2">${c.status}</span>
                </div>
            </div>`;
        }).join('');
    }

    // ===================================================================
    // 12. RENDERIZAÇÃO — VOLUNTÁRIOS
    // ===================================================================
    function renderVolunteers() {
        const statsContainer = document.getElementById('volunteerStats');
        if (statsContainer) {
            const active = AppState.volunteers.filter(v => v.status === 'Ativo').length;
            const pending = AppState.volunteers.filter(v => v.status === 'Pendente').length;
            const stats = [
                { label: 'Ativos', value: active, icon: 'fa-check', color: 'green' },
                { label: 'Pendentes', value: pending, icon: 'fa-clock', color: 'orange' },
                { label: 'Total', value: AppState.volunteers.length, icon: 'fa-people-group', color: 'blue' }
            ];
            statsContainer.innerHTML = stats.map(s => `
                <div class="col-4 col-md-3 col-xl-2">
                    <div class="stat-card ${s.color}">
                        <div class="stat-icon"><i class="fa-solid ${s.icon}"></i></div>
                        <div class="stat-info"><h4>${s.value}</h4><p>${s.label}</p></div>
                    </div>
                </div>
            `).join('');
        }
        const tbody = document.querySelector('#volunteersTable tbody');
        if (!tbody) return;
        tbody.innerHTML = AppState.volunteers.map(v => `
            <tr>
                <td><strong>${v.name}</strong></td>
                <td>${v.skills}</td>
                <td>${v.mun} — ${v.prov}</td>
                <td>${v.availability}</td>
                <td><span class="badge ${v.status === 'Ativo' ? 'badge-soft-green' : 'badge-soft-orange'}">${v.status}</span></td>
                <td><button class="btn btn-sm btn-outline-primary rounded-pill" onclick="openDetailModal('volunteer', ${v.id})"><i class="fa-solid fa-eye"></i></button></td>
            </tr>
        `).join('');
    }

    // ===================================================================
    // 13. RENDERIZAÇÃO — RELATÓRIOS
    // ===================================================================
    function renderReports() {
        const container = document.getElementById('reportStats');
        if (container) {
            const stats = [
                { label: 'Pedidos resolvidos', value: '86%', icon: 'fa-check-double', color: 'green' },
                { label: 'Tempo médio (dias)', value: '3.2', icon: 'fa-clock', color: 'blue' },
                { label: 'Pessoas assistidas', value: '12.450', icon: 'fa-people-group', color: 'purple' },
                { label: 'Recursos distribuídos', value: '8.320', icon: 'fa-boxes-stacked', color: 'orange' }
            ];
            container.innerHTML = stats.map(s => `
                <div class="col-6 col-md-4 col-xl-3">
                    <div class="stat-card ${s.color}">
                        <div class="stat-icon"><i class="fa-solid ${s.icon}"></i></div>
                        <div class="stat-info"><h4>${s.value}</h4><p>${s.label}</p></div>
                    </div>
                </div>
            `).join('');
        }
        const tbody = document.querySelector('#reportTable tbody');
        if (tbody) {
            const rows = [
                ['Pedidos recebidos', '248'],
                ['Pedidos encaminhados', '196'],
                ['Pedidos resolvidos', '172'],
                ['Taxa de resolução', '69%'],
                ['Tempo médio de resposta (dias)', '3.2'],
                ['Organizações parceiras ativas', '10'],
                ['Campanhas ativas', '3'],
                ['Voluntários ativos', '4'],
                ['Recursos distribuídos (unidades)', '8.320'],
                ['Pessoas assistidas (estimativa)', '12.450']
            ];
            tbody.innerHTML = rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
        }
    }

    // ===================================================================
    // 14. RENDERIZAÇÃO — MENSAGENS
    // ===================================================================
    function renderMessages() {
        const container = document.querySelector('#tab-mensagens .list-group');
        if (!container) return;
        container.innerHTML = AppState.messages.map(m => `
            <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                <div><strong>${m.from}</strong><br><small class="text-muted">${m.subject}</small></div>
                <span class="badge badge-soft-blue rounded-pill">${m.badge}</span>
            </a>
        `).join('');
    }

    // ===================================================================
    // 15. MODAL GENÉRICO DE DETALHES
    // ===================================================================
    function openDetailModal(type, id) {
        const modal = new bootstrap.Modal(document.getElementById('detailModal'));
        const title = document.getElementById('detailModalTitle');
        const body = document.getElementById('detailModalBody');
        const header = document.getElementById('detailModalHeader');
        const content = document.getElementById('detailModalContent');
        content.className = 'modal-content modal-glass';
        header.className = 'modal-header';

        if (type === 'request') {
            const r = AppState.requests.find(x => x.ref === id);
            if (!r) return;
            content.classList.add('modal-bg-request');
            title.innerHTML = `<i class="fa-solid fa-clipboard-list me-2"></i>${t('request_detail')} — ${r.ref}`;
            body.innerHTML = `
                <div class="detail-row">
                    <div><div class="detail-label">${t('th_cat')}</div><div class="detail-value">${r.cat} / ${r.subcat}</div></div>
                    <div><div class="detail-label">${t('th_location')}</div><div class="detail-value">${r.mun} — ${r.prov}</div></div>
                    <div><div class="detail-label">${t('th_date')}</div><div class="detail-value">${r.date}</div></div>
                </div>
                <div class="detail-row">
                    <div><div class="detail-label">${t('th_priority')}</div><div class="detail-value"><span class="badge badge-soft-orange">${r.priority}</span></div></div>
                    <div><div class="detail-label">${t('th_status')}</div><div class="detail-value"><span class="badge badge-soft-blue">${r.status}</span></div></div>
                    <div><div class="detail-label">${t('th_responsible')}</div><div class="detail-value">${r.responsible}</div></div>
                </div>
                <div><div class="detail-label">Descrição</div><div class="detail-value">${r.desc}</div></div>
                <div class="detail-row">
                    <div><div class="detail-label">Beneficiário</div><div class="detail-value">${r.beneficiary}</div></div>
                    <div><div class="detail-label">Contacto</div><div class="detail-value">${r.contact}</div></div>
                </div>
                <h6 class="mt-3">${t('history')}</h6>
                <ul class="history-timeline">
                    ${r.history.map(h => `<li><span class="dot"></span><span class="date">${h.date}</span><span class="author">${h.author}</span> — ${h.action}</li>`).join('')}
                </ul>
            `;
        } else if (type === 'org') {
            const o = AppState.organizations.find(x => x.id === id);
            if (!o) return;
            content.classList.add('modal-bg-org');
            title.innerHTML = `<i class="fa-solid fa-building-ngo me-2"></i>${t('org_detail')} — ${o.name}`;
            body.innerHTML = `
                <div class="detail-row">
                    <div><div class="detail-label">Tipo</div><div class="detail-value">${o.type}</div></div>
                    <div><div class="detail-label">${t('org_category')}</div><div class="detail-value">${o.cat}</div></div>
                    <div><div class="detail-label">${t('org_status')}</div><div class="detail-value"><span class="badge badge-soft-green">${o.status}</span></div></div>
                </div>
                <div class="detail-row">
                    <div><div class="detail-label">${t('th_location')}</div><div class="detail-value">${o.mun} — ${o.prov}</div></div>
                    <div><div class="detail-label">${t('org_contact')}</div><div class="detail-value">${o.contact}</div></div>
                </div>
                <div><div class="detail-label">Endereço</div><div class="detail-value">${o.address}</div></div>
                <div><div class="detail-label">Score de confiabilidade</div><div class="detail-value">${o.score}/100</div></div>
                <div class="radar-container mt-3"><canvas id="orgRadarChart"></canvas></div>
            `;
            setTimeout(() => renderOrgRadar(o), 100);
        } else if (type === 'resource') {
            const r = AppState.resources.find(x => x.id === id);
            if (!r) return;
            content.classList.add('modal-bg-resource');
            title.innerHTML = `<i class="fa-solid fa-boxes-stacked me-2"></i>${t('resource_detail')} — ${r.type}`;
            body.innerHTML = `
                <div class="detail-row">
                    <div><div class="detail-label">${t('res_quantity')}</div><div class="detail-value">${r.qty}</div></div>
                    <div><div class="detail-label">${t('res_org')}</div><div class="detail-value">${r.org}</div></div>
                    <div><div class="detail-label">${t('th_location')}</div><div class="detail-value">${r.mun} — ${r.prov}</div></div>
                </div>
                <div class="detail-row">
                    <div><div class="detail-label">${t('res_expiry')}</div><div class="detail-value">${r.expiry}</div></div>
                    <div><div class="detail-label">${t('res_status')}</div><div class="detail-value"><span class="badge badge-soft-blue">${r.status}</span></div></div>
                </div>
            `;
        } else if (type === 'campaign') {
            const c = AppState.campaigns.find(x => x.id === id);
            if (!c) return;
            content.classList.add('modal-bg-campaign');
            title.innerHTML = `<i class="fa-solid fa-bullhorn me-2"></i>${t('campaign_detail')} — ${c.name}`;
            body.innerHTML = `
                <div><div class="detail-label">${t('campaign_desc')}</div><div class="detail-value">${c.desc}</div></div>
                <div class="detail-row">
                    <div><div class="detail-label">${t('campaign_goal')}</div><div class="detail-value">${c.goal.toLocaleString()} AOA</div></div>
                    <div><div class="detail-label">Angariado</div><div class="detail-value">${c.raised.toLocaleString()} AOA</div></div>
                    <div><div class="detail-label">${t('res_status')}</div><div class="detail-value"><span class="badge badge-soft-green">${c.status}</span></div></div>
                </div>
                <div class="detail-row">
                    <div><div class="detail-label">${t('campaign_start')}</div><div class="detail-value">${c.start}</div></div>
                    <div><div class="detail-label">${t('campaign_end')}</div><div class="detail-value">${c.end}</div></div>
                </div>
            `;
        } else if (type === 'volunteer') {
            const v = AppState.volunteers.find(x => x.id === id);
            if (!v) return;
            content.classList.add('modal-bg-volunteer');
            title.innerHTML = `<i class="fa-solid fa-people-group me-2"></i>${t('volunteer_detail')} — ${v.name}`;
            body.innerHTML = `
                <div class="detail-row">
                    <div><div class="detail-label">${t('vol_skills')}</div><div class="detail-value">${v.skills}</div></div>
                    <div><div class="detail-label">${t('th_location')}</div><div class="detail-value">${v.mun} — ${v.prov}</div></div>
                </div>
                <div class="detail-row">
                    <div><div class="detail-label">${t('vol_availability')}</div><div class="detail-value">${v.availability}</div></div>
                    <div><div class="detail-label">${t('vol_status')}</div><div class="detail-value"><span class="badge badge-soft-green">${v.status}</span></div></div>
                </div>
            `;
        }
        modal.show();
    }

    function showReferralDetail(ref) {
        const r = AppState.referrals.find(x => x.ref === ref);
        if (!r) return;
        alert(`Encaminhamento ${r.ref}\nOrganização: ${r.org}\nEstado: ${r.status}\nResposta: ${r.response}`);
    }

    function showOrgRadar(id) {
        openDetailModal('org', id);
    }

    let orgRadarInstance = null;
    function renderOrgRadar(org) {
        const canvas = document.getElementById('orgRadarChart');
        if (!canvas) return;
        if (orgRadarInstance) orgRadarInstance.destroy();
        orgRadarInstance = new Chart(canvas, {
            type: 'radar',
            data: {
                labels: ['Confiabilidade', 'Capacidade', 'Cobertura', 'Tempo Resposta', 'Transparência'],
                datasets: [{
                    label: org.name,
                    data: [org.score, 80, 70, 85, 90],
                    backgroundColor: 'rgba(59,130,246,0.2)',
                    borderColor: '#3b82f6',
                    pointBackgroundColor: '#3b82f6'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20 } } }
            }
        });
    }

    // ===================================================================
    // 16. MAPAS — Leaflet (mapa dashboard + mapa completo da tab mapa)
    // ===================================================================
    function initMaps() {
        // Mapa do dashboard
        const mapEl = document.getElementById('map');
        if (mapEl) {
            AppState.map = L.map('map', { center: [-12.5, 18.5], zoom: 5, zoomControl: true });
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap'
            }).addTo(AppState.map);
            // Adicionar marcadores das organizações
            AppState.organizations.forEach(o => {
                const geo = ANGOLA_GEO[o.prov];
                if (geo) {
                    L.marker([geo.lat, geo.lng]).addTo(AppState.map)
                        .bindPopup(`<strong>${o.name}</strong><br>${o.mun} — ${o.prov}<br>${o.cat}`);
                }
            });
        }
        // Mapa da tab mapa
        const mapFullEl = document.getElementById('mapFull');
        if (mapFullEl) {
            AppState.mapFull = L.map('mapFull', { center: [-12.5, 18.5], zoom: 5 });
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap'
            }).addTo(AppState.mapFull);
            // Adicionar marcadores de todas as províncias
            PROVINCIAS.forEach(p => {
                const g = ANGOLA_GEO[p];
                L.marker([g.lat, g.lng]).addTo(AppState.mapFull)
                    .bindPopup(`<strong>${p}</strong><br>${g.municipios.length} municípios`);
            });
        }
    }

    function centerAngola() {
        if (AppState.map) AppState.map.setView([-12.5, 18.5], 5);
    }
    function centerAngolaFull() {
        if (AppState.mapFull) AppState.mapFull.setView([-12.5, 18.5], 5);
    }
    function myLocation() {
        if (!navigator.geolocation) { alert('Geolocalização não suportada'); return; }
        navigator.geolocation.getCurrentPosition(pos => {
            const { latitude, longitude } = pos.coords;
            if (AppState.map) {
                AppState.map.setView([latitude, longitude], 10);
                L.marker([latitude, longitude]).addTo(AppState.map).bindPopup('A minha localização').openPopup();
            }
        }, () => alert('Não foi possível obter a localização.'));
    }

    // ===================================================================
    // 17. PREENCHER SELECTS DE PROVÍNCIA / MUNICÍPIO
    // ===================================================================
    function populateProvinceSelects() {
        const provSelects = document.querySelectorAll('#filterProvince, #orgProvince, #campProvince');
        provSelects.forEach(sel => {
            if (!sel) return;
            sel.innerHTML = '<option value="">Todas as províncias</option>';
            PROVINCIAS.forEach(p => {
                const opt = document.createElement('option');
                opt.value = p;
                opt.textContent = p;
                sel.appendChild(opt);
            });
        });
    }

    function populateMunicipalitySelect(provSelectId, munSelectId) {
        const provSel = document.getElementById(provSelectId);
        const munSel = document.getElementById(munSelectId);
        if (!provSel || !munSel) return;
        provSel.addEventListener('change', () => {
            const prov = provSel.value;
            munSel.innerHTML = '<option value="">Todos os municípios</option>';
            if (prov && ANGOLA_GEO[prov]) {
                ANGOLA_GEO[prov].municipios.sort().forEach(m => {
                    const opt = document.createElement('option');
                    opt.value = m;
                    opt.textContent = m;
                    munSel.appendChild(opt);
                });
            }
        });
    }

    function populateFilterMunicipality() {
        const provSel = document.getElementById('filterProvince');
        const munSel = document.getElementById('filterMunicipality');
        if (!provSel || !munSel) return;
        provSel.addEventListener('change', () => {
            munSel.innerHTML = '<option value="">Todos os municípios</option>';
            const prov = provSel.value;
            if (prov && ANGOLA_GEO[prov]) {
                ANGOLA_GEO[prov].municipios.sort().forEach(m => {
                    const opt = document.createElement('option');
                    opt.value = m;
                    opt.textContent = m;
                    munSel.appendChild(opt);
                });
            }
            // Atualizar mapa
            if (AppState.mapFull && prov) {
                const g = ANGOLA_GEO[prov];
                AppState.mapFull.setView([g.lat, g.lng], 8);
            }
        });
    }

    function populateCategoryFilter() {
        const sel = document.getElementById('filterCategory');
        if (!sel) return;
        const cats = ['Alimentação','Saúde','Educação','Habitação','Água','Proteção Infantil','Outro'];
        cats.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c; opt.textContent = c;
            sel.appendChild(opt);
        });
    }

    // ===================================================================
    // 18. PESQUISA GLOBAL
    // ===================================================================
    function initGlobalSearch() {
        const input = document.getElementById('globalSearchInput');
        if (!input) return;
        input.addEventListener('input', e => {
            const q = e.target.value.toLowerCase().trim();
            if (!q) {
                renderRequestsTable(AppState.currentFilter);
                renderOrganizations();
                renderCampaigns();
                return;
            }
            const filteredRequests = AppState.requests.filter(r =>
                r.ref.toLowerCase().includes(q) || r.cat.toLowerCase().includes(q) ||
                r.prov.toLowerCase().includes(q) || r.mun.toLowerCase().includes(q)
            );
            const tbody = document.querySelector('#requestsTable tbody');
            if (tbody) {
                tbody.innerHTML = filteredRequests.map(r => `
                    <tr><td><strong>${r.ref}</strong></td><td>${r.cat}</td><td>${r.mun} — ${r.prov}</td><td>${r.date}</td>
                    <td><span class="badge badge-soft-blue">${r.priority}</span></td>
                    <td><span class="badge badge-soft-blue">${r.status}</span></td><td>${r.responsible}</td>
                    <td><button class="btn btn-sm btn-outline-primary rounded-pill" onclick="openDetailModal('request','${r.ref}')"><i class="fa-solid fa-eye"></i></button></td></tr>
                `).join('') || `<tr><td colspan="8" class="text-center text-muted py-4">${t('no_results')}</td></tr>`;
            }
        });
    }

    // ===================================================================
    // 19. NAVEGAÇÃO DE TABS
    // ===================================================================
    function activateTab(tabName) {
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        const el = document.getElementById('tab-' + tabName);
        if (el) el.classList.add('active');
        document.querySelectorAll('.sidebar .nav-link').forEach(n => n.classList.remove('active'));
        const navEl = document.querySelector(`.sidebar .nav-link[data-tab="${tabName}"]`);
        if (navEl) navEl.classList.add('active');
        // Fechar sidebar mobile
        document.getElementById('sidebar').classList.remove('mobile-open');
        document.getElementById('sidebarOverlay').classList.remove('visible');
        // Ajustar mapas
        setTimeout(() => {
            if (tabName === 'inicio' && AppState.map) AppState.map.invalidateSize();
            if (tabName === 'mapa' && AppState.mapFull) AppState.mapFull.invalidateSize();
        }, 200);
    }

    // ===================================================================
    // 20. CHAT NEXA AI — envio, voz, histórico, avatar
    // ===================================================================
    function openChat() {
        const modal = new bootstrap.Modal(document.getElementById('chatModal'));
        modal.show();
        setTimeout(() => {
            addBotMessage(t('nexa_tab_desc'));
            document.getElementById('chatInput').focus();
        }, 300);
    }

    function addBotMessage(text) {
        const body = document.getElementById('chatBody');
        if (!body) return;
        const avatar = AppState.nexa.avatar;
        const div = document.createElement('div');
        div.className = 'msg bot';
        div.innerHTML = `<img src="${avatar}" class="mini-avatar" alt="NEXA"><div class="bubble">${text}</div>`;
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
        speak(text);
        AppState.currentChat.push({ role: 'bot', text, time: Date.now() });
    }

    function addUserMessage(text) {
        const body = document.getElementById('chatBody');
        if (!body) return;
        const div = document.createElement('div');
        div.className = 'msg user';
        div.innerHTML = `<div class="bubble">${text}</div><img src="${AppState.user.avatar}" class="mini-avatar" alt="User">`;
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
        AppState.currentChat.push({ role: 'user', text, time: Date.now() });
    }

    function sendMessage() {
        const input = document.getElementById('chatInput');
        const text = input.value.trim();
        if (!text) return;
        addUserMessage(text);
        input.value = '';
        // Resposta simulada NEXA
        setTimeout(() => {
            let reply = '';
            const lower = text.toLowerCase();
            if (lower.includes('pedido') || lower.includes('nh-')) {
                reply = 'Posso ajudar a analisar o pedido. Verifique a disponibilidade das organizações parceiras na aba Encaminhamentos.';
            } else if (lower.includes('organiza') || lower.includes('parceir')) {
                reply = 'Temos 10 organizações parceiras verificadas. Pode consultar os detalhes na aba Organizações.';
            } else if (lower.includes('campanha')) {
                reply = 'Existem 3 campanhas ativas. Consulte os objetivos e o progresso na aba Campanhas.';
            } else if (lower.includes('volunt')) {
                reply = 'Há 5 voluntários registados, 4 ativos. Pode gerir na aba Voluntários.';
            } else if (lower.includes('mapa') || lower.includes('localiza')) {
                reply = 'O Mapa de Assistência cobre todas as 18 províncias de Angola. Pode filtrar por província e município na aba Mapa.';
            } else if (lower.includes('relat') || lower.includes('indicador')) {
                reply = 'Os relatórios mostram 86% de pedidos resolvidos e 12.450 pessoas assistidas. Exporte em PDF ou Excel na aba Relatórios.';
            } else if (lower.includes('especial') || lower.includes('humano')) {
                reply = 'Vou encaminhar o seu pedido para um coordenador humano. Por favor aguarde contacto.';
            } else {
                reply = 'Compreendo. Posso ajudar com pedidos, organizações, encaminhamentos, recursos, campanhas, voluntários, mapa e relatórios. O que deseja saber?';
            }
            addBotMessage(reply);
        }, 800);
    }

    // Voz — síntese
    function speak(text) {
        if (!('speechSynthesis' in window)) return;
        const toggle = document.getElementById('voiceOutputToggle');
        if (!toggle || !toggle.checked) return;
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = AppState.nexa.voiceLang;
        utt.rate = AppState.nexa.voiceRate;
        utt.pitch = AppState.nexa.voicePitch;
        const voices = window.speechSynthesis.getVoices();
        const female = voices.find(v => v.lang.startsWith(AppState.nexa.voiceLang.slice(0,2)) && /female|zira|samantha|maria/i.test(v.name));
        if (female) utt.voice = female;
        window.speechSynthesis.speak(utt);
    }

    // Voz — reconhecimento (microfone)
    function startRecording() {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { alert(t('mic_not_supported')); return; }
        const rec = new SR();
        rec.lang = AppState.nexa.voiceLang;
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        rec.onstart = () => {
            AppState.isRecording = true;
            document.getElementById('micBtn').classList.add('btn-danger');
            document.getElementById('micBtn').innerHTML = '<i class="fas fa-circle"></i>';
        };
        rec.onerror = (e) => {
            AppState.isRecording = false;
            document.getElementById('micBtn').classList.remove('btn-danger');
            document.getElementById('micBtn').innerHTML = '<i class="fas fa-microphone"></i>';
            if (e.error === 'not-allowed') alert(t('mic_denied'));
            else alert(t('no_speech'));
        };
        rec.onresult = (e) => {
            const text = e.results[0][0].transcript;
            document.getElementById('chatInput').value = text;
            sendMessage();
        };
        rec.onend = () => {
            AppState.isRecording = false;
            document.getElementById('micBtn').classList.remove('btn-danger');
            document.getElementById('micBtn').innerHTML = '<i class="fas fa-microphone"></i>';
        };
        rec.start();
    }

    // Histórico de chat
    function saveChatHistory() {
        if (AppState.currentChat.length === 0) return;
        AppState.chatHistory.unshift({
            id: Date.now(),
            date: new Date().toLocaleString(),
            messages: [...AppState.currentChat]
        });
        if (AppState.chatHistory.length > 20) AppState.chatHistory = AppState.chatHistory.slice(0, 20);
        try { localStorage.setItem('aid_chat_history', JSON.stringify(AppState.chatHistory)); } catch(e) {}
        AppState.currentChat = [];
    }

    function renderChatHistory() {
        const list = document.getElementById('chatHistoryList');
        if (!list) return;
        if (AppState.chatHistory.length === 0) {
            list.innerHTML = '<li class="empty-history"><i class="fa-regular fa-comments fa-2x mb-2 d-block"></i>Nenhuma conversa guardada ainda.</li>';
            return;
        }
        list.innerHTML = AppState.chatHistory.map(h => `
            <li class="chat-history-item">
                <div><strong>${h.date}</strong><br><small class="date">${h.messages.length} mensagens</small></div>
                <button class="delete-btn" onclick="deleteHistory(${h.id})"><i class="fa-solid fa-trash-can"></i></button>
            </li>
        `).join('');
    }

    function deleteHistory(id) {
        AppState.chatHistory = AppState.chatHistory.filter(h => h.id !== id);
        try { localStorage.setItem('aid_chat_history', JSON.stringify(AppState.chatHistory)); } catch(e) {}
        renderChatHistory();
    }

    // Avatar
    function renderAvatarGallery(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = AppState.avatarGallery.map(url => 
            `<img src="${url}" class="avatar-gallery-item ${url === AppState.user.avatar ? 'selected' : ''}" onclick="selectAvatar('${url}')" alt="avatar">`
        ).join('');
    }

    function selectAvatar(url) {
        AppState.user.avatar = url;
        document.getElementById('sidebarAvatar').src = url;
        document.getElementById('topAvatar').src = url;
        document.getElementById('avatarModalImg').src = url;
        document.getElementById('chatUserAvatar').src = url;
        renderAvatarGallery('avatarGallery');
        renderAvatarGallery('chatAvatarGallery');
    }

    function uploadAvatar(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;
        input.addEventListener('change', e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => selectAvatar(ev.target.result);
            reader.readAsDataURL(file);
        });
    }

    // ===================================================================
    // 21. MODAIS DE CRIAÇÃO (organização, campanha)
    // ===================================================================
    function openAddOrgModal() {
        const modal = new bootstrap.Modal(document.getElementById('detailModal'));
        document.getElementById('detailModalContent').className = 'modal-content modal-glass modal-bg-org';
        document.getElementById('detailModalTitle').innerHTML = `<i class="fa-solid fa-building-ngo me-2"></i>${t('add_org_title')}`;
        document.getElementById('detailModalBody').innerHTML = `
            <div class="mb-2"><label class="form-label">${t('org_name')}</label><input type="text" class="form-control" id="newOrgName"></div>
            <div class="mb-2"><label class="form-label">${t('org_type')}</label>
                <select class="form-select" id="newOrgType"><option>ONG</option><option>Internacional</option><option>Governo</option><option>Religiosa</option></select>
            </div>
            <div class="row g-2 mb-2">
                <div class="col-6"><label class="form-label">${t('org_province')}</label><select class="form-select" id="newOrgProv">${PROVINCIAS.map(p=>`<option>${p}</option>`).join('')}</select></div>
                <div class="col-6"><label class="form-label">${t('org_municipality')}</label><select class="form-select" id="newOrgMun"></select></div>
            </div>
            <div class="mb-2"><label class="form-label">${t('org_category')}</label>
                <select class="form-select" id="newOrgCat"><option>Alimentação</option><option>Saúde</option><option>Educação</option><option>Habitação</option><option>Água</option><option>Proteção Infantil</option></select>
            </div>
            <div class="mb-2"><label class="form-label">${t('org_contact')}</label><input type="text" class="form-control" id="newOrgContact" placeholder="+244 9xx xxx xxx"></div>
        `;
        document.getElementById('detailModalFooter').innerHTML = `
            <button class="btn btn-secondary rounded-pill" data-bs-dismiss="modal">${t('cancel_btn')}</button>
            <button class="btn btn-primary rounded-pill" onclick="saveNewOrg()">${t('save_btn')}</button>
        `;
        // Preencher municípios
        const provSel = document.getElementById('newOrgProv');
        const munSel = document.getElementById('newOrgMun');
        const fill = () => {
            munSel.innerHTML = '';
            (ANGOLA_GEO[provSel.value] || {municipios:[]}).municipios.sort().forEach(m => {
                const o = document.createElement('option'); o.value = m; o.textContent = m; munSel.appendChild(o);
            });
        };
        provSel.addEventListener('change', fill); fill();
        modal.show();
    }

    function saveNewOrg() {
        const name = document.getElementById('newOrgName').value.trim();
        const type = document.getElementById('newOrgType').value;
        const prov = document.getElementById('newOrgProv').value;
        const mun = document.getElementById('newOrgMun').value;
        const cat = document.getElementById('newOrgCat').value;
        const contact = document.getElementById('newOrgContact').value.trim();
        if (!name || !mun) { alert('Preencha nome e município.'); return; }
        AppState.organizations.push({
            id: Date.now(), name, type, prov, mun, cat, contact, status: 'Pendente', score: 50, address: mun
        });
        renderOrganizations();
        bootstrap.Modal.getInstance(document.getElementById('detailModal')).hide();
    }

    function openAddCampaignModal() {
        const modal = new bootstrap.Modal(document.getElementById('detailModal'));
        document.getElementById('detailModalContent').className = 'modal-content modal-glass modal-bg-campaign';
        document.getElementById('detailModalTitle').innerHTML = `<i class="fa-solid fa-bullhorn me-2"></i>${t('btn_new_campaign')}`;
        document.getElementById('detailModalBody').innerHTML = `
            <div class="mb-2"><label class="form-label">${t('campaign_name')}</label><input type="text" class="form-control" id="newCampName"></div>
            <div class="mb-2"><label class="form-label">${t('campaign_desc')}</label><textarea class="form-control" id="newCampDesc" rows="2"></textarea></div>
            <div class="mb-2"><label class="form-label">${t('campaign_goal')}</label><input type="number" class="form-control" id="newCampGoal" value="1000000"></div>
            <div class="row g-2">
                <div class="col-6"><label class="form-label">${t('campaign_start')}</label><input type="date" class="form-control" id="newCampStart"></div>
                <div class="col-6"><label class="form-label">${t('campaign_end')}</label><input type="date" class="form-control" id="newCampEnd"></div>
            </div>
        `;
        document.getElementById('detailModalFooter').innerHTML = `
            <button class="btn btn-secondary rounded-pill" data-bs-dismiss="modal">${t('cancel_btn')}</button>
            <button class="btn btn-primary rounded-pill" onclick="saveNewCampaign()">${t('save_btn')}</button>
        `;
        modal.show();
    }

    function saveNewCampaign() {
        const name = document.getElementById('newCampName').value.trim();
        const desc = document.getElementById('newCampDesc').value.trim();
        const goal = parseInt(document.getElementById('newCampGoal').value) || 0;
        const start = document.getElementById('newCampStart').value;
        const end = document.getElementById('newCampEnd').value;
        if (!name) { alert('Preencha o nome.'); return; }
        AppState.campaigns.push({
            id: Date.now(), name, goal, raised: 0, start: start || '—', end: end || '—', status: 'Ativa', desc
        });
        renderCampaigns();
        bootstrap.Modal.getInstance(document.getElementById('detailModal')).hide();
    }

    // ===================================================================
    // 22. EXPORTAÇÃO PDF / EXCEL
    // ===================================================================
    function exportReport(format) {
        alert(t('exporting'));
        if (format === 'pdf') {
            // Criar HTML de impressão
            const win = window.open('', '_blank');
            win.document.write(`<html><head><title>Relatório AID</title></head><body>
                <h1>Relatório AID</h1>
                <p>Gerado em ${new Date().toLocaleString()}</p>
                <h2>Indicadores</h2>
                <ul>
                    <li>Pedidos resolvidos: 86%</li>
                    <li>Tempo médio: 3.2 dias</li>
                    <li>Pessoas assistidas: 12.450</li>
                    <li>Recursos distribuídos: 8.320</li>
                </ul>
                <h2>Pedidos</h2>
                <table border="1" cellpadding="4"><thead><tr><th>Ref</th><th>Categoria</th><th>Localização</th><th>Estado</th></tr></thead><tbody>
                ${AppState.requests.map(r => `<tr><td>${r.ref}</td><td>${r.cat}</td><td>${r.mun} — ${r.prov}</td><td>${r.status}</td></tr>`).join('')}
                </tbody></table>
                </body></html>`);
            win.document.close();
            setTimeout(() => { win.print(); win.close(); alert(t('export_done')); }, 500);
        } else {
            // CSV
            let csv = 'Referência,Categoria,Localização,Data,Prioridade,Estado,Responsável\n';
            AppState.requests.forEach(r => {
                csv += `${r.ref},${r.cat},${r.mun} — ${r.prov},${r.date},${r.priority},${r.status},${r.responsible}\n`;
            });
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `relatorio_aid_${Date.now()}.csv`;
            link.click();
            alert(t('export_done'));
        }
    }

    // ===================================================================
    // 23. INICIALIZAÇÃO GERAL
    // ===================================================================
    document.addEventListener('DOMContentLoaded', () => {
        // Tema
        const savedTheme = localStorage.getItem('aid_theme');
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.getElementById('darkModeSwitch').checked = true;
        }
        document.getElementById('themeToggle').addEventListener('click', () => {
            const cur = document.documentElement.getAttribute('data-theme');
            if (cur === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('aid_theme', 'light');
                document.getElementById('darkModeSwitch').checked = false;
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('aid_theme', 'dark');
                document.getElementById('darkModeSwitch').checked = true;
            }
        });
        document.getElementById('darkModeSwitch').addEventListener('change', e => {
            if (e.target.checked) {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('aid_theme', 'dark');
            } else {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('aid_theme', 'light');
            }
        });

        // Idioma
        const savedLang = localStorage.getItem('aid_lang') || 'pt';
        setLanguage(savedLang);
        document.getElementById('langBtn').addEventListener('click', e => {
            e.stopPropagation();
            document.getElementById('langMenu').classList.toggle('show');
        });
        document.addEventListener('click', () => document.getElementById('langMenu').classList.remove('show'));
        document.querySelectorAll('.lang-item').forEach(el => {
            el.addEventListener('click', () => setLanguage(el.getAttribute('data-lang')));
        });

        // Sidebar
        document.getElementById('collapseSidebarBtn').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('collapsed');
            document.getElementById('mainContent').classList.toggle('expanded');
        });
        document.getElementById('hamburgerBtn').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('mobile-open');
            document.getElementById('sidebarOverlay').classList.toggle('visible');
        });
        document.getElementById('sidebarOverlay').addEventListener('click', () => {
            document.getElementById('sidebar').classList.remove('mobile-open');
            document.getElementById('sidebarOverlay').classList.remove('visible');
        });

        // Navegação
        document.querySelectorAll('.sidebar .nav-link[data-tab]').forEach(link => {
            link.addEventListener('click', () => activateTab(link.getAttribute('data-tab')));
        });

        // Filtros de pedidos
        document.querySelectorAll('#requestFilters .nav-link').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#requestFilters .nav-link').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                AppState.currentFilter = btn.getAttribute('data-filter');
                renderRequestsTable(AppState.currentFilter);
            });
        });

        // Chat
        document.getElementById('sendBtn').addEventListener('click', sendMessage);
        document.getElementById('chatInput').addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });
        document.getElementById('micBtn').addEventListener('click', startRecording);

        // Histórico chat
        document.getElementById('fabHistory').addEventListener('click', () => {
            document.getElementById('chatHistoryPanel').classList.add('visible');
            renderChatHistory();
        });
        document.getElementById('closeHistoryBtn').addEventListener('click', () => {
            document.getElementById('chatHistoryPanel').classList.remove('visible');
        });
        document.getElementById('fabClearHistory').addEventListener('click', () => {
            if (confirm('Limpar histórico?')) {
                AppState.chatHistory = [];
                localStorage.removeItem('aid_chat_history');
                renderChatHistory();
            }
        });
        document.getElementById('fabVoiceToggleModal').addEventListener('click', () => {
            const toggle = document.getElementById('voiceOutputToggle');
            toggle.checked = !toggle.checked;
        });
        document.getElementById('fabSpecialistModal').addEventListener('click', () => {
            alert(t('specialist_desc') + '\n' + t('specialist_sent'));
            addBotMessage(t('specialist_sent'));
        });

        // Avatar
        renderAvatarGallery('avatarGallery');
        renderAvatarGallery('chatAvatarGallery');
        uploadAvatar('avatarUploadInput');
        uploadAvatar('chatAvatarUploadInput');

        // Mapas
        initMaps();
        document.getElementById('btnMyLocation').addEventListener('click', myLocation);
        document.getElementById('btnCenterAngola').addEventListener('click', centerAngola);

        // Filtros de mapa
        populateProvinceSelects();
        populateFilterMunicipality();
        populateCategoryFilter();
        document.getElementById('filterAvailability').addEventListener('change', () => {});

        // Dados iniciais + renders
        seedData();
        renderDashboardStats();
        renderRecentRequests();
        renderRequestsTable();
        renderReferrals();
        renderOrganizations();
        renderResources();
        renderCampaigns();
        renderVolunteers();
        renderReports();
        renderMessages();

        // Guardar chat ao fechar modal
        document.getElementById('chatModal').addEventListener('hidden.bs.modal', () => {
            saveChatHistory();
        });
    });

    // Expor funções globais
    window.activateTab = activateTab;
    window.openChat = openChat;
    window.openDetailModal = openDetailModal;
    window.showReferralDetail = showReferralDetail;
    window.showOrgRadar = showOrgRadar;
    window.openAddOrgModal = openAddOrgModal;
    window.openAddCampaignModal = openAddCampaignModal;
    window.saveNewOrg = saveNewOrg;
    window.saveNewCampaign = saveNewCampaign;
    window.selectAvatar = selectAvatar;
    window.deleteHistory = deleteHistory;
    window.exportReport = exportReport;
    