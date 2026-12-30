// ---------- TRADUÇÕES COMPLETAS (PT, EN, FR) PARA PÁGINA DE ERRO 422 ----------
    const translations = {
        pt: {
            error_title: "Entidade Não Processável",
            error_subtitle: "422 Entidade Não Processável – Verifique os dados",
            error_description: "A requisição estava bem-formada, mas não pôde ser processada devido a erros semânticos. Por favor, revise os dados enviados e tente novamente.",
            retry_button: "Tentar Novamente",
            logout_button: "Sair",
            timeout_badge: "Erro 422 - Entidade Não Processável",
            bg_info: "Imagem de fundo BG | Página de Erro 422",
            footer_msg: "✨ BG 422 | Entidade Não Processável • Verifique os dados",
            multilang_hint: "🌐 Multilíngue | Tema claro/escuro"
        },
        en: {
            error_title: "Unprocessable Entity",
            error_subtitle: "422 Unprocessable Entity – Check your data",
            error_description: "The request was well-formed but was unable to be processed due to semantic errors. Please review the submitted data and try again.",
            retry_button: "Try Again",
            logout_button: "Logout",
            timeout_badge: "422 Error - Unprocessable Entity",
            bg_info: "Background image | Error 422 Page",
            footer_msg: "✨ BG 422 | Unprocessable Entity • Check your data",
            multilang_hint: "🌐 Multilingual | Light/Dark theme"
        },
        fr: {
            error_title: "Entité non traitable",
            error_subtitle: "422 Entité non traitable – Vérifiez vos données",
            error_description: "La requête était bien formée mais n'a pas pu être traitée en raison d'erreurs sémantiques. Veuillez vérifier les données soumises et réessayer.",
            retry_button: "Réessayer",
            logout_button: "Déconnexion",
            timeout_badge: "Erreur 422 - Entité non traitable",
            bg_info: "Image de fond | Page d'erreur 422",
            footer_msg: "✨ BG 422 | Entité non traitable • Vérifiez vos données",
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
        if (lang === 'pt') document.title = "422 Entidade Não Processável | BG 422";
        else if (lang === 'en') document.title = "422 Unprocessable Entity | BG 422";
        else if (lang === 'fr') document.title = "422 Entité non traitable | BG 422";
        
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
    
    console.log("Página de erro 422 adaptada com sucesso (imagens originais mantidas).");
