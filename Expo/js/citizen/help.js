// =====================================================================
        // 1. TRADUÇÕES COMPLETAS (PT, EN, FR, ES)
        // =====================================================================
        const translations = {
            pt: {
                app_name: "Help", app_slogan: "Juntos por uma Angola mais solidária",
                profile_complete: "Perfil Completo", collapse_sidebar: "Recolher Sidebar",
                nav_home: "Início", nav_register: "Registar Necessidade", nav_orders: "Meus Pedidos",
                nav_solutions: "Soluções e Apoio", nav_notifications: "Notificações", nav_nexa: "Chatbot NEXA AI",
                nav_reports: "Relatórios", nav_config: "Configurações", nav_help: "Ajuda",
                search_placeholder: "Pesquisar no sistema...",
                hero_title: " Help", hero_subtitle: "Porque ninguém deve ficar sozinho.",
                hero_desc: "Identifique, registe e acompanhe a sua necessidade e encontre a ajuda certa, no momento certo.",
                hero_cta: "Registar uma Necessidade",
                stat_total: "Pedidos Totais", stat_resolved: "Resolvidos", stat_analysis: "Em Análise", stat_waiting: "Em Espera",
                problem_types: "Tipos de Problemas", problem_select: "Selecione a categoria da sua necessidade:",
                cat_hunger: "Fome", cat_hunger_desc: "Ex.: Família sem alimentos",
                cat_misery: "Miséria", cat_misery_desc: "Ex.: Casa destruída por desastres",
                cat_adoption: "Adoção", cat_adoption_desc: "Ex.: Casal sem filhos",
                cat_illness: "Enfermidades", cat_illness_desc: "Ex.: Família doente",
                cat_elderly: "Lar de Idosos", cat_elderly_desc: "Ex.: Lar em mau estado",
                select_btn: "Selecionar", describe_situation: "Descreva a sua Situação",
                upload_drag: "Arraste imagens ou clique para anexar", upload_types: "(Fotos, Documentos ou Audio — máx. 10MB)",
                btn_get_location: "Obter Localização", btn_protected_location: "Localização Protegida",
                btn_send_request: "Enviar Pedido",
                nexa_title: "NEXA AI - Análise Inteligente", nexa_cat: "Categoria Identificada:", nexa_cat_val: "Alimentação",
                nexa_urgency: "Urgência:", nexa_urgency_val: "Alta", nexa_benef: "Beneficiários:", people: "pessoas",
                nexa_loc: "Localização:", nexa_footer: "A sua necessidade será encaminhada para as organizações adequadas.",
                track_title: "Acompanhe o Seu Pedido", track_status: "Em Análise",
                step_registered: "Registado", step_analysis: "Em Análise", step_forwarded: "Encaminhado", step_resolved: "Resolvido",
                proof: "Comprovativo (DataMatrix)", tips_title: "Dicas Úteis",
                tip1: "Use o chatbot NEXA AI para obter ajuda rápida.", tip2: "Consulte os programas disponíveis na sua localidade.",
                tip3: "Partilhe o  Help com quem precisa.",
                register_title: "Registar Necessidade", register_desc: "Preencha os campos abaixo. O sistema irá orientá-lo para as organizações adequadas.",
                label_category: "Categoria", label_benef: "Nº de Beneficiários", label_province: "Província", label_municipality: "Município",
                label_description: "Descrição da situação", label_location_manual: "Localização manual complementar (opcional)",
                placeholder_province: "Ex: Malanje", placeholder_municipality: "Ex: Malanje", placeholder_description: "Descreva a sua necessidade...",
                placeholder_select_province: "Selecione a província", placeholder_select_municipality: "Selecione primeiro a província",
                placeholder_location_manual: "Ex: Bairro, rua, ponto de referência...",
                nao_sabe_municipio: "Não sei o município (usar localização aproximada)",
                upload_attach: "Anexar fotos, documentos ou áudio", upload_max_size: "(máx. 10MB por ficheiro)",
                btn_submit: "Submeter Pedido", btn_validate_location: "Validar Localização",
                opt_food: "Fome / Alimentação", opt_misery: "Miséria e Habitação", opt_adoption: "Adoção e Proteção Infantil",
                opt_illness: "Enfermidades", opt_elderly: "Lar de Idosos", opt_education: "Educação", opt_job: "Emprego",
                orders_title: "Meus Pedidos", th_ref: "Referência", th_cat: "Categoria", th_date: "Data", th_status: "Estado", th_actions: "Ações",
                cat_food_label: "Alimentação", status_analysis: "Em Análise", status_forwarded: "Encaminhado", status_received: "Recebido", status_in_progress: "Em Acompanhamento", status_resolved: "Resolvido", btn_details: "Detalhes",
                solutions_title: "Soluções e Apoio", solutions_desc: "Canais verificados em Angola que prestam ajuda social. Clique para aceder.",
                sol1: "Fala Angola (TV Zimbo) — Denúncias e ajuda social", sol2: "WhatsApp TV Zimbo: +244 923 167 647",
                sol4: "INAC — Linha gratuita 15015 / 116", sol5: "INAC WhatsApp Denúncia: +244 937 716 415",
                sol6: "Associação Natureza do Amor — admin@associacaonaturezadoamor.org", sol7: "Natureza do Amor: +244 923 402 772",
                sol8: "Amizade Angola — info@amizadesocial.org", sol9: "Cruz Vermelha de Angola — cruzvermelha.org.ao",
                notifications_title: "Notificações", notif1: "Pedido NH-2025-004728 em análise", notif_new: "Nova",
                notif2: "Organização Fundação Esperança visualizou o seu pedido", notif3: "Dica: use a NEXA AI para orientação rápida",
                notif_yesterday: "Ontem", nexa_tab_desc: "Converse por texto ou voz com a assistente inteligente do  Help.",
                nexa_tab_btn: "Abrir Chat", reports_title: "Relatórios", reports_desc: "Resumo do impacto social do  Help.",
                reports_by_category: "Distribuição por Categoria", reports_by_province: "Pedidos por Província",
                config_title: "Configurações", config_dark: "Modo escuro", config_notif: "Receber notificações",
                config_voice: "Voz da NEXA", config_voice_gender: "Género da voz", voice_female: "Feminina", voice_male: "Masculina",
                config_voice_speed: "Velocidade", config_voice_volume: "Volume", btn_test_voice: "Testar Voz",
                help_title: "Ajuda", help_how: "Como funciona o  Help:",
                help1: "Identifique a sua necessidade (Fome, Miséria, Adoção, Enfermidades, Lar de Idosos).",
                help2: "Registe o pedido com descrição e localização.", help3: "A NEXA AI ajuda a classificar e encaminhar.",
                help4: "Acompanhe o estado em \"Meus Pedidos\".", help_btn: "Falar com a NEXA AI",
                footer_privacy: "Privacidade e Segurança", footer_terms: "Termos de Uso", footer_contact: "Fale Conosco",
                footer_slogan: " Help — Solidariedade que transforma vidas.",
                chat_online: "Online — assistente do  Help", chat_placeholder: "Escreva ou fale com a NEXA...",
                chat_voice_toggle: "Resposta por voz (feminina)", btn_stop_speak: "Parar voz",
                voice_unavailable: "Voz indisponível neste dispositivo. Use texto.",
                fab_tooltip_audio: "Ativar/desativar voz da NEXA", fab_tooltip_specialist: "Falar com um especialista humano",
                fab_tooltip_clear: "Limpar conversa", fab_tooltip_history: "Histórico de conversas",
                av_voice: "Voz", av_video: "Videochamada", av_search: "Pesquisar",
                choose_avatar: "Escolha o seu avatar", avatar_upload: "Carregar imagem",
                choose_nexa_avatar: "Avatar da NEXA (chatbot)", nexa_avatar_upload: "Carregar imagem para a NEXA",
                map_title: "Mapa de Angola — Localização", map_my_location: "Minha localização",
                map_center: "Centrar em Angola", map_google: "Abrir no Google Maps", map_capture: "Capturar Mapa",
                map_note: "Mapa base: OpenStreetMap + Leaflet. Rotas via Google Maps. Clique no mapa para ajustar a localização.",
                radar_title: "Radar de Necessidades", radar_note: "Atualiza conforme a província selecionada.",
                history_title: "Histórico de Conversas", history_empty: "Nenhuma conversa guardada ainda.",
                btn_close: "Fechar",
                err_file_too_large: "Ficheiro demasiado grande. Máximo permitido: 10MB.",
                err_invalid_location: "Selecione uma província e município válidos ou marque 'Não sei o município'.",
                location_validated: "Localização validada com sucesso.",
                order_submitted: "Pedido submetido com sucesso! Referência: ",
                err_form_incomplete: "Preencha todos os campos obrigatórios.",
                err_category_required: "Selecione uma categoria.",
                err_description_required: "Descreva a sua situação.",
                gps_success: "Localização GPS obtida. O mapa foi atualizado.",
                gps_error: "Não foi possível obter a localização GPS.",
                capture_success: "Mapa capturado e anexado ao pedido.",
                capture_error: "Falha ao capturar o mapa.",
                remove_file: "Remover ficheiro",
                nexa_typing: "A NEXA está a escrever...",
                nexa_greeting: "Olá! Sou a NEXA, a assistente do  Help. Posso ajudar a identificar a sua necessidade, sugerir organizações de apoio e orientá-lo no registo do seu pedido. Como posso ajudar hoje?",
                nexa_fallback: "Compreendo a sua situação. Para o ajudar melhor, pode descrever com mais detalhe? Por exemplo: precisa de alimentação, apoio médico, habitação, ou proteção infantil?",
                nexa_thanks: "De nada! Estou aqui para ajudar. Se precisar de mais alguma coisa, é só dizer.",
                nexa_org_suggestion: "Com base na sua necessidade, sugiro entrar em contacto com: ",
                nexa_services: "Serviços disponíveis: ",
                nexa_availability: "Disponibilidade: ",
                nexa_verified: "Estado de verificação: ",
            },
            en: {
                app_name: " Help", app_slogan: "Together for a more caring Angola",
                profile_complete: "Full Profile", collapse_sidebar: "Collapse Sidebar",
                nav_home: "Home", nav_register: "Register Need", nav_orders: "My Requests",
                nav_solutions: "Solutions & Support", nav_notifications: "Notifications", nav_nexa: "NEXA AI Chatbot",
                nav_reports: "Reports", nav_config: "Settings", nav_help: "Help",
                search_placeholder: "Search the system...",
                hero_title: " Help", hero_subtitle: "Because no one should be alone.",
                hero_desc: "Identify, register and track your need and find the right help, at the right time.",
                hero_cta: "Register a Need",
                stat_total: "Total Requests", stat_resolved: "Resolved", stat_analysis: "Under Review", stat_waiting: "Waiting",
                problem_types: "Problem Types", problem_select: "Select the category of your need:",
                cat_hunger: "Hunger", cat_hunger_desc: "E.g.: Family without food",
                cat_misery: "Destitution", cat_misery_desc: "E.g.: House destroyed by disasters",
                cat_adoption: "Adoption", cat_adoption_desc: "E.g.: Childless couple",
                cat_illness: "Illnesses", cat_illness_desc: "E.g.: Sick family",
                cat_elderly: "Elderly Home", cat_elderly_desc: "E.g.: Poorly maintained home",
                select_btn: "Select", describe_situation: "Describe Your Situation",
                upload_drag: "Drag images or click to attach", upload_types: "(Photos, Documents or Audio — max. 10MB)",
                btn_get_location: "Get Location", btn_protected_location: "Protected Location",
                btn_send_request: "Send Request",
                nexa_title: "NEXA AI - Smart Analysis", nexa_cat: "Category Identified:", nexa_cat_val: "Food",
                nexa_urgency: "Urgency:", nexa_urgency_val: "High", nexa_benef: "Beneficiaries:", people: "people",
                nexa_loc: "Location:", nexa_footer: "Your need will be forwarded to the appropriate organizations.",
                track_title: "Track Your Request", track_status: "Under Review",
                step_registered: "Registered", step_analysis: "Under Review", step_forwarded: "Forwarded", step_resolved: "Resolved",
                proof: "Proof (DataMatrix)", tips_title: "Useful Tips",
                tip1: "Use the NEXA AI chatbot for quick help.", tip2: "Check available programs in your area.",
                tip3: "Share  Help with those in need.",
                register_title: "Register Need", register_desc: "Fill in the fields below. The system will guide you to the appropriate organizations.",
                label_category: "Category", label_benef: "No. of Beneficiaries", label_province: "Province", label_municipality: "Municipality",
                label_description: "Situation description", label_location_manual: "Additional manual location (optional)",
                placeholder_province: "E.g: Malanje", placeholder_municipality: "E.g: Malanje", placeholder_description: "Describe your need...",
                placeholder_select_province: "Select province", placeholder_select_municipality: "Select province first",
                placeholder_location_manual: "E.g: Neighbourhood, street, landmark...",
                nao_sabe_municipio: "I don't know the municipality (use approximate location)",
                upload_attach: "Attach photos, documents or audio", upload_max_size: "(max. 10MB per file)",
                btn_submit: "Submit Request", btn_validate_location: "Validate Location",
                opt_food: "Hunger / Food", opt_misery: "Destitution & Housing", opt_adoption: "Adoption & Child Protection",
                opt_illness: "Illnesses", opt_elderly: "Elderly Home", opt_education: "Education", opt_job: "Employment",
                orders_title: "My Requests", th_ref: "Reference", th_cat: "Category", th_date: "Date", th_status: "Status", th_actions: "Actions",
                cat_food_label: "Food", status_analysis: "Under Review", status_forwarded: "Forwarded", status_received: "Received", status_in_progress: "In Progress", status_resolved: "Resolved", btn_details: "Details",
                solutions_title: "Solutions & Support", solutions_desc: "Verified channels in Angola providing social assistance. Click to access.",
                sol1: "Fala Angola (TV Zimbo) — Reports and social aid", sol2: "TV Zimbo WhatsApp: +244 923 167 647",
                sol4: "INAC — Free line 15015 / 116", sol5: "INAC WhatsApp Report: +244 937 716 415",
                sol6: "Associação Natureza do Amor — admin@associacaonaturezadoamor.org", sol7: "Natureza do Amor: +244 923 402 772",
                sol8: "Amizade Angola — info@amizadesocial.org", sol9: "Angola Red Cross — cruzvermelha.org.ao",
                notifications_title: "Notifications", notif1: "Request NH-2025-004728 under review", notif_new: "New",
                notif2: "Fundação Esperança organization viewed your request", notif3: "Tip: use NEXA AI for quick guidance",
                notif_yesterday: "Yesterday", nexa_tab_desc: "Chat by text or voice with the  Help smart assistant.",
                nexa_tab_btn: "Open Chat", reports_title: "Reports", reports_desc: "Summary of  Help social impact.",
                reports_by_category: "Distribution by Category", reports_by_province: "Requests by Province",
                config_title: "Settings", config_dark: "Dark mode", config_notif: "Receive notifications",
                config_voice: "NEXA Voice", config_voice_gender: "Voice gender", voice_female: "Female", voice_male: "Male",
                config_voice_speed: "Speed", config_voice_volume: "Volume", btn_test_voice: "Test Voice",
                help_title: "Help", help_how: "How  Help works:",
                help1: "Identify your need (Hunger, Destitution, Adoption, Illnesses, Elderly Home).",
                help2: "Register the request with description and location.", help3: "NEXA AI helps classify and forward.",
                help4: "Track the status in \"My Requests\".", help_btn: "Talk to NEXA AI",
                footer_privacy: "Privacy & Security", footer_terms: "Terms of Use", footer_contact: "Contact Us",
                footer_slogan: " Help — Solidarity that transforms lives.",
                chat_online: "Online —  Help assistant", chat_placeholder: "Write or speak to NEXA...",
                chat_voice_toggle: "Voice response (female)", btn_stop_speak: "Stop voice",
                voice_unavailable: "Voice unavailable on this device. Use text.",
                fab_tooltip_audio: "Enable/disable NEXA voice", fab_tooltip_specialist: "Talk to a human specialist",
                fab_tooltip_clear: "Clear conversation", fab_tooltip_history: "Chat history",
                av_voice: "Voice", av_video: "Video call", av_search: "Search",
                choose_avatar: "Choose your avatar", avatar_upload: "Upload image",
                choose_nexa_avatar: "NEXA avatar (chatbot)", nexa_avatar_upload: "Upload image for NEXA",
                map_title: "Angola Map — Location", map_my_location: "My location",
                map_center: "Center on Angola", map_google: "Open in Google Maps", map_capture: "Capture Map",
                map_note: "Base map: OpenStreetMap + Leaflet. Routes via Google Maps. Click on the map to adjust location.",
                radar_title: "Needs Radar", radar_note: "Updates according to selected province.",
                history_title: "Chat History", history_empty: "No saved conversations yet.",
                btn_close: "Close",
                err_file_too_large: "File too large. Maximum allowed: 10MB.",
                err_invalid_location: "Select a valid province and municipality or check 'I don't know the municipality'.",
                location_validated: "Location validated successfully.",
                order_submitted: "Request submitted successfully! Reference: ",
                err_form_incomplete: "Please fill in all required fields.",
                err_category_required: "Select a category.",
                err_description_required: "Describe your situation.",
                gps_success: "GPS location obtained. Map updated.",
                gps_error: "Could not obtain GPS location.",
                capture_success: "Map captured and attached to request.",
                capture_error: "Failed to capture map.",
                remove_file: "Remove file",
                nexa_typing: "NEXA is typing...",
                nexa_greeting: "Hello! I'm NEXA, the Help assistant. I can help identify your need, suggest support organizations and guide you through registering your request. How can I help today?",
                nexa_fallback: "I understand your situation. To help you better, can you describe it in more detail? For example: do you need food, medical support, housing, or child protection?",
                nexa_thanks: "You're welcome! I'm here to help. If you need anything else, just say.",
                nexa_org_suggestion: "Based on your need, I suggest contacting: ",
                nexa_services: "Available services: ",
                nexa_availability: "Availability: ",
                nexa_verified: "Verification status: ",
            },
            fr: {
                app_name: " Help", app_slogan: "Ensemble pour une Angola plus solidaire",
                profile_complete: "Profil Complet", collapse_sidebar: "Réduire la barre latérale",
                nav_home: "Accueil", nav_register: "Enregistrer un Besoin", nav_orders: "Mes Demandes",
                nav_solutions: "Solutions et Soutien", nav_notifications: "Notifications", nav_nexa: "Chatbot NEXA AI",
                nav_reports: "Rapports", nav_config: "Paramètres", nav_help: "Aide",
                search_placeholder: "Rechercher dans le système...",
                hero_title: " Help", hero_subtitle: "Parce que personne ne doit rester seul.",
                hero_desc: "Identifiez, enregistrez et suivez votre besoin et trouvez l'aide appropriée, au bon moment.",
                hero_cta: "Enregistrer un Besoin",
                stat_total: "Demandes Totales", stat_resolved: "Résolues", stat_analysis: "En Analyse", stat_waiting: "En Attente",
                problem_types: "Types de Problèmes", problem_select: "Sélectionnez la catégorie de votre besoin :",
                cat_hunger: "Faim", cat_hunger_desc: "Ex.: Famille sans nourriture",
                cat_misery: "Misère", cat_misery_desc: "Ex.: Maison détruite par des catastrophes",
                cat_adoption: "Adoption", cat_adoption_desc: "Ex.: Couple sans enfants",
                cat_illness: "Maladies", cat_illness_desc: "Ex.: Famille malade",
                cat_elderly: "Maison de Retraite", cat_elderly_desc: "Ex.: Maison en mauvais état",
                select_btn: "Sélectionner", describe_situation: "Décrivez votre Situation",
                upload_drag: "Glissez des images ou cliquez pour joindre", upload_types: "(Photos, Documents ou Audio — max. 10 Mo)",
                btn_get_location: "Obtenir la Localisation", btn_protected_location: "Localisation Protégée",
                btn_send_request: "Envoyer la Demande",
                nexa_title: "NEXA AI - Analyse Intelligente", nexa_cat: "Catégorie Identifiée :", nexa_cat_val: "Alimentation",
                nexa_urgency: "Urgence :", nexa_urgency_val: "Élevée", nexa_benef: "Bénéficiaires :", people: "personnes",
                nexa_loc: "Localisation :", nexa_footer: "Votre besoin sera transmis aux organisations appropriées.",
                track_title: "Suivez votre Demande", track_status: "En Analyse",
                step_registered: "Enregistré", step_analysis: "En Analyse", step_forwarded: "Transmis", step_resolved: "Résolu",
                proof: "Justificatif (DataMatrix)", tips_title: "Conseils Utiles",
                tip1: "Utilisez le chatbot NEXA AI pour une aide rapide.", tip2: "Consultez les programmes disponibles dans votre localité.",
                tip3: "Partagez  Help avec ceux qui en ont besoin.",
                register_title: "Enregistrer un Besoin", register_desc: "Remplissez les champs ci-dessous. Le système vous orientera vers les organisations appropriées.",
                label_category: "Catégorie", label_benef: "Nb de Bénéficiaires", label_province: "Province", label_municipality: "Municipalité",
                label_description: "Description de la situation", label_location_manual: "Localisation manuelle complémentaire (optionnel)",
                placeholder_province: "Ex : Malanje", placeholder_municipality: "Ex : Malanje", placeholder_description: "Décrivez votre besoin...",
                placeholder_select_province: "Sélectionnez la province", placeholder_select_municipality: "Sélectionnez d'abord la province",
                placeholder_location_manual: "Ex : Quartier, rue, point de repère...",
                nao_sabe_municipio: "Je ne connais pas la municipalité (utiliser la localisation approximative)",
                upload_attach: "Joindre photos, documents ou audio", upload_max_size: "(max. 10 Mo par fichier)",
                btn_submit: "Soumettre la Demande", btn_validate_location: "Valider la Localisation",
                opt_food: "Faim / Alimentation", opt_misery: "Misère et Logement", opt_adoption: "Adoption et Protection de l'Enfance",
                opt_illness: "Maladies", opt_elderly: "Maison de Retraite", opt_education: "Éducation", opt_job: "Emploi",
                orders_title: "Mes Demandes", th_ref: "Référence", th_cat: "Catégorie", th_date: "Date", th_status: "Statut", th_actions: "Actions",
                cat_food_label: "Alimentation", status_analysis: "En Analyse", status_forwarded: "Transmis", status_received: "Reçu", status_in_progress: "En Cours", status_resolved: "Résolu", btn_details: "Détails",
                solutions_title: "Solutions et Soutien", solutions_desc: "Canaux vérifiés en Angola offrant une aide sociale. Cliquez pour accéder.",
                sol1: "Fala Angola (TV Zimbo) — Signalements et aide sociale", sol2: "WhatsApp TV Zimbo : +244 923 167 647",
                sol4: "INAC — Ligne gratuite 15015 / 116", sol5: "INAC WhatsApp Signalement : +244 937 716 415",
                sol6: "Associação Natureza do Amor — admin@associacaonaturezadoamor.org", sol7: "Natureza do Amor : +244 923 402 772",
                sol8: "Amizade Angola — info@amizadesocial.org", sol9: "Croix-Rouge d'Angola — cruzvermelha.org.ao",
                notifications_title: "Notifications", notif1: "Demande NH-2025-004728 en analyse", notif_new: "Nouvelle",
                notif2: "L'organisation Fundação Esperança a consulté votre demande", notif3: "Conseil : utilisez NEXA AI pour une orientation rapide",
                notif_yesterday: "Hier", nexa_tab_desc: "Discutez par texte ou voix avec l'assistante intelligente de  Help.",
                nexa_tab_btn: "Ouvrir le Chat", reports_title: "Rapports", reports_desc: "Résumé de l'impact social de  Help.",
                reports_by_category: "Répartition par Catégorie", reports_by_province: "Demandes par Province",
                config_title: "Paramètres", config_dark: "Mode sombre", config_notif: "Recevoir des notifications",
                config_voice: "Voix de NEXA", config_voice_gender: "Genre de la voix", voice_female: "Féminine", voice_male: "Masculine",
                config_voice_speed: "Vitesse", config_voice_volume: "Volume", btn_test_voice: "Tester la Voix",
                help_title: "Aide", help_how: "Comment fonctionne  Help :",
                help1: "Identifiez votre besoin (Faim, Misère, Adoption, Maladies, Maison de Retraite).",
                help2: "Enregistrez la demande avec description et localisation.", help3: "NEXA AI aide à classer et transmettre.",
                help4: "Suivez l'état dans \"Mes Demandes\".", help_btn: "Parler à NEXA AI",
                footer_privacy: "Confidentialité et Sécurité", footer_terms: "Conditions d'Utilisation", footer_contact: "Contactez-nous",
                footer_slogan: " Help — Solidarité qui transforme des vies.",
                chat_online: "En ligne — assistante  Help", chat_placeholder: "Écrivez ou parlez à NEXA...",
                chat_voice_toggle: "Réponse vocale (féminine)", btn_stop_speak: "Arrêter la voix",
                voice_unavailable: "Voix indisponible sur cet appareil. Utilisez le texte.",
                fab_tooltip_audio: "Activer/désactiver la voix de NEXA", fab_tooltip_specialist: "Parler à un spécialiste humain",
                fab_tooltip_clear: "Effacer la conversation", fab_tooltip_history: "Historique des conversations",
                av_voice: "Voix", av_video: "Appel vidéo", av_search: "Rechercher",
                choose_avatar: "Choisissez votre avatar", avatar_upload: "Télécharger une image",
                choose_nexa_avatar: "Avatar de NEXA (chatbot)", nexa_avatar_upload: "Télécharger une image pour NEXA",
                map_title: "Carte de l'Angola — Localisation", map_my_location: "Ma localisation",
                map_center: "Centrer sur l'Angola", map_google: "Ouvrir dans Google Maps", map_capture: "Capturer la Carte",
                map_note: "Carte de base : OpenStreetMap + Leaflet. Itinéraires via Google Maps. Cliquez sur la carte pour ajuster la localisation.",
                radar_title: "Radar des Besoins", radar_note: "Mis à jour selon la province sélectionnée.",
                history_title: "Historique des Conversations", history_empty: "Aucune conversation enregistrée.",
                btn_close: "Fermer",
                err_file_too_large: "Fichier trop volumineux. Maximum autorisé : 10 Mo.",
                err_invalid_location: "Sélectionnez une province et une municipalité valides ou cochez 'Je ne connais pas la municipalité'.",
                location_validated: "Localisation validée avec succès.",
                order_submitted: "Demande soumise avec succès ! Référence : ",
                err_form_incomplete: "Veuillez remplir tous les champs obligatoires.",
                err_category_required: "Sélectionnez une catégorie.",
                err_description_required: "Décrivez votre situation.",
                gps_success: "Localisation GPS obtenue. La carte a été mise à jour.",
                gps_error: "Impossible d'obtenir la localisation GPS.",
                capture_success: "Carte capturée et jointe à la demande.",
                capture_error: "Échec de la capture de la carte.",
                remove_file: "Supprimer le fichier",
                nexa_typing: "NEXA écrit...",
                nexa_greeting: "Bonjour ! Je suis NEXA, l'assistante de  Help. Je peux vous aider à identifier votre besoin, suggérer des organisations de soutien et vous guider dans l'enregistrement de votre demande. Comment puis-je aider aujourd'hui ?",
                nexa_fallback: "Je comprends votre situation. Pour mieux vous aider, pouvez-vous la décrire plus en détail ? Par exemple : avez-vous besoin de nourriture, de soutien médical, de logement ou de protection de l'enfance ?",
                nexa_thanks: "De rien ! Je suis là pour aider. Si vous avez besoin d'autre chose, dites-le.",
                nexa_org_suggestion: "D'après votre besoin, je suggère de contacter : ",
                nexa_services: "Services disponibles : ",
                nexa_availability: "Disponibilité : ",
                nexa_verified: "Statut de vérification : ",
            },
            es: {
                app_name: " Help", app_slogan: "Juntos por una Angola más solidaria",
                profile_complete: "Perfil Completo", collapse_sidebar: "Contraer Barra Lateral",
                nav_home: "Inicio", nav_register: "Registrar Necesidad", nav_orders: "Mis Solicitudes",
                nav_solutions: "Soluciones y Apoyo", nav_notifications: "Notificaciones", nav_nexa: "Chatbot NEXA AI",
                nav_reports: "Informes", nav_config: "Configuración", nav_help: "Ayuda",
                search_placeholder: "Buscar en el sistema...",
                hero_title: " Help", hero_subtitle: "Porque nadie debe quedarse solo.",
                hero_desc: "Identifique, registre y realice el seguimiento de su necesidad y encuentre la ayuda adecuada, en el momento adecuado.",
                hero_cta: "Registrar una Necesidad",
                stat_total: "Solicitudes Totales", stat_resolved: "Resueltas", stat_analysis: "En Análisis", stat_waiting: "En Espera",
                problem_types: "Tipos de Problemas", problem_select: "Seleccione la categoría de su necesidad:",
                cat_hunger: "Hambre", cat_hunger_desc: "Ej.: Familia sin alimentos",
                cat_misery: "Miseria", cat_misery_desc: "Ej.: Casa destruida por desastres",
                cat_adoption: "Adopción", cat_adoption_desc: "Ej.: Pareja sin hijos",
                cat_illness: "Enfermedades", cat_illness_desc: "Ej.: Familia enferma",
                cat_elderly: "Hogar de Ancianos", cat_elderly_desc: "Ej.: Hogar en mal estado",
                select_btn: "Seleccionar", describe_situation: "Describa su Situación",
                upload_drag: "Arrastre imágenes o haga clic para adjuntar", upload_types: "(Fotos, Documentos o Audio — máx. 10MB)",
                btn_get_location: "Obtener Ubicación", btn_protected_location: "Ubicación Protegida",
                btn_send_request: "Enviar Solicitud",
                nexa_title: "NEXA AI - Análisis Inteligente", nexa_cat: "Categoría Identificada:", nexa_cat_val: "Alimentación",
                nexa_urgency: "Urgencia:", nexa_urgency_val: "Alta", nexa_benef: "Beneficiarios:", people: "personas",
                nexa_loc: "Ubicación:", nexa_footer: "Su necesidad será remitida a las organizaciones adecuadas.",
                track_title: "Siga su Solicitud", track_status: "En Análisis",
                step_registered: "Registrado", step_analysis: "En Análisis", step_forwarded: "Remitido", step_resolved: "Resuelto",
                proof: "Comprobante (DataMatrix)", tips_title: "Consejos Útiles",
                tip1: "Use el chatbot NEXA AI para obtener ayuda rápida.", tip2: "Consulte los programas disponibles en su localidad.",
                tip3: "Comparta  Help con quien lo necesite.",
                register_title: "Registrar Necesidad", register_desc: "Complete los campos a continuación. El sistema le orientará hacia las organizaciones adecuadas.",
                label_category: "Categoría", label_benef: "Nº de Beneficiarios", label_province: "Provincia", label_municipality: "Municipio",
                label_description: "Descripción de la situación", label_location_manual: "Ubicación manual complementaria (opcional)",
                placeholder_province: "Ej: Malanje", placeholder_municipality: "Ej: Malanje", placeholder_description: "Describa su necesidad...",
                placeholder_select_province: "Seleccione la provincia", placeholder_select_municipality: "Seleccione primero la provincia",
                placeholder_location_manual: "Ej: Barrio, calle, punto de referencia...",
                nao_sabe_municipio: "No sé el municipio (usar ubicación aproximada)",
                upload_attach: "Adjuntar fotos, documentos o audio", upload_max_size: "(máx. 10MB por archivo)",
                btn_submit: "Enviar Solicitud", btn_validate_location: "Validar Ubicación",
                opt_food: "Hambre / Alimentación", opt_misery: "Miseria y Vivienda", opt_adoption: "Adopción y Protección Infantil",
                opt_illness: "Enfermedades", opt_elderly: "Hogar de Ancianos", opt_education: "Educación", opt_job: "Empleo",
                orders_title: "Mis Solicitudes", th_ref: "Referencia", th_cat: "Categoría", th_date: "Fecha", th_status: "Estado", th_actions: "Acciones",
                cat_food_label: "Alimentación", status_analysis: "En Análisis", status_forwarded: "Remitido", status_received: "Recibido", status_in_progress: "En Seguimiento", status_resolved: "Resuelto", btn_details: "Detalles",
                solutions_title: "Soluciones y Apoyo", solutions_desc: "Canales verificados en Angola que brindan ayuda social. Haga clic para acceder.",
                sol1: "Fala Angola (TV Zimbo) — Denuncias y ayuda social", sol2: "WhatsApp TV Zimbo: +244 923 167 647",
                sol4: "INAC — Línea gratuita 15015 / 116", sol5: "INAC WhatsApp Denuncia: +244 937 716 415",
                sol6: "Associação Natureza do Amor — admin@associacaonaturezadoamor.org", sol7: "Natureza do Amor: +244 923 402 772",
                sol8: "Amizade Angola — info@amizadesocial.org", sol9: "Cruz Roja de Angola — cruzvermelha.org.ao",
                notifications_title: "Notificaciones", notif1: "Solicitud NH-2025-004728 en análisis", notif_new: "Nueva",
                notif2: "La organización Fundação Esperança vio su solicitud", notif3: "Consejo: use NEXA AI para orientación rápida",
                notif_yesterday: "Ayer", nexa_tab_desc: "Converse por texto o voz con la asistente inteligente de  Help.",
                nexa_tab_btn: "Abrir Chat", reports_title: "Informes", reports_desc: "Resumen del impacto social de  Help.",
                reports_by_category: "Distribución por Categoría", reports_by_province: "Solicitudes por Provincia",
                config_title: "Configuración", config_dark: "Modo oscuro", config_notif: "Recibir notificaciones",
                config_voice: "Voz de NEXA", config_voice_gender: "Género de la voz", voice_female: "Femenina", voice_male: "Masculina",
                config_voice_speed: "Velocidad", config_voice_volume: "Volumen", btn_test_voice: "Probar Voz",
                help_title: "Ayuda", help_how: "Cómo funciona  Help:",
                help1: "Identifique su necesidad (Hambre, Miseria, Adopción, Enfermedades, Hogar de Ancianos).",
                help2: "Registre la solicitud con descripción y ubicación.", help3: "NEXA AI ayuda a clasificar y remitir.",
                help4: "Siga el estado en \"Mis Solicitudes\".", help_btn: "Hablar con NEXA AI",
                footer_privacy: "Privacidad y Seguridad", footer_terms: "Términos de Uso", footer_contact: "Contáctenos",
                footer_slogan: " Help — Solidaridad que transforma vidas.",
                chat_online: "En línea — asistente  Help", chat_placeholder: "Escriba o hable con NEXA...",
                chat_voice_toggle: "Respuesta por voz (femenina)", btn_stop_speak: "Detener voz",
                voice_unavailable: "Voz no disponible en este dispositivo. Use texto.",
                fab_tooltip_audio: "Activar/desactivar voz de NEXA", fab_tooltip_specialist: "Hablar con un especialista humano",
                fab_tooltip_clear: "Limpiar conversación", fab_tooltip_history: "Historial de conversaciones",
                av_voice: "Voz", av_video: "Videollamada", av_search: "Buscar",
                choose_avatar: "Elija su avatar", avatar_upload: "Subir imagen",
                choose_nexa_avatar: "Avatar de NEXA (chatbot)", nexa_avatar_upload: "Subir imagen para NEXA",
                map_title: "Mapa de Angola — Ubicación", map_my_location: "Mi ubicación",
                map_center: "Centrar en Angola", map_google: "Abrir en Google Maps", map_capture: "Capturar Mapa",
                map_note: "Mapa base: OpenStreetMap + Leaflet. Rutas vía Google Maps. Haga clic en el mapa para ajustar la ubicación.",
                radar_title: "Radar de Necesidades", radar_note: "Se actualiza según la provincia seleccionada.",
                history_title: "Historial de Conversaciones", history_empty: "Ninguna conversación guardada aún.",
                btn_close: "Cerrar",
                err_file_too_large: "Archivo demasiado grande. Máximo permitido: 10MB.",
                err_invalid_location: "Seleccione una provincia y municipio válidos o marque 'No sé el municipio'.",
                location_validated: "Ubicación validada con éxito.",
                order_submitted: "¡Solicitud enviada con éxito! Referencia: ",
                err_form_incomplete: "Complete todos los campos obligatorios.",
                err_category_required: "Seleccione una categoría.",
                err_description_required: "Describa su situación.",
                gps_success: "Ubicación GPS obtenida. El mapa se actualizó.",
                gps_error: "No se pudo obtener la ubicación GPS.",
                capture_success: "Mapa capturado y adjuntado a la solicitud.",
                capture_error: "Error al capturar el mapa.",
                remove_file: "Eliminar archivo",
                nexa_typing: "NEXA está escribiendo...",
                nexa_greeting: "¡Hola! Soy NEXA, la asistente de  Help. Puedo ayudarle a identificar su necesidad, sugerir organizaciones de apoyo y guiarle en el registro de su solicitud. ¿Cómo puedo ayudar hoy?",
                nexa_fallback: "Entiendo su situación. Para ayudarle mejor, ¿puede describirla con más detalle? Por ejemplo: ¿necesita alimentación, apoyo médico, vivienda o protección infantil?",
                nexa_thanks: "¡De nada! Estoy aquí para ayudar. Si necesita algo más, dígamelo.",
                nexa_org_suggestion: "Según su necesidad, sugiero contactar con: ",
                nexa_services: "Servicios disponibles: ",
                nexa_availability: "Disponibilidad: ",
                nexa_verified: "Estado de verificación: ",
            }
        };

        // =====================================================================
        // 2. DADOS DE ANGOLA (NOVA JURISDIÇÃO) — PROVÍNCIAS E MUNICÍPIOS
        // =====================================================================
        const angolaData = {
            "Bengo": ["Ambriz", "Bula Atumba", "Dande", "Dembos", "Nambuangongo", "Pango Aluquém"],
            "Benguela": ["Balombo", "Baía Farta", "Benguela", "Bocoio", "Caimbambo", "Catumbela", "Chongoroi", "Cubal", "Ganda", "Lobito"],
            "Bié": ["Andulo", "Camacupa", "Catabola", "Chinguar", "Chitembo", "Cuemba", "Cunhinga", "Cuíto", "Nharea"],
            "Cabinda": ["Belize", "Buco-Zau", "Cabinda", "Cacongo"],
            "Cuando Cubango": ["Calai", "Cuangar", "Cuchi", "Cuito Cuanavale", "Dirico", "Mavinga", "Menongue", "Nancova", "Rivungo"],
            "Cuanza Norte": ["Ambaca", "Banga", "Bolongongo", "Cambambe", "Cazengo", "Golangungo", "Lucala", "Ngonguembo", "Quiculungo", "Samba Caju"],
            "Cuanza Sul": ["Amboim", "Cassongue", "Cela", "Conda", "Ebo", "Libolo", "Mussende", "Porto Amboim", "Quibala", "Quilenda", "Seles", "Sumbe"],
            "Cunene": ["Cahama", "Cuanhama", "Curoca", "Cuvelai", "Namacunde", "Ombadja"],
            "Huambo": ["Bailundo", "Caála", "Catchiungo", "Chicala-Cholohanga", "Chinjenje", "Ecunha", "Huambo", "Londuimbali", "Longonjo", "Mungo", "Tchicala-Tcholoanga", "Ucuma"],
            "Huíla": ["Caconda", "Cacula", "Caluquembe", "Chibia", "Chicomba", "Chipindo", "Cuvango", "Gambos", "Humpata", "Jamba", "Lubango", "Matala", "Quilengues", "Quipungo"],
            "Icolo e Bengo": ["Bom Jesus", "Cabiri", "Cacuaco", "Catete", "Icolo e Bengo", "Quiçama"],
            "Luanda": ["Belas", "Cacuaco", "Cazenga", "Ingombota", "Kilamba Kiaxi", "Luaça", "Mulenvos", "Rangel", "Samba", "Sambizanga", "Talatona", "Viana"],
            "Lunda Norte": ["Cambulo", "Capenda-Camulemba", "Caungula", "Chitato", "Cuango", "Cuílo", "Lubalo", "Lucapa", "Xá-Muteba"],
            "Lunda Sul": ["Cacolo", "Dala", "Muconda", "Saurimo"],
            "Malanje": ["Calandula", "Cambundi-Catembo", "Cangandala", "Caombo", "Cuaba Nzogo", "Cunda-Dia-Baze", "Luquembo", "Malanje", "Marimba", "Massango", "Mucari", "Quela", "Quirima"],
            "Moxico": ["Bundas", "Camefo", "Campeca", "Léua", "Luau", "Lucano", "Luchazes", "Lumege", "Luena", "Moxico"],
            "Moxico Leste": ["Cazombo", "Luacano", "Luau", "Lumbala N'Guimbo"],
            "Namibe": ["Bibala", "Camucuio", "Moçâmedes", "Tômbwa", "Virei"],
            "Uíge": ["Alto Cauale", "Ambuíla", "Bembe", "Buengas", "Bungo", "Damba", "Milunga", "Mucaba", "Negage", "Puri", "Quimbele", "Quitexe", "Sanza Pombo", "Songo", "Uíge", "Zombo"],
            "Zaire": ["Cuimba", "Mbanza Kongo", "Nóqui", "Nzeto", "Soyo", "Tomboco"]
        };

        // Coordenadas aproximadas de cada província (para o mapa e radar)
        const provinceCoords = {
            "Bengo": [-8.58, 13.66], "Benguela": [-12.58, 13.41], "Bié": [-12.38, 17.55],
            "Cabinda": [-5.55, 12.20], "Cuando Cubango": [-15.50, 18.50], "Cuanza Norte": [-9.30, 14.70],
            "Cuanza Sul": [-10.80, 14.50], "Cunene": [-16.90, 15.50], "Huambo": [-12.77, 15.74],
            "Huíla": [-14.92, 13.49], "Icolo e Bengo": [-9.35, 13.75], "Luanda": [-8.84, 13.23],
            "Lunda Norte": [-8.50, 19.50], "Lunda Sul": [-10.00, 20.50], "Malanje": [-9.54, 16.34],
            "Moxico": [-13.50, 21.00], "Moxico Leste": [-13.00, 22.00], "Namibe": [-15.19, 12.15],
            "Uíge": [-7.61, 15.06], "Zaire": [-6.27, 14.24]
        };

        // =====================================================================
        // 3. ESTADO GLOBAL
        // =====================================================================
        let currentLang = localStorage.getItem('nexus_lang') || 'pt';
        let currentTheme = localStorage.getItem('nexus_theme') || 'light';
        let map, mapMarker;
        let radarChartInstance, reportRadarInstance, provinceBarInstance;
        let selectedProvince = '';
        let selectedMunicipality = '';
        let currentUserAvatar = localStorage.getItem('nexus_user_avatar') || 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop';
        let currentNexaAvatar = localStorage.getItem('nexus_nexa_avatar') || 'https://api.dicebear.com/7.x/bottts/svg?seed=NEXA&backgroundColor=8b5cf6';
        let attachedFiles = [];
        let orders = JSON.parse(localStorage.getItem('nexus_orders') || '[]');
        let chatHistory = JSON.parse(localStorage.getItem('nexus_chat_history') || '[]');
        let currentChatMessages = JSON.parse(localStorage.getItem('nexus_current_chat') || '[]');
        let voiceEnabled = true;
        let voiceGender = localStorage.getItem('nexus_voice_gender') || 'female';
        let voiceSpeed = parseFloat(localStorage.getItem('nexus_voice_speed') || '1');
        let voiceVolume = parseFloat(localStorage.getItem('nexus_voice_volume') || '1');
        let isListening = false;
        let recognition = null;
        let capturedMapImage = null;

        // =====================================================================
        // 4. FUNÇÕES DE TRADUÇÃO
        // =====================================================================
        function t(key) {
            return translations[currentLang]?.[key] || translations['pt'][key] || key;
        }

        function applyTranslations() {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[currentLang]?.[key]) {
                    if (el.tagName === 'OPTION') {
                        el.textContent = t(key);
                    } else if (el.children.length === 0 || el.tagName === 'SPAN' || el.tagName === 'LABEL' || el.tagName === 'H6' || el.tagName === 'H5' || el.tagName === 'H3' || el.tagName === 'P' || el.tagName === 'LI' || el.tagName === 'SMALL' || el.tagName === 'EM' || el.tagName === 'DIV' || el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'TH' || el.tagName === 'TD' || el.tagName === 'I') {
                        if (el.tagName === 'BUTTON' && el.querySelector('i')) {
                            el.childNodes.forEach(node => {
                                if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                                    node.textContent = ' ' + t(key) + ' ';
                                }
                            });
                        } else if (el.tagName === 'I') {
                        } else {
                            el.textContent = t(key);
                        }
                    } else {
                        el.textContent = t(key);
                    }
                }
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (translations[currentLang]?.[key]) {
                    el.placeholder = t(key);
                }
            });
            document.documentElement.lang = currentLang === 'pt' ? 'pt' : currentLang;
            document.getElementById('currentLangLabel').textContent = currentLang.toUpperCase();
            document.querySelectorAll('.lang-item').forEach(item => {
                item.classList.toggle('active', item.dataset.lang === currentLang);
            });
            // Atualizar select de províncias
            populateProvinces();
        }

        // =====================================================================
        // 5. NAVEGAÇÃO DE TABS
        // =====================================================================
        function activateTab(tabId) {
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('.sidebar .nav-link').forEach(n => n.classList.remove('active'));
            const pane = document.getElementById('tab-' + tabId);
            if (pane) pane.classList.add('active');
            const navLink = document.querySelector(`.sidebar .nav-link[data-tab="${tabId}"]`);
            if (navLink) navLink.classList.add('active');
            if (window.innerWidth <= 991) {
                document.getElementById('sidebar').classList.remove('mobile-open');
                document.getElementById('sidebarOverlay').classList.remove('visible');
            }
            if (tabId === 'relatorios') {
                setTimeout(initReportCharts, 100);
            }
            if (tabId === 'inicio' && map) {
                setTimeout(() => map.invalidateSize(), 100);
            }
        }
        window.activateTab = activateTab;

        // =====================================================================
        // 6. TEMA ESCURO / CLARO
        // =====================================================================
        function applyTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('nexus_theme', theme);
            const darkSwitch = document.getElementById('darkModeSwitch');
            if (darkSwitch) darkSwitch.checked = theme === 'dark';
        }

        // =====================================================================
        // 7. MAPA (LEAFLET)
        // =====================================================================
        function initMap() {
            if (map) return;
            map = L.map('map').setView([-12.5, 18.5], 6);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '© OpenStreetMap'
            }).addTo(map);
            mapMarker = L.marker([-12.5, 18.5], { draggable: true }).addTo(map)
                .bindPopup('Localização aproximada');

            map.on('click', function (e) {
                mapMarker.setLatLng(e.latlng);
                const lat = e.latlng.lat.toFixed(6);
                const lng = e.latlng.lng.toFixed(6);
                mapMarker.bindPopup(`Lat: ${lat}, Lng: ${lng}`).openPopup();
            });

            mapMarker.on('dragend', function (e) {
                const pos = mapMarker.getLatLng();
                mapMarker.bindPopup(`Lat: ${pos.lat.toFixed(6)}, Lng: ${pos.lng.toFixed(6)}`).openPopup();
            });
        }

        function updateMapToProvince(province) {
            const coords = provinceCoords[province];
            if (coords && map) {
                map.setView(coords, 8);
                mapMarker.setLatLng(coords);
                mapMarker.bindPopup(province).openPopup();
            }
        }

        // =====================================================================
        // 8. RADAR CHART
        // =====================================================================
        const radarDataByProvince = {
            "Malanje": [85, 45, 30, 60, 25],
            "Luanda": [70, 55, 40, 75, 35],
            "Benguela": [60, 50, 35, 65, 30],
            "Huambo": [65, 55, 45, 50, 40],
            "Huíla": [55, 60, 30, 70, 25],
            "Cabinda": [50, 45, 25, 55, 20],
            "Namibe": [45, 40, 20, 50, 15],
            "Uíge": [60, 35, 30, 45, 35],
            "Zaire": [55, 40, 25, 50, 30],
            "Bengo": [50, 45, 35, 40, 25],
            "Bié": [55, 50, 30, 45, 20],
            "Cuanza Norte": [45, 40, 25, 35, 20],
            "Cuanza Sul": [50, 45, 30, 40, 25],
            "Cunene": [40, 35, 20, 45, 15],
            "Cuando Cubango": [35, 30, 15, 40, 10],
            "Lunda Norte": [40, 35, 20, 35, 15],
            "Lunda Sul": [35, 30, 15, 30, 10],
            "Moxico": [30, 25, 15, 35, 10],
            "Moxico Leste": [30, 25, 10, 30, 10],
            "Icolo e Bengo": [45, 40, 25, 35, 20]
        };

        function initRadarChart(province) {
            const ctx = document.getElementById('radarChart');
            if (!ctx) return;
            const data = radarDataByProvince[province] || [50, 40, 30, 45, 25];
            const labels = [
                t('cat_hunger'), t('cat_misery'), t('cat_adoption'), t('cat_illness'), t('cat_elderly')
            ];
            if (radarChartInstance) radarChartInstance.destroy();
            radarChartInstance = new Chart(ctx, {
                type: 'radar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: province || t('radar_title'),
                        data: data,
                        backgroundColor: 'rgba(59,130,246,0.2)',
                        borderColor: 'rgba(59,130,246,0.9)',
                        borderWidth: 2,
                        pointBackgroundColor: '#3b82f6',
                        pointRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        r: {
                            beginAtZero: true,
                            max: 100,
                            ticks: { display: false, stepSize: 20 },
                            pointLabels: { font: { size: 10, family: 'Times New Roman' } },
                            grid: { color: 'rgba(0,0,0,0.1)' }
                        }
                    },
                    plugins: { legend: { display: false } }
                }
            });
        }

        function initReportCharts() {
            const catCtx = document.getElementById('reportRadarChart');
            if (catCtx) {
                const labels = [t('cat_hunger'), t('cat_misery'), t('cat_adoption'), t('cat_illness'), t('cat_elderly')];
                const data = [4500, 2800, 1200, 2500, 1540];
                if (reportRadarInstance) reportRadarInstance.destroy();
                reportRadarInstance = new Chart(catCtx, {
                    type: 'radar',
                    data: {
                        labels: labels,
                        datasets: [{
                            label: t('reports_by_category'),
                            data: data,
                            backgroundColor: 'rgba(16,185,129,0.2)',
                            borderColor: 'rgba(16,185,129,0.9)',
                            borderWidth: 2,
                            pointBackgroundColor: '#10b981',
                            pointRadius: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            r: {
                                beginAtZero: true,
                                ticks: { display: false },
                                pointLabels: { font: { size: 10, family: 'Times New Roman' } },
                                grid: { color: 'rgba(0,0,0,0.1)' }
                            }
                        },
                        plugins: { legend: { display: false } }
                    }
                });
            }
            const provCtx = document.getElementById('provinceBarChart');
            if (provCtx) {
                const labels = Object.keys(angolaData).slice(0, 10);
                const data = [1200, 3500, 800, 600, 400, 500, 450, 300, 700, 550];
                if (provinceBarInstance) provinceBarInstance.destroy();
                provinceBarInstance = new Chart(provCtx, {
                    type: 'bar',
                    data: {
                        labels: labels,
                        datasets: [{
                            label: t('reports_by_province'),
                            data: data,
                            backgroundColor: 'rgba(139,92,246,0.6)',
                            borderColor: 'rgba(139,92,246,1)',
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            y: { beginAtZero: true, ticks: { font: { size: 9, family: 'Times New Roman' } } },
                            x: { ticks: { font: { size: 8, family: 'Times New Roman' }, maxRotation: 45 } }
                        },
                        plugins: { legend: { display: false } }
                    }
                });
            }
        }

        // =====================================================================
        // 9. PROVÍNCIAS E MUNICÍPIOS
        // =====================================================================
        function populateProvinces() {
            const select = document.getElementById('provinciaSelect');
            if (!select) return;
            const currentVal = select.value;
            select.innerHTML = `<option value="">${t('placeholder_select_province')}</option>`;
            Object.keys(angolaData).sort().forEach(prov => {
                const opt = document.createElement('option');
                opt.value = prov;
                opt.textContent = prov;
                select.appendChild(opt);
            });
            if (currentVal && angolaData[currentVal]) {
                select.value = currentVal;
                populateMunicipalities(currentVal);
            }
        }

        function populateMunicipalities(province) {
            const select = document.getElementById('municipioSelect');
            if (!select) return;
            select.innerHTML = '';
            if (!province || !angolaData[province]) {
                select.innerHTML = `<option value="">${t('placeholder_select_municipality')}</option>`;
                select.disabled = true;
                return;
            }
            select.disabled = false;
            select.innerHTML = `<option value="">${t('label_municipality')}...</option>`;
            angolaData[province].forEach(mun => {
                const opt = document.createElement('option');
                opt.value = mun;
                opt.textContent = mun;
                select.appendChild(opt);
            });
            updateMapToProvince(province);
            initRadarChart(province);
        }

        // =====================================================================
        // 10. GPS
        // =====================================================================
        function getGPSLocation(callback) {
            if (!navigator.geolocation) {
                alert(t('gps_error'));
                return;
            }
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;
                    if (map && mapMarker) {
                        map.setView([lat, lng], 13);
                        mapMarker.setLatLng([lat, lng]);
                        mapMarker.bindPopup(t('gps_success')).openPopup();
                    }
                    if (callback) callback(lat, lng);
                    alert(t('gps_success'));
                },
                () => { alert(t('gps_error')); },
                { enableHighAccuracy: true, timeout: 10000 }
            );
        }

        // =====================================================================
        // 11. UPLOAD DE FICHEIROS (máx. 10MB)
        // =====================================================================
        const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

        function handleFiles(files, listContainerId) {
            const container = document.getElementById(listContainerId);
            if (!container) return;
            for (const file of files) {
                if (file.size > MAX_FILE_SIZE) {
                    alert(t('err_file_too_large') + ' (' + file.name + ')');
                    continue;
                }
                attachedFiles.push(file);
                const item = document.createElement('div');
                item.className = 'file-item';
                item.innerHTML = `
                    <i class="fa-solid fa-file"></i>
                    <span class="file-name">${file.name}</span>
                    <span class="file-size">${(file.size / 1024).toFixed(0)} KB</span>
                    <button class="remove-file" title="${t('remove_file')}"><i class="fa-solid fa-xmark"></i></button>
                `;
                item.querySelector('.remove-file').addEventListener('click', () => {
                    const idx = attachedFiles.indexOf(file);
                    if (idx > -1) attachedFiles.splice(idx, 1);
                    item.remove();
                });
                container.appendChild(item);
            }
        }

        function setupUploadArea(areaId, inputId, listId) {
            const area = document.getElementById(areaId);
            const input = document.getElementById(inputId);
            if (!area || !input) return;
            area.addEventListener('click', () => input.click());
            input.addEventListener('change', (e) => handleFiles(e.target.files, listId));
            area.addEventListener('dragover', (e) => { e.preventDefault(); area.classList.add('dragover'); });
            area.addEventListener('dragleave', () => area.classList.remove('dragover'));
            area.addEventListener('drop', (e) => {
                e.preventDefault();
                area.classList.remove('dragover');
                handleFiles(e.dataTransfer.files, listId);
            });
        }

        // =====================================================================
        // 12. CAPTURA DO MAPA (html2canvas)
        // =====================================================================
        function captureMap() {
            const mapWrapper = document.querySelector('#mapCard .map-wrapper');
            if (!mapWrapper) return;
            html2canvas(mapWrapper, { useCORS: true, scale: 2 }).then(canvas => {
                canvas.toBlob(blob => {
                    if (blob) {
                        const file = new File([blob], 'mapa-capturado.png', { type: 'image/png' });
                        attachedFiles.push(file);
                        const container = document.getElementById('fileListRegistar');
                        if (container) {
                            const item = document.createElement('div');
                            item.className = 'file-item';
                            item.innerHTML = `
                                <i class="fa-solid fa-map"></i>
                                <span class="file-name">mapa-capturado.png</span>
                                <span class="file-size">${(file.size / 1024).toFixed(0)} KB</span>
                                <button class="remove-file" title="${t('remove_file')}"><i class="fa-solid fa-xmark"></i></button>
                            `;
                            item.querySelector('.remove-file').addEventListener('click', () => {
                                const idx = attachedFiles.indexOf(file);
                                if (idx > -1) attachedFiles.splice(idx, 1);
                                item.remove();
                            });
                            container.appendChild(item);
                        }
                        const status = document.getElementById('mapCaptureStatus');
                        if (status) status.textContent = t('capture_success');
                        setTimeout(() => { if (status) status.textContent = ''; }, 3000);
                    }
                });
            }).catch(() => {
                const status = document.getElementById('mapCaptureStatus');
                if (status) status.textContent = t('capture_error');
            });
        }

        // =====================================================================
        // 13. GERAÇÃO DE REFERÊNCIA ÚNICA
        // =====================================================================
        function generateReference() {
            const now = new Date();
            const year = now.getFullYear();
            const random = Math.floor(Math.random() * 900000) + 100000;
            return `NH-${year}-${random}`;
        }

        // =====================================================================
        // 14. REGISTO DE PEDIDOS
        // =====================================================================
        function submitOrder(e) {
            e.preventDefault();
            const category = document.getElementById('categoriaSelect')?.value;
            const beneficiaries = document.getElementById('beneficiariosInput')?.value || '1';
            const province = document.getElementById('provinciaSelect')?.value;
            const municipality = document.getElementById('municipioSelect')?.value;
            const naoSabe = document.getElementById('naoSabeMunicipio')?.checked;
            const manualLocation = document.getElementById('localizacaoManual')?.value || '';
            const description = document.getElementById('descricaoInput')?.value || '';

            if (!category) { alert(t('err_category_required')); return; }
            if (!description.trim()) { alert(t('err_description_required')); return; }
            if (!province) { alert(t('err_invalid_location')); return; }
            if (!naoSabe && !municipality) { alert(t('err_invalid_location')); return; }

            const ref = generateReference();
            const order = {
                ref: ref,
                category: category,
                beneficiaries: beneficiaries,
                province: province,
                municipality: naoSabe ? '(não informado)' : municipality,
                manualLocation: manualLocation,
                description: description,
                date: new Date().toLocaleDateString('pt-PT'),
                status: 'submitted',
                files: attachedFiles.map(f => f.name),
                createdAt: new Date().toISOString()
            };
            orders.push(order);
            localStorage.setItem('nexus_orders', JSON.stringify(orders));
            renderOrders();
            attachedFiles = [];
            document.getElementById('fileListRegistar').innerHTML = '';
            alert(t('order_submitted') + ref);
            document.getElementById('registerForm').reset();
            activateTab('pedidos');
        }

        function renderOrders() {
            const tbody = document.getElementById('ordersTableBody');
            if (!tbody) return;
            if (orders.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">${currentLang === 'pt' ? 'Nenhum pedido registado.' : currentLang === 'en' ? 'No requests registered.' : currentLang === 'fr' ? 'Aucune demande enregistrée.' : 'Ninguna solicitud registrada.'}</td></tr>`;
                return;
            }
            tbody.innerHTML = '';
            orders.slice().reverse().forEach(order => {
                const tr = document.createElement('tr');
                const statusLabel = t('status_' + (order.status === 'submitted' ? 'analysis' : order.status));
                const badgeClass = order.status === 'submitted' ? 'bg-warning text-dark' :
                                   order.status === 'forwarded' ? 'bg-info text-dark' :
                                   order.status === 'received' ? 'bg-primary' :
                                   order.status === 'in_progress' ? 'bg-secondary' :
                                   order.status === 'resolved' ? 'bg-success' : 'bg-warning text-dark';
                tr.innerHTML = `
                    <td><strong>${order.ref}</strong></td>
                    <td>${t('opt_' + order.category) || order.category}</td>
                    <td>${order.date}</td>
                    <td><span class="badge ${badgeClass}">${statusLabel}</span></td>
                    <td><button class="btn btn-sm btn-outline-primary">${t('btn_details')}</button></td>
                `;
                tr.querySelector('button').addEventListener('click', () => showOrderDetails(order));
                tbody.appendChild(tr);
            });
        }

        function showOrderDetails(order) {
            alert(`${order.ref}\n${t('th_cat')}: ${order.category}\n${t('th_date')}: ${order.date}\n${t('label_province')}: ${order.province}\n${t('label_municipality')}: ${order.municipality}\n${t('th_status')}: ${order.status}\n\n${order.description}`);
        }

        // =====================================================================
        // 15. AVATARES (GALERIA + UPLOAD)
        // =====================================================================
        const avatarGallery = [
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Maria&backgroundColor=ffd5dc',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Joao&backgroundColor=c0aede',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Ana&backgroundColor=b6e3f4',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Pedro&backgroundColor=d1d4f9',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Lucia&backgroundColor=ffdfbf',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Carlos&backgroundColor=c0aede',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Teresa&backgroundColor=ffd5dc',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Manuel&backgroundColor=b6e3f4',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Fatima&backgroundColor=d1d4f9',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Antonio&backgroundColor=ffdfbf',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Beatriz&backgroundColor=c0aede',
            'https://api.dicebear.com/7.x/adventurer/svg?seed=Jose&backgroundColor=ffd5dc'
        ];

        const nexaAvatarGallery = [
            'https://api.dicebear.com/7.x/bottts/svg?seed=NEXA&backgroundColor=8b5cf6',
            'https://api.dicebear.com/7.x/bottts/svg?seed=Nexa1&backgroundColor=3b82f6',
            'https://api.dicebear.com/7.x/bottts/svg?seed=Nexa2&backgroundColor=10b981',
            'https://api.dicebear.com/7.x/bottts/svg?seed=Nexa3&backgroundColor=f59e0b',
            'https://api.dicebear.com/7.x/bottts/svg?seed=Nexa4&backgroundColor=ef4444',
            'https://api.dicebear.com/7.x/bottts/svg?seed=Nexa5&backgroundColor=8b5cf6',
            'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Nexa&backgroundColor=8b5cf6',
            'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Robo&backgroundColor=3b82f6'
        ];

        function renderAvatarGallery() {
            const gallery = document.getElementById('avatarGallery');
            if (!gallery) return;
            gallery.innerHTML = '';
            avatarGallery.forEach(url => {
                const img = document.createElement('img');
                img.src = url;
                img.className = 'avatar-gallery-item';
                img.alt = 'Avatar';
                img.title = 'Selecionar avatar';
                if (url === currentUserAvatar) img.classList.add('selected');
                img.addEventListener('click', () => {
                    currentUserAvatar = url;
                    localStorage.setItem('nexus_user_avatar', url);
                    updateAllUserAvatars();
                    document.querySelectorAll('#avatarGallery .avatar-gallery-item').forEach(i => i.classList.remove('selected'));
                    img.classList.add('selected');
                });
                gallery.appendChild(img);
            });
        }

        function renderNexaAvatarGallery() {
            const gallery = document.getElementById('nexaAvatarGallery');
            if (!gallery) return;
            gallery.innerHTML = '';
            nexaAvatarGallery.forEach(url => {
                const img = document.createElement('img');
                img.src = url;
                img.className = 'avatar-gallery-item';
                img.alt = 'Avatar NEXA';
                img.title = 'Selecionar avatar da NEXA';
                if (url === currentNexaAvatar) img.classList.add('selected');
                img.addEventListener('click', () => {
                    currentNexaAvatar = url;
                    localStorage.setItem('nexus_nexa_avatar', url);
                    updateAllNexaAvatars();
                    document.querySelectorAll('#nexaAvatarGallery .avatar-gallery-item').forEach(i => i.classList.remove('selected'));
                    img.classList.add('selected');
                });
                gallery.appendChild(img);
            });
        }

        function updateAllUserAvatars() {
            document.getElementById('topAvatar').src = currentUserAvatar;
            document.getElementById('sidebarUserAvatar').src = currentUserAvatar;
            document.getElementById('avatarModalImg').src = currentUserAvatar;
            document.querySelectorAll('.msg.user .mini-avatar').forEach(img => img.src = currentUserAvatar);
        }

        function updateAllNexaAvatars() {
            const nexaHeader = document.getElementById('nexaHeaderAvatar');
            if (nexaHeader) nexaHeader.src = currentNexaAvatar;
            const fab = document.getElementById('fabChatMain');
            if (fab) fab.innerHTML = `<img src="${currentNexaAvatar}" alt="NEXA" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
            document.querySelectorAll('.msg.bot .mini-avatar.nexa-mini').forEach(img => img.src = currentNexaAvatar);
        }

        // =====================================================================
        // 16. CHATBOT MELHORADO (separação: interpretação → classificação → pesquisa → apresentação)
        // =====================================================================
        const categoryKeywords = {
            alimentacao: ['fome', 'comida', 'aliment', 'comer', 'refei', 'nutri', 'cesta', 'cestas', 'faminta'],
            miseria: ['miséria', 'miseria', 'casa', 'habita', 'moradia', 'telhado', 'desastre', 'destruída', 'destruida', 'abrigo'],
            adocao: ['adoção', 'adocao', 'criança', 'crianca', 'orfão', 'orfao', 'proteção', 'protecao', 'abandono'],
            enfermidade: ['doença', 'doenca', 'enferm', 'médic', 'medic', 'hospital', 'remédio', 'remedio', 'saúde', 'saude', 'tratamento'],
            lar_idosos: ['idoso', 'idosa', 'lar', 'terceira idade', 'velhice', 'abandonado'],
            educacao: ['educação', 'educacao', 'escola', 'estudar', 'material escolar', 'uniforme'],
            emprego: ['emprego', 'trabalho', 'desempregado', 'renda', 'sustento']
        };

        const institutionDirectory = [
            { name: 'Cruz Vermelha de Angola', categories: ['alimentacao', 'enfermidade', 'miseria'], provinces: ['Luanda', 'Benguela', 'Huambo', 'Huíla'], services: 'Assistência humanitária, saúde, alimentação', availability: 'Seg-Sex 8h-16h', verified: true, contact: 'cruzvermelha.org.ao' },
            { name: 'INAC — Instituto Nacional da Criança', categories: ['adocao', 'alimentacao'], provinces: ['Luanda'], services: 'Proteção infantil, apoio alimentar', availability: 'Seg-Sex 8h-15h', verified: true, contact: '15015 / 116' },
            { name: 'Associação Natureza do Amor', categories: ['alimentacao', 'miseria', 'lar_idosos'], provinces: ['Luanda', 'Bengo'], services: 'Distribuição de alimentos, apoio habitacional', availability: 'Seg-Sáb 9h-17h', verified: true, contact: '+244 923 402 772' },
            { name: 'Amizade Angola', categories: ['enfermidade', 'educacao'], provinces: ['Luanda', 'Benguela'], services: 'Apoio médico, educação', availability: 'Seg-Sex 8h-16h', verified: true, contact: 'info@amizadesocial.org' },
            { name: 'Fundação Esperança', categories: ['alimentacao', 'adocao', 'educacao'], provinces: ['Malanje', 'Luanda', 'Huambo'], services: 'Apoio alimentar, proteção infantil, educação', availability: 'Seg-Sex 9h-15h', verified: true, contact: 'fundacaoesperanca.ao' },
            { name: 'TV Zimbo — Fala Angola', categories: ['alimentacao', 'miseria', 'enfermidade', 'adocao'], provinces: ['Luanda', 'Benguela', 'Huambo', 'Huíla', 'Malanje'], services: 'Denúncias e encaminhamento social', availability: '24h (linha de denúncia)', verified: true, contact: '+244 923 167 647' }
        ];

        function interpretNeed(text) {
            const lower = text.toLowerCase();
            const scores = {};
            for (const [cat, keywords] of Object.entries(categoryKeywords)) {
                scores[cat] = keywords.filter(kw => lower.includes(kw)).length;
            }
            let bestCat = null, bestScore = 0;
            for (const [cat, score] of Object.entries(scores)) {
                if (score > bestScore) { bestScore = score; bestCat = cat; }
            }
            return { category: bestCat, confidence: bestScore > 0 ? 'alta' : 'baixa', scores };
        }

        function searchInstitutions(category, province) {
            return institutionDirectory.filter(inst => {
                const catMatch = inst.categories.includes(category);
                const provMatch = !province || inst.provinces.includes(province);
                return catMatch && provMatch;
            });
        }

        function buildBotResponse(userText) {
            const interpretation = interpretNeed(userText);
            const province = document.getElementById('provinciaSelect')?.value || '';
            let response = '';

            if (interpretation.category) {
                const institutions = searchInstitutions(interpretation.category, province);
                const catLabel = t('opt_' + interpretation.category) || interpretation.category;
                response += `${t('nexa_cat')} ${catLabel}. `;
                if (institutions.length > 0) {
                    response += `\n\n${t('nexa_org_suggestion')}\n`;
                    institutions.forEach(inst => {
                        response += `• ${inst.name} — ${inst.services} (${t('nexa_availability')}${inst.availability}; ${t('nexa_verified')}${inst.verified ? '✓' : '✗'})\n`;
                    });
                } else {
                    response += `\n\n${t('nexa_fallback')}`;
                }
            } else if (userText.toLowerCase().match(/obrigad|agradec|thanks|merci|gracias/)) {
                response = t('nexa_thanks');
            } else if (userText.toLowerCase().match(/olá|ola|bom dia|boa tarde|boa noite|hello|hi|bonjour|hola/)) {
                response = t('nexa_greeting');
            } else {
                response = t('nexa_fallback');
            }
            return response;
        }

        function appendMessage(sender, text) {
            const chatBody = document.getElementById('chatBody');
            if (!chatBody) return;
            const msgDiv = document.createElement('div');
            msgDiv.className = 'msg ' + sender;
            if (sender === 'bot') {
                msgDiv.innerHTML = `
                    <img src="${currentNexaAvatar}" alt="NEXA" class="mini-avatar nexa-mini">
                    <div class="bubble">${text.replace(/\n/g, '<br>')}</div>
                `;
            } else {
                msgDiv.innerHTML = `
                    <div class="bubble">${text.replace(/\n/g, '<br>')}</div>
                    <img src="${currentUserAvatar}" alt="User" class="mini-avatar">
                `;
            }
            chatBody.appendChild(msgDiv);
            chatBody.scrollTop = chatBody.scrollHeight;

            currentChatMessages.push({ sender, text, time: new Date().toISOString() });
            localStorage.setItem('nexus_current_chat', JSON.stringify(currentChatMessages));
        }

        function sendMessage() {
            const input = document.getElementById('chatInput');
            if (!input) return;
            const text = input.value.trim();
            if (!text) return;
            appendMessage('user', text);
            input.value = '';
            setTimeout(() => {
                const reply = buildBotResponse(text);
                appendMessage('bot', reply);
                if (voiceEnabled) speakText(reply);
            }, 500);
        }

        // =====================================================================
        // 17. VOZ (speechSynthesis — preferência PT-AO, feminina)
        // =====================================================================
        function getPreferredVoice() {
            const voices = window.speechSynthesis?.getVoices() || [];
            const langPriority = ['pt-AO', 'pt-PT', 'pt-BR', 'pt'];
            let candidates = [];
            for (const lang of langPriority) {
                candidates = voices.filter(v => v.lang.startsWith(lang));
                if (candidates.length > 0) break;
            }
            if (candidates.length === 0) return null;
            const femaleNames = ['maria', 'helena', 'ana', 'joana', 'beatriz', 'lucia', 'amelia', 'zira', 'samantha', 'victoria', 'female'];
            if (voiceGender === 'female') {
                const female = candidates.find(v => femaleNames.some(n => v.name.toLowerCase().includes(n)));
                if (female) return female;
            } else {
                const maleNames = ['joao', 'joão', 'pedro', 'carlos', 'manuel', 'ricardo', 'male'];
                const male = candidates.find(v => maleNames.some(n => v.name.toLowerCase().includes(n)));
                if (male) return male;
            }
            return candidates[0];
        }

        function speakText(text) {
            if (!window.speechSynthesis) {
                document.getElementById('voiceUnavailableMsg').style.display = 'block';
                return;
            }
            const clean = text.replace(/[•✓✗]/g, '').replace(/<[^>]*>/g, '').replace(/\n/g, '. ');
            if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(clean);
            const voice = getPreferredVoice();
            if (!voice) {
                document.getElementById('voiceUnavailableMsg').style.display = 'block';
                return;
            }
            document.getElementById('voiceUnavailableMsg').style.display = 'none';
            utter.voice = voice;
            utter.lang = voice.lang;
            utter.rate = voiceSpeed;
            utter.volume = voiceVolume;
            utter.pitch = voiceGender === 'female' ? 1.1 : 0.9;
            window.speechSynthesis.speak(utter);
        }

        function stopSpeaking() {
            if (window.speechSynthesis) window.speechSynthesis.cancel();
        }

        // =====================================================================
        // 18. HISTÓRICO DE CHAT
        // =====================================================================
        function saveCurrentChat() {
            if (currentChatMessages.length === 0) return;
            const existing = chatHistory.find(h => h.id === currentChatMessages[0].time);
            if (!existing) {
                chatHistory.push({
                    id: currentChatMessages[0].time,
                    title: currentChatMessages[0].text.slice(0, 40) + '...',
                    messages: [...currentChatMessages],
                    date: new Date().toLocaleString()
                });
                localStorage.setItem('nexus_chat_history', JSON.stringify(chatHistory));
            }
        }

        function renderChatHistory() {
            const list = document.getElementById('chatHistoryList');
            if (!list) return;
            if (chatHistory.length === 0) {
                list.innerHTML = `<li class="empty-history"><i class="fa-regular fa-comments fa-2x mb-2 d-block"></i>${t('history_empty')}</li>`;
                return;
            }
            list.innerHTML = '';
            chatHistory.slice().reverse().forEach(h => {
                const li = document.createElement('li');
                li.className = 'chat-history-item';
                li.innerHTML = `
                    <div>
                        <div>${h.title}</div>
                        <div class="date">${h.date}</div>
                    </div>
                    <button class="delete-btn" title="${t('remove_file')}"><i class="fa-solid fa-trash-can"></i></button>
                `;
                li.querySelector('.delete-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    chatHistory = chatHistory.filter(c => c.id !== h.id);
                    localStorage.setItem('nexus_chat_history', JSON.stringify(chatHistory));
                    renderChatHistory();
                });
                li.addEventListener('click', () => {
                    currentChatMessages = [...h.messages];
                    localStorage.setItem('nexus_current_chat', JSON.stringify(currentChatMessages));
                    const chatBody = document.getElementById('chatBody');
                    chatBody.innerHTML = '';
                    h.messages.forEach(m => {
                        const msgDiv = document.createElement('div');
                        msgDiv.className = 'msg ' + m.sender;
                        if (m.sender === 'bot') {
                            msgDiv.innerHTML = `<img src="${currentNexaAvatar}" alt="NEXA" class="mini-avatar nexa-mini"><div class="bubble">${m.text.replace(/\n/g, '<br>')}</div>`;
                        } else {
                            msgDiv.innerHTML = `<div class="bubble">${m.text.replace(/\n/g, '<br>')}</div><img src="${currentUserAvatar}" alt="User" class="mini-avatar">`;
                        }
                        chatBody.appendChild(msgDiv);
                    });
                    document.getElementById('chatHistoryPanel').classList.remove('visible');
                });
                list.appendChild(li);
            });
        }

        // =====================================================================
        // 19. RECONHECIMENTO DE VOZ (SpeechRecognition)
        // =====================================================================
        function setupVoiceRecognition() {
            const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (!SR) return;
            recognition = new SR();
            recognition.lang = 'pt-PT';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;
            recognition.onresult = (event) => {
                const text = event.results[0][0].transcript;
                document.getElementById('chatInput').value = text;
                sendMessage();
            };
            recognition.onend = () => {
                isListening = false;
                const micBtn = document.getElementById('micBtn');
                if (micBtn) micBtn.classList.remove('listening');
            };
            recognition.onerror = () => {
                isListening = false;
                const micBtn = document.getElementById('micBtn');
                if (micBtn) micBtn.classList.remove('listening');
            };
        }

        // =====================================================================
        // 20. INICIALIZAÇÃO GERAL (DOMContentLoaded)
        // =====================================================================
        document.addEventListener('DOMContentLoaded', function () {
            // Tema
            applyTheme(currentTheme);

            // Traduções
            applyTranslations();

            // Navegação
            document.querySelectorAll('.sidebar .nav-link[data-tab]').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    activateTab(link.dataset.tab);
                });
            });

            // Sidebar collapse
            const collapseBtn = document.getElementById('collapseSidebarBtn');
            if (collapseBtn) {
                collapseBtn.addEventListener('click', () => {
                    document.getElementById('sidebar').classList.toggle('collapsed');
                    document.getElementById('mainContent').classList.toggle('expanded');
                });
            }

            // Hamburger mobile
            const hamburgerBtn = document.getElementById('hamburgerBtn');
            const sidebar = document.getElementById('sidebar');
            const sidebarOverlay = document.getElementById('sidebarOverlay');
            if (hamburgerBtn) {
                hamburgerBtn.addEventListener('click', () => {
                    sidebar.classList.add('mobile-open');
                    sidebarOverlay.classList.add('visible');
                });
            }
            if (sidebarOverlay) {
                sidebarOverlay.addEventListener('click', () => {
                    sidebar.classList.remove('mobile-open');
                    sidebarOverlay.classList.remove('visible');
                });
            }

            // Tema toggle
            const themeToggle = document.getElementById('themeToggle');
            if (themeToggle) {
                themeToggle.addEventListener('click', () => {
                    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
                    applyTheme(currentTheme);
                });
            }
            const darkSwitch = document.getElementById('darkModeSwitch');
            if (darkSwitch) {
                darkSwitch.addEventListener('change', () => {
                    currentTheme = darkSwitch.checked ? 'dark' : 'light';
                    applyTheme(currentTheme);
                });
            }

            // Lang dropdown
            const langBtn = document.getElementById('langBtn');
            const langMenu = document.getElementById('langMenu');
            if (langBtn && langMenu) {
                langBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    langMenu.classList.toggle('show');
                });
                document.addEventListener('click', (e) => {
                    if (!e.target.closest('#langDropdown')) langMenu.classList.remove('show');
                });
                document.querySelectorAll('.lang-item').forEach(item => {
                    item.addEventListener('click', () => {
                        currentLang = item.dataset.lang;
                        localStorage.setItem('nexus_lang', currentLang);
                        applyTranslations();
                        if (selectedProvince) initRadarChart(selectedProvince);
                        langMenu.classList.remove('show');
                    });
                });
            }

            // Mapa
            initMap();
            setTimeout(() => { if (map) map.invalidateSize(); }, 300);

            // Botões do mapa
            const btnMyLocation = document.getElementById('btnMyLocation');
            if (btnMyLocation) btnMyLocation.addEventListener('click', () => getGPSLocation());
            const btnCenterAngola = document.getElementById('btnCenterAngola');
            if (btnCenterAngola) btnCenterAngola.addEventListener('click', () => {
                if (map) { map.setView([-12.5, 18.5], 6); if (mapMarker) mapMarker.setLatLng([-12.5, 18.5]); }
            });
            const btnCaptureMap = document.getElementById('btnCaptureMap');
            if (btnCaptureMap) btnCaptureMap.addEventListener('click', captureMap);

            // Províncias
            const provinciaSelect = document.getElementById('provinciaSelect');
            const municipioSelect = document.getElementById('municipioSelect');
            const naoSabeCheckbox = document.getElementById('naoSabeMunicipio');
            if (provinciaSelect) {
                provinciaSelect.addEventListener('change', () => {
                    selectedProvince = provinciaSelect.value;
                    selectedMunicipality = '';
                    if (selectedProvince) {
                        populateMunicipalities(selectedProvince);
                        initRadarChart(selectedProvince);
                    } else {
                        if (municipioSelect) {
                            municipioSelect.innerHTML = `<option value="">${t('placeholder_select_municipality')}</option>`;
                            municipioSelect.disabled = true;
                        }
                        initRadarChart('');
                    }
                });
            }
            if (municipioSelect) {
                municipioSelect.addEventListener('change', () => {
                    selectedMunicipality = municipioSelect.value;
                });
            }
            if (naoSabeCheckbox) {
                naoSabeCheckbox.addEventListener('change', () => {
                    if (municipioSelect) municipioSelect.disabled = naoSabeCheckbox.checked;
                });
            }

            // GPS no formulário
            const btnGetLocationRegistar = document.getElementById('btnGetLocationRegistar');
            if (btnGetLocationRegistar) btnGetLocationRegistar.addEventListener('click', () => getGPSLocation());
            const btnGetLocationInicio = document.getElementById('btnGetLocationInicio');
            if (btnGetLocationInicio) btnGetLocationInicio.addEventListener('click', () => getGPSLocation());
            const btnValidateLocation = document.getElementById('btnValidateLocation');
            if (btnValidateLocation) {
                btnValidateLocation.addEventListener('click', () => {
                    const prov = document.getElementById('provinciaSelect')?.value;
                    const muni = document.getElementById('municipioSelect')?.value;
                    const naoSabe = document.getElementById('naoSabeMunicipio')?.checked;
                    const msg = document.getElementById('locationValidationMsg');
                    if (!prov) {
                        if (msg) { msg.textContent = t('err_invalid_location'); msg.className = 'small mt-2 text-danger'; }
                        return;
                    }
                    if (!naoSabe && !muni) {
                        if (msg) { msg.textContent = t('err_invalid_location'); msg.className = 'small mt-2 text-danger'; }
                        return;
                    }
                    if (msg) { msg.textContent = t('location_validated'); msg.className = 'small mt-2 text-success'; }
                });
            }

            // Upload de ficheiros
            setupUploadArea('uploadAreaInicio', 'fileInputInicio', 'fileListInicio');
            setupUploadArea('uploadAreaRegistar', 'fileInputRegistar', 'fileListRegistar');

            // Formulário de registo
            const registerForm = document.getElementById('registerForm');
            if (registerForm) registerForm.addEventListener('submit', submitOrder);

            // Tabela de pedidos
            renderOrders();

            // Avatares
            renderAvatarGallery();
            renderNexaAvatarGallery();
            updateAllUserAvatars();
            updateAllNexaAvatars();

            // Upload de avatar do utilizador
            const avatarUploadBtn = document.getElementById('avatarUploadBtn');
            const avatarUploadInput = document.getElementById('avatarUploadInput');
            if (avatarUploadBtn && avatarUploadInput) {
                avatarUploadBtn.addEventListener('click', () => avatarUploadInput.click());
                avatarUploadInput.addEventListener('change', (e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    if (file.size > MAX_FILE_SIZE) { alert(t('err_file_too_large')); return; }
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                        currentUserAvatar = ev.target.result;
                        localStorage.setItem('nexus_user_avatar', currentUserAvatar);
                        updateAllUserAvatars();
                    };
                    reader.readAsDataURL(file);
                });
            }

            // Upload de avatar da NEXA
            const nexaAvatarUploadBtn = document.getElementById('nexaAvatarUploadBtn');
            const nexaAvatarUploadInput = document.getElementById('nexaAvatarUploadInput');
            if (nexaAvatarUploadBtn && nexaAvatarUploadInput) {
                nexaAvatarUploadBtn.addEventListener('click', () => nexaAvatarUploadInput.click());
                nexaAvatarUploadInput.addEventListener('change', (e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    if (file.size > MAX_FILE_SIZE) { alert(t('err_file_too_large')); return; }
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                        currentNexaAvatar = ev.target.result;
                        localStorage.setItem('nexus_nexa_avatar', currentNexaAvatar);
                        updateAllNexaAvatars();
                    };
                    reader.readAsDataURL(file);
                });
            }

            // Modal do avatar (clique no avatar do topo)
            const topAvatar = document.getElementById('topAvatar');
            if (topAvatar) {
                topAvatar.addEventListener('click', () => {
                    new bootstrap.Modal(document.getElementById('avatarModal')).show();
                });
            }

            // Chat
            const chatModal = document.getElementById('chatModal');
            if (chatModal) {
                chatModal.addEventListener('show.bs.modal', () => {
                    setTimeout(() => {
                        document.getElementById('chatFabStack').classList.add('visible');
                        if (currentChatMessages.length === 0) {
                            appendMessage('bot', t('nexa_greeting'));
                        }
                    }, 300);
                });
                chatModal.addEventListener('hide.bs.modal', () => {
                    saveCurrentChat();
                    stopSpeaking();
                });
            }

            const sendBtn = document.getElementById('sendBtn');
            if (sendBtn) sendBtn.addEventListener('click', sendMessage);
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                chatInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') { e.preventDefault(); sendMessage(); }
                });
            }

            // Microfone
            setupVoiceRecognition();
            const micBtn = document.getElementById('micBtn');
            if (micBtn) {
                micBtn.addEventListener('click', () => {
                    if (!recognition) { alert(t('voice_unavailable')); return; }
                    if (isListening) { recognition.stop(); isListening = false; micBtn.classList.remove('listening'); }
                    else { recognition.start(); isListening = true; micBtn.classList.add('listening'); }
                });
            }

            // Toggle de voz no chat
            const voiceOutputToggle = document.getElementById('voiceOutputToggle');
            if (voiceOutputToggle) {
                voiceOutputToggle.checked = voiceEnabled;
                voiceOutputToggle.addEventListener('change', () => {
                    voiceEnabled = voiceOutputToggle.checked;
                    if (!voiceEnabled) stopSpeaking();
                });
            }
            const stopSpeakingBtn = document.getElementById('stopSpeakingBtn');
            if (stopSpeakingBtn) stopSpeakingBtn.addEventListener('click', stopSpeaking);

            // FABs do chat
            const fabHistory = document.getElementById('fabHistory');
            if (fabHistory) fabHistory.addEventListener('click', () => {
                renderChatHistory();
                document.getElementById('chatHistoryPanel').classList.add('visible');
            });
            const closeHistoryBtn = document.getElementById('closeHistoryBtn');
            if (closeHistoryBtn) closeHistoryBtn.addEventListener('click', () => {
                document.getElementById('chatHistoryPanel').classList.remove('visible');
            });
            const fabClearHistory = document.getElementById('fabClearHistory');
            if (fabClearHistory) fabClearHistory.addEventListener('click', () => {
                if (confirm(currentLang === 'pt' ? 'Limpar todas as conversas?' : 'Clear all conversations?')) {
                    chatHistory = [];
                    currentChatMessages = [];
                    localStorage.removeItem('nexus_chat_history');
                    localStorage.removeItem('nexus_current_chat');
                    document.getElementById('chatBody').innerHTML = '';
                    appendMessage('bot', t('nexa_greeting'));
                    renderChatHistory();
                }
            });
            const fabVoiceToggleModal = document.getElementById('fabVoiceToggleModal');
            if (fabVoiceToggleModal) fabVoiceToggleModal.addEventListener('click', () => {
                voiceEnabled = !voiceEnabled;
                const toggle = document.getElementById('voiceOutputToggle');
                if (toggle) toggle.checked = voiceEnabled;
                if (!voiceEnabled) stopSpeaking();
            });
            const fabSpecialistModal = document.getElementById('fabSpecialistModal');
            if (fabSpecialistModal) fabSpecialistModal.addEventListener('click', () => {
                appendMessage('bot', currentLang === 'pt' ? 'A encaminhar para um especialista humano... Por favor, aguarde.' : 'Forwarding to a human specialist... Please wait.');
            });

            // Configurações de voz
            const voiceGenderSelect = document.getElementById('voiceGenderSelect');
            if (voiceGenderSelect) {
                voiceGenderSelect.value = voiceGender;
                voiceGenderSelect.addEventListener('change', () => {
                    voiceGender = voiceGenderSelect.value;
                    localStorage.setItem('nexus_voice_gender', voiceGender);
                });
            }
            const voiceSpeedRange = document.getElementById('voiceSpeedRange');
            const voiceSpeedVal = document.getElementById('voiceSpeedVal');
            if (voiceSpeedRange) {
                voiceSpeedRange.value = voiceSpeed;
                if (voiceSpeedVal) voiceSpeedVal.textContent = voiceSpeed.toFixed(1) + 'x';
                voiceSpeedRange.addEventListener('input', () => {
                    voiceSpeed = parseFloat(voiceSpeedRange.value);
                    localStorage.setItem('nexus_voice_speed', voiceSpeed);
                    if (voiceSpeedVal) voiceSpeedVal.textContent = voiceSpeed.toFixed(1) + 'x';
                });
            }
            const voiceVolumeRange = document.getElementById('voiceVolumeRange');
            if (voiceVolumeRange) {
                voiceVolumeRange.value = voiceVolume;
                voiceVolumeRange.addEventListener('input', () => {
                    voiceVolume = parseFloat(voiceVolumeRange.value);
                    localStorage.setItem('nexus_voice_volume', voiceVolume);
                });
            }
            const btnTestVoice = document.getElementById('btnTestVoice');
            if (btnTestVoice) btnTestVoice.addEventListener('click', () => {
                speakText(currentLang === 'pt' ? 'Olá! Sou a NEXA, a sua assistente. Esta é uma amostra da minha voz.' : 'Hello! I am NEXA, your assistant. This is a sample of my voice.');
            });

            // Fallback de vozes
            if (window.speechSynthesis) {
                window.speechSynthesis.onvoiceschanged = () => {
                    const voice = getPreferredVoice();
                    if (!voice) document.getElementById('voiceUnavailableMsg').style.display = 'block';
                };
            }

            // Select category cards
            document.querySelectorAll('.category-card .btn').forEach(btn => {
                btn.addEventListener('click', function () {
                    const card = this.closest('.category-card');
                    const catName = card.querySelector('h6')?.textContent || '';
                    selectCategory(catName, this);
                });
            });

            // Populate provinces inicial
            populateProvinces();

            // Radar inicial
            setTimeout(() => initRadarChart(''), 200);

            // Resize handler
            window.addEventListener('resize', () => {
                if (map) map.invalidateSize();
            });
        });

        function selectCategory(name, btn) {
            activateTab('registar');
            const catSelect = document.getElementById('categoriaSelect');
            if (!catSelect) return;
            const map = {
                'Fome': 'alimentacao', 'Miséria': 'miseria', 'Adoção': 'adocao',
                'Enfermidades': 'enfermidade', 'Lar de Idosos': 'lar_idosos',
                'Educação': 'educacao', 'Emprego': 'emprego'
            };
            const val = map[name] || 'alimentacao';
            catSelect.value = val;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        window.selectCategory = selectCategory;

        // Abrir chat
        function openChat() {
            const modal = document.getElementById('chatModal');
            if (modal) new bootstrap.Modal(modal).show();
        }
        window.openChat = openChat;
    




// =====================================================================
// 21. TRADUÇÕES EXTRA (Kimbundu, Umbundu, Tchokwe — amostra)
// =====================================================================
Object.assign(translations, {
    kmb: {
        ...translations.pt,
        nav_home: "Kubanza", nav_register: "Kusoneka Kuxikina",
        nav_orders: "Mavuda Mami", nav_nexa: "Chatbot NEXA AI",
        hero_title: " Help", hero_subtitle: "Mukonda kala muntu wenda kala yeka.",
        hero_cta: "Kusoneka Kuxikina", btn_submit: "Kutuma Mavuda",
        chat_placeholder: "Soneka kwa NEXA...",
        chat_online: "Online — mwixi wa  Help",
        nexa_greeting: "Olá! Ngi NEXA, mwixi wa  Help. Ndinga kukusangela...",
    },
    umb: {
        ...translations.pt,
        nav_home: "Ondyako", nav_register: "Okusoneka Okuhayela",
        nav_orders: "Omihandele yange", nav_nexa: "Chatbot NEXA AI",
        hero_title: " Help", hero_subtitle: "Momokonda kakuãla umwe.",
        hero_cta: "Okusoneka Okuhayela", btn_submit: "Okutuma Omihandele",
        chat_placeholder: "Soneka ku NEXA...",
        chat_online: "Online — omukwathi wa  Help",
        nexa_greeting: "Olá! Ami NEXA, omukwathi wa  Help...",
    },
    tch: {
        ...translations.pt,
        nav_home: "Kuhanda", nav_register: "Kusoneka Kuxikina",
        nav_orders: "Mavuda Mami", nav_nexa: "Chatbot NEXA AI",
        hero_title: " Help", hero_subtitle: "Momokonda kala muntu wenda kala yeka.",
        hero_cta: "Kusoneka Kuxikina", btn_submit: "Kutuma Mavuda",
        chat_placeholder: "Soneka kwa NEXA...",
        chat_online: "Online — mwixi wa  Help",
        nexa_greeting: "Olá! Ngi NEXA, mwixi wa  Help...",
    }
});

// =====================================================================
// 22. FUNÇÃO DE FALLBACK PARA VOZ PT-AO
// =====================================================================
function ensureAngolaVoice() {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    // Prioridade: pt-AO > pt-PT > pt-BR > pt
    const priority = ['pt-AO', 'pt-PT', 'pt-BR', 'pt'];
    for (const lang of priority) {
        const found = voices.filter(v => v.lang.startsWith(lang));
        if (found.length > 0) {
            if (voiceGender === 'female') {
                const female = found.find(v => /maria|helena|ana|joana|beatriz|lucia|amelia|zira|samantha|victoria|female/i.test(v.name));
                return female || found[0];
            } else {
                const male = found.find(v => /joao|joão|pedro|carlos|manuel|ricardo|male/i.test(v.name));
                return male || found[0];
            }
        }
    }
    return null;
}

// =====================================================================
// 23. GARANTIR QUE O RADAR CHART ATUALIZA COM A PROVÍNCIA
// =====================================================================
function refreshRadarForProvince() {
    const prov = document.getElementById('provinciaSelect')?.value || '';
    initRadarChart(prov);
}

// Observar mudanças no select de província
document.addEventListener('DOMContentLoaded', () => {
    const provSelect = document.getElementById('provinciaSelect');
    if (provSelect) {
        provSelect.addEventListener('change', () => {
            setTimeout(refreshRadarForProvince, 50);
        });
    }
});

// =====================================================================
// 24. VERIFICAÇÃO DE INTEGRIDADE DO FORMULÁRIO
// =====================================================================
function validateForm() {
    const category = document.getElementById('categoriaSelect')?.value;
    const province = document.getElementById('provinciaSelect')?.value;
    const municipality = document.getElementById('municipioSelect')?.value;
    const naoSabe = document.getElementById('naoSabeMunicipio')?.checked;
    const description = document.getElementById('descricaoInput')?.value;

    const errors = [];
    if (!category) errors.push(t('err_category_required'));
    if (!province) errors.push(t('err_invalid_location'));
    if (!naoSabe && !municipality) errors.push(t('err_invalid_location'));
    if (!description || !description.trim()) errors.push(t('err_description_required'));

    return { valid: errors.length === 0, errors };
}

// =====================================================================
// 25. EXPOR FUNÇÕES GLOBAIS PARA DEBUG
// =====================================================================
window.NexusHelp = {
    validateForm,
    refreshRadarForProvince,
    ensureAngolaVoice,
    get orders() { return orders; },
    get chatHistory() { return chatHistory; },
    get attachedFiles() { return attachedFiles; },
    get currentUserAvatar() { return currentUserAvatar; },
    get currentNexaAvatar() { return currentNexaAvatar; }
};
