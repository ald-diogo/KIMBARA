// ---------- TRADUÇÕES COMPLETAS (PT, EN, FR) PARA PÁGINA DE ERRO 500 ----------
    const translations = {
        pt: {
            error_title: "Erro Interno do Servidor",
            error_subtitle: "500 Erro Interno do Servidor – Tente novamente",
            error_description: "O servidor encontrou um erro interno e não conseguiu concluir a sua solicitação. Por favor, tente novamente mais tarde ou entre em contato com o administrador.",
            retry_button: "Tentar Novamente",
            logout_button: "Sair",
            timeout_badge: "Erro 500 - Erro Interno",
            bg_info: "Imagem de fundo BG | Página de Erro 500",
            footer_msg: "✨ BG 500 | Erro Interno do Servidor • Tente mais tarde",
            multilang_hint: "🌐 Multilíngue | Tema claro/escuro"
        },
        en: {
            error_title: "Internal Server Error",
            error_subtitle: "500 Internal Server Error – Try again",
            error_description: "The server encountered an internal error and was unable to complete your request. Please try again later or contact the administrator.",
            retry_button: "Try Again",
            logout_button: "Logout",
            timeout_badge: "500 Error - Internal Server Error",
            bg_info: "Background image | Error 500 Page",
            footer_msg: "✨ BG 500 | Internal Server Error • Try again later",
            multilang_hint: "🌐 Multilingual | Light/Dark theme"
        },
        fr: {
            error_title: "Erreur interne du serveur",
            error_subtitle: "500 Erreur interne du serveur – Réessayez",
            error_description: "Le serveur a rencontré une erreur interne et n'a pas pu traiter votre demande. Veuillez réessayer plus tard ou contacter l'administrateur.",
            retry_button: "Réessayer",
            logout_button: "Déconnexion",
            timeout_badge: "Erreur 500 - Erreur interne",
            bg_info: "Image de fond | Page d'erreur 500",
            footer_msg: "✨ BG 500 | Erreur interne du serveur • Réessayez plus tard",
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
        if (lang === 'pt') document.title = "500 Erro Interno do Servidor | BG 500";
        else if (lang === 'en') document.title = "500 Internal Server Error | BG 500";
        else if (lang === 'fr') document.title = "500 Erreur interne du serveur | BG 500";
        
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
    
    // ---------- FUNCIONALIDADE DO BOTÃO "TRY AGAIN" (RECARREGAR) ----------
    const retryBtn = document.getElementById('retryButton');
    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            window.location.reload();
        });
    }
    
    console.log("Página de erro 500 adaptada com sucesso (imagens originais mantidas).");
