// =====================================================================
        // DADOS DAS 21 PROVÍNCIAS (Nova Jurisdição 2025)
        // =====================================================================
        const angolaProvinces = {
            "Bengo": ["Ambriz", "Bula Atumba", "Dande", "Dembos-Quibaxe", "Nambuangongo", "Pango Aluquém"],
            "Benguela": ["Balombo", "Baía Farta", "Benguela", "Bocoio", "Caimbambo", "Catumbela", "Chongorói", "Cubal", "Ganda", "Lobito"],
            "Bié": ["Andulo", "Camacupa", "Catabola", "Chinguar", "Chitembo", "Cuemba", "Cunhinga", "Cuíto", "N'harea"],
            "Cabinda": ["Belize", "Buco-Zau", "Cabinda", "Cacongo"],
            "Cuando": ["Cuito Cuanavale", "Dirico", "Mavinga", "Rivungo", "Luengue", "Luiana"],
            "Cuanza Norte": ["Ambaca", "Banga", "Bolongongo", "Cambambe", "Cazengo", "Golungo Alto", "Gonguembo", "Lucala", "Quiculungo", "Samba Cajú"],
            "Cuanza Sul": ["Amboim", "Cassongue", "Cela", "Waku Kungo", "Conda", "Ebo", "Libolo", "Mussende", "Quibala", "Quilenda", "Seles", "Sumbe"],
            "Cubango": ["Calai", "Cuangar", "Cuchi", "Menongue", "Nancova", "Caiundo"],
            "Cunene": ["Cahama", "Cuanhama", "Curoca", "Cuvelai", "Namacunde", "Ombadja"],
            "Huambo": ["Bailundo", "Caála", "Katchiungo", "Ekunha", "Huambo", "Londuimbale", "Longonjo", "Mungo", "Tchicala-Tcholoanga", "Tchindjenje", "Ucuma"],
            "Huíla": ["Caconda", "Caluquembe", "Chiange", "Chibia", "Chicomba", "Chipindo", "Gambos", "Humpata", "Jamba", "Kuvango", "Lubango", "Matala", "Quilengues", "Quipungo"],
            "Icolo e Bengo": ["Catete", "Cabo Ledo", "Calumbo", "Quiçama", "Cabiri", "Bom Jesus", "Sequele"],
            "Luanda": ["Belas", "Cacuaco", "Cazenga", "Ingombota", "Kilamba Kiaxi", "Luanda", "Talatona", "Viana", "Samba"],
            "Lunda Norte": ["Cambulo", "Chitato", "Cuango", "Cuilo", "Lubalo", "Capenda-Camulemba", "Xa-Muteba"],
            "Lunda Sul": ["Cacolo", "Dala", "Muconda", "Saurimo"],
            "Malanje": ["Cacuso", "Calandula", "Cambundi-Catembo", "Cangandala", "Caombo", "Cuaba Nzogo", "Cunda-dia-Baza", "Luquembo", "Malanje", "Marimba", "Massango", "Mucari", "Quela", "Quirima"],
            "Moxico": ["Cameia", "Léua", "Luau", "Luchazes", "Lumeje", "Moxico"],
            "Moxico Leste": ["Cazombo", "Alto Zambeze", "Bundas", "Luau"],
            "Namibe": ["Bibala", "Camucuio", "Moçâmedes", "Tômbwa", "Virei"],
            "Uíge": ["Alto Cauale", "Ambuíla", "Bembe", "Buengas", "Bungo", "Damba", "Macocola", "Mucaba", "Negage", "Puri", "Quimbele", "Quitexe", "Sanza Pombo", "Songo", "Uíge", "Zombo"],
            "Zaire": ["Cuimba", "Mbanza Kongo", "Nóqui", "Nezeto", "Soyo", "Tomboco"]
        };

        // =====================================================================
        // BASE DE ORGANIZAÇÕES (motor de correspondência)
        // =====================================================================
        const organizations = [
            {
                id: 1, name: "MASFAMU", fullName: "Ministério da Acção Social, Família e Promoção da Mulher",
                categories: ["Alimentação", "Assistência Social", "Proteção Infantil", "Habitação"],
                provinces: ["Luanda", "Malanje", "Huambo", "Benguela", "Huíla", "Cunene"],
                verification: "Identidade verificada + Documentação validada",
                availability: "Confirmada (dados 2026)",
                founded: "1975", purpose: "Ação social, família e promoção da mulher",
                contact: "masfamu.gov.ao", lat: -8.8383, lng: 13.2344,
                servicesScore: [85, 70, 90, 60, 75, 80]
            },
            {
                id: 2, name: "INAC", fullName: "Instituto Nacional da Criança",
                categories: ["Proteção Infantil"],
                provinces: ["Luanda", "Benguela", "Huambo", "Malanje", "Uíge"],
                verification: "Identidade verificada",
                availability: "Confirmada",
                founded: "1991", purpose: "Proteção e promoção dos direitos da criança",
                contact: "Linha 15015 / 116", lat: -8.8383, lng: 13.2344,
                servicesScore: [95, 40, 30, 20, 50, 60]
            },
            {
                id: 3, name: "Cruz Vermelha de Angola", fullName: "Cruz Vermelha de Angola",
                categories: ["Alimentação", "Habitação", "Saúde", "Desastres"],
                provinces: ["Cunene", "Huíla", "Namibe", "Cuando", "Cubango", "Moxico"],
                verification: "Identidade verificada + Disponibilidade confirmada",
                availability: "Confirmada em zonas de seca",
                founded: "1978", purpose: "Ajuda humanitária, seca, fome e desastres",
                contact: "cruzvermelha.org.ao", lat: -14.9167, lng: 13.5000,
                servicesScore: [90, 85, 70, 80, 60, 75]
            },
            {
                id: 4, name: "MINSA", fullName: "Ministério da Saúde de Angola",
                categories: ["Saúde", "Psicologia"],
                provinces: ["Luanda", "Benguela", "Huambo", "Huíla", "Cabinda", "Malanje"],
                verification: "Identidade institucional verificada",
                availability: "Disponibilidade variável por estabelecimento",
                founded: "1975", purpose: "Saúde pública e cuidados médicos",
                contact: "minsa.gov.ao", lat: -8.8383, lng: 13.2344,
                servicesScore: [40, 95, 50, 30, 70, 65]
            },
            {
                id: 5, name: "Associação Natureza do Amor", fullName: "Associação Natureza do Amor",
                categories: ["Alimentação", "Assistência Social"],
                provinces: ["Luanda", "Bengo", "Icolo e Bengo"],
                verification: "Documentação validada",
                availability: "Confirmada",
                founded: "2010", purpose: "Apoio alimentar e social a famílias vulneráveis",
                contact: "admin@associacaonaturezadoamor.org", lat: -8.9, lng: 13.3,
                servicesScore: [88, 30, 40, 20, 55, 70]
            },
            {
                id: 6, name: "Amizade Angola", fullName: "Amizade Angola",
                categories: ["Alimentação", "Educação", "Assistência Social"],
                provinces: ["Luanda", "Huambo", "Bié"],
                verification: "Identidade verificada",
                availability: "Confirmada",
                founded: "2008", purpose: "Apoio social e comunitário",
                contact: "info@amizadesocial.org", lat: -8.85, lng: 13.25,
                servicesScore: [82, 25, 45, 35, 60, 75]
            },
            {
                id: 7, name: "SPCB", fullName: "Serviço de Proteção Civil e Bombeiros",
                categories: ["Emergência", "Habitação", "Desastres"],
                provinces: ["Luanda", "Benguela", "Huambo", "Huíla", "Cabinda"],
                verification: "Identidade verificada",
                availability: "Linha +244 115",
                founded: "—", purpose: "Proteção civil e combate a incêndios",
                contact: "spcb.gov.ao · +244 115", lat: -8.8383, lng: 13.2344,
                servicesScore: [30, 40, 60, 90, 50, 40]
            }
        ];

        // =====================================================================
        // TRADUÇÕES COMPLETAS (pt, en, fr, es, kmb, umb, tch)
        // =====================================================================
        const translations = {
            pt: {
                app_name: "KIMBARA", app_slogan: "O caminho certo para quem precisa",
                profile_complete: "Perfil Completo", collapse_sidebar: "Recolher Sidebar",
                nav_home: "Início", nav_register: "Encontrar Serviço", nav_orders: "Comunicar Problema",
                nav_solutions: "Meus Encaminhamentos", nav_notifications: "Notificações", nav_nexa: "NEXA AI — Assistente",
                nav_reports: "Relatórios", nav_config: "Configurações", nav_help: "Ajuda",
                search_placeholder: "Ex.: Preciso de apoio alimentar para a minha família...",
                hero_title: "Encontre o serviço de que precisa",
                hero_subtitle: "Descreva o que procura e descubra serviços que podem ajudar.",
                hero_desc: "O DIRECT interpreta a sua necessidade, procura serviços compatíveis e apresenta opções verificadas — sem precisar de conhecer previamente o nome de uma instituição.",
                hero_cta: "Começar Pesquisa",
                stat_total: "Serviços no Diretório", stat_resolved: "Encaminhamentos Ativos",
                stat_analysis: "Comunic. em Análise", stat_waiting: "A Aguardar Resposta",
                problem_types: "Categorias de Serviços",
                problem_select: "Selecione uma categoria para iniciar a pesquisa:",
                cat_health: "Saúde", cat_health_desc: "Hospitais e centros de saúde",
                cat_psychology: "Psicologia", cat_psychology_desc: "Apoio psicológico",
                cat_food: "Alimentação", cat_food_desc: "Apoio alimentar",
                cat_housing: "Habitação", cat_housing_desc: "Abrigos e apoio habitacional",
                cat_justice: "Justiça", cat_justice_desc: "Orientação jurídica",
                select_btn: "Selecionar", describe_situation: "Comunicar um Problema com Localização",
                upload_drag: "Arraste imagens ou clique para anexar",
                upload_types: "(Fotografias, Documentos PDF ou Áudio — máx. 10 MB)",
                btn_get_location: "Capturar Localização", btn_protected_location: "Localização Protegida",
                btn_send_request: "Enviar para Análise",
                nexa_title: "NEXA AI — Interpretação da Necessidade",
                nexa_cat: "Categoria Identificada:", nexa_cat_val: "Apoio Alimentar",
                nexa_urgency: "Urgência:", nexa_urgency_val: "Alta",
                nexa_benef: "Beneficiários:", people: "pessoas",
                nexa_loc: "Localização:",
                nexa_footer: "A NEXA AI recomenda e organiza a pesquisa; não inventa instituições nem garante atendimento.",
                track_title: "Acompanhe o Seu Encaminhamento", track_status: "A Aguardar Resposta",
                step_registered: "Pedido Criado", step_validation: "Em Validação",
                step_forwarded: "Encaminhamento Enviado", step_waiting: "A Aguardar Resposta",
                step_accepted: "Aceite", step_followup: "Em Acompanhamento", step_result: "Resultado Registado",
                proof: "Comprovativo (DataMatrix)", tips_title: "Dicas Úteis",
                tip1: "Descreva o problema em linguagem natural — a NEXA AI interpreta.",
                tip2: "Indique a localização do problema, que pode ser diferente da sua.",
                tip3: "Em perigo imediato, contacte diretamente os serviços de emergência.",
                register_title: "Encontrar um Serviço",
                register_desc: "Descreva a sua necessidade em linguagem natural. A NEXA AI identifica a categoria e o sistema procura serviços compatíveis.",
                label_category: "Categoria (opcional)", label_benef: "Nº de Beneficiários",
                label_province: "Província", label_municipality: "Município",
                label_description: "O que procura?",
                placeholder_description: "Ex.: Preciso de apoio alimentar para a minha família em Malanje...",
                upload_attach: "Anexar fotos, documentos ou áudio (opcional — máx. 10 MB)",
                btn_submit: "Pesquisar Serviços",
                opt_health: "Saúde", opt_psychology: "Psicologia", opt_food: "Alimentação",
                opt_housing: "Habitação", opt_justice: "Justiça", opt_protection: "Proteção",
                opt_education: "Educação", opt_job: "Emprego", opt_water: "Água",
                opt_energy: "Energia", opt_social: "Assistência Social",
                opt_accessibility: "Acessibilidade", opt_child: "Proteção Infantil",
                orders_title: "Comunicar um Problema",
                orders_desc: "Descreva uma ocorrência concreta, indique a localização e anexe documentos. O sistema identifica o canal institucional adequado.",
                th_ref: "Referência", th_cat: "Categoria", th_date: "Data", th_status: "Estado", th_actions: "Ações",
                cat_water_label: "Água e Saneamento", cat_child_label: "Proteção Infantil", cat_food_label: "Alimentação",
                status_waiting: "A Aguardar Resposta", status_forwarded: "Encaminhamento Enviado",
                status_result: "Resultado Registado", btn_details: "Detalhes",
                solutions_title: "Diretório Institucional — Canais Oficiais",
                solutions_desc: "Instituições de Angola que podem servir de ponto de partida. A inclusão não significa parceria automática com o KIMBARA.",
                sol_note: "Comunicar ao KIMBARA não é o mesmo que comunicar oficialmente à instituição. O estado de cada encaminhamento indica se houve confirmação de receção.",
                notifications_title: "Notificações",
                notif1: "Encaminhamento ND-2026-002841 enviado à entidade selecionada",
                notif_new: "Nova",
                notif2: "A entidade ainda não confirmou receção. Consulte a página do encaminhamento.",
                notif3: "Dica: em perigo imediato, contacte os serviços de emergência.",
                notif_yesterday: "Ontem",
                nexa_tab_desc: "Converse por texto ou voz com a assistente do DIRECT. Descreva a sua necessidade e receba orientação sobre categorias, serviços e canais oficiais.",
                nexa_tab_btn: "Abrir Chat",
                reports_title: "Relatórios",
                reports_desc: "Resumo do impacto do DIRECT. Os indicadores distinguem informação verificada, pendente e agregada.",
                config_title: "Configurações", config_dark: "Modo escuro", config_notif: "Receber notificações",
                help_title: "Ajuda", help_how: "Como funciona o DIRECT:",
                help1: "Descreva a sua necessidade em linguagem natural — a NEXA AI interpreta a categoria.",
                help2: "Indique a localização (captura, mapa ou endereço manual).",
                help3: "Anexe documentos apenas quando forem necessários.",
                help4: "O sistema procura serviços compatíveis e apresenta os canais institucionais.",
                help5: "Pode contactar diretamente, pedir encaminhamento ou consultar a rota.",
                help6: "Acompanhe o estado real do encaminhamento — não confundir registo com confirmação da entidade.",
                help_btn: "Falar com a NEXA AI",
                footer_privacy: "Privacidade e Proteção de Dados", footer_terms: "Termos de Utilização",
                footer_contact: "Fale Connosco",
                footer_slogan: "KIMBARA — Informação útil, atualizada e transparente. Sem prometer serviços cuja disponibilidade não foi confirmada.",
                chat_online: "Online — assistente do DIRECT",
                chat_placeholder: "Descreva a sua necessidade ou faça uma pergunta...",
                chat_voice_toggle: "Resposta por voz (feminina)",
                av_voice: "Voz", av_video: "Videochamada", av_search: "Pesquisar",
                map_title: "Mapa de Serviços — Angola", map_my_location: "Minha localização",
                map_center: "Centrar em Angola", map_google: "Abrir no Google Maps",
                map_note: "Mapa base: OpenStreetMap + Leaflet. Rotas via Google Maps. A localização de pessoas que pediram ajuda nunca é publicada."
            },
            en: {
                app_name: "KIMBARA", app_slogan: "The right path for those who need it",
                profile_complete: "Complete Profile", collapse_sidebar: "Collapse Sidebar",
                nav_home: "Home", nav_register: "Find Service", nav_orders: "Report Problem",
                nav_solutions: "My Referrals", nav_notifications: "Notifications", nav_nexa: "NEXA AI — Assistant",
                nav_reports: "Reports", nav_config: "Settings", nav_help: "Help",
                search_placeholder: "E.g.: I need food support for my family...",
                hero_title: "Find the service you need",
                hero_subtitle: "Describe what you're looking for and discover services that can help.",
                hero_desc: "DIRECT interprets your need, searches for compatible services, and presents verified options — without needing to know an institution's name beforehand.",
                hero_cta: "Start Search",
                stat_total: "Services in Directory", stat_resolved: "Active Referrals",
                stat_analysis: "Reports in Analysis", stat_waiting: "Awaiting Response",
                problem_types: "Service Categories",
                problem_select: "Select a category to start your search:",
                cat_health: "Health", cat_health_desc: "Hospitals and health centers",
                cat_psychology: "Psychology", cat_psychology_desc: "Psychological support",
                cat_food: "Food", cat_food_desc: "Food support",
                cat_housing: "Housing", cat_housing_desc: "Shelters and housing support",
                cat_justice: "Justice", cat_justice_desc: "Legal guidance",
                select_btn: "Select", describe_situation: "Report a Problem with Location",
                upload_drag: "Drag images or click to attach",
                upload_types: "(Photos, PDF Documents or Audio — max 10 MB)",
                btn_get_location: "Capture Location", btn_protected_location: "Protected Location",
                btn_send_request: "Send for Analysis",
                nexa_title: "NEXA AI — Need Interpretation",
                nexa_cat: "Identified Category:", nexa_cat_val: "Food Support",
                nexa_urgency: "Urgency:", nexa_urgency_val: "High",
                nexa_benef: "Beneficiaries:", people: "people",
                nexa_loc: "Location:",
                nexa_footer: "NEXA AI recommends and organizes the search; it does not invent institutions or guarantee service.",
                track_title: "Track Your Referral", track_status: "Awaiting Response",
                step_registered: "Request Created", step_validation: "In Validation",
                step_forwarded: "Referral Sent", step_waiting: "Awaiting Response",
                step_accepted: "Accepted", step_followup: "In Follow-up", step_result: "Result Registered",
                proof: "Proof (DataMatrix)", tips_title: "Useful Tips",
                tip1: "Describe the problem in natural language — NEXA AI interprets it.",
                tip2: "Indicate the problem's location, which may differ from yours.",
                tip3: "In immediate danger, contact emergency services directly.",
                register_title: "Find a Service",
                register_desc: "Describe your need in natural language. NEXA AI identifies the category and the system searches for compatible services.",
                label_category: "Category (optional)", label_benef: "No. of Beneficiaries",
                label_province: "Province", label_municipality: "Municipality",
                label_description: "What are you looking for?",
                placeholder_description: "E.g.: I need food support for my family in Malanje...",
                upload_attach: "Attach photos, documents or audio (optional — max 10 MB)",
                btn_submit: "Search Services",
                opt_health: "Health", opt_psychology: "Psychology", opt_food: "Food",
                opt_housing: "Housing", opt_justice: "Justice", opt_protection: "Protection",
                opt_education: "Education", opt_job: "Employment", opt_water: "Water",
                opt_energy: "Energy", opt_social: "Social Assistance",
                opt_accessibility: "Accessibility", opt_child: "Child Protection",
                orders_title: "Report a Problem",
                orders_desc: "Describe a specific occurrence, indicate the location and attach documents. The system identifies the appropriate institutional channel.",
                th_ref: "Reference", th_cat: "Category", th_date: "Date", th_status: "Status", th_actions: "Actions",
                cat_water_label: "Water and Sanitation", cat_child_label: "Child Protection", cat_food_label: "Food",
                status_waiting: "Awaiting Response", status_forwarded: "Referral Sent",
                status_result: "Result Registered", btn_details: "Details",
                solutions_title: "Institutional Directory — Official Channels",
                solutions_desc: "Angolan institutions that can serve as a starting point. Inclusion does not mean automatic partnership with KIMBARA.",
                sol_note: "Communicating with KIMBARA is not the same as officially communicating with the institution. The status of each referral indicates whether receipt has been confirmed.",
                notifications_title: "Notifications",
                notif1: "Referral ND-2026-002841 sent to the selected entity",
                notif_new: "New",
                notif2: "The entity has not yet confirmed receipt. Check the referral page.",
                notif3: "Tip: in immediate danger, contact emergency services.",
                notif_yesterday: "Yesterday",
                nexa_tab_desc: "Chat by text or voice with the DIRECT assistant. Describe your need and receive guidance on categories, services, and official channels.",
                nexa_tab_btn: "Open Chat",
                reports_title: "Reports",
                reports_desc: "Summary of DIRECT's impact. Indicators distinguish verified, pending, and aggregated information.",
                config_title: "Settings", config_dark: "Dark mode", config_notif: "Receive notifications",
                help_title: "Help", help_how: "How DIRECT works:",
                help1: "Describe your need in natural language — NEXA AI interprets the category.",
                help2: "Indicate the location (capture, map, or manual address).",
                help3: "Attach documents only when necessary.",
                help4: "The system searches for compatible services and presents institutional channels.",
                help5: "You can contact directly, request referral, or check the route.",
                help6: "Track the real status of the referral — don't confuse registration with entity confirmation.",
                help_btn: "Talk to NEXA AI",
                footer_privacy: "Privacy and Data Protection", footer_terms: "Terms of Use",
                footer_contact: "Contact Us",
                footer_slogan: "KIMBARA — Useful, updated, and transparent information. Without promising services whose availability has not been confirmed.",
                chat_online: "Online — DIRECT assistant",
                chat_placeholder: "Describe your need or ask a question...",
                chat_voice_toggle: "Voice response (female)",
                av_voice: "Voice", av_video: "Video call", av_search: "Search",
                map_title: "Services Map — Angola", map_my_location: "My location",
                map_center: "Center on Angola", map_google: "Open in Google Maps",
                map_note: "Base map: OpenStreetMap + Leaflet. Routes via Google Maps. The location of people who asked for help is never published."
            },
            fr: {
                app_name: "KIMBARA", app_slogan: "Le bon chemin pour ceux qui en ont besoin",
                profile_complete: "Profil Complet", collapse_sidebar: "Réduire la barre latérale",
                nav_home: "Accueil", nav_register: "Trouver un Service", nav_orders: "Signaler un Problème",
                nav_solutions: "Mes Références", nav_notifications: "Notifications", nav_nexa: "NEXA AI — Assistant",
                nav_reports: "Rapports", nav_config: "Paramètres", nav_help: "Aide",
                search_placeholder: "Ex. : J'ai besoin d'aide alimentaire pour ma famille...",
                hero_title: "Trouvez le service dont vous avez besoin",
                hero_subtitle: "Décrivez ce que vous cherchez et découvrez des services qui peuvent vous aider.",
                hero_desc: "DIRECT interprète votre besoin, recherche des services compatibles et présente des options vérifiées — sans avoir besoin de connaître le nom d'une institution au préalable.",
                hero_cta: "Commencer la Recherche",
                stat_total: "Services dans l'Annuaire", stat_resolved: "Références Actives",
                stat_analysis: "Signalements en Analyse", stat_waiting: "En Attente de Réponse",
                problem_types: "Catégories de Services",
                problem_select: "Sélectionnez une catégorie pour commencer la recherche :",
                cat_health: "Santé", cat_health_desc: "Hôpitaux et centres de santé",
                cat_psychology: "Psychologie", cat_psychology_desc: "Soutien psychologique",
                cat_food: "Alimentation", cat_food_desc: "Aide alimentaire",
                cat_housing: "Logement", cat_housing_desc: "Hébergement et aide au logement",
                cat_justice: "Justice", cat_justice_desc: "Orientation juridique",
                select_btn: "Sélectionner", describe_situation: "Signaler un Problème avec Localisation",
                upload_drag: "Glissez des images ou cliquez pour joindre",
                upload_types: "(Photos, Documents PDF ou Audio — max 10 Mo)",
                btn_get_location: "Capturer la Localisation", btn_protected_location: "Localisation Protégée",
                btn_send_request: "Envoyer pour Analyse",
                nexa_title: "NEXA AI — Interprétation du Besoin",
                nexa_cat: "Catégorie Identifiée :", nexa_cat_val: "Aide Alimentaire",
                nexa_urgency: "Urgence :", nexa_urgency_val: "Haute",
                nexa_benef: "Bénéficiaires :", people: "personnes",
                nexa_loc: "Localisation :",
                nexa_footer: "NEXA AI recommande et organise la recherche ; elle n'invente pas d'institutions ni ne garantit le service.",
                track_title: "Suivez Votre Référence", track_status: "En Attente de Réponse",
                step_registered: "Demande Créée", step_validation: "En Validation",
                step_forwarded: "Référence Envoyée", step_waiting: "En Attente de Réponse",
                step_accepted: "Accepté", step_followup: "En Suivi", step_result: "Résultat Enregistré",
                proof: "Justificatif (DataMatrix)", tips_title: "Conseils Utiles",
                tip1: "Décrivez le problème en langage naturel — NEXA AI l'interprète.",
                tip2: "Indiquez la localisation du problème, qui peut être différente de la vôtre.",
                tip3: "En danger immédiat, contactez directement les services d'urgence.",
                register_title: "Trouver un Service",
                register_desc: "Décrivez votre besoin en langage naturel. NEXA AI identifie la catégorie et le système recherche des services compatibles.",
                label_category: "Catégorie (optionnel)", label_benef: "Nb. de Bénéficiaires",
                label_province: "Province", label_municipality: "Municipalité",
                label_description: "Que cherchez-vous ?",
                placeholder_description: "Ex. : J'ai besoin d'aide alimentaire pour ma famille à Malanje...",
                upload_attach: "Joindre des photos, documents ou audio (optionnel — max 10 Mo)",
                btn_submit: "Rechercher des Services",
                opt_health: "Santé", opt_psychology: "Psychologie", opt_food: "Alimentation",
                opt_housing: "Logement", opt_justice: "Justice", opt_protection: "Protection",
                opt_education: "Éducation", opt_job: "Emploi", opt_water: "Eau",
                opt_energy: "Énergie", opt_social: "Assistance Sociale",
                opt_accessibility: "Accessibilité", opt_child: "Protection de l'Enfance",
                orders_title: "Signaler un Problème",
                orders_desc: "Décrivez un événement concret, indiquez la localisation et joignez des documents. Le système identifie le canal institutionnel approprié.",
                th_ref: "Référence", th_cat: "Catégorie", th_date: "Date", th_status: "Statut", th_actions: "Actions",
                cat_water_label: "Eau et Assainissement", cat_child_label: "Protection de l'Enfance", cat_food_label: "Alimentation",
                status_waiting: "En Attente de Réponse", status_forwarded: "Référence Envoyée",
                status_result: "Résultat Enregistré", btn_details: "Détails",
                solutions_title: "Annuaire Institutionnel — Canaux Officiels",
                solutions_desc: "Institutions angolaises qui peuvent servir de point de départ. L'inclusion ne signifie pas un partenariat automatique avec KIMBARA.",
                sol_note: "Communiquer avec KIMBARA n'est pas la même chose que communiquer officiellement avec l'institution. Le statut de chaque référence indique si la réception a été confirmée.",
                notifications_title: "Notifications",
                notif1: "Référence ND-2026-002841 envoyée à l'entité sélectionnée",
                notif_new: "Nouvelle",
                notif2: "L'entité n'a pas encore confirmé la réception. Consultez la page de la référence.",
                notif3: "Conseil : en danger immédiat, contactez les services d'urgence.",
                notif_yesterday: "Hier",
                nexa_tab_desc: "Discutez par texte ou voix avec l'assistante DIRECT. Décrivez votre besoin et recevez des conseils sur les catégories, services et canaux officiels.",
                nexa_tab_btn: "Ouvrir le Chat",
                reports_title: "Rapports",
                reports_desc: "Résumé de l'impact de DIRECT. Les indicateurs distinguent les informations vérifiées, en attente et agrégées.",
                config_title: "Paramètres", config_dark: "Mode sombre", config_notif: "Recevoir des notifications",
                help_title: "Aide", help_how: "Comment fonctionne DIRECT :",
                help1: "Décrivez votre besoin en langage naturel — NEXA AI interprète la catégorie.",
                help2: "Indiquez la localisation (capture, carte ou adresse manuelle).",
                help3: "Joignez des documents uniquement lorsque c'est nécessaire.",
                help4: "Le système recherche des services compatibles et présente les canaux institutionnels.",
                help5: "Vous pouvez contacter directement, demander une référence ou consulter l'itinéraire.",
                help6: "Suivez le statut réel de la référence — ne confondez pas l'enregistrement avec la confirmation de l'entité.",
                help_btn: "Parler à NEXA AI",
                footer_privacy: "Confidentialité et Protection des Données", footer_terms: "Conditions d'Utilisation",
                footer_contact: "Contactez-nous",
                footer_slogan: "KIMBARA — Information utile, actualisée et transparente. Sans promettre des services dont la disponibilité n'a pas été confirmée.",
                chat_online: "En ligne — assistante DIRECT",
                chat_placeholder: "Décrivez votre besoin ou posez une question...",
                chat_voice_toggle: "Réponse vocale (féminine)",
                av_voice: "Voix", av_video: "Appel vidéo", av_search: "Rechercher",
                map_title: "Carte des Services — Angola", map_my_location: "Ma localisation",
                map_center: "Centrer sur l'Angola", map_google: "Ouvrir dans Google Maps",
                map_note: "Carte de base : OpenStreetMap + Leaflet. Itinéraires via Google Maps. La localisation des personnes ayant demandé de l'aide n'est jamais publiée."
            },
            es: {
                app_name: "KIMBARA", app_slogan: "El camino correcto para quien lo necesita",
                profile_complete: "Perfil Completo", collapse_sidebar: "Contraer Barra Lateral",
                nav_home: "Inicio", nav_register: "Encontrar Servicio", nav_orders: "Reportar Problema",
                nav_solutions: "Mis Derivaciones", nav_notifications: "Notificaciones", nav_nexa: "NEXA AI — Asistente",
                nav_reports: "Informes", nav_config: "Configuración", nav_help: "Ayuda",
                search_placeholder: "Ej.: Necesito apoyo alimentario para mi familia...",
                hero_title: "Encuentra el servicio que necesitas",
                hero_subtitle: "Describe lo que buscas y descubre servicios que pueden ayudar.",
                hero_desc: "DIRECT interpreta tu necesidad, busca servicios compatibles y presenta opciones verificadas — sin necesidad de conocer previamente el nombre de una institución.",
                hero_cta: "Comenzar Búsqueda",
                stat_total: "Servicios en el Directorio", stat_resolved: "Derivaciones Activas",
                stat_analysis: "Reportes en Análisis", stat_waiting: "Esperando Respuesta",
                problem_types: "Categorías de Servicios",
                problem_select: "Selecciona una categoría para iniciar la búsqueda:",
                cat_health: "Salud", cat_health_desc: "Hospitales y centros de salud",
                cat_psychology: "Psicología", cat_psychology_desc: "Apoyo psicológico",
                cat_food: "Alimentación", cat_food_desc: "Apoyo alimentario",
                cat_housing: "Vivienda", cat_housing_desc: "Refugios y apoyo habitacional",
                cat_justice: "Justicia", cat_justice_desc: "Orientación jurídica",
                select_btn: "Seleccionar", describe_situation: "Reportar un Problema con Ubicación",
                upload_drag: "Arrastra imágenes o haz clic para adjuntar",
                upload_types: "(Fotos, Documentos PDF o Audio — máx 10 MB)",
                btn_get_location: "Capturar Ubicación", btn_protected_location: "Ubicación Protegida",
                btn_send_request: "Enviar para Análisis",
                nexa_title: "NEXA AI — Interpretación de la Necesidad",
                nexa_cat: "Categoría Identificada:", nexa_cat_val: "Apoyo Alimentario",
                nexa_urgency: "Urgencia:", nexa_urgency_val: "Alta",
                nexa_benef: "Beneficiarios:", people: "personas",
                nexa_loc: "Ubicación:",
                nexa_footer: "NEXA AI recomienda y organiza la búsqueda; no inventa instituciones ni garantiza atención.",
                track_title: "Sigue tu Derivación", track_status: "Esperando Respuesta",
                step_registered: "Solicitud Creada", step_validation: "En Validación",
                step_forwarded: "Derivación Enviada", step_waiting: "Esperando Respuesta",
                step_accepted: "Aceptado", step_followup: "En Seguimiento", step_result: "Resultado Registrado",
                proof: "Comprobante (DataMatrix)", tips_title: "Consejos Útiles",
                tip1: "Describe el problema en lenguaje natural — NEXA AI lo interpreta.",
                tip2: "Indica la ubicación del problema, que puede ser diferente a la tuya.",
                tip3: "En peligro inmediato, contacta directamente a los servicios de emergencia.",
                register_title: "Encontrar un Servicio",
                register_desc: "Describe tu necesidad en lenguaje natural. NEXA AI identifica la categoría y el sistema busca servicios compatibles.",
                label_category: "Categoría (opcional)", label_benef: "Nº de Beneficiarios",
                label_province: "Provincia", label_municipality: "Municipio",
                label_description: "¿Qué buscas?",
                placeholder_description: "Ej.: Necesito apoyo alimentario para mi familia en Malanje...",
                upload_attach: "Adjuntar fotos, documentos o audio (opcional — máx 10 MB)",
                btn_submit: "Buscar Servicios",
                opt_health: "Salud", opt_psychology: "Psicología", opt_food: "Alimentación",
                opt_housing: "Vivienda", opt_justice: "Justicia", opt_protection: "Protección",
                opt_education: "Educación", opt_job: "Empleo", opt_water: "Agua",
                opt_energy: "Energía", opt_social: "Asistencia Social",
                opt_accessibility: "Accesibilidad", opt_child: "Protección Infantil",
                orders_title: "Reportar un Problema",
                orders_desc: "Describe una ocurrencia concreta, indica la ubicación y adjunta documentos. El sistema identifica el canal institucional adecuado.",
                th_ref: "Referencia", th_cat: "Categoría", th_date: "Fecha", th_status: "Estado", th_actions: "Acciones",
                cat_water_label: "Agua y Saneamiento", cat_child_label: "Protección Infantil", cat_food_label: "Alimentación",
                status_waiting: "Esperando Respuesta", status_forwarded: "Derivación Enviada",
                status_result: "Resultado Registrado", btn_details: "Detalles",
                solutions_title: "Directorio Institucional — Canales Oficiales",
                solutions_desc: "Instituciones de Angola que pueden servir como punto de partida. La inclusión no significa una asociación automática con KIMBARA.",
                sol_note: "Comunicar con KIMBARA no es lo mismo que comunicar oficialmente con la institución. El estado de cada derivación indica si se ha confirmado la recepción.",
                notifications_title: "Notificaciones",
                notif1: "Derivación ND-2026-002841 enviada a la entidad seleccionada",
                notif_new: "Nueva",
                notif2: "La entidad aún no ha confirmado la recepción. Consulta la página de la derivación.",
                notif3: "Consejo: en peligro inmediato, contacta a los servicios de emergencia.",
                notif_yesterday: "Ayer",
                nexa_tab_desc: "Conversa por texto o voz con la asistente de DIRECT. Describe tu necesidad y recibe orientación sobre categorías, servicios y canales oficiales.",
                nexa_tab_btn: "Abrir Chat",
                reports_title: "Informes",
                reports_desc: "Resumen del impacto de DIRECT. Los indicadores distinguen información verificada, pendiente y agregada.",
                config_title: "Configuración", config_dark: "Modo oscuro", config_notif: "Recibir notificaciones",
                help_title: "Ayuda", help_how: "Cómo funciona DIRECT:",
                help1: "Describe tu necesidad en lenguaje natural — NEXA AI interpreta la categoría.",
                help2: "Indica la ubicación (captura, mapa o dirección manual).",
                help3: "Adjunta documentos solo cuando sea necesario.",
                help4: "El sistema busca servicios compatibles y presenta los canales institucionales.",
                help5: "Puedes contactar directamente, solicitar derivación o consultar la ruta.",
                help6: "Sigue el estado real de la derivación — no confundas el registro con la confirmación de la entidad.",
                help_btn: "Hablar con NEXA AI",
                footer_privacy: "Privacidad y Protección de Datos", footer_terms: "Términos de Uso",
                footer_contact: "Contáctanos",
                footer_slogan: "KIMBARA — Información útil, actualizada y transparente. Sin prometer servicios cuya disponibilidad no ha sido confirmada.",
                chat_online: "En línea — asistente de DIRECT",
                chat_placeholder: "Describe tu necesidad o haz una pregunta...",
                chat_voice_toggle: "Respuesta por voz (femenina)",
                av_voice: "Voz", av_video: "Videollamada", av_search: "Buscar",
                map_title: "Mapa de Servicios — Angola", map_my_location: "Mi ubicación",
                map_center: "Centrar en Angola", map_google: "Abrir en Google Maps",
                map_note: "Mapa base: OpenStreetMap + Leaflet. Rutas vía Google Maps. La ubicación de las personas que pidieron ayuda nunca se publica."
            },
            kmb: {
                app_name: "KIMBARA", app_slogan: "Njila ya kitsa kwa ala bakidi",
                profile_complete: "Mukanda Waboswe", collapse_sidebar: "Kukusa Kibulu",
                nav_home: "Kutanga", nav_register: "Kubanga Kisalu", nav_orders: "Kumweka Maka",
                nav_solutions: "Mabanga Yami", nav_notifications: "Maka Makusambila", nav_nexa: "NEXA AI — Musangu",
                nav_reports: "Mikanda", nav_config: "Kulongisa", nav_help: "Kusunga",
                search_placeholder: "Kifwa: Ngala kusunga kudia kwa muxima wami...",
                hero_title: "Banga kisalu kyo wala kusaka",
                hero_subtitle: "Soneka kyo wala kusaka, utange bisalu bya kusunga.",
                hero_desc: "DIRECT usompa kyo wala kusaka, ubanga bisalu bya kufwana, usola njila ya kukeka — kwaxikola kudiziba dijina dia instituisa.",
                hero_cta: "Kutanga Kubanga",
                stat_total: "Bisalu mu Kibulu", stat_resolved: "Mabanga Makusambila",
                stat_analysis: "Maka mu Kusompa", stat_waiting: "Kusambila Ngibabu",
                problem_types: "Misoko ya Bisalu",
                problem_select: "Sola musoko wa kutanga kubanga:",
                cat_health: "Ukulu", cat_health_desc: "Hospital ni kibalu kya ukulu",
                cat_psychology: "Kusunga Muxima", cat_psychology_desc: "Kusunga muxima",
                cat_food: "Kudia", cat_food_desc: "Kusunga kudia",
                cat_housing: "Kukota", cat_housing_desc: "Kukota ni kusunga kukota",
                cat_justice: "Ukitwa", cat_justice_desc: "Kusunga ukitwa",
                select_btn: "Sola", describe_situation: "Kumweka Maka ni Kibanza",
                upload_drag: "Kokota bifwa to kukanda kwa kubandika",
                upload_types: "(Bifwa, Mikanda PDF to Disu — max 10 MB)",
                btn_get_location: "Kwata Kibanza", btn_protected_location: "Kibanza Kya Kukinga",
                btn_send_request: "Tuma kwa Kusompa",
                nexa_title: "NEXA AI — Kusompa Kyo Wala Kusaka",
                nexa_cat: "Musoko wa Kukeka:", nexa_cat_val: "Kusunga Kudia",
                nexa_urgency: "Kusaka:", nexa_urgency_val: "Kulua",
                nexa_benef: "Ala Bakusunga:", people: "antu",
                nexa_loc: "Kibanza:",
                nexa_footer: "NEXA AI ukusunga ni kulongisa kubanga; kaxibanga instituisa to kusunga.",
                track_title: "Kusunga Kibanga Kyaku", track_status: "Kusambila Ngibabu",
                step_registered: "Mukanda Wabanga", step_validation: "Mu Kusompa",
                step_forwarded: "Kibanga Kyatumwa", step_waiting: "Kusambila Ngibabu",
                step_accepted: "Kyatambulwa", step_followup: "Mu Kusunga", step_result: "Kyasonekwa",
                proof: "Mukanda (DataMatrix)", tips_title: "Mabanga Ma Kusunga",
                tip1: "Soneka maka mu njila ya kusuka — NEXA AI ukusompa.",
                tip2: "Soneka kibanza kya maka, kyakwabana ni kyaku.",
                tip3: "Mu kusaka kya kala, kusambila ni bisalu bya kusunga.",
                register_title: "Kubanga Kisalu",
                register_desc: "Soneka kyo wala kusaka mu njila ya kusuka. NEXA AI ukukeka musoko, kibulu kikabanga bisalu bya kufwana.",
                label_category: "Musoko (kala ni)", label_benef: "Kibelu kya Ala",
                label_province: "Provinsia", label_municipality: "Munisipiu",
                label_description: "Kyo wala kusaka?",
                placeholder_description: "Kifwa: Ngala kusunga kudia kwa muxima wami ku Malanje...",
                upload_attach: "Bandika bifwa, mikanda to disu (kala ni — max 10 MB)",
                btn_submit: "Banga Bisalu",
                opt_health: "Ukulu", opt_psychology: "Kusunga Muxima", opt_food: "Kudia",
                opt_housing: "Kukota", opt_justice: "Ukitwa", opt_protection: "Kukinga",
                opt_education: "Kulonga", opt_job: "Kisalu", opt_water: "Meya",
                opt_energy: "Kuyaka", opt_social: "Kusunga Antu",
                opt_accessibility: "Kufwena", opt_child: "Kukinga Bana",
                orders_title: "Kumweka Maka",
                orders_desc: "Soneka maka ma kala, soneka kibanza, bandika mikanda. Kibulu kikakuka njila ya instituisa ya kufwana.",
                th_ref: "Ndombolo", th_cat: "Musoko", th_date: "Kibangu", th_status: "Kikalakala", th_actions: "Bisalu",
                cat_water_label: "Meya ni Kusukisa", cat_child_label: "Kukinga Bana", cat_food_label: "Kudia",
                status_waiting: "Kusambila Ngibabu", status_forwarded: "Kibanga Kyatumwa",
                status_result: "Kyasonekwa", btn_details: "Kumona",
                solutions_title: "Kibulu kya Instituisa — Njila za Kukeka",
                solutions_desc: "Instituisa za Angola kwa kutanga. Kukota kaxikukutambula kwa KIMBARA.",
                sol_note: "Kusambila ni KIMBARA kaxikufwana ni kusambila ni instituisa. Kikalakala kya kibanga kikakusoneka kala kyatambulwa.",
                notifications_title: "Maka Makusambila",
                notif1: "Kibanga ND-2026-002841 kyatumwa kwa instituisa",
                notif_new: "Kipya",
                notif2: "Instituisa kayitambula. Mona mukanda wa kibanga.",
                notif3: "Kusunga: mu kusaka kya kala, sambila ni bisalu bya kusunga.",
                notif_yesterday: "Kibangu kya kala",
                nexa_tab_desc: "Sambila ni NEXA AI mu mukanda to disu. Soneka kyo wala kusaka, tambula njila ya misoko, bisalu ni njila za kukeka.",
                nexa_tab_btn: "Kukuka Chat",
                reports_title: "Mikanda",
                reports_desc: "Mukanda wa bisalu bya DIRECT. Bisondeka bisoneka kala bya kukeka, kya kusambila ni kya kubundisa.",
                config_title: "Kulongisa", config_dark: "Mudidi wa kufina", config_notif: "Tambula maka",
                help_title: "Kusunga", help_how: "Kikalakala kya DIRECT:",
                help1: "Soneka kyo wala kusaka mu njila ya kusuka — NEXA AI ukukeka musoko.",
                help2: "Soneka kibanza (kwata, mapa to ndombo).",
                help3: "Bandika mikanda kyakwabana ni kusaka.",
                help4: "Kibulu kikabanga bisalu bya kufwana, kikakuka njila za instituisa.",
                help5: "Ukukwata, kusaka kibanga to kumona njila.",
                help6: "Kusunga kikalakala kya kibanga — kaxikufwana ni kusoneka ni kutambula kwa instituisa.",
                help_btn: "Sambila ni NEXA AI",
                footer_privacy: "Kukinga ni Kusunga Mikanda", footer_terms: "Mikanda ya Kusambila",
                footer_contact: "Sambila ni Yetu",
                footer_slogan: "KIMBARA — Mikanda ya kusunga, kipya ni ya kukeka. Kwa kusunga bisalu bya katambulwa.",
                chat_online: "Mu neti — musangu wa DIRECT",
                chat_placeholder: "Soneka kyo wala kusaka to banga kibazo...",
                chat_voice_toggle: "Disu da kusambila (mukento)",
                av_voice: "Disu", av_video: "Kumona", av_search: "Kubanga",
                map_title: "Mapa wa Bisalu — Angola", map_my_location: "Kibanza Kyami",
                map_center: "Kukeka ku Angola", map_google: "Kukuka mu Google Maps",
                map_note: "Mapa: OpenStreetMap + Leaflet. Njila mu Google Maps. Kibanza kya antu kaxikukuka."
            },
            umb: {
                app_name: "KIMBARA", app_slogan: "Ondonga yatunga kwa vakuavangili",
                profile_complete: "Omukanda Wapofeka", collapse_sidebar: "Okupatulula Okutunda",
                nav_home: "Okutanga", nav_register: "Okupanga Ovilinga", nav_orders: "Okulandeka Omaka",
                nav_solutions: "Omilandu Yange", nav_notifications: "Omaka Okutambula", nav_nexa: "NEXA AI — Omukwasi",
                nav_reports: "Omikanda", nav_config: "Okulongisa", nav_help: "Okuvanda",
                search_placeholder: "Ocisimbi: Ndinga okulia kwa ekambi lyange...",
                hero_title: "Panga ovilinga ovi usaka",
                hero_subtitle: "Soneka ovi usaka, tala ovilinga ovi vitokola okuvanda.",
                hero_desc: "DIRECT ukutokola ovi usaka, ukupanga ovilinga via okufwana, ukulandeka ondonga yatunga — ka usaka okumanya ovina via instituisa.",
                hero_cta: "Okutanga Okupanga",
                stat_total: "Ovilinga mu Omukanda", stat_resolved: "Omilandu Okutambula",
                stat_analysis: "Omaka mu Okutokola", stat_waiting: "Okutambula Ehumbo",
                problem_types: "Ovisoko via Ovilinga",
                problem_select: "Sola ocisoko okutanga okupanga:",
                cat_health: "Ohamba", cat_health_desc: "Ospital ni ovitanda via ohamba",
                cat_psychology: "Okuvanda Ekambi", cat_psychology_desc: "Okuvanda ekambi",
                cat_food: "Okulia", cat_food_desc: "Okuvanda okulia",
                cat_housing: "Okukala", cat_housing_desc: "Okukala ni okuvanda okukala",
                cat_justice: "Ombili", cat_justice_desc: "Okuvanda ombili",
                select_btn: "Sola", describe_situation: "Okulandeka Omaka ni Okukala",
                upload_drag: "Koka ovifwa to kanda okubandika",
                upload_types: "(Ovifwa, Omikanda PDF to Olusu — max 10 MB)",
                btn_get_location: "Kwata Okukala", btn_protected_location: "Okukala Kwokukinga",
                btn_send_request: "Tuma kwa Okutokola",
                nexa_title: "NEXA AI — Okutokola Ovi Usaka",
                nexa_cat: "Ocisoko Okutokola:", nexa_cat_val: "Okuvanda Okulia",
                nexa_urgency: "Okusaka:", nexa_urgency_val: "Okulua",
                nexa_benef: "Ovanu Okutambula:", people: "ovanu",
                nexa_loc: "Okukala:",
                nexa_footer: "NEXA AI ukulandeka ni okulongisa okupanga; ka ipangi instituisa to okuvanda.",
                track_title: "Okutambula Omulandu Wove", track_status: "Okutambula Ehumbo",
                step_registered: "Omukanda Wapanga", step_validation: "Mu Okutokola",
                step_forwarded: "Omulandu Watumwa", step_waiting: "Okutambula Ehumbo",
                step_accepted: "Watambulwa", step_followup: "Mu Okuvanda", step_result: "Wasonekwa",
                proof: "Omukanda (DataMatrix)", tips_title: "Omaka Okutambula",
                tip1: "Soneka omaka mu onjila yatunga — NEXA AI ukutokola.",
                tip2: "Soneka okukala kwomaka, okukala kwovitokota ni ove.",
                tip3: "Mu okusaka okulua, sambila ni ovilinga via okusunga.",
                register_title: "Okupanga Ovilinga",
                register_desc: "Soneka ovi usaka mu onjila yatunga. NEXA AI ukutokola ocisoko, omukanda ukupanga ovilinga via okufwana.",
                label_category: "Ocisoko (ka ni)", label_benef: "Ovanu Okutambula",
                label_province: "Provinsia", label_municipality: "Munisipiu",
                label_description: "Ovi usaka?",
                placeholder_description: "Ocisimbi: Ndinga okulia kwa ekambi lyange ku Malanje...",
                upload_attach: "Bandika ovifwa, omikanda to olusu (ka ni — max 10 MB)",
                btn_submit: "Panga Ovilinga",
                opt_health: "Ohamba", opt_psychology: "Okuvanda Ekambi", opt_food: "Okulia",
                opt_housing: "Okukala", opt_justice: "Ombili", opt_protection: "Okukinga",
                opt_education: "Okulonga", opt_job: "Ovilinga", opt_water: "Ovava",
                opt_energy: "Okutoka", opt_social: "Okuvanda Ovanu",
                opt_accessibility: "Okufwena", opt_child: "Okukinga Ovana",
                orders_title: "Okulandeka Omaka",
                orders_desc: "Soneka omaka matunga, soneka okukala, bandika omikanda. Omukanda ukutokola onjila ya instituisa yatunga.",
                th_ref: "Ondombo", th_cat: "Ocisoko", th_date: "Esuku", th_status: "Ovikalakala", th_actions: "Ovilinga",
                cat_water_label: "Ovava ni Okusukisa", cat_child_label: "Okukinga Ovana", cat_food_label: "Okulia",
                status_waiting: "Okutambula Ehumbo", status_forwarded: "Omulandu Watumwa",
                status_result: "Wasonekwa", btn_details: "Okutala",
                solutions_title: "Omukanda wa Instituisa — Onjila Okutunga",
                solutions_desc: "Instituisa za Angola kwa okutanga. Okukota ka kwokutambula kwa KIMBARA.",
                sol_note: "Okusambila ni KIMBARA ka kwokufwana ni okusambila ni instituisa. Ovikalakala via omulandu vikulandeka kala watambulwa.",
                notifications_title: "Omaka Okutambula",
                notif1: "Omulandu ND-2026-002841 watumwa kwa instituisa",
                notif_new: "Ovipya",
                notif2: "Instituisa kayitambula. Tala omukanda wa omulandu.",
                notif3: "Okutambula: mu okusaka okulua, sambila ni ovilinga via okusunga.",
                notif_yesterday: "Esuku lyapita",
                nexa_tab_desc: "Sambila ni NEXA AI mu omukanda to olusu. Soneka ovi usaka, tambula onjila ya ovisoko, ovilinga ni onjila okutunga.",
                nexa_tab_btn: "Okutunga Chat",
                reports_title: "Omikanda",
                reports_desc: "Omukanda wa ovilinga via DIRECT. Ovisoneka vikulandeka kala via okukeka, via okutambula ni via okubundisa.",
                config_title: "Okulongisa", config_dark: "Omudidi wa okufina", config_notif: "Tambula omaka",
                help_title: "Okuvanda", help_how: "Ovikalakala via DIRECT:",
                help1: "Soneka ovi usaka mu onjila yatunga — NEXA AI ukutokola ocisoko.",
                help2: "Soneka okukala (kwata, mapa to ondombo).",
                help3: "Bandika omikanda kwa okusaka kwovitokota.",
                help4: "Omukanda ukupanga ovilinga via okufwana, ukutunga onjila za instituisa.",
                help5: "Ukukwata, okusaka omulandu to okutala onjila.",
                help6: "Okutambula ovikalakala via omulandu — ka usaka okufwana ni okusoneka ni okutambula kwa instituisa.",
                help_btn: "Sambila ni NEXA AI",
                footer_privacy: "Okukinga ni Okutambula Omikanda", footer_terms: "Omikanda ya Okusambila",
                footer_contact: "Sambila ni Yetu",
                footer_slogan: "KIMBARA — Omikanda ya okutambula, ovipya ni ya okukeka. Kwa okuvanda ovilinga via katambulwa.",
                chat_online: "Mu neti — omukwasi wa DIRECT",
                chat_placeholder: "Soneka ovi usaka to panga ekibazo...",
                chat_voice_toggle: "Olosu lwa okusambila (omukento)",
                av_voice: "Olosu", av_video: "Okutala", av_search: "Okupanga",
                map_title: "Mapa wa Ovilinga — Angola", map_my_location: "Okukala Kwange",
                map_center: "Okukeka ku Angola", map_google: "Okutunga mu Google Maps",
                map_note: "Mapa: OpenStreetMap + Leaflet. Onjila mu Google Maps. Okukala kwa ovanu kakukutunga."
            },
            tch: {
                app_name: "KIMBARA", app_slogan: "Njila ya ukona kwa vandu vakatwama",
                profile_complete: "Mukanda Waboswe", collapse_sidebar: "Kukusa Kibulu",
                nav_home: "Kutanga", nav_register: "Kubanga Kisalu", nav_orders: "Kumweka Maka",
                nav_solutions: "Mabanga Yami", nav_notifications: "Maka Makusambila", nav_nexa: "NEXA AI — Musangu",
                nav_reports: "Mikanda", nav_config: "Kulongisa", nav_help: "Kusunga",
                search_placeholder: "Kifwa: Ngala kusunga kudia kwa muxima wami...",
                hero_title: "Banga kisalu kyo wala kusaka",
                hero_subtitle: "Soneka kyo wala kusaka, utange bisalu bya kusunga.",
                hero_desc: "DIRECT usompa kyo wala kusaka, ubanga bisalu bya kufwana, usola njila ya kukeka — kwaxikola kudiziba dijina dia instituisa.",
                hero_cta: "Kutanga Kubanga",
                stat_total: "Bisalu mu Kibulu", stat_resolved: "Mabanga Makusambila",
                stat_analysis: "Maka mu Kusompa", stat_waiting: "Kusambila Ngibabu",
                problem_types: "Misoko ya Bisalu",
                problem_select: "Sola musoko wa kutanga kubanga:",
                cat_health: "Ukulu", cat_health_desc: "Hospital ni kibalu kya ukulu",
                cat_psychology: "Kusunga Muxima", cat_psychology_desc: "Kusunga muxima",
                cat_food: "Kudia", cat_food_desc: "Kusunga kudia",
                cat_housing: "Kukota", cat_housing_desc: "Kukota ni kusunga kukota",
                cat_justice: "Ukitwa", cat_justice_desc: "Kusunga ukitwa",
                select_btn: "Sola", describe_situation: "Kumweka Maka ni Kibanza",
                upload_drag: "Kokota bifwa to kukanda kwa kubandika",
                upload_types: "(Bifwa, Mikanda PDF to Disu — max 10 MB)",
                btn_get_location: "Kwata Kibanza", btn_protected_location: "Kibanza Kya Kukinga",
                btn_send_request: "Tuma kwa Kusompa",
                nexa_title: "NEXA AI — Kusompa Kyo Wala Kusaka",
                nexa_cat: "Musoko wa Kukeka:", nexa_cat_val: "Kusunga Kudia",
                nexa_urgency: "Kusaka:", nexa_urgency_val: "Kulua",
                nexa_benef: "Ala Bakusunga:", people: "antu",
                nexa_loc: "Kibanza:",
                nexa_footer: "NEXA AI ukusunga ni kulongisa kubanga; kaxibanga instituisa to kusunga.",
                track_title: "Kusunga Kibanga Kyaku", track_status: "Kusambila Ngibabu",
                step_registered: "Mukanda Wabanga", step_validation: "Mu Kusompa",
                step_forwarded: "Kibanga Kyatumwa", step_waiting: "Kusambila Ngibabu",
                step_accepted: "Kyatambulwa", step_followup: "Mu Kusunga", step_result: "Kyasonekwa",
                proof: "Mukanda (DataMatrix)", tips_title: "Mabanga Ma Kusunga",
                tip1: "Soneka maka mu njila ya kusuka — NEXA AI ukusompa.",
                tip2: "Soneka kibanza kya maka, kyakwabana ni kyaku.",
                tip3: "Mu kusaka kya kala, kusambila ni bisalu bya kusunga.",
                register_title: "Kubanga Kisalu",
                register_desc: "Soneka kyo wala kusaka mu njila ya kusuka. NEXA AI ukukeka musoko, kibulu kikabanga bisalu bya kufwana.",
                label_category: "Musoko (kala ni)", label_benef: "Kibelu kya Ala",
                label_province: "Provinsia", label_municipality: "Munisipiu",
                label_description: "Kyo wala kusaka?",
                placeholder_description: "Kifwa: Ngala kusunga kudia kwa muxima wami ku Malanje...",
                upload_attach: "Bandika bifwa, mikanda to disu (kala ni — max 10 MB)",
                btn_submit: "Banga Bisalu",
                opt_health: "Ukulu", opt_psychology: "Kusunga Muxima", opt_food: "Kudia",
                opt_housing: "Kukota", opt_justice: "Ukitwa", opt_protection: "Kukinga",
                opt_education: "Kulonga", opt_job: "Kisalu", opt_water: "Meya",
                opt_energy: "Kuyaka", opt_social: "Kusunga Antu",
                opt_accessibility: "Kufwena", opt_child: "Kukinga Bana",
                orders_title: "Kumweka Maka",
                orders_desc: "Soneka maka ma kala, soneka kibanza, bandika mikanda. Kibulu kikakuka njila ya instituisa ya kufwana.",
                th_ref: "Ndombolo", th_cat: "Musoko", th_date: "Kibangu", th_status: "Kikalakala", th_actions: "Bisalu",
                cat_water_label: "Meya ni Kusukisa", cat_child_label: "Kukinga Bana", cat_food_label: "Kudia",
                status_waiting: "Kusambila Ngibabu", status_forwarded: "Kibanga Kyatumwa",
                status_result: "Kyasonekwa", btn_details: "Kumona",
                solutions_title: "Kibulu kya Instituisa — Njila za Kukeka",
                solutions_desc: "Instituisa za Angola kwa kutanga. Kukota kaxikukutambula kwa KIMBARA.",
                sol_note: "Kusambila ni KIMBARA kaxikufwana ni kusambila ni instituisa. Kikalakala kya kibanga kikakusoneka kala kyatambulwa.",
                notifications_title: "Maka Makusambila",
                notif1: "Kibanga ND-2026-002841 kyatumwa kwa instituisa",
                notif_new: "Kipya",
                notif2: "Instituisa kayitambula. Mona mukanda wa kibanga.",
                notif3: "Kusunga: mu kusaka kya kala, sambila ni bisalu bya kusunga.",
                notif_yesterday: "Kibangu kya kala",
                nexa_tab_desc: "Sambila ni NEXA AI mu mukanda to disu. Soneka kyo wala kusaka, tambula njila ya misoko, bisalu ni njila za kukeka.",
                nexa_tab_btn: "Kukuka Chat",
                reports_title: "Mikanda",
                reports_desc: "Mukanda wa bisalu bya DIRECT. Bisondeka bisoneka kala bya kukeka, kya kusambila ni kya kubundisa.",
                config_title: "Kulongisa", config_dark: "Mudidi wa kufina", config_notif: "Tambula maka",
                help_title: "Kusunga", help_how: "Kikalakala kya DIRECT:",
                help1: "Soneka kyo wala kusaka mu njila ya kusuka — NEXA AI ukukeka musoko.",
                help2: "Soneka kibanza (kwata, mapa to ndombo).",
                help3: "Bandika mikanda kyakwabana ni kusaka.",
                help4: "Kibulu kikabanga bisalu bya kufwana, kikakuka njila za instituisa.",
                help5: "Ukukwata, kusaka kibanga to kumona njila.",
                help6: "Kusunga kikalakala kya kibanga — kaxikufwana ni kusoneka ni kutambula kwa instituisa.",
                help_btn: "Sambila ni NEXA AI",
                footer_privacy: "Kukinga ni Kusunga Mikanda", footer_terms: "Mikanda ya Kusambila",
                footer_contact: "Sambila ni Yetu",
                footer_slogan: "KIMBARA — Mikanda ya kusunga, kipya ni ya kukeka. Kwa kusunga bisalu bya katambulwa.",
                chat_online: "Mu neti — musangu wa DIRECT",
                chat_placeholder: "Soneka kyo wala kusaka to banga kibazo...",
                chat_voice_toggle: "Disu da kusambila (mukento)",
                av_voice: "Disu", av_video: "Kumona", av_search: "Kubanga",
                map_title: "Mapa wa Bisalu — Angola", map_my_location: "Kibanza Kyami",
                map_center: "Kukeka ku Angola", map_google: "Kukuka mu Google Maps",
                map_note: "Mapa: OpenStreetMap + Leaflet. Njila mu Google Maps. Kibanza kya antu kaxikukuka."
            }
        };

        let currentLang = localStorage.getItem('lang') || 'pt';

        function applyLanguage(lang) {
            currentLang = lang;
            localStorage.setItem('lang', lang);
            const dict = translations[lang] || translations.pt;
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key] !== undefined) {
                    const icons = el.querySelectorAll('i');
                    if (icons.length > 0 && el.children.length > 0) {
                        let textSet = false;
                        el.childNodes.forEach(node => {
                            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '') {
                                if (!textSet) { node.textContent = ' ' + dict[key] + ' '; textSet = true; }
                                else { node.textContent = ''; }
                            }
                        });
                    } else {
                        el.textContent = dict[key];
                    }
                }
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (dict[key]) el.setAttribute('placeholder', dict[key]);
            });
            const labels = { pt: 'PT', en: 'EN', fr: 'FR', es: 'ES', kmb: 'KMB', umb: 'UMB', tch: 'TCH' };
            document.getElementById('currentLangLabel').textContent = labels[lang] || 'PT';
            document.querySelectorAll('.lang-item').forEach(it => {
                it.classList.toggle('active', it.dataset.lang === lang);
            });
            document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt' : (lang === 'kmb' || lang === 'umb' || lang === 'tch' ? 'pt-AO' : lang));
        }

        // Language dropdown
        const langBtn = document.getElementById('langBtn');
        const langMenu = document.getElementById('langMenu');
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langMenu.classList.toggle('show');
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.lang-dropdown')) langMenu.classList.remove('show');
        });
        document.querySelectorAll('.lang-item').forEach(item => {
            item.addEventListener('click', () => {
                applyLanguage(item.dataset.lang);
                langMenu.classList.remove('show');
            });
        });

        applyLanguage(currentLang);

        // =====================================================================
        // TEMA
        // =====================================================================
        const themeToggleBtn = document.getElementById('themeToggle');
        const htmlElement = document.documentElement;
        const darkModeSwitch = document.getElementById('darkModeSwitch');
        const currentTheme = localStorage.getItem('theme') || 'light';
        htmlElement.setAttribute('data-theme', currentTheme);
        if (darkModeSwitch) darkModeSwitch.checked = currentTheme === 'dark';

        function setTheme(theme) {
            htmlElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            if (darkModeSwitch) darkModeSwitch.checked = theme === 'dark';
        }
        themeToggleBtn.addEventListener('click', () => {
            setTheme(htmlElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
        });
        if (darkModeSwitch) darkModeSwitch.addEventListener('change', () => setTheme(darkModeSwitch.checked ? 'dark' : 'light'));

        // =====================================================================
        // TABS + SIDEBAR
        // =====================================================================
        const sidebarEl = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebarOverlay');
        const hamburgerBtn = document.getElementById('hamburgerBtn');

        function openMobileSidebar() {
            sidebarEl.classList.add('mobile-open');
            sidebarOverlay.classList.add('visible');
            document.body.style.overflow = 'hidden';
        }
        function closeMobileSidebar() {
            sidebarEl.classList.remove('mobile-open');
            sidebarOverlay.classList.remove('visible');
            document.body.style.overflow = '';
        }

        if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMobileSidebar);
        if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileSidebar);

        function activateTab(tabName) {
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            const target = document.getElementById('tab-' + tabName);
            if (target) target.classList.add('active');
            document.querySelectorAll('.sidebar .nav-link').forEach(link => {
                link.classList.toggle('active', link.dataset.tab === tabName);
            });
            if (tabName === 'nexa') { openChat(); }
            if (tabName === 'inicio' && window._leafletMap) {
                setTimeout(() => window._leafletMap.invalidateSize(), 200);
            }
            if (tabName === 'relatorios') {
                setTimeout(initRadarChart, 300);
            }
            if (window.innerWidth <= 991) closeMobileSidebar();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        document.querySelectorAll('.sidebar .nav-link').forEach(link => {
            link.addEventListener('click', (e) => { e.preventDefault(); activateTab(link.dataset.tab); });
        });

        // Sidebar collapse
        const mainContent = document.getElementById('mainContent');
        const collapseBtn = document.getElementById('collapseSidebarBtn');
        let sidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';

        function setSidebarCollapsed(collapsed) {
            sidebarCollapsed = collapsed;
            if (window.innerWidth <= 991) return;
            if (collapsed) {
                sidebarEl.classList.add('collapsed');
                mainContent.classList.add('expanded');
            } else {
                sidebarEl.classList.remove('collapsed');
                mainContent.classList.remove('expanded');
            }
            localStorage.setItem('sidebarCollapsed', collapsed);
        }

        if (sidebarCollapsed && window.innerWidth > 991) setSidebarCollapsed(true);
        collapseBtn.addEventListener('click', () => setSidebarCollapsed(!sidebarCollapsed));

        window.addEventListener('resize', () => {
            if (window.innerWidth > 991) {
                closeMobileSidebar();
                document.body.style.overflow = '';
            }
        });

        // =====================================================================
        // PROVÍNCIAS E MUNICÍPIOS DINÂMICOS
        // =====================================================================
        function populateProvinces() {
            const selects = [document.getElementById('provinceSelect'), document.getElementById('mapProvinceFilter'), document.getElementById('reportProvince')];
            selects.forEach(sel => {
                if (!sel) return;
                const current = sel.value;
                sel.innerHTML = '<option value="">— Selecionar Província —</option>';
                Object.keys(angolaProvinces).sort().forEach(p => {
                    const opt = document.createElement('option');
                    opt.value = p;
                    opt.textContent = p;
                    sel.appendChild(opt);
                });
                if (current) sel.value = current;
            });
        }

        function populateMunicipalities(provinceSelectId, municipalitySelectId) {
            const provSel = document.getElementById(provinceSelectId);
            const munSel = document.getElementById(municipalitySelectId);
            if (!provSel || !munSel) return;

            const province = provSel.value;
            munSel.innerHTML = '';
            if (!province) {
                munSel.disabled = true;
                munSel.innerHTML = '<option value="">— Selecione primeiro a província —</option>';
                return;
            }
            munSel.disabled = false;
            munSel.innerHTML = '<option value="">— Todos os municípios —</option><option value="unknown">Não sei o município</option>';
            (angolaProvinces[province] || []).forEach(m => {
                const opt = document.createElement('option');
                opt.value = m;
                opt.textContent = m;
                munSel.appendChild(opt);
            });
        }

        document.getElementById('provinceSelect').addEventListener('change', () => {
            populateMunicipalities('provinceSelect', 'municipalitySelect');
        });
        document.getElementById('reportProvince').addEventListener('change', () => {
            populateMunicipalities('reportProvince', 'reportMunicipality');
        });
        document.getElementById('unknownMunicipality').addEventListener('change', function() {
            const mun = document.getElementById('municipalitySelect');
            if (this.checked) {
                mun.value = 'unknown';
                mun.disabled = true;
            } else {
                mun.disabled = false;
                populateMunicipalities('provinceSelect', 'municipalitySelect');
            }
        });

        populateProvinces();

        // =====================================================================
        // AVATAR DO UTILIZADOR
        // =====================================================================
        const defaultUserAvatar = "../../images/assets/gif/puppet.gif";
        const nexaAvatar = "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop";
        const avatarOptions = [
            defaultUserAvatar,
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200&h=200&fit=crop"
        ];

        let selectedAvatar = localStorage.getItem('userAvatar') || defaultUserAvatar;

        function updateAvatars(src) {
            document.querySelectorAll('#sidebarUserAvatar, #topAvatar, #modalAvatarPreview').forEach(img => {
                if (img) img.src = src;
            });
        }

        function renderAvatarGallery() {
            const gallery = document.getElementById('avatarGallery');
            gallery.innerHTML = '';
            avatarOptions.forEach((src, i) => {
                const img = document.createElement('img');
                img.src = src;
                img.className = 'avatar-option' + (src === selectedAvatar ? ' selected' : '');
                img.alt = 'Avatar ' + (i + 1);
                img.addEventListener('click', () => {
                    document.querySelectorAll('.avatar-option').forEach(o => o.classList.remove('selected'));
                    img.classList.add('selected');
                    selectedAvatar = src;
                    document.getElementById('modalAvatarPreview').src = src;
                });
                gallery.appendChild(img);
            });
        }

        function openAvatarModal() {
            const modal = new bootstrap.Modal(document.getElementById('avatarModal'));
            renderAvatarGallery();
            document.getElementById('modalAvatarPreview').src = selectedAvatar;
            modal.show();
        }

        document.getElementById('changeAvatarBtn')?.addEventListener('click', openAvatarModal);
        document.getElementById('topAvatar')?.addEventListener('click', openAvatarModal);
        document.getElementById('modalAvatarPreview')?.addEventListener('click', openAvatarModal);

        document.getElementById('saveAvatarBtn')?.addEventListener('click', () => {
            const customInput = document.getElementById('customAvatarUpload');
            if (customInput.files && customInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    selectedAvatar = e.target.result;
                    updateAvatars(selectedAvatar);
                    localStorage.setItem('userAvatar', selectedAvatar);
                    bootstrap.Modal.getInstance(document.getElementById('avatarModal'))?.hide();
                };
                reader.readAsDataURL(customInput.files[0]);
            } else {
                updateAvatars(selectedAvatar);
                localStorage.setItem('userAvatar', selectedAvatar);
                bootstrap.Modal.getInstance(document.getElementById('avatarModal'))?.hide();
            }
        });

        updateAvatars(selectedAvatar);

        // =====================================================================
        // CHAT NEXA
        // =====================================================================
        let chatModalInstance = null;

        function openChat() {
            if (!chatModalInstance) {
                chatModalInstance = new bootstrap.Modal(document.getElementById('chatModal'));
            }
            chatModalInstance.show();
        }

        function addMessage(text, sender = 'bot', isAudio = false) {
            const chatBody = document.getElementById('chatBody');
            const msgDiv = document.createElement('div');
            msgDiv.className = 'msg ' + sender;
            if (sender === 'bot') {
                const avatar = document.createElement('img');
                avatar.src = nexaAvatar;
                avatar.className = 'mini-avatar';
                avatar.alt = 'NEXA';
                msgDiv.appendChild(avatar);
            }
            if (isAudio) {
                const audioDiv = document.createElement('div');
                audioDiv.className = 'audio-msg';
                audioDiv.innerHTML = '<button class="play-btn"><i class="fa-solid fa-play"></i></button><div class="waveform"><div class="bar" style="height:8px;"></div><div class="bar" style="height:14px;"></div><div class="bar" style="height:20px;"></div><div class="bar" style="height:10px;"></div><div class="bar" style="height:16px;"></div><div class="bar" style="height:12px;"></div><div class="bar" style="height:18px;"></div><div class="bar" style="height:9px;"></div></div><span class="duration">0:04</span>';
                msgDiv.appendChild(audioDiv);
            } else {
                const bubble = document.createElement('div');
                bubble.className = 'bubble';
                bubble.textContent = text;
                msgDiv.appendChild(bubble);
            }
            chatBody.appendChild(msgDiv);
            chatBody.scrollTop = chatBody.scrollHeight;
        }

        function getBotResponse(input) {
            const lower = input.toLowerCase();
            if (lower.includes('comida') || lower.includes('aliment') || lower.includes('fome') || lower.includes('food') || lower.includes('kudia')) {
                return 'Entendi que precisa de apoio alimentar. Posso ajudar a encontrar instituições como a Cruz Vermelha, MASFAMU ou associações locais na sua província. Qual é a sua localização?';
            }
            if (lower.includes('saúde') || lower.includes('hospital') || lower.includes('doente') || lower.includes('health') || lower.includes('ukulu')) {
                return 'Para questões de saúde, posso encaminhar para o MINSA ou unidades de saúde locais. Em emergência, ligue 112. Qual é a sua localização?';
            }
            if (lower.includes('psicolog') || lower.includes('mental') || lower.includes('ansiedade') || lower.includes('depress')) {
                return 'O apoio psicológico é muito importante. Posso indicar serviços de saúde mental gratuitos na sua região. Em crise, ligue para a linha de apoio psicológico. Onde se encontra?';
            }
            if (lower.includes('casa') || lower.includes('moradia') || lower.includes('abrigo') || lower.includes('habita') || lower.includes('housing')) {
                return 'Para apoio habitacional, a Cruz Vermelha e MASFAMU têm programas. Também posso verificar abrigos na sua província. Qual é a sua situação atual?';
            }
            if (lower.includes('criança') || lower.includes('crianc') || lower.includes('menor') || lower.includes('child')) {
                return 'Proteção infantil é prioritária. O INAC e a linha 15015 estão disponíveis. Em situação de risco imediato, ligue 112. Pode descrever a situação?';
            }
            if (lower.includes('água') || lower.includes('water') || lower.includes('meya')) {
                return 'Para problemas de água e saneamento, posso ajudar a comunicar às autoridades locais. Indique a província e o município para um melhor encaminhamento.';
            }
            if (lower.includes('justiça') || lower.includes('jurídic') || lower.includes('advogado') || lower.includes('justice')) {
                return 'Para orientação jurídica gratuita, posso indicar a Ordem dos Advogados de Angola ou serviços de proteção jurídica. Qual é a natureza do seu problema?';
            }
            if (lower.includes('emprego') || lower.includes('trabalho') || lower.includes('job')) {
                return 'Posso ajudar a encontrar programas de formação profissional e agências de emprego na sua província. Qual é a sua área de interesse?';
            }
            if (lower.includes('olá') || lower.includes('ola') || lower.includes('bom dia') || lower.includes('boa tarde') || lower.includes('boa noite') || lower.includes('hello') || lower.includes('hi')) {
                return 'Olá! Sou a NEXA, assistente do DIRECT. Como posso ajudá-lo hoje? Descreva a sua necessidade em linguagem natural.';
            }
            if (lower.includes('obrigad') || lower.includes('obrigado') || lower.includes('thanks') || lower.includes('thank')) {
                return 'De nada! Estou aqui para ajudar. Se precisar de mais alguma coisa, é só perguntar.';
            }
            if (lower.includes('malanje') || lower.includes('luanda') || lower.includes('huambo') || lower.includes('benguela') || lower.includes('huíla')) {
                return 'Já registei a sua localização. Vou procurar serviços compatíveis nessa província. Pode especificar melhor o tipo de apoio que precisa?';
            }
            if (lower.includes('redes') || lower.includes('instituiç') || lower.includes('ong') || lower.includes('organizaç')) {
                return 'O DIRECT tem um diretório com instituições verificadas. Posso pesquisar por categoria e província. O que procura especificamente?';
            }
            return 'Compreendo. Para melhor o ajudar, pode especificar: qual é a categoria da sua necessidade (alimentação, saúde, habitação, etc.) e qual é a sua província? Assim consigo procurar os serviços mais adequados.';
        }

        const chatBodyEl = document.getElementById('chatBody');
        const chatInputEl = document.getElementById('chatInput');
        const sendBtn = document.getElementById('sendBtn');

        if (chatBodyEl && chatBodyEl.children.length === 0) {
            addMessage('Olá! Sou a NEXA, assistente do DIRECT. Descreva a sua necessidade em linguagem natural — por exemplo: "Preciso de apoio alimentar para a minha família em Malanje".');
        }

        function sendChatMessage() {
            const text = chatInputEl.value.trim();
            if (!text) return;
            addMessage(text, 'user');
            chatInputEl.value = '';
            const typingDiv = document.createElement('div');
            typingDiv.className = 'msg bot';
            typingDiv.innerHTML = '<img src="' + nexaAvatar + '" class="mini-avatar" alt="NEXA"><div class="bubble"><em>A escrever...</em></div>';
            chatBodyEl.appendChild(typingDiv);
            chatBodyEl.scrollTop = chatBodyEl.scrollHeight;
            setTimeout(() => {
                typingDiv.remove();
                const response = getBotResponse(text);
                addMessage(response, 'bot');
                if (document.getElementById('voiceOutputToggle')?.checked) {
                    speakText(response);
                }
            }, 800);
        }

        sendBtn?.addEventListener('click', sendChatMessage);
        chatInputEl?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendChatMessage();
        });

        // =====================================================================
        // VOZ (TEXT-TO-SPEECH)
        // =====================================================================
        let synth = window.speechSynthesis;
        let preferredVoice = null;

        function loadVoices() {
            const voices = synth.getVoices();
            const femaleVoice = voices.find(v => v.lang.startsWith('pt') && (v.name.includes('Female') || v.name.includes('Maria') || v.name.includes('Zira') || v.name.includes('Inês') || v.name.includes('Joana')));
            preferredVoice = femaleVoice || voices.find(v => v.lang.startsWith('pt')) || voices[0];
        }
        if (synth) {
            loadVoices();
            synth.onvoiceschanged = loadVoices;
        }

        function speakText(text) {
            if (!synth) return;
            synth.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            if (preferredVoice) utterance.voice = preferredVoice;
            const rate = parseFloat(document.getElementById('voiceRate')?.value || 1.0);
            const volume = parseFloat(document.getElementById('voiceVolume')?.value || 1);
            utterance.rate = rate;
            utterance.volume = volume;
            utterance.lang = 'pt-AO';
            synth.speak(utterance);
        }

        document.getElementById('stopVoiceBtn')?.addEventListener('click', () => synth.cancel());
        document.getElementById('stopVoiceChatBtn')?.addEventListener('click', () => synth.cancel());

        // Voice input (Speech Recognition)
        let recognition = null;
        const micBtn = document.getElementById('micBtn');
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognition = new SpeechRecognition();
            recognition.lang = 'pt-AO';
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                chatInputEl.value = transcript;
                sendChatMessage();
            };
            recognition.onend = () => micBtn?.classList.remove('listening');
            recognition.onerror = () => micBtn?.classList.remove('listening');
        }

        micBtn?.addEventListener('click', () => {
            if (!recognition) { alert('Reconhecimento de voz não suportado neste navegador.'); return; }
            if (micBtn.classList.contains('listening')) {
                recognition.stop();
                micBtn.classList.remove('listening');
            } else {
                recognition.start();
                micBtn.classList.add('listening');
            }
        });

        // =====================================================================
        // MAPA LEAFLET
        // =====================================================================
        let map, markersLayer;
        function initMap() {
            const mapEl = document.getElementById('map');
            if (!mapEl || window._leafletMap) return;
            map = L.map('map').setView([-11.2027, 17.8739], 6);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(map);
            markersLayer = L.layerGroup().addTo(map);
            window._leafletMap = map;
            addOrganizationMarkers();
        }

        function addOrganizationMarkers() {
            if (!markersLayer) return;
            markersLayer.clearLayers();
            organizations.forEach(org => {
                if (org.lat && org.lng) {
                    const marker = L.marker([org.lat, org.lng]);
                    marker.bindPopup(`<strong>${org.name}</strong><br>${org.fullName}<br><em>${org.contact}</em>`);
                    markersLayer.addLayer(marker);
                }
            });
        }

        document.getElementById('btnCenterAngola')?.addEventListener('click', () => {
            if (map) map.setView([-11.2027, 17.8739], 6);
        });

        document.getElementById('btnMyLocation')?.addEventListener('click', () => {
            if (!navigator.geolocation) { alert('Geolocalização não suportada.'); return; }
            navigator.geolocation.getCurrentPosition(pos => {
                map.setView([pos.coords.latitude, pos.coords.longitude], 12);
                L.marker([pos.coords.latitude, pos.coords.longitude]).addTo(markersLayer).bindPopup('A sua localização').openPopup();
            }, () => alert('Não foi possível obter a localização.'));
        });

        document.getElementById('btnCaptureLocation')?.addEventListener('click', () => {
            if (!navigator.geolocation) { alert('Geolocalização não suportada.'); return; }
            navigator.geolocation.getCurrentPosition(pos => {
                const coords = pos.coords.latitude.toFixed(5) + ', ' + pos.coords.longitude.toFixed(5);
                alert('Localização capturada: ' + coords);
            }, () => alert('Não foi possível obter a localização.'));
        });

        // Inicializar mapa quando o tab Início estiver visível
        setTimeout(initMap, 500);

        // =====================================================================
        // RADAR CHART (Relatórios)
        // =====================================================================
        let radarChartInstance = null;
        function initRadarChart() {
            const canvas = document.getElementById('radarChart');
            if (!canvas || radarChartInstance) return;
            const ctx = canvas.getContext('2d');
            radarChartInstance = new Chart(ctx, {
                type: 'radar',
                data: {
                    labels: ['Saúde', 'Alimentação', 'Habitação', 'Psicologia', 'Justiça', 'Proteção Infantil'],
                    datasets: [{
                        label: 'Cobertura (%)',
                        data: [78, 85, 62, 55, 48, 70],
                        backgroundColor: 'rgba(59,130,246,0.2)',
                        borderColor: 'rgba(59,130,246,1)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgba(59,130,246,1)'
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
                    },
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }

        document.getElementById('updateRadarBtn')?.addEventListener('click', () => {
            if (!radarChartInstance) { initRadarChart(); return; }
            const newData = [Math.random() * 40 + 50, Math.random() * 40 + 50, Math.random() * 40 + 30, Math.random() * 40 + 30, Math.random() * 40 + 20, Math.random() * 40 + 40].map(v => Math.round(v));
            radarChartInstance.data.datasets[0].data = newData;
            radarChartInstance.update();
            document.getElementById('radarInfo').textContent = 'Radar atualizado com base nos filtros selecionados.';
        });

        // =====================================================================
        // PESQUISA INTELIGENTE
        // =====================================================================
        function selectCategory(cat, btn) {
            activateTab('registar');
            const catSelect = document.getElementById('categoriaSelect');
            for (let opt of catSelect.options) {
                if (opt.textContent.trim() === cat || opt.value === cat) { catSelect.value = opt.value; break; }
            }
            const desc = document.getElementById('needDescription');
            if (desc) desc.focus();
            document.querySelectorAll('#tab-inicio .category-card .btn').forEach(b => b.classList.remove('active'));
            if (btn) btn.classList.add('active');
        }

        function performIntelligentSearch() {
            const needText = document.getElementById('needDescription').value.trim();
            const selectedCat = document.getElementById('categoriaSelect').value;
            const province = document.getElementById('provinceSelect').value;

            const keywordMap = {
                'Saúde': ['saúde', 'hospital', 'médic', 'doente', 'consulta', 'remo', 'clínic'],
                'Psicologia': ['psicolog', 'mental', 'ansiedade', 'depress', 'emocional'],
                'Alimentação': ['comida', 'aliment', 'fome', 'refeiç', 'cesta'],
                'Habitação': ['casa', 'moradia', 'abrigo', 'habita', 'teto', 'aluguer'],
                'Justiça': ['justiça', 'jurídic', 'advogado', 'tribunal', 'lei'],
                'Proteção Infantil': ['criança', 'crianc', 'menor', 'infantil'],
                'Educação': ['escola', 'educa', 'estud', 'matrícul', 'ensino'],
                'Emprego': ['emprego', 'trabalho', 'vaga', 'formação', 'estágio'],
                'Água': ['água', 'saneamento', 'poço', 'torneira', 'esgoto'],
                'Energia': ['energia', 'electricidade', 'luz', 'gerador', 'painel'],
                'Assistência Social': ['social', 'assistên', 'apoio', 'família'],
                'Acessibilidade': ['acessib', 'deficiên', 'cadeira', 'rampa'],
                'Proteção': ['proteç', 'violên', 'abuso', 'risco']
            };

            let detectedCat = selectedCat;
            if (!detectedCat && needText) {
                const lower = needText.toLowerCase();
                for (const [cat, keywords] of Object.entries(keywordMap)) {
                    if (keywords.some(k => lower.includes(k))) { detectedCat = cat; break; }
                }
            }

            let results = organizations.filter(org => {
                const catMatch = !detectedCat || org.categories.some(c => c === detectedCat);
                const provMatch = !province || org.provinces.includes(province);
                return catMatch && provMatch;
            });

            if (results.length === 0) {
                results = organizations.filter(org => !detectedCat || org.categories.some(c => c === detectedCat));
            }

            const container = document.getElementById('resultsContainer');
            const resultsDiv = document.getElementById('searchResults');
            container.innerHTML = '';

            if (!detectedCat) {
                container.innerHTML = '<div class="alert alert-warning">Não foi possível identificar automaticamente a categoria. Por favor, selecione uma categoria na lista acima ou tente descrever o problema com mais detalhes.</div>';
            } else if (results.length === 0) {
                container.innerHTML = '<div class="alert alert-warning">Nenhuma instituição compatível encontrada. Tente alargar a pesquisa removendo a localização ou escolhendo outra categoria.</div>';
            } else {
                const intro = document.createElement('div');
                intro.className = 'alert alert-info mb-3';
                intro.innerHTML = `<i class="fa-solid fa-robot me-2"></i> A NEXA identificou: <strong>${detectedCat}</strong>${province ? ' em <strong>' + province + '</strong>' : ''}. Foram encontradas <strong>${results.length}</strong> instituições compatíveis:`;
                container.appendChild(intro);

                results.forEach(org => {
                    const matchScore = org.categories.includes(detectedCat) ? 'Alta compatibilidade' : 'Compatibilidade moderada';
                    const badgeClass = org.categories.includes(detectedCat) ? 'bg-success' : 'bg-warning text-dark';
                    const card = document.createElement('div');
                    card.className = 'glass-panel p-3 mb-3';
                    card.innerHTML = `
                        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
                            <div>
                                <h6 class="mb-1"><i class="fa-solid fa-building me-2"></i>${org.name}</h6>
                                <small class="text-muted d-block mb-2">${org.fullName}</small>
                                <span class="badge ${badgeClass} me-1">${matchScore}</span>
                                <span class="badge bg-info text-dark me-1">${org.verification}</span>
                                <span class="badge bg-secondary">${org.availability}</span>
                            </div>
                            <span class="badge bg-primary">${org.provinces.slice(0, 3).join(', ')}${org.provinces.length > 3 ? '...' : ''}</span>
                        </div>
                        <p class="mt-2 mb-1 small"><strong>Finalidade:</strong> ${org.purpose}</p>
                        <p class="mb-1 small"><strong>Contacto:</strong> ${org.contact}</p>
                        <p class="mb-0 small"><strong>Categorias:</strong> ${org.categories.join(', ')}</p>
                    `;
                    container.appendChild(card);
                });
            }
            resultsDiv.style.display = 'block';
            resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // =====================================================================
        // UPLOAD DE FICHEIROS
        // =====================================================================
        function setupUpload(areaId, inputId, listId) {
            const area = document.getElementById(areaId);
            const input = document.getElementById(inputId);
            const list = document.getElementById(listId);
            if (!area || !input) return;

            area.addEventListener('click', () => input.click());
            area.addEventListener('dragover', (e) => { e.preventDefault(); area.style.borderColor = '#3b82f6'; });
            area.addEventListener('dragleave', () => { area.style.borderColor = '#cbd5e1'; });
            area.addEventListener('drop', (e) => {
                e.preventDefault();
                area.style.borderColor = '#cbd5e1';
                input.files = e.dataTransfer.files;
                renderFileList();
            });
            input.addEventListener('change', renderFileList);

            function renderFileList() {
                if (!list) return;
                list.innerHTML = '';
                for (const file of input.files) {
                    const item = document.createElement('div');
                    item.className = 'd-flex justify-content-between align-items-center small mb-1';
                    item.innerHTML = `<span><i class="fa-regular fa-file me-1"></i>${file.name} (${(file.size / 1024).toFixed(1)} KB)</span>`;
                    list.appendChild(item);
                }
            }
        }
        setupUpload('uploadAreaInicio', 'fileInputInicio', 'fileListInicio');
        setupUpload('uploadAreaRegistar', 'fileInputRegistar', 'fileListRegistar');

        // =====================================================================
        // DIRETÓRIO INSTITUCIONAL
        // =====================================================================
        function renderOrgDirectory() {
            const container = document.getElementById('orgDirectory');
            if (!container) return;
            container.innerHTML = '';
            organizations.forEach(org => {
                const item = document.createElement('div');
                item.className = 'list-group-item';
                item.innerHTML = `
                    <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
                        <div>
                            <h6 class="mb-1">${org.name}</h6>
                            <small class="text-muted d-block mb-1">${org.fullName}</small>
                            <span class="badge bg-success me-1">${org.verification}</span>
                            <span class="badge bg-info text-dark me-1">${org.availability}</span>
                        </div>
                        <div class="text-end small">
                            <div><i class="fa-solid fa-phone me-1"></i>${org.contact}</div>
                            <div><i class="fa-solid fa-location-dot me-1"></i>${org.provinces.slice(0, 3).join(', ')}${org.provinces.length > 3 ? '...' : ''}</div>
                        </div>
                    </div>
                    <p class="mt-2 mb-0 small"><strong>Finalidade:</strong> ${org.purpose}</p>
                `;
                container.appendChild(item);
            });
        }
        renderOrgDirectory();

        // =====================================================================
        // FABs DENTRO DO CHAT MODAL
        // =====================================================================
        const chatFabStack = document.getElementById('chatFabStack');
        document.getElementById('chatModal')?.addEventListener('show.bs.modal', () => {
            setTimeout(() => chatFabStack?.classList.add('visible'), 100);
        });
        document.getElementById('chatModal')?.addEventListener('hidden.bs.modal', () => {
            chatFabStack?.classList.remove('visible');
        });

        // FAB Histórico
        document.getElementById('fabHistory')?.addEventListener('click', () => {
            document.getElementById('chatHistoryPanel').classList.add('visible');
            renderChatHistory();
        });
        document.getElementById('closeHistoryBtn')?.addEventListener('click', () => {
            document.getElementById('chatHistoryPanel').classList.remove('visible');
        });

        let chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');

        function saveCurrentConversation() {
            const messages = [];
            document.querySelectorAll('#chatBody .msg').forEach(m => {
                const isUser = m.classList.contains('user');
                const bubble = m.querySelector('.bubble');
                if (bubble) messages.push({ sender: isUser ? 'user' : 'bot', text: bubble.textContent });
            });
            if (messages.length > 1) {
                chatHistory.unshift({ date: new Date().toISOString(), messages });
                if (chatHistory.length > 20) chatHistory.pop();
                localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
            }
        }

        function renderChatHistory() {
            const list = document.getElementById('chatHistoryList');
            if (!list) return;
            if (chatHistory.length === 0) {
                list.innerHTML = '<li class="empty-history"><i class="fa-regular fa-comments fa-2x mb-2 d-block"></i>Nenhuma conversa guardada ainda.</li>';
                return;
            }
            list.innerHTML = '';
            chatHistory.forEach((conv, i) => {
                const li = document.createElement('li');
                li.className = 'chat-history-item';
                const d = new Date(conv.date);
                const dateStr = d.toLocaleDateString('pt-PT') + ' ' + d.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
                const preview = conv.messages[0]?.text?.substring(0, 40) || 'Conversa';
                li.innerHTML = `<span><i class="fa-regular fa-message me-2"></i>${preview}...</span><span class="date">${dateStr}</span><button class="delete-btn" data-index="${i}"><i class="fa-solid fa-xmark"></i></button>`;
                li.querySelector('.delete-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    chatHistory.splice(i, 1);
                    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
                    renderChatHistory();
                });
                li.addEventListener('click', () => {
                    document.getElementById('chatBody').innerHTML = '';
                    conv.messages.forEach(m => addMessage(m.text, m.sender));
                    document.getElementById('chatHistoryPanel').classList.remove('visible');
                });
                list.appendChild(li);
            });
        }

        // FAB Limpar Histórico
        document.getElementById('fabClearHistory')?.addEventListener('click', () => {
            if (confirm('Limpar todo o histórico de conversas?')) {
                chatHistory = [];
                localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
                renderChatHistory();
                document.getElementById('chatBody').innerHTML = '';
                addMessage('Histórico limpo. Olá! Sou a NEXA, assistente do DIRECT. Como posso ajudá-lo?');
            }
        });

        // FAB Voz
        document.getElementById('fabVoiceToggleModal')?.addEventListener('click', () => {
            const toggle = document.getElementById('voiceOutputToggle');
            if (toggle) {
                toggle.checked = !toggle.checked;
                alert('Resposta por voz ' + (toggle.checked ? 'ativada' : 'desativada') + '.');
            }
        });

        // FAB Especialista
        document.getElementById('fabSpecialistModal')?.addEventListener('click', () => {
            addMessage('A transferir para um especialista humano... Por favor, aguarde. Em breve será contactado(a) por um dos nossos operadores.', 'bot');
        });

        // Guardar conversa ao fechar o modal
        document.getElementById('chatModal')?.addEventListener('hidden.bs.modal', () => {
            saveCurrentConversation();
        });

        // =====================================================================
        // PESQUISA GLOBAL
        // =====================================================================
        document.getElementById('globalSearchInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = e.target.value.trim();
                if (!query) return;
                activateTab('registar');
                const desc = document.getElementById('needDescription');
                if (desc) desc.value = query;
                performIntelligentSearch();
            }
        });

        // =====================================================================
        // BOTÃO "DETALHES" NOS PEDIDOS
        // =====================================================================
        document.querySelectorAll('#tab-pedidos .btn-outline-primary').forEach(btn => {
            btn.addEventListener('click', () => {
                const ref = btn.closest('tr').querySelector('strong')?.textContent || '';
                alert('Detalhes do encaminhamento ' + ref + '\n\nEstado atual: consulte a página de acompanhamento.');
            });
        });

        // =====================================================================
        // INICIALIZAÇÃO FINAL
        // =====================================================================
        window.addEventListener('load', () => {
            setTimeout(initMap, 300);
            if (document.getElementById('tab-relatorios')?.classList.contains('active')) {
                initRadarChart();
            }
            updateAvatars(selectedAvatar);
            renderOrgDirectory();
        });
  