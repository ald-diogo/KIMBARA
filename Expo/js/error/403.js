// ---------- TRADUÇÕES COMPLETAS (PT, EN, FR) PARA PÁGINA DE ERRO 403 ----------
    const translations = {
        pt: {
            error_title: "Acesso Proibido",
            error_subtitle: "403 Acesso Negado – Permissões insuficientes",
            error_description: "Você não tem autorização para acessar esta página ou recurso. Verifique suas credenciais ou entre em contato com o administrador.",
            retry_button: "Tentar Novamente",
            logout_button: "Sair",
            forbidden_chip: "Acesso Restrito",
            auth_chip: "Autenticação necessária",
            policy_chip: "Política de segurança",
            bg_info: "403 • Acesso proibido | Verifique permissões",
            footer_msg: "🔒 BG 403 | Acesso negado • Contate o suporte se necessário",
            multilang_hint: "🌐 Multilíngue | Tema claro/escuro"
        },
        en: {
            error_title: "Access Forbidden",
            error_subtitle: "403 Forbidden – Insufficient Permissions",
            error_description: "You do not have permission to access this page or resource. Please check your credentials or contact the administrator.",
            retry_button: "Try Again",
            logout_button: "Logout",
            forbidden_chip: "Restricted Access",
            auth_chip: "Authentication required",
            policy_chip: "Security policy",
            bg_info: "403 • Forbidden | Check permissions",
            footer_msg: "🔒 BG 403 | Access denied • Contact support if needed",
            multilang_hint: "🌐 Multilingual | Light/Dark theme"
        },
        fr: {
            error_title: "Accès interdit",
            error_subtitle: "403 Accès refusé – Permissions insuffisantes",
            error_description: "Vous n'êtes pas autorisé à accéder à cette page ou ressource. Vérifiez vos identifiants ou contactez l'administrateur.",
            retry_button: "Réessayer",
            logout_button: "Déconnexion",
            forbidden_chip: "Accès restreint",
            auth_chip: "Authentification requise",
            policy_chip: "Politique de sécurité",
            bg_info: "403 • Accès interdit | Vérifiez les autorisations",
            footer_msg: "🔒 BG 403 | Accès refusé • Contactez le support si nécessaire",
            multilang_hint: "🌐 Multilingue | Thème clair/sombre"
        }
    };

    let currentLang = 'pt';
    const i18nElements = document.querySelectorAll('[data-i18n]');
    const langSelect = document.getElementById('langSelect');

    // Função para atualizar todos os textos baseados no idioma
    function updateLanguageExtended(lang) {
        if (!translations[lang]) return;
        currentLang = lang;
        if (langSelect) langSelect.value = lang;
        
        i18nElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        
        // Atualiza título da página
        if (lang === 'pt') document.title = "403 Acesso Proibido | BG 403";
        else if (lang === 'en') document.title = "403 Forbidden | BG 403";
        else if (lang === 'fr') document.title = "403 Accès interdit | BG 403";
        
        localStorage.setItem('preferredLang', lang);
        document.documentElement.lang = (lang === 'pt' ? 'pt-br' : (lang === 'en' ? 'en' : 'fr'));
    }

    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            updateLanguageExtended(e.target.value);
        });
    }

    // ---------- TEMA (CLARO/ESCURO) COM LOCALSTORAGE ----------
    const themeCheckbox = document.getElementById('themeToggleCheckbox');
    
    function setTheme(theme) {
        if (theme === 'light') {
            document.body.classList.add('light-theme');
            if (themeCheckbox) themeCheckbox.checked = true;
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.remove('light-theme');
            if (themeCheckbox) themeCheckbox.checked = false;
            localStorage.setItem('theme', 'dark');
        }
    }
    
    function toggleTheme() {
        if (document.body.classList.contains('light-theme')) {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }
    
    if (themeCheckbox) {
        themeCheckbox.addEventListener('change', toggleTheme);
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            setTheme('light');
        } else if (savedTheme === 'dark') {
            setTheme('dark');
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            if (!prefersDark) setTheme('light');
            else setTheme('dark');
        }
    }
    
    // ---------- INICIALIZA IDIOMA ----------
    const savedLang = localStorage.getItem('preferredLang');
    let initialLang = 'pt';
    if (savedLang && translations[savedLang]) {
        initialLang = savedLang;
    } else {
        const browserLang = navigator.language.slice(0,2);
        if (browserLang === 'pt') initialLang = 'pt';
        else if (browserLang === 'en') initialLang = 'en';
        else if (browserLang === 'fr') initialLang = 'fr';
        else initialLang = 'en';
    }
    updateLanguageExtended(initialLang);
    
    // ---------- BOTÃO "TENTAR NOVAMENTE" (RECARREGA A PÁGINA) ----------
    const retryBtn = document.getElementById('retryButton');
    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            window.location.reload();
        });
    }
    
    // ---------- LOGOUT: redireciona para index.html ----------
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            // Comportamento padrão mantido (href já leva para index.html)
        });
    }
    
    console.log("Página de erro 403 adaptada com sucesso (imagem original 404.png mantida).");
