// =====================================================================
        // 1. TRADUÇÕES MULTILÍNGUES — NEXUS EMERGENCY
        // =====================================================================
        const translations = {
            pt: {
                app_name: "HUMAN NEXUS", app_slogan: "Estamos aqui para ajudar a encontrar um caminho seguro",
                profile_complete: "Perfil Completo", collapse_sidebar: "Recolher Sidebar",
                nav_home: "Início", nav_register: "Preciso de Ajuda", nav_orders: "Comunicar Abuso",
                nav_solutions: "As Minhas Comunicações", nav_notifications: "Notificações", nav_nexa: "NEXA AI — Assistente",
                nav_reports: "Relatórios", nav_config: "Configurações", nav_help: "Ajuda",
                search_placeholder: "Ex.: Preciso de ajuda, mas não sei a quem recorrer...",
                hero_title: "Estamos aqui para ajudar a encontrar um caminho seguro",
                hero_subtitle: "O EMERGENCY orienta, protege a sua identidade e encaminha para os serviços competentes.",
                hero_desc: "Se está em perigo imediato, mostramos-lhe prontamente os contactos dos serviços de emergência. Se pretende comunicar uma situação de abuso sem perigo imediato, oferecemos comunicação protegida, anexos seguros e acompanhamento.",
                hero_cta: "Preciso de Ajuda Imediata",
                stat_total: "Comunicações Protegidas", stat_resolved: "Em Análise",
                stat_analysis: "Encaminhadas", stat_waiting: "Receção Confirmada",
                problem_types: "Categorias de Situação",
                problem_select: "Selecione a categoria que melhor descreve a situação. Isto orienta o atendimento — não declara automaticamente que um crime ocorreu.",
                cat_domestic: "Violência Doméstica", cat_domestic_desc: "Abuso no lar",
                cat_sexual: "Abuso Sexual", cat_sexual_desc: "Comunicação protegida",
                cat_child_violence: "Violência contra Crianças", cat_child_violence_desc: "Proteção infantil",
                cat_threats: "Ameaças / Perseguição", cat_threats_desc: "Risco de segurança",
                cat_trafficking: "Tráfico de Pessoas", cat_trafficking_desc: "Exploração",
                select_btn: "Selecionar", describe_situation: "Comunicar uma Situação de Abuso",
                upload_drag: "Arraste imagens ou clique para anexar",
                upload_types: "(Fotografias, Documentos PDF ou Áudio — com proteção visual)",
                btn_get_location: "Capturar Localização", btn_protected_location: "Localização Protegida",
                btn_send_request: "Enviar Comunicação Protegida",
                nexa_title: "NEXUS AI — Classificação de Risco",
                nexa_cat: "Categoria Identificada:", nexa_cat_val: "Violência Doméstica",
                nexa_urgency: "Risco:", nexa_urgency_val: "Elevado",
                nexa_immediate: "Perigo Imediato:", nexa_immediate_val: "A confirmar com o utilizador",
                nexa_loc: "Localização:",
                nexa_footer: "A NEXA AI identifica sinais de risco e sugere caminhos. Não declara culpa, não garante que ocorreu um crime e não substitui avaliação profissional.",
                track_title: "Acompanhe a Sua Comunicação", track_status: "Em Análise",
                step_registered: "Registada", step_analysis: "Em Análise",
                step_identified: "Encaminhamento Identificado", step_ready: "Preparada para Envio",
                step_sent: "Enviada", step_confirmed: "Receção Confirmada",
                step_followup: "Em Acompanhamento", step_closed: "Encerrada",
                proof: "Comprovativo (DataMatrix)", tips_title: "Dicas de Segurança",
                tip1: "Em perigo imediato, contacte diretamente os serviços de emergência — não espere pelo registo na plataforma.",
                tip2: "A pixelização e a transformação vocal não garantem anonimato absoluto.",
                tip3: "O sistema não apaga o histórico do navegador, notificações ou registos de rede.",
                register_title: "Preciso de Ajuda",
                register_desc: "Diga-nos apenas o essencial. Se houver perigo imediato, mostramos prontamente os contactos dos serviços de emergência — sem depender de registo, GPS ou inteligência artificial.",
                label_immediate: "Existe perigo imediato neste momento?",
                opt_immediate_yes: "Sim — preciso de ajuda agora",
                opt_immediate_no: "Não — pretendo comunicar uma situação",
                opt_immediate_unsure: "Não sei ao certo",
                label_description: "O que aconteceu? (descreva apenas o que for seguro para si)",
                label_category: "Categoria (opcional)", label_mode: "Forma de comunicação",
                label_province: "Província", label_municipality: "Município",
                placeholder_province: "Selecione a província...", placeholder_municipality: "Selecione primeiro a província...",
                placeholder_description: "Descreva a situação sem pormenores desnecessários...",
                upload_attach: "Anexar fotos, documentos ou áudio (com NEXUS PRIVACY SHIELD)",
                btn_submit: "Enviar Comunicação Protegida",
                opt_domestic: "Violência Doméstica", opt_sexual: "Abuso Sexual",
                opt_child_violence: "Violência contra Crianças", opt_threats: "Ameaças ou Perseguição",
                opt_trafficking: "Tráfico de Pessoas", opt_other: "Outra Situação de Risco",
                opt_mode_anon: "Sem identificação pública", opt_mode_identified: "Com identificação",
                opt_mode_reserved: "Identificação reservada", opt_mode_contact: "Pedido de contacto por profissional",
                orders_title: "Comunicar uma Situação de Abuso",
                orders_desc: "Comunique uma situação concreta sem precisar de conhecer a instituição responsável. Pode escolher anonimato, confidencialidade ou identificação reservada — explicamos claramente o que cada modalidade oferece.",
                orders_note: "Comunicar ao HUMAN NEXUS não é o mesmo que comunicar oficialmente à instituição. O estado indica se houve confirmação de receção. A plataforma não promete anonimato absoluto se não o puder garantir.",
                th_ref: "Referência", th_cat: "Categoria", th_date: "Data", th_status: "Estado", th_actions: "Ações",
                cat_domestic_label: "Violência Doméstica", cat_child_label: "Violência contra Crianças",
                cat_threats_label: "Ameaças ou Perseguição",
                status_analysis: "Em Análise", status_sent: "Enviada", status_confirmed: "Receção Confirmada",
                btn_details: "Detalhes",
                solutions_title: "Canais de Proteção — Instituições de Angola",
                solutions_desc: "Entidades com competências relevantes. A inclusão não significa parceria automática com o HUMAN NEXUS — indique sempre quando não consegue confirmar a disponibilidade de um canal.",
                sol1: "Polícia Nacional de Angola — canais oficiais de segurança pública",
                sol2: "SIC — Serviço de Investigação Criminal (queixas e denúncias eletrónicas)",
                sol3: "SPCB — Proteção Civil e Bombeiros · Linha +244 115",
                sol4: "MINSA — Ministério da Saúde de Angola",
                sol5: "MASFAMU / INAC — Proteção social, familiar e infantil · Linha 15015 / 116",
                sol6: "MINJUD — Ministério da Justiça e dos Direitos Humanos",
                sol7: "Tribunal Constitucional de Angola",
                sol8: "Cruz Vermelha de Angola — situações de desastre e vulnerabilidade",
                sol9: "Associação Natureza do Amor — admin@associacaonaturezadoamor.org",
                sol_note: "Três modalidades de encaminhamento: 1) Orientação (canal oficial para contacto direto); 2) Encaminhamento assistido (profissional ajuda a preparar); 3) Encaminhamento integrado (envio direto por integração autorizada, com confirmação de receção quando disponível).",
                notifications_title: "Notificações",
                notif1: "Comunicação NE-2026-004728 registada e em análise",
                notif_new: "Nova",
                notif2: "A entidade ainda não confirmou receção. Consulte a página da comunicação.",
                notif3: "Dica: em perigo imediato, contacte os serviços de emergência.",
                notif_yesterday: "Ontem",
                notif_warning: "Uma notificação inesperada pode aumentar o risco se for descoberta por alguém que controla o dispositivo. Escolha o modo de contacto mais seguro para si.",
                nexa_tab_desc: "Converse por texto ou voz com a assistente do  EMERGENCY. Ela identifica sinais de risco, orienta sobre proteção, privacidade e canais oficiais — sem substituir a avaliação de profissionais.",
                nexa_tab_btn: "Abrir Chat",
                reports_title: "Relatórios",
                reports_desc: "Resumo do impacto do  EMERGENCY. Os indicadores distinguem informação verificada, pendente e agregada. Nunca expõem dados pessoais.",
                config_title: "Configurações", config_dark: "Modo escuro", config_notif: "Receber notificações",
                config_note: "A localização só é partilhada com destinatários que realmente precisam dela. A partilha com contacto de confiança explica quando começa, com quem ocorre e como termina.",
                help_title: "Ajuda", help_how: "Como funciona o  EMERGENCY:",
                help1: "Distingue perigo imediato, necessidade de proteção e comunicação de um possível crime sem perigo imediato.",
                help2: "Em perigo imediato, mostra prontamente os contactos dos serviços de emergência — sem depender de registo, GPS ou IA.",
                help3: "Oferece comunicação protegida: anonimato, confidencialidade ou identificação reservada — explicando claramente o que cada modalidade oferece.",
                help4: "Permite anexar provas com o NEXUS PRIVACY SHIELD (pixelização, redação, remoção de metadados) e o NEXUS VOICE SHIELD (transcrição, transformação vocal).",
                help5: "A NEXA AI identifica sinais de risco e orienta para canais oficiais — não declara culpa, não garante que ocorreu um crime e não substitui avaliação profissional.",
                help6: "Acompanha o estado real da comunicação — sem confundir registo interno com confirmação oficial da entidade.",
                help_btn: "Falar com a NEXA AI",
                footer_privacy: "Privacidade e Proteção de Dados", footer_terms: "Termos de Utilização",
                footer_contact: "Fale Connosco",
                footer_slogan: "HUMAN NEXUS — A pessoa escolhe como comunicar; o sistema ajuda a encontrar o caminho seguro; as entidades competentes mantêm a responsabilidade pelas decisões oficiais.",
                chat_online: "Online — assistente do  EMERGENCY",
                chat_placeholder: "Descreva apenas o que for seguro para si...",
                chat_voice_toggle: "Resposta por voz (feminina)",
                chat_warning: "O chat não substitui os serviços de emergência. Em perigo imediato, contacte diretamente as autoridades.",
                fab_tooltip_audio: "Ativar/desativar voz da NEXA", fab_tooltip_specialist: "Falar com um especialista humano",
                fab_tooltip_clear: "Limpar conversa", fab_tooltip_lang: "Alterar idioma",
                av_voice: "Voz", av_video: "Videochamada", av_search: "Pesquisar",
                map_title: "Localização Protegida — Angola", map_my_location: "Minha localização",
                map_center: "Centrar em Angola", map_google: "Abrir no Google Maps",
                map_note: "A localização só é partilhada com os destinatários que realmente precisam dela. Nunca é publicada automaticamente. Em perigo imediato, contacte os serviços de emergência.",
                map_capture: "Capturar Mapa", map_captured: "Mapa capturado", map_attach: "Anexar", map_discard: "Descartar"
            },
            en: {
                app_name: "HUMAN NEXUS", app_slogan: "We are here to help find a safe path",
                profile_complete: "Full Profile", collapse_sidebar: "Collapse Sidebar",
                nav_home: "Home", nav_register: "I Need Help", nav_orders: "Report Abuse",
                nav_solutions: "My Communications", nav_notifications: "Notifications", nav_nexa: "NEXA AI — Assistant",
                nav_reports: "Reports", nav_config: "Settings", nav_help: "Help",
                search_placeholder: "E.g.: I need help but don't know who to turn to...",
                hero_title: "We are here to help find a safe path",
                hero_subtitle: " EMERGENCY guides, protects your identity and refers you to the competent services.",
                hero_desc: "If you are in immediate danger, we promptly show you emergency service contacts. If you want to report an abuse situation without immediate danger, we offer protected communication, secure attachments and follow-up.",
                hero_cta: "I Need Immediate Help",
                stat_total: "Protected Communications", stat_resolved: "Under Review",
                stat_analysis: "Referred", stat_waiting: "Receipt Confirmed",
                problem_types: "Situation Categories",
                problem_select: "Select the category that best describes the situation. This guides the response — it does not automatically declare that a crime occurred.",
                cat_domestic: "Domestic Violence", cat_domestic_desc: "Abuse at home",
                cat_sexual: "Sexual Abuse", cat_sexual_desc: "Protected communication",
                cat_child_violence: "Violence against Children", cat_child_violence_desc: "Child protection",
                cat_threats: "Threats / Stalking", cat_threats_desc: "Security risk",
                cat_trafficking: "Human Trafficking", cat_trafficking_desc: "Exploitation",
                select_btn: "Select", describe_situation: "Report an Abuse Situation",
                upload_drag: "Drag images or click to attach",
                upload_types: "(Photos, PDF Documents or Audio — with visual protection)",
                btn_get_location: "Capture Location", btn_protected_location: "Protected Location",
                btn_send_request: "Send Protected Communication",
                nexa_title: "NEXUS AI — Risk Classification",
                nexa_cat: "Category Identified:", nexa_cat_val: "Domestic Violence",
                nexa_urgency: "Risk:", nexa_urgency_val: "High",
                nexa_immediate: "Immediate Danger:", nexa_immediate_val: "To be confirmed with the user",
                nexa_loc: "Location:",
                nexa_footer: "NEXA AI identifies risk signals and suggests paths. It does not declare guilt, does not guarantee that a crime occurred and does not replace professional assessment.",
                track_title: "Track Your Communication", track_status: "Under Review",
                step_registered: "Registered", step_analysis: "Under Review",
                step_identified: "Referral Identified", step_ready: "Ready to Send",
                step_sent: "Sent", step_confirmed: "Receipt Confirmed",
                step_followup: "In Follow-up", step_closed: "Closed",
                proof: "Proof (DataMatrix)", tips_title: "Safety Tips",
                tip1: "In immediate danger, contact emergency services directly — do not wait for platform registration.",
                tip2: "Pixelation and voice transformation do not guarantee absolute anonymity.",
                tip3: "The system does not erase browser history, notifications or network logs.",
                register_title: "I Need Help",
                register_desc: "Tell us only the essentials. If there is immediate danger, we promptly show emergency service contacts — without depending on registration, GPS or artificial intelligence.",
                label_immediate: "Is there immediate danger right now?",
                opt_immediate_yes: "Yes — I need help now",
                opt_immediate_no: "No — I want to report a situation",
                opt_immediate_unsure: "I'm not sure",
                label_description: "What happened? (describe only what is safe for you)",
                label_category: "Category (optional)", label_mode: "Communication mode",
                label_province: "Province", label_municipality: "Municipality",
                placeholder_province: "Select province...", placeholder_municipality: "Select province first...",
                placeholder_description: "Describe the situation without unnecessary details...",
                upload_attach: "Attach photos, documents or audio (with NEXUS PRIVACY SHIELD)",
                btn_submit: "Send Protected Communication",
                opt_domestic: "Domestic Violence", opt_sexual: "Sexual Abuse",
                opt_child_violence: "Violence against Children", opt_threats: "Threats or Stalking",
                opt_trafficking: "Human Trafficking", opt_other: "Other Risk Situation",
                opt_mode_anon: "No public identification", opt_mode_identified: "With identification",
                opt_mode_reserved: "Reserved identification", opt_mode_contact: "Request contact by professional",
                orders_title: "Report an Abuse Situation",
                orders_desc: "Report a specific situation without needing to know the responsible institution. You can choose anonymity, confidentiality or reserved identification — we clearly explain what each mode offers.",
                orders_note: "Reporting to HUMAN NEXUS is not the same as officially reporting to the institution. The status indicates whether receipt was confirmed. The platform does not promise absolute anonymity if it cannot guarantee it.",
                th_ref: "Reference", th_cat: "Category", th_date: "Date", th_status: "Status", th_actions: "Actions",
                cat_domestic_label: "Domestic Violence", cat_child_label: "Violence against Children",
                cat_threats_label: "Threats or Stalking",
                status_analysis: "Under Review", status_sent: "Sent", status_confirmed: "Receipt Confirmed",
                btn_details: "Details",
                solutions_title: "Protection Channels — Angolan Institutions",
                solutions_desc: "Entities with relevant competencies. Inclusion does not mean an automatic partnership with HUMAN NEXUS — always indicate when you cannot confirm a channel's availability.",
                sol1: "Angolan National Police — official public security channels",
                sol2: "SIC — Criminal Investigation Service (complaints and electronic reports)",
                sol3: "SPCB — Civil Protection and Firefighters · Line +244 115",
                sol4: "MINSA — Ministry of Health of Angola",
                sol5: "MASFAMU / INAC — Social, family and child protection · Line 15015 / 116",
                sol6: "MINJUD — Ministry of Justice and Human Rights",
                sol7: "Constitutional Court of Angola",
                sol8: "Angola Red Cross — disaster and vulnerability situations",
                sol9: "Associação Natureza do Amor — admin@associacaonaturezadoamor.org",
                sol_note: "Three referral modalities: 1) Guidance (official channel for direct contact); 2) Assisted referral (professional helps prepare); 3) Integrated referral (direct sending via authorised integration, with receipt confirmation when available).",
                notifications_title: "Notifications",
                notif1: "Communication NE-2026-004728 registered and under review",
                notif_new: "New",
                notif2: "The entity has not yet confirmed receipt. Check the communication page.",
                notif3: "Tip: in immediate danger, contact emergency services.",
                notif_yesterday: "Yesterday",
                notif_warning: "An unexpected notification may increase risk if discovered by someone controlling the device. Choose the contact mode that is safest for you.",
                nexa_tab_desc: "Chat by text or voice with the  EMERGENCY assistant. She identifies risk signals, guides on protection, privacy and official channels — without replacing professional assessment.",
                nexa_tab_btn: "Open Chat",
                reports_title: "Reports",
                reports_desc: "Summary of  EMERGENCY impact. Indicators distinguish verified, pending and aggregated information. They never expose personal data.",
                config_title: "Settings", config_dark: "Dark mode", config_notif: "Receive notifications",
                config_note: "Location is only shared with recipients who truly need it. Sharing with a trusted contact explains when it starts, with whom it occurs and how it ends.",
                help_title: "Help", help_how: "How  EMERGENCY works:",
                help1: "Distinguishes immediate danger, need for protection and reporting a possible crime without immediate danger.",
                help2: "In immediate danger, promptly shows emergency service contacts — without depending on registration, GPS or AI.",
                help3: "Offers protected communication: anonymity, confidentiality or reserved identification — clearly explaining what each mode offers.",
                help4: "Allows attaching evidence with NEXUS PRIVACY SHIELD (pixelation, redaction, metadata removal) and NEXUS VOICE SHIELD (transcription, voice transformation).",
                help5: "NEXA AI identifies risk signals and guides to official channels — it does not declare guilt, does not guarantee that a crime occurred and does not replace professional assessment.",
                help6: "Tracks the real status of the communication — without confusing internal registration with official entity confirmation.",
                help_btn: "Talk to NEXA AI",
                footer_privacy: "Privacy & Data Protection", footer_terms: "Terms of Use",
                footer_contact: "Contact Us",
                footer_slogan: "HUMAN NEXUS — The person chooses how to communicate; the system helps find the safe path; competent entities retain responsibility for official decisions.",
                chat_online: "Online —  EMERGENCY assistant",
                chat_placeholder: "Describe only what is safe for you...",
                chat_voice_toggle: "Voice response (female)",
                chat_warning: "The chat does not replace emergency services. In immediate danger, contact the authorities directly.",
                fab_tooltip_audio: "Enable/disable NEXA voice", fab_tooltip_specialist: "Talk to a human specialist",
                fab_tooltip_clear: "Clear conversation", fab_tooltip_lang: "Change language",
                av_voice: "Voice", av_video: "Video call", av_search: "Search",
                map_title: "Protected Location — Angola", map_my_location: "My location",
                map_center: "Center on Angola", map_google: "Open in Google Maps",
                map_note: "Location is only shared with recipients who truly need it. It is never published automatically. In immediate danger, contact emergency services.",
                map_capture: "Capture Map", map_captured: "Map captured", map_attach: "Attach", map_discard: "Discard"
            },
            fr: {
                app_name: "HUMAN NEXUS", app_slogan: "Nous sommes là pour aider à trouver un chemin sûr",
                profile_complete: "Profil Complet", collapse_sidebar: "Réduire la barre latérale",
                nav_home: "Accueil", nav_register: "J'ai Besoin d'Aide", nav_orders: "Signaler un Abus",
                nav_solutions: "Mes Communications", nav_notifications: "Notifications", nav_nexa: "NEXA AI — Assistante",
                nav_reports: "Rapports", nav_config: "Paramètres", nav_help: "Aide",
                search_placeholder: "Ex.: J'ai besoin d'aide mais je ne sais pas à qui m'adresser...",
                hero_title: "Nous sommes là pour aider à trouver un chemin sûr",
                hero_subtitle: " EMERGENCY oriente, protège votre identité et vous oriente vers les services compétents.",
                hero_desc: "Si vous êtes en danger immédiat, nous vous montrons rapidement les contacts des services d'urgence. Si vous souhaitez signaler une situation d'abus sans danger immédiat, nous offrons une communication protégée, des pièces jointes sécurisées et un suivi.",
                hero_cta: "J'ai Besoin d'Aide Immédiate",
                stat_total: "Communications Protégées", stat_resolved: "En Analyse",
                stat_analysis: "Orientées", stat_waiting: "Réception Confirmée",
                problem_types: "Catégories de Situation",
                problem_select: "Sélectionnez la catégorie qui décrit le mieux la situation. Cela oriente la réponse — ne déclare pas automatiquement qu'un crime a eu lieu.",
                cat_domestic: "Violence Domestique", cat_domestic_desc: "Abus au foyer",
                cat_sexual: "Abus Sexuel", cat_sexual_desc: "Communication protégée",
                cat_child_violence: "Violence contre les Enfants", cat_child_violence_desc: "Protection de l'enfance",
                cat_threats: "Menaces / Harcèlement", cat_threats_desc: "Risque de sécurité",
                cat_trafficking: "Traite des Êtres Humains", cat_trafficking_desc: "Exploitation",
                select_btn: "Sélectionner", describe_situation: "Signaler une Situation d'Abus",
                upload_drag: "Glissez des images ou cliquez pour joindre",
                upload_types: "(Photos, Documents PDF ou Audio — avec protection visuelle)",
                btn_get_location: "Capturer la Localisation", btn_protected_location: "Localisation Protégée",
                btn_send_request: "Envoyer la Communication Protégée",
                nexa_title: "NEXUS AI — Classification du Risque",
                nexa_cat: "Catégorie Identifiée :", nexa_cat_val: "Violence Domestique",
                nexa_urgency: "Risque :", nexa_urgency_val: "Élevé",
                nexa_immediate: "Danger Immédiat :", nexa_immediate_val: "À confirmer avec l'utilisateur",
                nexa_loc: "Localisation :",
                nexa_footer: "NEXA AI identifie les signaux de risque et suggère des chemins. Elle ne déclare pas la culpabilité, ne garantit pas qu'un crime a eu lieu et ne remplace pas l'évaluation professionnelle.",
                track_title: "Suivez votre Communication", track_status: "En Analyse",
                step_registered: "Enregistrée", step_analysis: "En Analyse",
                step_identified: "Orientation Identifiée", step_ready: "Prête à Envoyer",
                step_sent: "Envoyée", step_confirmed: "Réception Confirmée",
                step_followup: "En Suivi", step_closed: "Clôturée",
                proof: "Justificatif (DataMatrix)", tips_title: "Conseils de Sécurité",
                tip1: "En danger immédiat, contactez directement les services d'urgence — n'attendez pas l'enregistrement sur la plateforme.",
                tip2: "La pixelisation et la transformation vocale ne garantissent pas un anonymat absolu.",
                tip3: "Le système n'efface pas l'historique du navigateur, les notifications ou les journaux réseau.",
                register_title: "J'ai Besoin d'Aide",
                register_desc: "Dites-nous seulement l'essentiel. S'il y a un danger immédiat, nous montrons rapidement les contacts des services d'urgence — sans dépendre de l'enregistrement, du GPS ou de l'IA.",
                label_immediate: "Y a-t-il un danger immédiat en ce moment ?",
                opt_immediate_yes: "Oui — j'ai besoin d'aide maintenant",
                opt_immediate_no: "Non — je souhaite signaler une situation",
                opt_immediate_unsure: "Je ne sais pas exactement",
                label_description: "Que s'est-il passé ? (décrivez seulement ce qui est sûr pour vous)",
                label_category: "Catégorie (optionnel)", label_mode: "Mode de communication",
                label_province: "Province", label_municipality: "Municipalité",
                placeholder_province: "Sélectionnez la province...", placeholder_municipality: "Sélectionnez d'abord la province...",
                placeholder_description: "Décrivez la situation sans détails inutiles...",
                upload_attach: "Joindre photos, documents ou audio (avec NEXUS PRIVACY SHIELD)",
                btn_submit: "Envoyer la Communication Protégée",
                opt_domestic: "Violence Domestique", opt_sexual: "Abus Sexuel",
                opt_child_violence: "Violence contre les Enfants", opt_threats: "Menaces ou Harcèlement",
                opt_trafficking: "Traite des Êtres Humains", opt_other: "Autre Situation de Risque",
                opt_mode_anon: "Sans identification publique", opt_mode_identified: "Avec identification",
                opt_mode_reserved: "Identification réservée", opt_mode_contact: "Demande de contact par un professionnel",
                orders_title: "Signaler une Situation d'Abus",
                orders_desc: "Signalez une situation concrète sans avoir besoin de connaître l'institution responsable. Vous pouvez choisir l'anonymat, la confidentialité ou l'identification réservée — nous expliquons clairement ce que chaque mode offre.",
                orders_note: "Signaler à HUMAN NEXUS n'est pas la même chose que signaler officiellement à l'institution. Le statut indique si la réception a été confirmée. La plateforme ne promet pas un anonymat absolu si elle ne peut pas le garantir.",
                th_ref: "Référence", th_cat: "Catégorie", th_date: "Date", th_status: "Statut", th_actions: "Actions",
                cat_domestic_label: "Violence Domestique", cat_child_label: "Violence contre les Enfants",
                cat_threats_label: "Menaces ou Harcèlement",
                status_analysis: "En Analyse", status_sent: "Envoyée", status_confirmed: "Réception Confirmée",
                btn_details: "Détails",
                solutions_title: "Canaux de Protection — Institutions Angolaises",
                solutions_desc: "Entités ayant des compétences pertinentes. L'inclusion ne signifie pas un partenariat automatique avec HUMAN NEXUS — indiquez toujours lorsque vous ne pouvez pas confirmer la disponibilité d'un canal.",
                sol1: "Police Nationale d'Angola — canaux officiels de sécurité publique",
                sol2: "SIC — Service d'Investigation Criminelle (plaintes et signalements électroniques)",
                sol3: "SPCB — Protection Civile et Pompiers · Ligne +244 115",
                sol4: "MINSA — Ministère de la Santé de l'Angola",
                sol5: "MASFAMU / INAC — Protection sociale, familiale et infantile · Ligne 15015 / 116",
                sol6: "MINJUD — Ministère de la Justice et des Droits Humains",
                sol7: "Cour Constitutionnelle d'Angola",
                sol8: "Croix-Rouge d'Angola — situations de catastrophe et de vulnérabilité",
                sol9: "Associação Natureza do Amor — admin@associacaonaturezadoamor.org",
                sol_note: "Trois modalités d'orientation : 1) Orientation (canal officiel pour contact direct) ; 2) Orientation assistée (un professionnel aide à préparer) ; 3) Orientation intégrée (envoi direct via une intégration autorisée, avec confirmation de réception lorsque disponible).",
                notifications_title: "Notifications",
                notif1: "Communication NE-2026-004728 enregistrée et en analyse",
                notif_new: "Nouvelle",
                notif2: "L'entité n'a pas encore confirmé la réception. Consultez la page de la communication.",
                notif3: "Conseil : en danger immédiat, contactez les services d'urgence.",
                notif_yesterday: "Hier",
                notif_warning: "Une notification inattendue peut augmenter le risque si elle est découverte par quelqu'un qui contrôle l'appareil. Choisissez le mode de contact le plus sûr pour vous.",
                nexa_tab_desc: "Discutez par texte ou voix avec l'assistante de  EMERGENCY. Elle identifie les signaux de risque, oriente sur la protection, la confidentialité et les canaux officiels — sans remplacer l'évaluation de professionnels.",
                nexa_tab_btn: "Ouvrir le Chat",
                reports_title: "Rapports",
                reports_desc: "Résumé de l'impact de  EMERGENCY. Les indicateurs distinguent les informations vérifiées, en attente et agrégées. Ils n'exposent jamais de données personnelles.",
                config_title: "Paramètres", config_dark: "Mode sombre", config_notif: "Recevoir des notifications",
                config_note: "La localisation n'est partagée qu'avec les destinataires qui en ont vraiment besoin. Le partage avec un contact de confiance explique quand il commence, avec qui il a lieu et comment il se termine.",
                help_title: "Aide", help_how: "Comment fonctionne  EMERGENCY :",
                help1: "Distingue le danger immédiat, le besoin de protection et le signalement d'un crime possible sans danger immédiat.",
                help2: "En danger immédiat, montre rapidement les contacts des services d'urgence — sans dépendre de l'enregistrement, du GPS ou de l'IA.",
                help3: "Offre une communication protégée : anonymat, confidentialité ou identification réservée — en expliquant clairement ce que chaque mode offre.",
                help4: "Permet de joindre des preuves avec NEXUS PRIVACY SHIELD (pixelisation, rédaction, suppression des métadonnées) et NEXUS VOICE SHIELD (transcription, transformation vocale).",
                help5: "NEXA AI identifie les signaux de risque et oriente vers les canaux officiels — elle ne déclare pas la culpabilité, ne garantit pas qu'un crime a eu lieu et ne remplace pas l'évaluation professionnelle.",
                help6: "Suit le statut réel de la communication — sans confondre l'enregistrement interne avec la confirmation officielle de l'entité.",
                help_btn: "Parler à NEXA AI",
                footer_privacy: "Confidentialité et Protection des Données", footer_terms: "Conditions d'Utilisation",
                footer_contact: "Contactez-nous",
                footer_slogan: "HUMAN NEXUS — La personne choisit comment communiquer ; le système aide à trouver le chemin sûr ; les entités compétentes conservent la responsabilité des décisions officielles.",
                chat_online: "En ligne — assistante  EMERGENCY",
                chat_placeholder: "Décrivez seulement ce qui est sûr pour vous...",
                chat_voice_toggle: "Réponse vocale (féminine)",
                chat_warning: "Le chat ne remplace pas les services d'urgence. En danger immédiat, contactez directement les autorités.",
                fab_tooltip_audio: "Activer/désactiver la voix de NEXA", fab_tooltip_specialist: "Parler à un spécialiste humain",
                fab_tooltip_clear: "Effacer la conversation", fab_tooltip_lang: "Changer de langue",
                av_voice: "Voix", av_video: "Appel vidéo", av_search: "Rechercher",
                map_title: "Localisation Protégée — Angola", map_my_location: "Ma localisation",
                map_center: "Centrer sur l'Angola", map_google: "Ouvrir dans Google Maps",
                map_note: "La localisation n'est partagée qu'avec les destinataires qui en ont vraiment besoin. Elle n'est jamais publiée automatiquement. En danger immédiat, contactez les services d'urgence.",
                map_capture: "Capturer la Carte", map_captured: "Carte capturée", map_attach: "Joindre", map_discard: "Jeter"
            },
            es: {
                app_name: "HUMAN NEXUS", app_slogan: "Estamos aquí para ayudar a encontrar un camino seguro",
                profile_complete: "Perfil Completo", collapse_sidebar: "Contraer Barra Lateral",
                nav_home: "Inicio", nav_register: "Necesito Ayuda", nav_orders: "Comunicar Abuso",
                nav_solutions: "Mis Comunicaciones", nav_notifications: "Notificaciones", nav_nexa: "NEXA AI — Asistente",
                nav_reports: "Informes", nav_config: "Configuración", nav_help: "Ayuda",
                search_placeholder: "Ej.: Necesito ayuda pero no sé a quién recurrir...",
                hero_title: "Estamos aquí para ayudar a encontrar un camino seguro",
                hero_subtitle: " EMERGENCY orienta, protege su identidad y lo deriva a los servicios competentes.",
                hero_desc: "Si está en peligro inmediato, le mostramos rápidamente los contactos de los servicios de emergencia. Si desea comunicar una situación de abuso sin peligro inmediato, ofrecemos comunicación protegida, adjuntos seguros y seguimiento.",
                hero_cta: "Necesito Ayuda Inmediata",
                stat_total: "Comunicaciones Protegidas", stat_resolved: "En Análisis",
                stat_analysis: "Derivadas", stat_waiting: "Recepción Confirmada",
                problem_types: "Categorías de Situación",
                problem_select: "Seleccione la categoría que mejor describe la situación. Esto orienta la atención — no declara automáticamente que ocurrió un delito.",
                cat_domestic: "Violencia Doméstica", cat_domestic_desc: "Abuso en el hogar",
                cat_sexual: "Abuso Sexual", cat_sexual_desc: "Comunicación protegida",
                cat_child_violence: "Violencia contra Niños", cat_child_violence_desc: "Protección infantil",
                cat_threats: "Amenazas / Acecho", cat_threats_desc: "Riesgo de seguridad",
                cat_trafficking: "Trata de Personas", cat_trafficking_desc: "Explotación",
                select_btn: "Seleccionar", describe_situation: "Comunicar una Situación de Abuso",
                upload_drag: "Arrastre imágenes o haga clic para adjuntar",
                upload_types: "(Fotos, Documentos PDF o Audio — con protección visual)",
                btn_get_location: "Capturar Ubicación", btn_protected_location: "Ubicación Protegida",
                btn_send_request: "Enviar Comunicación Protegida",
                nexa_title: "NEXUS AI — Clasificación de Riesgo",
                nexa_cat: "Categoría Identificada:", nexa_cat_val: "Violencia Doméstica",
                nexa_urgency: "Riesgo:", nexa_urgency_val: "Elevado",
                nexa_immediate: "Peligro Inmediato:", nexa_immediate_val: "A confirmar con el usuario",
                nexa_loc: "Ubicación:",
                nexa_footer: "NEXA AI identifica señales de riesgo y sugiere caminos. No declara culpabilidad, no garantiza que ocurrió un delito y no sustituye la evaluación profesional.",
                track_title: "Siga su Comunicación", track_status: "En Análisis",
                step_registered: "Registrada", step_analysis: "En Análisis",
                step_identified: "Derivación Identificada", step_ready: "Lista para Enviar",
                step_sent: "Enviada", step_confirmed: "Recepción Confirmada",
                step_followup: "En Seguimiento", step_closed: "Cerrada",
                proof: "Comprobante (DataMatrix)", tips_title: "Consejos de Seguridad",
                tip1: "En peligro inmediato, contacte directamente a los servicios de emergencia — no espere el registro en la plataforma.",
                tip2: "La pixelación y la transformación vocal no garantizan anonimato absoluto.",
                tip3: "El sistema no borra el historial del navegador, las notificaciones o los registros de red.",
                register_title: "Necesito Ayuda",
                register_desc: "Díganos solo lo esencial. Si hay peligro inmediato, mostramos rápidamente los contactos de los servicios de emergencia — sin depender del registro, GPS o inteligencia artificial.",
                label_immediate: "¿Hay peligro inmediato en este momento?",
                opt_immediate_yes: "Sí — necesito ayuda ahora",
                opt_immediate_no: "No — quiero comunicar una situación",
                opt_immediate_unsure: "No estoy seguro",
                label_description: "¿Qué ocurrió? (describa solo lo que sea seguro para usted)",
                label_category: "Categoría (opcional)", label_mode: "Forma de comunicación",
                label_province: "Provincia", label_municipality: "Municipio",
                placeholder_province: "Seleccione la provincia...", placeholder_municipality: "Seleccione primero la provincia...",
                placeholder_description: "Describa la situación sin detalles innecesarios...",
                upload_attach: "Adjuntar fotos, documentos o audio (con NEXUS PRIVACY SHIELD)",
                btn_submit: "Enviar Comunicación Protegida",
                opt_domestic: "Violencia Doméstica", opt_sexual: "Abuso Sexual",
                opt_child_violence: "Violencia contra Niños", opt_threats: "Amenazas o Acecho",
                opt_trafficking: "Trata de Personas", opt_other: "Otra Situación de Riesgo",
                opt_mode_anon: "Sin identificación pública", opt_mode_identified: "Con identificación",
                opt_mode_reserved: "Identificación reservada", opt_mode_contact: "Solicitud de contacto por profesional",
                orders_title: "Comunicar una Situación de Abuso",
                orders_desc: "Comunique una situación concreta sin necesidad de conocer la institución responsable. Puede elegir anonimato, confidencialidad o identificación reservada — explicamos claramente qué ofrece cada modalidad.",
                orders_note: "Comunicar a HUMAN NEXUS no es lo mismo que comunicar oficialmente a la institución. El estado indica si hubo confirmación de recepción. La plataforma no promete anonimato absoluto si no puede garantizarlo.",
                th_ref: "Referencia", th_cat: "Categoría", th_date: "Fecha", th_status: "Estado", th_actions: "Acciones",
                cat_domestic_label: "Violencia Doméstica", cat_child_label: "Violencia contra Niños",
                cat_threats_label: "Amenazas o Acecho",
                status_analysis: "En Análisis", status_sent: "Enviada", status_confirmed: "Recepción Confirmada",
                btn_details: "Detalles",
                solutions_title: "Canales de Protección — Instituciones de Angola",
                solutions_desc: "Entidades con competencias relevantes. La inclusión no significa una asociación automática con HUMAN NEXUS — indique siempre cuando no pueda confirmar la disponibilidad de un canal.",
                sol1: "Policía Nacional de Angola — canales oficiales de seguridad pública",
                sol2: "SIC — Servicio de Investigación Criminal (denuncias y quejas electrónicas)",
                sol3: "SPCB — Protección Civil y Bomberos · Línea +244 115",
                sol4: "MINSA — Ministerio de Salud de Angola",
                sol5: "MASFAMU / INAC — Protección social, familiar e infantil · Línea 15015 / 116",
                sol6: "MINJUD — Ministerio de Justicia y Derechos Humanos",
                sol7: "Tribunal Constitucional de Angola",
                sol8: "Cruz Roja de Angola — situaciones de desastre y vulnerabilidad",
                sol9: "Associação Natureza do Amor — admin@associacaonaturezadoamor.org",
                sol_note: "Tres modalidades de derivación: 1) Orientación (canal oficial para contacto directo); 2) Derivación asistida (profesional ayuda a preparar); 3) Derivación integrada (envío directo mediante integración autorizada, con confirmación de recepción cuando esté disponible).",
                notifications_title: "Notificaciones",
                notif1: "Comunicación NE-2026-004728 registrada y en análisis",
                notif_new: "Nueva",
                notif2: "La entidad aún no ha confirmado la recepción. Consulte la página de la comunicación.",
                notif3: "Consejo: en peligro inmediato, contacte a los servicios de emergencia.",
                notif_yesterday: "Ayer",
                notif_warning: "Una notificación inesperada puede aumentar el riesgo si es descubierta por alguien que controla el dispositivo. Elija el modo de contacto más seguro para usted.",
                nexa_tab_desc: "Converse por texto o voz con la asistente de  EMERGENCY. Ella identifica señales de riesgo, orienta sobre protección, privacidad y canales oficiales — sin sustituir la evaluación de profesionales.",
                nexa_tab_btn: "Abrir Chat",
                reports_title: "Informes",
                reports_desc: "Resumen del impacto de  EMERGENCY. Los indicadores distinguen información verificada, pendiente y agregada. Nunca exponen datos personales.",
                config_title: "Configuración", config_dark: "Modo oscuro", config_notif: "Recibir notificaciones",
                config_note: "La ubicación solo se comparte con destinatarios que realmente la necesitan. El uso compartido con un contacto de confianza explica cuándo comienza, con quién ocurre y cómo termina.",
                help_title: "Ayuda", help_how: "Cómo funciona  EMERGENCY:",
                help1: "Distingue peligro inmediato, necesidad de protección y comunicación de un posible delito sin peligro inmediato.",
                help2: "En peligro inmediato, muestra rápidamente los contactos de los servicios de emergencia — sin depender del registro, GPS o IA.",
                help3: "Ofrece comunicación protegida: anonimato, confidencialidad o identificación reservada — explicando claramente qué ofrece cada modalidad.",
                help4: "Permite adjuntar pruebas con NEXUS PRIVACY SHIELD (pixelación, redacción, eliminación de metadatos) y NEXUS VOICE SHIELD (transcripción, transformación vocal).",
                help5: "NEXA AI identifica señales de riesgo y orienta hacia canales oficiales — no declara culpabilidad, no garantiza que ocurrió un delito y no sustituye la evaluación profesional.",
                help6: "Sigue el estado real de la comunicación — sin confundir el registro interno con la confirmación oficial de la entidad.",
                help_btn: "Hablar con NEXA AI",
                footer_privacy: "Privacidad y Protección de Datos", footer_terms: "Términos de Uso",
                footer_contact: "Contáctenos",
                footer_slogan: "HUMAN NEXUS — La persona elige cómo comunicar; el sistema ayuda a encontrar el camino seguro; las entidades competentes mantienen la responsabilidad de las decisiones oficiales.",
                chat_online: "En línea — asistente de  EMERGENCY",
                chat_placeholder: "Describa solo lo que sea seguro para usted...",
                chat_voice_toggle: "Respuesta por voz (femenina)",
                chat_warning: "El chat no sustituye a los servicios de emergencia. En peligro inmediato, contacte directamente a las autoridades.",
                fab_tooltip_audio: "Activar/desactivar voz de NEXA", fab_tooltip_specialist: "Hablar con un especialista humano",
                fab_tooltip_clear: "Borrar conversación", fab_tooltip_lang: "Cambiar idioma",
                av_voice: "Voz", av_video: "Videollamada", av_search: "Buscar",
                map_title: "Ubicación Protegida — Angola", map_my_location: "Mi ubicación",
                map_center: "Centrar en Angola", map_google: "Abrir en Google Maps",
                map_note: "La ubicación solo se comparte con destinatarios que realmente la necesitan. Nunca se publica automáticamente. En peligro inmediato, contacte a los servicios de emergencia.",
                map_capture: "Capturar Mapa", map_captured: "Mapa capturado", map_attach: "Adjuntar", map_discard: "Descartar"
            },
            kmb: {
                app_name: "HUMAN NEXUS", app_slogan: "Tulwa ku kukwatela kumona njila ya kusungama",
                profile_complete: "Perfil Kubwanga", collapse_sidebar: "Kukula Sidebar",
                nav_home: "Kutunda", nav_register: "Ngala Kukwatela", nav_orders: "Kusoneka Uwihi",
                nav_solutions: "Misoloko Yami", nav_notifications: "Milaba", nav_nexa: "NEXA AI — Kukwatela",
                nav_reports: "Mikanda", nav_config: "Kusonika", nav_help: "Kukwatela",
                search_placeholder: "Kx.: Ngala kukwatela, ka nje kumona muntu...",
                hero_title: "Tulwa ku kukwatela kumona njila ya kusungama",
                hero_subtitle: " EMERGENCY kwa kukwatela, kwa kusakidila ijina ni kutumwa ku misoloko ya kusungama.",
                hero_desc: "Kala mu kusungama, tulwa kumonisa misoloko ya kusungama. Kala kusoneka uwihi, tulwa kukwatela ni kusakidila ni kulandela.",
                hero_cta: "Ngala Kukwatela Kusungama",
                stat_total: "Misoloko ya Kusakidila", stat_resolved: "Mu Kulonda",
                stat_analysis: "Kutumwa", stat_waiting: "Kumona Receção",
                problem_types: "Misoloko ya Kukala",
                problem_select: "Kusola kisaka kya kukala. Iki kwa kukwatela — ka kumonisa kukala kwa uwihi.",
                cat_domestic: "Uwihi wa Nzo", cat_domestic_desc: "Uwihi mu nzo",
                cat_sexual: "Uwihi wa Mujimu", cat_sexual_desc: "Kusoneka kwa kusakidila",
                cat_child_violence: "Uwihi wa Mwana", cat_child_violence_desc: "Kusakidila mwana",
                cat_threats: "Kusungama / Kulandela", cat_threats_desc: "Kusungama",
                cat_trafficking: "Kutwala Antu", cat_trafficking_desc: "Kubhanga",
                select_btn: "Kusola", describe_situation: "Kusoneka Uwihi",
                upload_drag: "Kukuna mafoto ni kukuna kwa kubhanga",
                upload_types: "(Mafoto, Mikanda PDF ni Muziki — ni kusakidila)",
                btn_get_location: "Kumona Kisangala", btn_protected_location: "Kisangala kya Kusakidila",
                btn_send_request: "Kutuma Kusoneka kwa Kusakidila",
                nexa_title: "NEXA AI — Kulonda kwa Kusungama",
                nexa_cat: "Kisaka kya Kumona:", nexa_cat_val: "Uwihi wa Nzo",
                nexa_urgency: "Kusungama:", nexa_urgency_val: "Kulua",
                nexa_immediate: "Kusungama Kusungama:", nexa_immediate_val: "Kumona ni muntu",
                nexa_loc: "Kisangala:",
                nexa_footer: "NEXA AI kwa kumona kusungama ni kukwatela. Ka kumonisa uwihi, ka kukwatela ni ka kubhanga misoloko.",
                track_title: "Kulandela Kusoneka Kwenu", track_status: "Mu Kulonda",
                step_registered: "Kusoneka", step_analysis: "Mu Kulonda",
                step_identified: "Kutumwa Kumona", step_ready: "Kukala Kutuma",
                step_sent: "Kutumwa", step_confirmed: "Kumona Receção",
                step_followup: "Mu Kulandela", step_closed: "Kukululuka",
                proof: "Kumonisa (DataMatrix)", tips_title: "Misoloko ya Kusungama",
                tip1: "Mu kusungama, kubhanga ni misoloko ya kusungama — ka kutolola kusoneka.",
                tip2: "Kusakidila mafoto ni mujimu ka kukwatela anonimato.",
                tip3: "Sistema ka kukuna histórico ya navegador ni milaba.",
                register_title: "Ngala Kukwatela",
                register_desc: "Kusoneka kwa kusungama. Kala mu kusungama, tulwa kumonisa misoloko ya kusungama — kwenda kusoneka, GPS ni IA.",
                label_immediate: "Kusungama kusungama lelu?",
                opt_immediate_yes: "Ee — ngala kukwatela lelu",
                opt_immediate_no: "Kaa — ngala kusoneka kukala",
                opt_immediate_unsure: "Ka nje kumona",
                label_description: "Kukala kwa? (kusoneka kwa kusungama)",
                label_category: "Kisaka (kukala)", label_mode: "Kusoneka",
                label_province: "Província", label_municipality: "Município",
                placeholder_province: "Kusola província...", placeholder_municipality: "Kusola província ntete...",
                placeholder_description: "Kusoneka kukala...",
                upload_attach: "Kubhanga mafoto, mikanda ni muziki (ni NEXUS PRIVACY SHIELD)",
                btn_submit: "Kutuma Kusoneka kwa Kusakidila",
                opt_domestic: "Uwihi wa Nzo", opt_sexual: "Uwihi wa Mujimu",
                opt_child_violence: "Uwihi wa Mwana", opt_threats: "Kusungama / Kulandela",
                opt_trafficking: "Kutwala Antu", opt_other: "Kukala kwa Kusungama",
                opt_mode_anon: "Kwenda ijina", opt_mode_identified: "Ni ijina",
                opt_mode_reserved: "Ijina kya kusakidila", opt_mode_contact: "Kukwatela ni muntu",
                orders_title: "Kusoneka Uwihi",
                orders_desc: "Kusoneka kukala kwenda kumona kisangala. Kusola anonimato, kusakidila ni ijina kya kusakidila.",
                orders_note: "Kusoneka kwa HUMAN NEXUS ka kubhanga ni kusoneka kwa kisangala. Kukala kwa kumonisa receção. Plataforma ka kukwatela anonimato.",
                th_ref: "Kumonisa", th_cat: "Kisaka", th_date: "Data", th_status: "Kukala", th_actions: "Misoloko",
                cat_domestic_label: "Uwihi wa Nzo", cat_child_label: "Uwihi wa Mwana",
                cat_threats_label: "Kusungama / Kulandela",
                status_analysis: "Mu Kulonda", status_sent: "Kutumwa", status_confirmed: "Kumona Receção",
                btn_details: "Kumona",
                solutions_title: "Misoloko ya Kusakidila — Angola",
                solutions_desc: "Misoloko ya Angola. Kukuna ka kubhanga ni HUMAN NEXUS.",
                sol1: "Polícia Nacional de Angola",
                sol2: "SIC — Serviço de Investigação Criminal",
                sol3: "SPCB — Proteção Civil e Bombeiros · +244 115",
                sol4: "MINSA — Ministério da Saúde",
                sol5: "MASFAMU / INAC · 15015 / 116",
                sol6: "MINJUD — Ministério da Justiça",
                sol7: "Tribunal Constitucional de Angola",
                sol8: "Cruz Vermelha de Angola",
                sol9: "Associação Natureza do Amor",
                sol_note: "Misoloko ya kutumwa: 1) Kukwatela; 2) Kukwatela ni muntu; 3) Kutuma kwa integração.",
                notifications_title: "Milaba",
                notif1: "Kusoneka NE-2026-004728 mu kulonda",
                notif_new: "Kusoneka",
                notif2: "Entidade ka kumona receção.",
                notif3: "Kusungama: mu kusungama, kubhanga ni misoloko ya kusungama.",
                notif_yesterday: "Kuzuwa",
                notif_warning: "Milaba ya kusungama kwa kukwatela kusungama. Kusola kukala kwa kusungama.",
                nexa_tab_desc: "Kubhanga ni NEXA AI. Kumona kusungama, kukwatela ni misoloko.",
                nexa_tab_btn: "Kukuna Chat",
                reports_title: "Mikanda",
                reports_desc: "Kumonisa kwa  EMERGENCY. Ka kumonisa ijina.",
                config_title: "Kusonika", config_dark: "Mudima", config_notif: "Kumona milaba",
                config_note: "Kisangala kwa kukwatela ni antu a kukala. Kukwatela ni muntu wa kusungama.",
                help_title: "Kukwatela", help_how: " EMERGENCY kwa kubhanga:",
                help1: "Kumona kusungama, kukwatela ni kusoneka uwihi.",
                help2: "Mu kusungama, kumonisa misoloko ya kusungama.",
                help3: "Kukwatela: anonimato, kusakidila ni ijina kya kusakidila.",
                help4: "Kubhanga mafoto ni NEXUS PRIVACY SHIELD ni NEXUS VOICE SHIELD.",
                help5: "NEXA AI kumona kusungama — ka kumonisa uwihi.",
                help6: "Kulandela kukala kwa kusoneka.",
                help_btn: "Kubhanga ni NEXA AI",
                footer_privacy: "Kusakidila ni Kusungama", footer_terms: "Mikanda ya Kubhanga",
                footer_contact: "Kubhanga ni Yetu",
                footer_slogan: "HUMAN NEXUS — Muntu kwa kusola kukwatela; sistema kwa kumona njila ya kusungama.",
                chat_online: "Online — kukwatela kwa  EMERGENCY",
                chat_placeholder: "Kusoneka kwa kusungama...",
                chat_voice_toggle: "Kufundisa kwa mujimu (mukaji)",
                chat_warning: "Chat ka kubhanga ni misoloko ya kusungama. Mu kusungama, kubhanga ni misoloko.",
                fab_tooltip_audio: "Kukuna/kukula mujimu wa NEXA", fab_tooltip_specialist: "Kubhanga ni muntu wa kusungama",
                fab_tooltip_clear: "Kukuna kubhanga", fab_tooltip_lang: "Kukula idioma",
                av_voice: "Mujimu", av_video: "Video", av_search: "Kusaka",
                map_title: "Kisangala kya Kusakidila — Angola", map_my_location: "Kisangala Kyami",
                map_center: "Kukuna Angola", map_google: "Kukuna Google Maps",
                map_note: "Kisangala kwa kukwatela ni antu a kukala. Ka kumonisa. Mu kusungama, kubhanga ni misoloko.",
                map_capture: "Kukuna Mapa", map_captured: "Mapa kukuna", map_attach: "Kubhanga", map_discard: "Kukuna"
            },
            umb: {
                app_name: "HUMAN NEXUS", app_slogan: "Tuli ko okukwata okumona ondjyila yokupona",
                profile_complete: "Perfil Okupita", collapse_sidebar: "Okukula Sidebar",
                nav_home: "Okutunda", nav_register: "Ndokwata Okukwata", nav_orders: "Okusoneka Ouwihi",
                nav_solutions: "Emilando Yange", nav_notifications: "Emilaba", nav_nexa: "NEXA AI — Okukwata",
                nav_reports: "Emikanda", nav_config: "Okusonika", nav_help: "Okukwata",
                search_placeholder: "Kx.: Ndokwata okukwata, ka ndokumona omuntu...",
                hero_title: "Tuli ko okukwata okumona ondjyila yokupona",
                hero_subtitle: " EMERGENCY okukwata, okusakidila edina ni okutumwa ku emilando yokupona.",
                hero_desc: "Kala mu okupona, tulwa okumonisa emilando yokupona. Kala okusoneka ouwihi, tulwa okukwata ni okusakidila.",
                hero_cta: "Ndokwata Okukwata Okupona",
                stat_total: "Emilando yOkusakidila", stat_resolved: "Mu Okulonda",
                stat_analysis: "Okutumwa", stat_waiting: "Okumona Receção",
                problem_types: "Emilando yOkukala",
                problem_select: "Okusola esaka lyokukala. Iki okukwata — ka okumonisa ouwihi.",
                cat_domestic: "Ouwihi wa Onjo", cat_domestic_desc: "Ouwihi mu onjo",
                cat_sexual: "Ouwihi wa Omujimu", cat_sexual_desc: "Okusoneka kwokusakidila",
                cat_child_violence: "Ouwihi wa Omwana", cat_child_violence_desc: "Okusakidila omwana",
                cat_threats: "Okupona / Okulandela", cat_threats_desc: "Okupona",
                cat_trafficking: "Okutwala Ovantu", cat_trafficking_desc: "Okubhanga",
                select_btn: "Okusola", describe_situation: "Okusoneka Ouwihi",
                upload_drag: "Okukuna emafoto ni okukuna okubhanga",
                upload_types: "(Emafoto, Emikanda PDF ni Omuziki — ni okusakidila)",
                btn_get_location: "Okumona Okisangala", btn_protected_location: "Okisangala Okusakidila",
                btn_send_request: "Okutuma Okusoneka kwOkusakidila",
                nexa_title: "NEXA AI — Okulonda kwOkupona",
                nexa_cat: "Esaka lyOkumona:", nexa_cat_val: "Ouwihi wa Onjo",
                nexa_urgency: "Okupona:", nexa_urgency_val: "Okulua",
                nexa_immediate: "Okupona Okupona:", nexa_immediate_val: "Okumona ni omuntu",
                nexa_loc: "Okisangala:",
                nexa_footer: "NEXA AI okumona okupona ni okukwata. Ka okumonisa ouwihi, ka okukwata ni ka okubhanga emilando.",
                track_title: "Okulandela Okusoneka Kwenu", track_status: "Mu Okulonda",
                step_registered: "Okusoneka", step_analysis: "Mu Okulonda",
                step_identified: "Okutumwa Okumona", step_ready: "Okukala Okutuma",
                step_sent: "Okutumwa", step_confirmed: "Okumona Receção",
                step_followup: "Mu Okulandela", step_closed: "Okukululuka",
                proof: "Okumonisa (DataMatrix)", tips_title: "Emilando yOkupona",
                tip1: "Mu okupona, okubhanga ni emilando yokupona — ka okutolola okusoneka.",
                tip2: "Okusakidila emafoto ni omujimu ka okukwata anonimato.",
                tip3: "Sistema ka okukuna histórico ya navegador ni emilaba.",
                register_title: "Ndokwata Okukwata",
                register_desc: "Okusoneka kwokupona. Kala mu okupona, tulwa okumonisa emilando yokupona — kwenda okusoneka, GPS ni IA.",
                label_immediate: "Okupona okupona lelu?",
                opt_immediate_yes: "Ee — ndokwata okukwata lelu",
                opt_immediate_no: "Kaa — ndokwata okusoneka okukala",
                opt_immediate_unsure: "Ka ndokumona",
                label_description: "Okukala kwa? (okusoneka kwokupona)",
                label_category: "Esaka (okukala)", label_mode: "Okusoneka",
                label_province: "Província", label_municipality: "Município",
                placeholder_province: "Okusola província...", placeholder_municipality: "Okusola província ntete...",
                placeholder_description: "Okusoneka okukala...",
                upload_attach: "Okubhanga emafoto, emikanda ni omuziki (ni NEXUS PRIVACY SHIELD)",
                btn_submit: "Okutuma Okusoneka kwOkusakidila",
                opt_domestic: "Ouwihi wa Onjo", opt_sexual: "Ouwihi wa Omujimu",
                opt_child_violence: "Ouwihi wa Omwana", opt_threats: "Okupona / Okulandela",
                opt_trafficking: "Okutwala Ovantu", opt_other: "Okukala kwOkupona",
                opt_mode_anon: "Kwenda edina", opt_mode_identified: "Ni edina",
                opt_mode_reserved: "Edina lyokusakidila", opt_mode_contact: "Okukwata ni omuntu",
                orders_title: "Okusoneka Ouwihi",
                orders_desc: "Okusoneka okukala kwenda okumona okisangala. Okusola anonimato, okusakidila ni edina lyokusakidila.",
                orders_note: "Okusoneka kwa HUMAN NEXUS ka okubhanga ni okusoneka kwa okisangala. Okukala okumonisa receção. Plataforma ka okukwata anonimato.",
                th_ref: "Okumonisa", th_cat: "Esaka", th_date: "Data", th_status: "Okukala", th_actions: "Emilando",
                cat_domestic_label: "Ouwihi wa Onjo", cat_child_label: "Ouwihi wa Omwana",
                cat_threats_label: "Okupona / Okulandela",
                status_analysis: "Mu Okulonda", status_sent: "Okutumwa", status_confirmed: "Okumona Receção",
                btn_details: "Okumona",
                solutions_title: "Emilando yOkusakidila — Angola",
                solutions_desc: "Emilando ya Angola. Okukuna ka okubhanga ni HUMAN NEXUS.",
                sol1: "Polícia Nacional de Angola",
                sol2: "SIC — Serviço de Investigação Criminal",
                sol3: "SPCB — Proteção Civil e Bombeiros · +244 115",
                sol4: "MINSA — Ministério da Saúde",
                sol5: "MASFAMU / INAC · 15015 / 116",
                sol6: "MINJUD — Ministério da Justiça",
                sol7: "Tribunal Constitucional de Angola",
                sol8: "Cruz Vermelha de Angola",
                sol9: "Associação Natureza do Amor",
                sol_note: "Emilando yokutumwa: 1) Okukwata; 2) Okukwata ni omuntu; 3) Okutuma kwa integração.",
                notifications_title: "Emilaba",
                notif1: "Okusoneka NE-2026-004728 mu okulonda",
                notif_new: "Okusoneka",
                notif2: "Entidade ka okumona receção.",
                notif3: "Okupona: mu okupona, okubhanga ni emilando yokupona.",
                notif_yesterday: "Okuzuwa",
                notif_warning: "Emilaba yokupona kwa okukwata okupona. Okusola okukala kwokupona.",
                nexa_tab_desc: "Okubhanga ni NEXA AI. Okumona okupona, okukwata ni emilando.",
                nexa_tab_btn: "Okukuna Chat",
                reports_title: "Emikanda",
                reports_desc: "Okumonisa kwa  EMERGENCY. Ka okumonisa edina.",
                config_title: "Okusonika", config_dark: "Omudima", config_notif: "Okumona emilaba",
                config_note: "Okisangala kwa okukwata ni ovantu ava okukala. Okukwata ni omuntu wokupona.",
                help_title: "Okukwata", help_how: " EMERGENCY okubhanga:",
                help1: "Okumona okupona, okukwata ni okusoneka ouwihi.",
                help2: "Mu okupona, okumonisa emilando yokupona.",
                help3: "Okukwata: anonimato, okusakidila ni edina lyokusakidila.",
                help4: "Okubhanga emafoto ni NEXUS PRIVACY SHIELD ni NEXUS VOICE SHIELD.",
                help5: "NEXA AI okumona okupona — ka okumonisa ouwihi.",
                help6: "Okulandela okukala kwa okusoneka.",
                help_btn: "Okubhanga ni NEXA AI",
                footer_privacy: "Okusakidila ni Okupona", footer_terms: "Emikanda yOkubhanga",
                footer_contact: "Okubhanga ni Yetu",
                footer_slogan: "HUMAN NEXUS — Omuntu okusola okukwata; sistema okumona ondjyila yokupona.",
                chat_online: "Online — okukwata kwa  EMERGENCY",
                chat_placeholder: "Okusoneka kwokupona...",
                chat_voice_toggle: "Okufundisa kwomujimu (omukaji)",
                chat_warning: "Chat ka okubhanga ni emilando yokupona. Mu okupona, okubhanga ni emilando.",
                fab_tooltip_audio: "Okukuna/okukula omujimu wa NEXA", fab_tooltip_specialist: "Okubhanga ni omuntu wokupona",
                fab_tooltip_clear: "Okukuna okubhanga", fab_tooltip_lang: "Okukula idioma",
                av_voice: "Omujimu", av_video: "Video", av_search: "Okusaka",
                map_title: "Okisangala kyOkusakidila — Angola", map_my_location: "Okisangala Kyange",
                map_center: "Okukuna Angola", map_google: "Okukuna Google Maps",
                map_note: "Okisangala kwa okukwata ni ovantu ava okukala. Ka okumonisa. Mu okupona, okubhanga ni emilando.",
                map_capture: "Okukuna Mapa", map_captured: "Mapa kukuna", map_attach: "Okubhanga", map_discard: "Okukuna"
            },
            tch: {
                app_name: "HUMAN NEXUS", app_slogan: "Tulwa ku kukwatela kumona njila ya kusungama",
                profile_complete: "Perfil Kubwanga", collapse_sidebar: "Kukula Sidebar",
                nav_home: "Kutunda", nav_register: "Ngala Kukwatela", nav_orders: "Kusoneka Uwihi",
                nav_solutions: "Misoloko Yami", nav_notifications: "Milaba", nav_nexa: "NEXA AI — Kukwatela",
                nav_reports: "Mikanda", nav_config: "Kusonika", nav_help: "Kukwatela",
                search_placeholder: "Kx.: Ngala kukwatela, ka nje kumona muntu...",
                hero_title: "Tulwa ku kukwatela kumona njila ya kusungama",
                hero_subtitle: " EMERGENCY kwa kukwatela, kwa kusakidila ijina ni kutumwa ku misoloko ya kusungama.",
                hero_desc: "Kala mu kusungama, tulwa kumonisa misoloko ya kusungama. Kala kusoneka uwihi, tulwa kukwatela ni kusakidila ni kulandela.",
                hero_cta: "Ngala Kukwatela Kusungama",
                stat_total: "Misoloko ya Kusakidila", stat_resolved: "Mu Kulonda",
                stat_analysis: "Kutumwa", stat_waiting: "Kumona Receção",
                problem_types: "Misoloko ya Kukala",
                problem_select: "Kusola kisaka kya kukala. Iki kwa kukwatela — ka kumonisa kukala kwa uwihi.",
                cat_domestic: "Uwihi wa Nzo", cat_domestic_desc: "Uwihi mu nzo",
                cat_sexual: "Uwihi wa Mujimu", cat_sexual_desc: "Kusoneka kwa kusakidila",
                cat_child_violence: "Uwihi wa Mwana", cat_child_violence_desc: "Kusakidila mwana",
                cat_threats: "Kusungama / Kulandela", cat_threats_desc: "Kusungama",
                cat_trafficking: "Kutwala Antu", cat_trafficking_desc: "Kubhanga",
                select_btn: "Kusola", describe_situation: "Kusoneka Uwihi",
                upload_drag: "Kukuna mafoto ni kukuna kwa kubhanga",
                upload_types: "(Mafoto, Mikanda PDF ni Muziki — ni kusakidila)",
                btn_get_location: "Kumona Kisangala", btn_protected_location: "Kisangala kya Kusakidila",
                btn_send_request: "Kutuma Kusoneka kwa Kusakidila",
                nexa_title: "NEXA AI — Kulonda kwa Kusungama",
                nexa_cat: "Kisaka kya Kumona:", nexa_cat_val: "Uwihi wa Nzo",
                nexa_urgency: "Kusungama:", nexa_urgency_val: "Kulua",
                nexa_immediate: "Kusungama Kusungama:", nexa_immediate_val: "Kumona ni muntu",
                nexa_loc: "Kisangala:",
                nexa_footer: "NEXA AI kwa kumona kusungama ni kukwatela. Ka kumonisa uwihi, ka kukwatela ni ka kubhanga misoloko.",
                track_title: "Kulandela Kusoneka Kwenu", track_status: "Mu Kulonda",
                step_registered: "Kusoneka", step_analysis: "Mu Kulonda",
                step_identified: "Kutumwa Kumona", step_ready: "Kukala Kutuma",
                step_sent: "Kutumwa", step_confirmed: "Kumona Receção",
                step_followup: "Mu Kulandela", step_closed: "Kukululuka",
                proof: "Kumonisa (DataMatrix)", tips_title: "Misoloko ya Kusungama",
                tip1: "Mu kusungama, kubhanga ni misoloko ya kusungama — ka kutolola kusoneka.",
                tip2: "Kusakidila mafoto ni mujimu ka kukwatela anonimato.",
                tip3: "Sistema ka kukuna histórico ya navegador ni milaba.",
                register_title: "Ngala Kukwatela",
                register_desc: "Kusoneka kwa kusungama. Kala mu kusungama, tulwa kumonisa misoloko ya kusungama — kwenda kusoneka, GPS ni IA.",
                label_immediate: "Kusungama kusungama lelu?",
                opt_immediate_yes: "Ee — ngala kukwatela lelu",
                opt_immediate_no: "Kaa — ngala kusoneka kukala",
                opt_immediate_unsure: "Ka nje kumona",
                label_description: "Kukala kwa? (kusoneka kwa kusungama)",
                label_category: "Kisaka (kukala)", label_mode: "Kusoneka",
                label_province: "Província", label_municipality: "Município",
                placeholder_province: "Kusola província...", placeholder_municipality: "Kusola província ntete...",
                placeholder_description: "Kusoneka kukala...",
                upload_attach: "Kubhanga mafoto, mikanda ni muziki (ni NEXUS PRIVACY SHIELD)",
                btn_submit: "Kutuma Kusoneka kwa Kusakidila",
                opt_domestic: "Uwihi wa Nzo", opt_sexual: "Uwihi wa Mujimu",
                opt_child_violence: "Uwihi wa Mwana", opt_threats: "Kusungama / Kulandela",
                opt_trafficking: "Kutwala Antu", opt_other: "Kukala kwa Kusungama",
                opt_mode_anon: "Kwenda ijina", opt_mode_identified: "Ni ijina",
                opt_mode_reserved: "Ijina kya kusakidila", opt_mode_contact: "Kukwatela ni muntu",
                orders_title: "Kusoneka Uwihi",
                orders_desc: "Kusoneka kukala kwenda kumona kisangala. Kusola anonimato, kusakidila ni ijina kya kusakidila.",
                orders_note: "Kusoneka kwa HUMAN NEXUS ka kubhanga ni kusoneka kwa kisangala. Kukala kwa kumonisa receção. Plataforma ka kukwatela anonimato.",
                th_ref: "Kumonisa", th_cat: "Kisaka", th_date: "Data", th_status: "Kukala", th_actions: "Misoloko",
                cat_domestic_label: "Uwihi wa Nzo", cat_child_label: "Uwihi wa Mwana",
                cat_threats_label: "Kusungama / Kulandela",
                status_analysis: "Mu Kulonda", status_sent: "Kutumwa", status_confirmed: "Kumona Receção",
                btn_details: "Kumona",
                solutions_title: "Misoloko ya Kusakidila — Angola",
                solutions_desc: "Misoloko ya Angola. Kukuna ka kubhanga ni HUMAN NEXUS.",
                sol1: "Polícia Nacional de Angola",
                sol2: "SIC — Serviço de Investigação Criminal",
                sol3: "SPCB — Proteção Civil e Bombeiros · +244 115",
                sol4: "MINSA — Ministério da Saúde",
                sol5: "MASFAMU / INAC · 15015 / 116",
                sol6: "MINJUD — Ministério da Justiça",
                sol7: "Tribunal Constitucional de Angola",
                sol8: "Cruz Vermelha de Angola",
                sol9: "Associação Natureza do Amor",
                sol_note: "Misoloko ya kutumwa: 1) Kukwatela; 2) Kukwatela ni muntu; 3) Kutuma kwa integração.",
                notifications_title: "Milaba",
                notif1: "Kusoneka NE-2026-004728 mu kulonda",
                notif_new: "Kusoneka",
                notif2: "Entidade ka kumona receção.",
                notif3: "Kusungama: mu kusungama, kubhanga ni misoloko ya kusungama.",
                notif_yesterday: "Kuzuwa",
                notif_warning: "Milaba ya kusungama kwa kukwatela kusungama. Kusola kukala kwa kusungama.",
                nexa_tab_desc: "Kubhanga ni NEXA AI. Kumona kusungama, kukwatela ni misoloko.",
                nexa_tab_btn: "Kukuna Chat",
                reports_title: "Mikanda",
                reports_desc: "Kumonisa kwa  EMERGENCY. Ka kumonisa ijina.",
                config_title: "Kusonika", config_dark: "Mudima", config_notif: "Kumona milaba",
                config_note: "Kisangala kwa kukwatela ni antu a kukala. Kukwatela ni muntu wa kusungama.",
                help_title: "Kukwatela", help_how: " EMERGENCY kwa kubhanga:",
                help1: "Kumona kusungama, kukwatela ni kusoneka uwihi.",
                help2: "Mu kusungama, kumonisa misoloko ya kusungama.",
                help3: "Kukwatela: anonimato, kusakidila ni ijina kya kusakidila.",
                help4: "Kubhanga mafoto ni NEXUS PRIVACY SHIELD ni NEXUS VOICE SHIELD.",
                help5: "NEXA AI kumona kusungama — ka kumonisa uwihi.",
                help6: "Kulandela kukala kwa kusoneka.",
                help_btn: "Kubhanga ni NEXA AI",
                footer_privacy: "Kusakidila ni Kusungama", footer_terms: "Mikanda ya Kubhanga",
                footer_contact: "Kubhanga ni Yetu",
                footer_slogan: "HUMAN NEXUS — Muntu kwa kusola kukwatela; sistema kwa kumona njila ya kusungama.",
                chat_online: "Online — kukwatela kwa  EMERGENCY",
                chat_placeholder: "Kusoneka kwa kusungama...",
                chat_voice_toggle: "Kufundisa kwa mujimu (mukaji)",
                chat_warning: "Chat ka kubhanga ni misoloko ya kusungama. Mu kusungama, kubhanga ni misoloko.",
                fab_tooltip_audio: "Kukuna/kukula mujimu wa NEXA", fab_tooltip_specialist: "Kubhanga ni muntu wa kusungama",
                fab_tooltip_clear: "Kukuna kubhanga", fab_tooltip_lang: "Kukula idioma",
                av_voice: "Mujimu", av_video: "Video", av_search: "Kusaka",
                map_title: "Kisangala kya Kusakidila — Angola", map_my_location: "Kisangala Kyami",
                map_center: "Kukuna Angola", map_google: "Kukuna Google Maps",
                map_note: "Kisangala kwa kukwatela ni antu a kukala. Ka kumonisa. Mu kusungama, kubhanga ni misoloko.",
                map_capture: "Kukuna Mapa", map_captured: "Mapa kukuna", map_attach: "Kubhanga", map_discard: "Kukuna"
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
        // 2. TEMA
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
        // 3. TABS + SIDEBAR MOBILE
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
                setTimeout(() => { if (window._heatmapMap) window._heatmapMap.invalidateSize(); }, 250);
            }
            if (window.innerWidth <= 991) closeMobileSidebar();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        document.querySelectorAll('.sidebar .nav-link').forEach(link => {
            link.addEventListener('click', (e) => { e.preventDefault(); activateTab(link.dataset.tab); });
        });

        // =====================================================================
        // 4. SIDEBAR COLLAPSE (apenas desktop)
        // =====================================================================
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

        collapseBtn.addEventListener('click', () => {
            setSidebarCollapsed(!sidebarCollapsed);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 991) {
                closeMobileSidebar();
                document.body.style.overflow = '';
            }
        });

        // =====================================================================
        // 5. CATEGORIAS
        // =====================================================================
        function selectCategory(name, btn) {
            document.querySelectorAll('.category-card .btn').forEach(b => { b.classList.remove('btn-danger'); b.classList.add('btn-outline-danger'); });
            btn.classList.remove('btn-outline-danger'); btn.classList.add('btn-danger');
            const catSelect = document.getElementById('categoriaSelect');
            if (catSelect) {
                for (let opt of catSelect.options) {
                    if (opt.text.toLowerCase().includes(name.split(' ')[0].toLowerCase())) { catSelect.value = opt.value; break; }
                }
            }
            activateTab('registar');
            setTimeout(() => {
                const formPanel = document.querySelector('#tab-registar .glass-panel');
                if (formPanel) formPanel.scrollIntoView({ behavior: 'smooth' });
            }, 150);
        }

        // =====================================================================
        // 6. PROVÍNCIAS E MUNICÍPIOS DE ANGOLA (SELECTS DINÂMICOS)
        // =====================================================================
        const angolaData = {
            "Bengo": ["Ambriz", "Bula Atumba", "Dande", "Dembos", "Nambuangongo", "Pango Aluquém"],
            "Benguela": ["Balombo", "Baía Farta", "Benguela", "Bocoio", "Caimbambo", "Catumbela", "Chongorói", "Cubal", "Ganda", "Lobito"],
            "Bié": ["Andulo", "Camacupa", "Catabola", "Chinguar", "Chitembo", "Cuemba", "Cunhinga", "Kuito", "Nharea"],
            "Cabinda": ["Belize", "Buco-Zau", "Cabinda", "Cacongo"],
            "Cuando Cubango": ["Calai", "Cuangar", "Cuchi", "Cuito Cuanavale", "Dirico", "Longa", "Mavinga", "Menongue", "Nancova", "Rivungo"],
            "Cuanza Norte": ["Ambaca", "Banga", "Bolongongo", "Cambambe", "Cazengo", "Golungo Alto", "Gonguembo", "Lucala", "Quiculungo", "Samba Caju"],
            "Cuanza Sul": ["Amboim", "Cassongue", "Cela", "Conda", "Cuanza", "Cubal", "Ebo", "Libolo", "Mussende", "Porto Amboim", "Quibala", "Quilenda", "Seles", "Sumbe"],
            "Cunene": ["Cahama", "Cuanhama", "Curoca", "Cuvelai", "Namacunde", "Ombadja"],
            "Huambo": ["Bailundo", "Caála", "Catchiungo", "Chicala-Cholohanga", "Chinjenje", "Ecunha", "Huambo", "Londuimbali", "Longonjo", "Mungo", "Tchicala-Tcholoanga", "Tchindjenje", "Ucuma"],
            "Huíla": ["Caconda", "Cacula", "Caluquembe", "Chibia", "Chicomba", "Chipindo", "Cuvango", "Gambos", "Humpata", "Jamba", "Lubango", "Matala", "Quilengues", "Quipungo"],
            "Luanda": ["Belas", "Cacuaco", "Cazenga", "Ícolo e Bengo", "Luanda", "Quissama", "Talatona", "Viana"],
            "Lunda Norte": ["Cambulo", "Capenda-Camulemba", "Caungula", "Chitato", "Cuango", "Cuílo", "Lóvua", "Lubalo", "Lucapa", "Xá-Muteba"],
            "Lunda Sul": ["Cacolo", "Dala", "Muconda", "Saurimo"],
            "Malanje": ["Cacuso", "Calandula", "Cambundi-Catembo", "Cangandala", "Caombo", "Cuaba Nzogo", "Cunda-Dia-Baze", "Luquembo", "Malanje", "Marimba", "Massango", "Mucari", "Quela", "Quirima"],
            "Moxico": ["Alto Zambeze", "Bundas", "Cameia", "Camanongue", "Léua", "Luau", "Luena", "Luchazes", "Moxico"],
            "Namibe": ["Bibala", "Camucuio", "Namibe", "Tômbwa", "Virei"],
            "Uíge": ["Alto Cauale", "Ambuíla", "Bembe", "Buengas", "Bungo", "Damba", "Milunga", "Mucaba", "Negage", "Puri", "Quimbele", "Quitexe", "Sanza Pombo", "Songo", "Uíge"],
            "Zaire": ["Cuimba", "Mbanza Kongo", "Nóqui", "Nzeto", "Soyo", "Tomboco"]
        };

        const provinciaSelect = document.getElementById('provinciaSelect');
        const municipioSelect = document.getElementById('municipioSelect');

        // Preencher províncias
        Object.keys(angolaData).sort().forEach(prov => {
            const opt = document.createElement('option');
            opt.value = prov;
            opt.textContent = prov;
            provinciaSelect.appendChild(opt);
        });

        // Ao selecionar província, preencher municípios
        provinciaSelect.addEventListener('change', () => {
            const prov = provinciaSelect.value;
            municipioSelect.innerHTML = '';
            if (!prov || !angolaData[prov]) {
                municipioSelect.disabled = true;
                municipioSelect.innerHTML = '<option value="">Selecione primeiro a província...</option>';
                updateTriangulation();
                return;
            }
            municipioSelect.disabled = false;
            municipioSelect.innerHTML = '<option value="">Selecione o município...</option>';
            angolaData[prov].sort().forEach(mun => {
                const opt = document.createElement('option');
                opt.value = mun;
                opt.textContent = mun;
                municipioSelect.appendChild(opt);
            });
            updateTriangulation();
        });

        municipioSelect.addEventListener('change', updateTriangulation);

        // =====================================================================
        // 6B. GOOGLE MAPS TRIANGULAÇÃO (denúncia)
        // =====================================================================
        // Coordenadas aproximadas de cada província de Angola
        const provinciaCoords = {
            "Bengo": [-8.5833, 13.6667], "Benguela": [-12.5833, 13.4167], "Bié": [-12.5, 17.0],
            "Cabinda": [-5.0, 12.2], "Cuando Cubango": [-15.0, 19.0], "Cuanza Norte": [-9.3, 14.9],
            "Cuanza Sul": [-10.8, 14.5], "Cunene": [-16.5, 16.0], "Huambo": [-12.5, 15.5],
            "Huíla": [-14.5, 14.5], "Luanda": [-8.8383, 13.2344], "Lunda Norte": [-8.5, 19.5],
            "Lunda Sul": [-10.5, 20.5], "Malanje": [-9.5, 16.5], "Moxico": [-13.0, 21.0],
            "Namibe": [-15.5, 12.5], "Uíge": [-7.5, 15.5], "Zaire": [-6.5, 13.0]
        };

        // Mapa de denúncia (Google Maps embed — usa iframe dinâmico)
        let denunciaMapIframe = null;
        let triangulationLevel = 0; // 0=nada, 1=província, 2=município, 3=triangulado

        function initDenunciaMap() {
            const wrapper = document.getElementById('denunciaGoogleMap');
            if (!wrapper) return;
            // Usar Google Maps Embed API pública (sem chave) via iframe
            // Centrado em Angola inicialmente
            denunciaMapIframe = document.createElement('iframe');
            denunciaMapIframe.style.width = '100%';
            denunciaMapIframe.style.height = '100%';
            denunciaMapIframe.style.border = '0';
            denunciaMapIframe.loading = 'lazy';
            denunciaMapIframe.allowFullscreen = true;
            denunciaMapIframe.referrerPolicy = 'no-referrer-when-downgrade';
            denunciaMapIframe.src = 'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15734192.967186922!2d17.8739!3d-11.2027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1spt-PT!2sao!4v1700000000000';
            wrapper.appendChild(denunciaMapIframe);
        }

        function updateTriangulation() {
            const prov = provinciaSelect ? provinciaSelect.value : '';
            const mun = municipioSelect ? municipioSelect.value : '';
            const descEl = document.getElementById('denunciaDescricao');
            const desc = descEl ? descEl.value.trim() : '';
            const statusText = document.getElementById('triangulationText');
            const statusDot = document.getElementById('triangulationDot');
            if (!statusText || !denunciaMapIframe) return;

            // Determinar nível de triangulação
            let newLevel = 0;
            let coords = null;
            let zoom = 6;

            if (prov && provinciaCoords[prov]) {
                newLevel = 1;
                coords = provinciaCoords[prov];
                zoom = 8;
            }
            if (prov && mun) {
                newLevel = 2;
                // Deslocar ligeiramente para o município (simulação)
                const base = provinciaCoords[prov] || [-11.2027, 17.8739];
                const offsetLat = (Math.random() - 0.5) * 0.8;
                const offsetLng = (Math.random() - 0.5) * 0.8;
                coords = [base[0] + offsetLat, base[1] + offsetLng];
                zoom = 11;
            }
            if (prov && mun && desc.length > 15) {
                newLevel = 3;
                const base = coords || provinciaCoords[prov] || [-11.2027, 17.8739];
                const offsetLat = (Math.random() - 0.5) * 0.2;
                const offsetLng = (Math.random() - 0.5) * 0.2;
                coords = [base[0] + offsetLat, base[1] + offsetLng];
                zoom = 14;
            }

            triangulationLevel = newLevel;

            // Actualizar iframe
            if (coords) {
                const [lat, lng] = coords;
                // Usar embed público com query (funciona sem chave)
                denunciaMapIframe.src = `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&hl=pt-PT&output=embed`;
            }

            // Actualizar status visual
            statusDot.className = 'triangulation-dot';
            if (newLevel === 0) {
                statusText.textContent = 'Aguardando dados — preencha província, município e descrição para triangular a localização.';
            } else if (newLevel === 1) {
                statusDot.classList.add('active');
                statusText.innerHTML = `<strong>Nível 1 — Província:</strong> ${prov}. A ajustar ao município...`;
            } else if (newLevel === 2) {
                statusDot.classList.add('active');
                statusText.innerHTML = `<strong>Nível 2 — Município:</strong> ${mun}, ${prov}. Adicione detalhes à descrição para maior precisão.`;
            } else if (newLevel === 3) {
                statusDot.classList.add('done');
                statusText.innerHTML = `<strong>Nível 3 — Triangulação completa:</strong> ${mun}, ${prov} — posição aproximada (${coords[0].toFixed(4)}, ${coords[1].toFixed(4)}).`;
            }
        }

        // Adicionar listener à descrição
        document.addEventListener('DOMContentLoaded', () => {
            const descEl = document.getElementById('denunciaDescricao');
            if (descEl) {
                descEl.addEventListener('input', () => {
                    // Debounce simples
                    clearTimeout(window._triangDebounce);
                    window._triangDebounce = setTimeout(updateTriangulation, 400);
                });
            }
            initDenunciaMap();
        });

        // =====================================================================
        // 7. CHATBOT NEXA AI + FABs DENTRO DO MODAL
        // =====================================================================
        let chatModalInstance = null;
        const chatBody = document.getElementById('chatBody');
        const chatInput = document.getElementById('chatInput');
        const micBtn = document.getElementById('micBtn');
        const sendBtn = document.getElementById('sendBtn');
        const voiceOutputToggle = document.getElementById('voiceOutputToggle');
        const chatFabStack = document.getElementById('chatFabStack');
        const chatHistoryPanel = document.getElementById('chatHistoryPanel');
        const chatHistoryList = document.getElementById('chatHistoryList');
        const botAvatar = "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop";
        const userAvatar = "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop";

        let chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');

        function saveChatHistory() {
            const messages = [];
            chatBody.querySelectorAll('.msg').forEach(msg => {
                const isBot = msg.classList.contains('bot');
                const bubble = msg.querySelector('.bubble');
                if (bubble) {
                    messages.push({ sender: isBot ? 'bot' : 'user', text: bubble.textContent });
                }
            });
            if (messages.length > 2) {
                const exists = chatHistory.some(h => JSON.stringify(h.messages) === JSON.stringify(messages));
                if (!exists) {
                    chatHistory.unshift({
                        id: Date.now(),
                        date: new Date().toLocaleString('pt-PT'),
                        messages: messages
                    });
                    if (chatHistory.length > 20) chatHistory = chatHistory.slice(0, 20);
                    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
                }
            }
        }

        function renderChatHistory() {
            chatHistoryList.innerHTML = '';
            if (chatHistory.length === 0) {
                chatHistoryList.innerHTML = '<li class="empty-history"><i class="fa-regular fa-comments fa-2x mb-2 d-block"></i>Nenhuma conversa guardada ainda.</li>';
                return;
            }
            chatHistory.forEach(conv => {
                const li = document.createElement('li');
                li.className = 'chat-history-item';
                const firstMsg = conv.messages.find(m => m.sender === 'user');
                const preview = firstMsg ? firstMsg.text.substring(0, 40) + (firstMsg.text.length > 40 ? '...' : '') : 'Conversa';
                li.innerHTML = `
                    <div style="min-width:0;">
                        <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><i class="fa-regular fa-comment me-2"></i>${preview}</div>
                        <div class="date">${conv.date}</div>
                    </div>
                    <button class="delete-btn" data-id="${conv.id}" title="Eliminar conversa"><i class="fa-solid fa-trash-can"></i></button>
                `;
                li.addEventListener('click', (e) => {
                    if (e.target.closest('.delete-btn')) return;
                    chatBody.innerHTML = '';
                    conv.messages.forEach(m => {
                        addMessage(m.sender, m.text);
                    });
                    chatHistoryPanel.classList.remove('visible');
                });
                li.querySelector('.delete-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    chatHistory = chatHistory.filter(h => h.id !== conv.id);
                    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
                    renderChatHistory();
                });
                chatHistoryList.appendChild(li);
            });
        }

        function openChat() {
            if (!chatModalInstance) chatModalInstance = new bootstrap.Modal(document.getElementById('chatModal'));
            chatModalInstance.show();
            if (!chatBody.dataset.greeted) {
                addMessage('bot', 'Olá. Sou a NEXA AI, a assistente do  EMERGENCY. Posso ajudar-lhe a encontrar um caminho seguro. Antes de mais: está em perigo imediato neste momento? Se sim, contacte diretamente os serviços de emergência — a Polícia Nacional, o SPCB (+244 115) ou o INAC (15015 / 116) para crianças. Se não houver perigo imediato e pretender comunicar uma situação de abuso (violência doméstica, abuso sexual, violência contra crianças, ameaças, tráfico), posso explicar as modalidades de comunicação protegida, o NEXUS PRIVACY SHIELD, o NEXUS VOICE SHIELD, o NEXUS SILENT SIGNAL e os canais institucionais. O que precisa?');
                chatBody.dataset.greeted = 'true';
            }
        }

        document.getElementById('chatModal').addEventListener('shown.bs.modal', () => {
            chatFabStack.classList.add('visible');
        });
        document.getElementById('chatModal').addEventListener('hidden.bs.modal', () => {
            chatFabStack.classList.remove('visible');
            chatHistoryPanel.classList.remove('visible');
            saveChatHistory();
        });

        document.getElementById('fabHistory').addEventListener('click', () => {
            renderChatHistory();
            chatHistoryPanel.classList.add('visible');
        });
        document.getElementById('closeHistoryBtn').addEventListener('click', () => {
            chatHistoryPanel.classList.remove('visible');
        });
        document.getElementById('fabClearHistory').addEventListener('click', () => {
            if (confirm('Tem certeza que deseja limpar todo o histórico de conversas?')) {
                chatHistory = [];
                localStorage.removeItem('chatHistory');
                renderChatHistory();
                chatHistoryPanel.classList.remove('visible');
            }
        });
        document.getElementById('fabVoiceToggleModal').addEventListener('click', () => {
            voiceOutputToggle.checked = !voiceOutputToggle.checked;
            const icon = document.querySelector('#fabVoiceToggleModal i');
            icon.className = voiceOutputToggle.checked ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
            if (!voiceOutputToggle.checked) window.speechSynthesis.cancel();
        });
        document.getElementById('fabSpecialistModal').addEventListener('click', () => {
            addMessage('bot', 'A transferir para um especialista humano... Por favor aguarde. (Funcionalidade de encaminhamento em implementação)');
            speak('A transferir para um especialista humano. Por favor aguarde.');
        });

        function addMessage(sender, text, isAudio = false) {
            const wrapper = document.createElement('div');
            wrapper.className = 'msg ' + sender;
            const avatarSrc = sender === 'bot' ? botAvatar : userAvatar;

            if (isAudio && sender === 'bot') {
                const audioContainer = document.createElement('div');
                audioContainer.className = 'audio-msg';
                const playBtn = document.createElement('button');
                playBtn.className = 'play-btn';
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                const waveform = document.createElement('div');
                waveform.className = 'waveform';
                for (let i = 0; i < 8; i++) {
                    const bar = document.createElement('div');
                    bar.className = 'bar';
                    bar.style.height = (6 + Math.random() * 16) + 'px';
                    waveform.appendChild(bar);
                }
                const duration = document.createElement('span');
                duration.className = 'duration';
                duration.textContent = '0:04';

                audioContainer.appendChild(playBtn);
                audioContainer.appendChild(waveform);
                audioContainer.appendChild(duration);

                const avatarImg = document.createElement('img');
                avatarImg.src = avatarSrc;
                avatarImg.className = 'mini-avatar';
                avatarImg.alt = 'avatar';

                wrapper.appendChild(avatarImg);
                wrapper.appendChild(audioContainer);

                playBtn.addEventListener('click', () => {
                    const playing = waveform.classList.toggle('playing');
                    if (playing) {
                        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                        setTimeout(() => {
                            waveform.classList.remove('playing');
                            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                        }, 4000);
                        speak(text);
                    } else {
                        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                        window.speechSynthesis.cancel();
                    }
                });

                chatBody.appendChild(wrapper);
            } else {
                if (sender === 'user') {
                    wrapper.innerHTML = `<div class="bubble">${text}</div><img src="${avatarSrc}" class="mini-avatar" alt="avatar">`;
                } else {
                    wrapper.innerHTML = `<img src="${avatarSrc}" class="mini-avatar" alt="avatar"><div class="bubble">${text}</div>`;
                }
                chatBody.appendChild(wrapper);
            }
            chatBody.scrollTop = chatBody.scrollHeight;
        }

        function speak(text) {
            if (!voiceOutputToggle.checked) return;
            if (!('speechSynthesis' in window)) return;
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.lang = 'pt-PT';
            const voices = window.speechSynthesis.getVoices();
            const ptFemale = voices.find(v => v.lang.startsWith('pt') && /female|mulher|maria|helena|ines|ana|joana|zira|francisca|luciana|fernanda/i.test(v.name));
            const ptAny = voices.find(v => v.lang.startsWith('pt'));
            if (ptFemale) utter.voice = ptFemale;
            else if (ptAny) utter.voice = ptAny;
            utter.pitch = 1.15;
            utter.rate = 1.0;
            window.speechSynthesis.speak(utter);
        }
        if ('speechSynthesis' in window) {
            window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.getVoices(); };
            window.speechSynthesis.getVoices();
        }

        // =====================================================================
        // NEXA AI — Base de conhecimento NEXUS EMERGENCY
        // =====================================================================
        function getBotReply(msg) {
            const m = msg.toLowerCase();

            if (/perigo imediato|agora|urgente|socorro|emerg[êe]ncia|amea[çc]a agora|est[áa] a acontecer/.test(m))
                return 'ATENÇÃO — Se está em perigo imediato neste momento, contacte diretamente os serviços de emergência: Polícia Nacional (canal oficial), SPCB — Proteção Civil e Bombeiros (+244 115), INAC — Instituto Nacional da Criança (15015 / 116) para situações que envolvam crianças. O  EMERGENCY não substitui estes serviços e não envia socorro automaticamente. Se estiver num local seguro e quiser comunicar uma situação sem perigo imediato, posso explicar as modalidades de comunicação protegida.';

            if (/o que [ée] o nexus emergency|nexus emergency|o que fazes|quem [ée]s|human nexus/.test(m))
                return 'O  EMERGENCY é o módulo do HUMAN NEXUS dedicado à proteção em situações de risco. Distingue perigo imediato, necessidade de proteção e comunicação de um possível crime sem perigo imediato. Combina: orientação imediata, comunicação segura (anonimato, confidencialidade ou identificação reservada), proteção de dados (NEXUS PRIVACY SHIELD, VOICE SHIELD, SILENT SIGNAL), apoio jurídico informativo (NEXUS LEGAL INTELLIGENCE) e encaminhamento institucional. Não substitui a Polícia Nacional, o SIC, os serviços de saúde, os tribunais ou organizações especializadas — é uma camada tecnológica de orientação, proteção da informação e encaminhamento.';

            if (/comunicar|abus|viol[êe]ncia|den[úu]ncia|reportar|agress[ãa]o/.test(m))
                return 'Para comunicar uma situação de abuso: 1) Escolha a categoria (Violência Doméstica, Abuso Sexual, Violência contra Crianças, Ameaças/Perseguição, Tráfico de Pessoas, Outra); 2) Escolha a forma de comunicação — sem identificação pública, com identificação, identificação reservada ou pedido de contacto por profissional; 3) Selecione a província e o município; 4) Descreva apenas o que for seguro para si; 5) Anexe documentos se necessário (com NEXUS PRIVACY SHIELD); 6) Reveja e autorize a partilha; 7) Submeta — receberá uma referência (ex.: NE-2026-004728); 8) Acompanhe o estado. Importante: anonimato, confidencialidade e identificação reservada são conceitos diferentes — a plataforma explica claramente o que cada modalidade oferece. Não prometemos anonimato absoluto se não o pudermos garantir.';

            if (/anonimato|confidencial|identifica[çc][ãa]o reservada|sem me identificar/.test(m))
                return 'No  EMERGENCY distinguimos três conceitos: 1) Anonimato — a comunicação não apresenta o nome do utilizador; 2) Confidencialidade — os dados são protegidos e só acessíveis a profissionais autorizados; 3) Identificação reservada — a identidade existe mas não é divulgada inicialmente. Determinados procedimentos oficiais podem exigir identificação. A plataforma não deve prometer anonimato absoluto se não o puder garantir. Escolha a modalidade mais segura para si.';

            if (/pixel|privacidade visual|ocultar rosto|desfocar|reda[çc][ãa]o|metadados|privacy shield/.test(m))
                return 'O NEXUS PRIVACY SHIELD funciona antes de qualquer anexo ser enviado: 1) Pixelizar rostos; 2) Desfocar informações sensíveis (números de identificação, endereços, matrículas, nomes de terceiros); 3) Ocultar partes de documentos com redação permanente; 4) Remover metadados desnecessários (incluindo localização incorporada); 5) Pré-visualizar o resultado antes do envio; 6) Controlar o acesso ao original — o original não é partilhado automaticamente só porque existe uma versão editada. Atenção: a pixelização não torna automaticamente uma imagem impossível de identificar; ocultar dados com uma camada visual removível não é redação segura. Em situações que envolvam provas, preservamos o original com acesso restrito e criamos uma cópia editada para partilha.';

            if (/voz|vocal|voice shield|transforma[çc][ãa]o vocal|[áa]udio|gravar/.test(m))
                return 'O NEXUS VOICE SHIELD permite: gravar uma mensagem de voz, converter em texto para revisão, corrigir o texto antes do envio, aplicar transformação vocal quando necessário, enviar apenas o texto se preferir, restringir o acesso ao áudio original e apagar gravações temporárias conforme a política de retenção. Importante: a transformação vocal NÃO garante anonimato — a pessoa pode continuar a ser identificada pelo conteúdo, contexto, metadados ou outros elementos. Não alteramos automaticamente a voz para criar uma falsa gravação ou modificar o significado do testemunho.';

            if (/silent signal|discret|sinal|sem expor|comunica[çc][ãa]o discreta/.test(m))
                return 'O NEXUS SILENT SIGNAL oferece opções discretas: um botão discreto para abrir o pedido de ajuda, texto neutro para iniciar conversa, sinal visual acessível (ícone previamente escolhido), modo de comunicação por texto sem áudio, ou pedido para um profissional autorizado contactar a pessoa respeitando horário e canal seguros. Importante: os sinais discretos não são códigos universais reconhecidos pela Polícia, a menos que exista protocolo oficial. Uma notificação inesperada pode aumentar o risco se for descoberta por alguém que controla o dispositivo — escolha o modo mais adequado à sua situação.';

            if (/localiza|geolocal|gps|mapa|coordenada|onde acontece|captur/.test(m))
                return 'A localização no  EMERGENCY é controlada: pode autorizar a localização atual, marcar manualmente o local, indicar um local diferente da sua posição, descrever por texto, ou optar por não fornecer coordenadas quando o procedimento o permitir. Pode também capturar uma imagem do mapa (com o botão "Capturar Mapa") e anexá-la opcionalmente à comunicação — útil para facilitar a localização sem partilhar coordenadas exatas. A localização tem permissões específicas — uma equipa de proteção pode precisar de conhecer o local do incidente, enquanto um painel estatístico não necessita do endereço exato. Se partilhar com um contacto de confiança, explicamos quando a partilha começa, com quem ocorre e como termina. Não afirmamos que conseguimos enviar socorro ou acompanhar em tempo real se essas funcionalidades não estiverem efetivamente implementadas.';

            if (/jur[íi]dic|legal|constitui[çc][ãa]o|c[óo]digo penal|direito|lei|legal intelligence/.test(m))
                return 'O NEXUS LEGAL INTELLIGENCE ajuda a interpretar a situação descrita, identifica enquadramentos jurídicos potencialmente relevantes e orienta para fontes oficiais. Base de conhecimento (conforme legislação vigente): Constituição da República de Angola, Código Penal, Código de Processo Penal, legislação de proteção da criança, violência doméstica, proteção das vítimas, proteção de dados, procedimentos institucionais publicados. Fontes oficiais: Governo de Angola (governo.gov.ao), Tribunal Constitucional (tribunalconstitucional.ao), MINJUD (minjud.gov.ao), MASFAMU (masfamu.gov.ao). A IA distingue factos relatados, informações não confirmadas e possíveis enquadramentos jurídicos. Não declara alguém culpado, não garante que ocorreu determinado crime e não substitui a avaliação de um profissional competente.';

            if (/classifica|risco|categoria|tipo de situa[çc][ãa]o/.test(m))
                return 'O NEXUS AI ajuda a distinguir: Emergência médica (mostrar contacto urgente); Violência em curso (priorizar orientação imediata e proteção); Abuso sexual anterior (comunicação protegida, orientação e encaminhamento); Proteção infantil (canais especializados e proteção dos dados da criança); Ameaça ou perseguição (opções de proteção e canais competentes); Ocorrência não urgente (procedimento de comunicação adequado). Estas classificações são orientações de funcionamento, não decisões jurídicas definitivas. Pode corrigir uma interpretação incorreta e um profissional autorizado pode rever casos que necessitem de avaliação humana.';

            if (/pol[íi]cia|sic|spcb|bombeiro|minsa|masfamu|inac|minjud|tribunal|cruz vermelha|institui|canal oficial/.test(m))
                return 'Canais institucionais no diretório: Polícia Nacional de Angola (segurança pública); SIC — Serviço de Investigação Criminal (sic.gov.ao, queixas e denúncias eletrónicas); SPCB — Proteção Civil e Bombeiros (+244 115); MINSA — Ministério da Saúde (minsa.gov.ao); MASFAMU / INAC — Proteção social, familiar e infantil (15015 / 116); MINJUD — Ministério da Justiça e Direitos Humanos (minjud.gov.ao); Tribunal Constitucional (tribunalconstitucional.ao); Cruz Vermelha de Angola (cruzvermelha.org.ao). A inclusão não significa parceria automática com o HUMAN NEXUS. Três modalidades de encaminhamento: 1) Orientação (canal oficial); 2) Encaminhamento assistido (profissional ajuda a preparar); 3) Encaminhamento integrado (envio direto por integração autorizada, com confirmação de receção quando disponível).';

            if (/estado|acompanh|referência|referencia|ne-/.test(m))
                return 'Estados possíveis de uma comunicação no  EMERGENCY: 1) Registada (guardada no HUMAN NEXUS); 2) Em análise; 3) Encaminhamento identificado; 4) Preparada para envio; 5) Enviada; 6) Receção confirmada; 7) Em acompanhamento; 8) Resposta recebida; 9) Encerrada (com motivo documentado). Nem todos os processos terão todos os estados. Se não existir integração com a entidade, a plataforma diz que o encaminhamento foi sugerido ou que o utilizador foi orientado para canal externo — em vez de simular resposta institucional. Comunicar ao HUMAN NEXUS não é o mesmo que comunicar oficialmente à instituição.';

            if (/crian[çc]a|menor|infantil|prote[çc][ãa]o infantil/.test(m))
                return 'Para situações que envolvam crianças, o  EMERGENCY aplica regras reforçadas: minimizar dados recolhidos, evitar publicação de imagens identificáveis, limitar acesso a profissionais autorizados, evitar perguntas repetitivas ou desnecessárias, não expor a pessoa a contactos inesperados, aplicar procedimentos específicos de proteção infantil, encaminhar para entidades competentes e cumprir obrigações legais de comunicação. O INAC — Instituto Nacional da Criança tem linha gratuita 15015 / 116. A plataforma evita que a própria comunicação crie novos riscos para a criança. Em perigo imediato, contacte diretamente os serviços de emergência.';

            if (/prova|evid[êe]ncia|evidence vault|anexo|ficheiro|hash|integridade/.test(m))
                return 'O NEXUS EVIDENCE VAULT é uma área protegida para anexos associados a uma comunicação (não é uma pasta pública): anexar fotografias/áudio/documentos, criar cópias editadas para ocultar dados sensíveis, restringir acesso aos originais, registar momento da submissão, registar acessos e alterações, proteger durante transmissão e armazenamento, aplicar políticas de conservação/eliminação, permitir exportação autorizada e registar transferências para entidades. Usamos hashes criptográficos para detetar alterações — mas um hash não prova que o conteúdo é verdadeiro nem que ocorreu um crime, e não substitui os procedimentos legais de recolha e preservação de provas.';

            if (/depois|pr[óo]ximo passo|o que acontece/.test(m))
                return 'Depois de uma comunicação: 1) Registo interno no HUMAN NEXUS; 2) Análise pela equipa autorizada; 3) Identificação do encaminhamento adequado; 4) Preparação para envio; 5) Envio (se existir canal); 6) Confirmação de receção (quando disponível); 7) Acompanhamento; 8) Resposta (se houver); 9) Encerramento com motivo documentado. Se a entidade não responder, o sistema não interpreta o silêncio como aceitação — informa o utilizador e, quando possível, apresenta alternativas. Encaminhar não significa que a assistência foi concedida.';

            if (/arquitetura|m[óo]dulo|componente|como [ée] constru/.test(m))
                return 'O  EMERGENCY organiza-se em módulos:  EMERGENCY CORE (fluxo de emergência e proteção); NEXUS AI (interpretação de descrições e riscos); NEXUS LEGAL INTELLIGENCE (pesquisa jurídica em fontes oficiais); NEXUS PRIVACY SHIELD (pixelização, redação, proteção de conteúdos); NEXUS VOICE SHIELD (voz e transformação vocal); NEXUS SILENT SIGNAL (interação discreta); NEXUS EVIDENCE VAULT (armazenamento protegido de anexos); NEXUS LOCATION (gestão controlada de localização); NEXUS REFERRAL (encaminhamento institucional); NEXUS CASE TRACKING (acompanhamento); NEXUS AUDIT (registo de operações e controlos de acesso). A arquitetura é modular para permitir desenvolver e testar cada funcionalidade de forma independente.';

            if (/fase|implementa|prioridade|come[çc]ar/.test(m))
                return 'Fases de implementação do  EMERGENCY: Fase 1 — Segurança e fluxo essencial (tela de emergência, perigo imediato, contactos verificados, comunicação protegida, localização opcional, anexos seguros, registo e acompanhamento básico); Fase 2 — Proteção da privacidade (pixelização, redação segura, remoção de metadados, permissões, auditoria); Fase 3 — Assistência inteligente (NEXUS AI, base jurídica angolana versionada, respostas fundamentadas, revisão humana); Fase 4 — Comunicação discreta (preferências de contacto seguro, texto/áudio, transformação vocal, sinais discretos testados com especialistas); Fase 5 — Integrações institucionais (canais oficiais, protocolos, integrações autorizadas, confirmação de receção).';

            if (/privacidade|dados|consentimento|prote[çc][ãa]o de dados|lgpd/.test(m))
                return 'Privacidade no  EMERGENCY: pedimos autorização antes de obter localização; permitimos seleção manual; explicamos por que cada documento é necessário; limitamos formatos e tamanhos; verificamos ficheiros; restringimos anexos a profissionais autorizados; registamos acessos a informações sensíveis; não publicamos automaticamente documentos ou fotografias; removemos metadados quando não necessários; aplicamos regras reforçadas a comunicações que envolvam crianças, saúde ou violência. A localização exata só é partilhada com destinatários que realmente precisam dela. Para estatísticas públicas, usamos dados agregados ou localizações generalizadas. O histórico de pesquisas de serviços psicológicos, jurídicos ou de proteção não é exposto publicamente nem partilhado automaticamente.';

            if (/sa[íi]da r[áa]pida|p[áa]gina neutra|sair r[áa]pido|limpar hist[óo]rico/.test(m))
                return 'A interface do  EMERGENCY disponibiliza uma saída rápida para uma página neutra. IMPORTANTE: essa funcionalidade NÃO apaga o histórico do navegador, as notificações do sistema, os registos de rede ou outras evidências de utilização. Se alguém controla o seu dispositivo, considere usar outro dispositivo ou contactar diretamente os serviços de emergência.';

            if (/substitui|pol[íi]cia|tribunal|servi[çc]o de emerg[êe]ncia|socorro/.test(m))
                return 'O EMERGENCY NÃO substitui a Polícia Nacional, os serviços de investigação criminal, os profissionais de saúde, os tribunais ou as organizações especializadas. É uma camada tecnológica de orientação, proteção da informação e encaminhamento. A decisão sobre a existência de um crime não é automatizada — a IA identifica sinais de risco e sugere caminhos, enquanto as entidades competentes e os profissionais autorizados realizam as avaliações que lhes cabem. Em perigo imediato, contacte diretamente os serviços de emergência.';

            if (/obrigad|agradec|bom dia|boa tarde|boa noite|ol[áa]|oi|hello|hi/.test(m))
                return 'De nada. Estou aqui para ajudar a encontrar um caminho seguro. Se tiver mais alguma dúvida sobre o  EMERGENCY — modalidades de comunicação protegida, NEXUS PRIVACY SHIELD, VOICE SHIELD, SILENT SIGNAL, EVIDENCE VAULT, LEGAL INTELLIGENCE, estados da comunicação ou canais institucionais — é só perguntar. Em perigo imediato, contacte diretamente os serviços de emergência.';

            return 'Compreendo. Sobre esse assunto, recomendo explorar: "Preciso de Ajuda" (fluxo de emergência), "Comunicar Abuso" (comunicação protegida), "As Minhas Comunicações" (acompanhar estados) ou o "Canais de Proteção" (instituições de Angola). Posso também explicar o NEXUS PRIVACY SHIELD, o NEXUS VOICE SHIELD, o NEXUS SILENT SIGNAL, o NEXUS EVIDENCE VAULT, o NEXUS LEGAL INTELLIGENCE ou as modalidades de anonimato, confidencialidade e identificação reservada. Em perigo imediato, contacte diretamente os serviços de emergência. O que gostaria de saber?';
        }

        function sendMessage() {
            const text = chatInput.value.trim();
            if (!text) return;
            addMessage('user', text);
            chatInput.value = '';
            setTimeout(() => {
                const reply = getBotReply(text);
                addMessage('bot', reply, true);
                speak(reply);
            }, 500);
        }

        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendMessage(); } });

        let recognition = null;
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognition = new SpeechRecognition();
            recognition.lang = 'pt-PT';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                chatInput.value = transcript;
                sendMessage();
                micBtn.classList.remove('listening');
            };
            recognition.onerror = () => { micBtn.classList.remove('listening'); alert('Não foi possível reconhecer a voz. Tente novamente.'); };
            recognition.onend = () => { micBtn.classList.remove('listening'); };
            micBtn.addEventListener('click', () => {
                if (micBtn.classList.contains('listening')) { recognition.stop(); micBtn.classList.remove('listening'); }
                else { recognition.start(); micBtn.classList.add('listening'); }
            });
        } else {
            micBtn.addEventListener('click', () => alert('O seu navegador não suporta reconhecimento de voz. Por favor, escreva a sua mensagem.'));
        }

        // =====================================================================
        // 8. AVATAR MODAL
        // =====================================================================
        document.getElementById('topAvatar').addEventListener('click', () => {
            const m = new bootstrap.Modal(document.getElementById('avatarModal'));
            m.show();
        });

        // =====================================================================
        // 9. MAPA (Leaflet + OpenStreetMap) + CAPTURA DE MAPA
        // =====================================================================
        let map;
        let userMarker;
        let mapCapturedDataUrl = null;
        let heatmapMap = null;

        document.addEventListener('DOMContentLoaded', () => {
            // Inicializar mapa principal
            map = L.map('map').setView([-11.2027, 17.8739], 6);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors',
                maxZoom: 19
            }).addTo(map);
            window._leafletMap = map;

            userMarker = L.marker([-11.2027, 17.8739]).addTo(map)
                .bindPopup('Angola — Localização central');

            // Botão: Minha localização
            document.getElementById('btnMyLocation').addEventListener('click', () => {
                if (!navigator.geolocation) {
                    alert('O seu dispositivo não suporta GPS.');
                    return;
                }
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        const lat = pos.coords.latitude;
                        const lng = pos.coords.longitude;
                        map.setView([lat, lng], 13);
                        if (userMarker) map.removeLayer(userMarker);
                        userMarker = L.marker([lat, lng]).addTo(map)
                            .bindPopup('A sua localização (partilhada apenas com quem precisa)').openPopup();
                    },
                    (err) => {
                        let msg = 'Não foi possível obter a localização.';
                        if (err.code === 1) msg = 'Permissão de localização recusada.';
                        else if (err.code === 2) msg = 'Posição indisponível.';
                        else if (err.code === 3) msg = 'Tempo de espera esgotado.';
                        alert(msg);
                    },
                    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
                );
            });

            // Botão: Centrar em Angola
            document.getElementById('btnCenterAngola').addEventListener('click', () => {
                map.setView([-11.2027, 17.8739], 6);
            });

            // Botão: Capturar mapa (screenshot via html2canvas)
            document.getElementById('btnCaptureMap').addEventListener('click', () => {
                const mapWrapper = document.querySelector('#mapCard .map-wrapper');
                if (!mapWrapper) return;
                const captureBtn = document.getElementById('btnCaptureMap');
                captureBtn.style.display = 'none';

                html2canvas(mapWrapper, {
                    useCORS: true,
                    allowTaint: false,
                    backgroundColor: null,
                    scale: 2
                }).then(canvas => {
                    captureBtn.style.display = '';
                    mapCapturedDataUrl = canvas.toDataURL('image/png');
                    const preview = document.getElementById('mapCapturedPreview');
                    const img = document.getElementById('mapCapturedImg');
                    img.src = mapCapturedDataUrl;
                    preview.classList.add('show');
                    preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }).catch(err => {
                    captureBtn.style.display = '';
                    console.error('Erro ao capturar mapa:', err);
                    alert('Não foi possível capturar o mapa. Tente novamente.');
                });
            });

            // ========== HEATMAP (Leaflet.heat) ==========
            initHeatmap();

            setTimeout(() => { map.invalidateSize(); }, 400);
        });

        function initHeatmap() {
            const heatContainer = document.getElementById('heatmap');
            if (!heatContainer || typeof L === 'undefined') return;
            if (!L.heatLayer) {
                // Plugin heat não carregou — fallback com círculos
                heatmapMap = L.map('heatmap').setView([-11.2027, 17.8739], 5);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; OpenStreetMap contributors', maxZoom: 19
                }).addTo(heatmapMap);
                window._heatmapMap = heatmapMap;
                return;
            }

            heatmapMap = L.map('heatmap').setView([-11.2027, 17.8739], 5);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors', maxZoom: 19
            }).addTo(heatmapMap);
            window._heatmapMap = heatmapMap;

            // Dados fictícios de crimes/infrações por província (lat, lng, intensidade 0-1)
            const heatData = [
                // Luanda — alta concentração
                [-8.8383, 13.2344, 1.0], [-8.9, 13.3, 0.95], [-8.8, 13.1, 0.9],
                [-8.95, 13.25, 0.88], [-9.0, 13.4, 0.85], [-8.75, 13.35, 0.8],
                // Benguela / Lobito
                [-12.5833, 13.4167, 0.85], [-12.35, 13.55, 0.8], [-12.7, 13.3, 0.75],
                // Huambo
                [-12.5, 15.5, 0.7], [-12.6, 15.4, 0.68], [-12.4, 15.6, 0.65],
                // Huíla / Lubango
                [-14.5, 14.5, 0.75], [-14.9, 13.5, 0.7], [-14.7, 14.6, 0.65],
                // Malanje
                [-9.5, 16.5, 0.6], [-9.6, 16.4, 0.55], [-9.4, 16.6, 0.5],
                // Cabinda
                [-5.0, 12.2, 0.55], [-5.1, 12.3, 0.5], [-4.9, 12.1, 0.48],
                // Uíge
                [-7.5, 15.5, 0.5], [-7.6, 15.4, 0.45], [-7.4, 15.6, 0.42],
                // Namibe
                [-15.5, 12.5, 0.42], [-15.6, 12.6, 0.4], [-15.4, 12.4, 0.38],
                // Cuando Cubango
                [-15.0, 19.0, 0.35], [-15.2, 19.2, 0.32], [-14.8, 18.8, 0.3],
                // Cunene
                [-16.5, 16.0, 0.4], [-16.6, 16.1, 0.38], [-16.4, 15.9, 0.35],
                // Lunda Norte
                [-8.5, 19.5, 0.38], [-8.6, 19.6, 0.35], [-8.4, 19.4, 0.32],
                // Lunda Sul
                [-10.5, 20.5, 0.35], [-10.6, 20.6, 0.32], [-10.4, 20.4, 0.3],
                // Moxico
                [-13.0, 21.0, 0.3], [-13.1, 21.1, 0.28], [-12.9, 20.9, 0.26],
                // Bié
                [-12.5, 17.0, 0.4], [-12.6, 17.1, 0.38], [-12.4, 16.9, 0.35],
                // Cuanza Norte
                [-9.3, 14.9, 0.42], [-9.4, 15.0, 0.4], [-9.2, 14.8, 0.38],
                // Cuanza Sul
                [-10.8, 14.5, 0.45], [-10.9, 14.6, 0.42], [-10.7, 14.4, 0.4],
                // Bengo
                [-8.5833, 13.6667, 0.48], [-8.7, 13.7, 0.45], [-8.5, 13.6, 0.42],
                // Zaire
                [-6.5, 13.0, 0.4], [-6.6, 13.1, 0.38], [-6.4, 12.9, 0.35]
            ];

            L.heatLayer(heatData, {
                radius: 28,
                blur: 22,
                maxZoom: 8,
                max: 1.0,
                gradient: { 0.0: '#22c55e', 0.4: '#eab308', 0.65: '#f97316', 0.9: '#dc2626', 1.0: '#991b1b' }
            }).addTo(heatmapMap);

            // Marcadores com tooltip informativo
            const provincias = [
                { name: 'Luanda', coord: [-8.8383, 13.2344], nivel: 'Muito Alto' },
                { name: 'Benguela', coord: [-12.5833, 13.4167], nivel: 'Alto' },
                { name: 'Huíla', coord: [-14.5, 14.5], nivel: 'Alto' },
                { name: 'Huambo', coord: [-12.5, 15.5], nivel: 'Médio-Alto' },
                { name: 'Malanje', coord: [-9.5, 16.5], nivel: 'Médio' },
                { name: 'Cabinda', coord: [-5.0, 12.2], nivel: 'Médio' },
                { name: 'Uíge', coord: [-7.5, 15.5], nivel: 'Médio' },
                { name: 'Namibe', coord: [-15.5, 12.5], nivel: 'Baixo-Médio' },
                { name: 'Cuando Cubango', coord: [-15.0, 19.0], nivel: 'Baixo' },
                { name: 'Cunene', coord: [-16.5, 16.0], nivel: 'Baixo-Médio' }
            ];
            provincias.forEach(p => {
                L.circleMarker(p.coord, {
                    radius: 5, color: '#1e293b', weight: 1.5, fillColor: '#fff', fillOpacity: 0.9
                }).addTo(heatmapMap).bindTooltip(`<strong>${p.name}</strong><br>Incidência: ${p.nivel}`, { direction: 'top' });
            });

            setTimeout(() => heatmapMap.invalidateSize(), 300);
        }

        // Anexar mapa capturado (simula anexo à comunicação)
        function attachMapCapture() {
            if (!mapCapturedDataUrl) return;
            const preview = document.getElementById('mapCapturedPreview');
            preview.innerHTML = `
                <img src="${mapCapturedDataUrl}" alt="Mapa anexado" />
                <div class="capture-actions" style="background: rgba(59,130,246,0.1);">
                    <span><i class="fa-solid fa-paperclip text-primary me-1"></i> Mapa anexado à comunicação (opcional)</span>
                    <button class="btn btn-sm btn-outline-secondary rounded-pill" onclick="discardMapCapture()">
                        <i class="fa-solid fa-xmark me-1"></i> Remover
                    </button>
                </div>
            `;
            preview.classList.add('show');
            window._attachedMapImage = mapCapturedDataUrl;
            alert('Mapa anexado com sucesso! Será incluído como parâmetro opcional de localização na comunicação.');
        }

        // Descartar mapa capturado
        function discardMapCapture() {
            mapCapturedDataUrl = null;
            window._attachedMapImage = null;
            const preview = document.getElementById('mapCapturedPreview');
            preview.classList.remove('show');
            preview.innerHTML = `
                <img id="mapCapturedImg" alt="Mapa capturado" />
                <div class="capture-actions">
                    <span><i class="fa-solid fa-check-circle text-success me-1"></i> Mapa capturado</span>
                    <span>
                        <button class="btn btn-sm btn-outline-success rounded-pill me-1" onclick="attachMapCapture()"><i class="fa-solid fa-paperclip me-1"></i> Anexar</button>
                        <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="discardMapCapture()"><i class="fa-solid fa-trash-can"></i></button>
                    </span>
                </div>
            `;
        }

        // =====================================================================
        // 10. INICIALIZAÇÃO
        // =====================================================================
        window.addEventListener('load', () => {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.getVoices();
            }
            if (window._leafletMap) setTimeout(() => window._leafletMap.invalidateSize(), 300);
            if (window._heatmapMap) setTimeout(() => window._heatmapMap.invalidateSize(), 350);
        });
    
