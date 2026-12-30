// ---------- TRADUÇÕES COMPLETAS (PT, EN, FR) PARA PÁGINA DE ERRO 404 ----------
    const translations = {
        pt: {
            error_title: "Página Não Encontrada",
            error_subtitle: "404 Página Não Encontrada – Verifique o endereço",
            error_description: "A página que você tentou acessar não existe, foi removida ou teve o endereço alterado. Verifique o URL ou retorne à página inicial.",
            retry_button: "Tentar Novamente",
            logout_button: "Sair",
            timeout_badge: "Erro 404 - Página não encontrada",
            bg_info: "404 • Página não encontrada | Mantenha a calma",
            footer_msg: "✨ BG 404 | Página não encontrada • Verifique o endereço",
            multilang_hint: "🌐 Multilíngue | Tema claro/escuro"
        },
        en: {
            error_title: "Page Not Found",
            error_subtitle: "404 Not Found – Check the URL",
            error_description: "The page you are looking for doesn't exist, has been removed, or its address has changed. Please verify the URL or return to the homepage.",
            retry_button: "Try Again",
            logout_button: "Logout",
            timeout_badge: "404 Error - Page Not Found",
            bg_info: "404 • Page Not Found | Stay calm",
            footer_msg: "✨ BG 404 | Page Not Found • Check the address",
            multilang_hint: "🌐 Multilingual | Light/Dark theme"
        },
        fr: {
            error_title: "Page non trouvée",
            error_subtitle: "404 Page non trouvée – Vérifiez l'URL",
            error_description: "La page que vous recherchez n'existe pas, a été supprimée ou son adresse a changé. Vérifiez l'URL ou revenez à la page d'accueil.",
            retry_button: "Réessayer",
            logout_button: "Déconnexion",
            timeout_badge: "Erreur 404 - Page non trouvée",
            bg_info: "404 • Page introuvable | Restez calme",
            footer_msg: "✨ BG 404 | Page non trouvée • Vérifiez l'adresse",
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
        if (lang === 'pt') document.title = "404 Página Não Encontrada | BG 404";
        else if (lang === 'en') document.title = "404 Page Not Found | BG 404";
        else if (lang === 'fr') document.title = "404 Page non trouvée | BG 404";
        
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
            // Comportamento padrão mantido
        });
    }
    
    console.log("Página de erro 404 adaptada com sucesso (imagem original 503.png mantida).");
