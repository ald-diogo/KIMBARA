// ---------- TRADUÇÕES COMPLETAS (PT, EN, FR) PARA PÁGINA DE ERRO 503 ----------
    const translations = {
        pt: {
            error_title: "Serviço Indisponível",
            error_subtitle: "503 Serviço Indisponível – Tente novamente mais tarde",
            error_description: "O servidor está temporariamente incapaz de processar a solicitação devido a sobrecarga ou manutenção. Por favor, tente novamente em alguns instantes.",
            retry_button: "Tentar Novamente",
            logout_button: "Sair",
            timeout_badge: "Erro 503 - Serviço Indisponível",
            bg_info: "Imagem de fundo ID 503 (Picsum) | Página de Erro 503",
            footer_msg: "✨ BG 503 | Serviço Indisponível • Tente novamente mais tarde",
            multilang_hint: "🌐 Multilíngue | Tema claro/escuro"
        },
        en: {
            error_title: "Service Unavailable",
            error_subtitle: "503 Service Unavailable – Try again later",
            error_description: "The server is temporarily unable to handle the request due to overload or maintenance. Please try again in a few moments.",
            retry_button: "Try Again",
            logout_button: "Logout",
            timeout_badge: "503 Error - Service Unavailable",
            bg_info: "Background ID 503 (Picsum) | Error 503 Page",
            footer_msg: "✨ BG 503 | Service Unavailable • Try again later",
            multilang_hint: "🌐 Multilingual | Light/Dark theme"
        },
        fr: {
            error_title: "Service indisponible",
            error_subtitle: "503 Service indisponible – Réessayez plus tard",
            error_description: "Le serveur est temporairement incapable de traiter la demande en raison d'une surcharge ou d'une maintenance. Veuillez réessayer dans quelques instants.",
            retry_button: "Réessayer",
            logout_button: "Déconnexion",
            timeout_badge: "Erreur 503 - Service indisponible",
            bg_info: "Fond d'écran ID 503 (Picsum) | Page d'erreur 503",
            footer_msg: "✨ BG 503 | Service indisponible • Réessayez plus tard",
            multilang_hint: "🌐 Multilingue | Thème clair/sombre"
        }
    };

    let currentLang = 'pt';
    const i18nElements = document.querySelectorAll('[data-i18n]');
    const langSelect = document.getElementById('langSelect');

    // Função para atualizar todos os textos baseados no idioma (mantendo segurança)
    function updateLanguageExtended(lang) {
        if (!translations[lang]) return;
        currentLang = lang;
        if (langSelect) langSelect.value = lang;
        
        // Itera sobre todos os elementos que possuem data-i18n
        i18nElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                // Para elementos que podem conter HTML seguro, apenas os textos não possuem HTML complexo
                // Como todos são textos simples, usamos textContent
                el.textContent = translations[lang][key];
            }
        });
        
        // Atualiza título da página dinamicamente com base no idioma
        if (lang === 'pt') document.title = "503 Serviço Indisponível | BG 503";
        else if (lang === 'en') document.title = "503 Service Unavailable | BG 503";
        else if (lang === 'fr') document.title = "503 Service indisponible | BG 503";
        
        // Guarda no localStorage
        localStorage.setItem('preferredLang', lang);
        document.documentElement.lang = (lang === 'pt' ? 'pt-br' : (lang === 'en' ? 'en' : 'fr'));
    }

    // Evento do dropdown de idioma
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
    
    // ---------- INICIALIZA IDIOMA (dropdown e textos) ----------
    const savedLang = localStorage.getItem('preferredLang');
    let initialLang = 'pt';
    if (savedLang && translations[savedLang]) {
        initialLang = savedLang;
    } else {
        const browserLang = navigator.language.slice(0,2);
        if (browserLang === 'pt') initialLang = 'pt';
        else if (browserLang === 'en') initialLang = 'en';
        else if (browserLang === 'fr') initialLang = 'fr';
        else initialLang = 'en';  // fallback inglês
    }
    updateLanguageExtended(initialLang);
    
    // ---------- FUNCIONALIDADE DO BOTÃO "TRY AGAIN" (RECARREGAR) ----------
    const retryBtn = document.getElementById('retryButton');
    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            // Simula uma tentativa de recarga da página (como se o usuário estivesse reenviando a requisição)
            // Ideal para páginas de erro, recarrega a página atual
            window.location.reload();
        });
    }
    
    // ---------- LOGOUT: redireciona para index.html (página inicial/login) ----------
    // O link já possui href="index.html", garantimos navegação natural.
    // Além disso, nenhum preventDefault é sobrescrito.
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            // Navegação padrão para index.html – nenhuma interferência.
            // Deixamos o comportamento original funcionar.
        });
    }
    
    // Garantia extra: se houver algum elemento com "data-i18n" que precise ser atualizado após carregamento
    // também atualizar no caso de troca de tema nenhuma ação extra é necessária.
    
    // Adiciona pequeno efeito visual para simular erro 503 e garantir que os textos sejam realmente coerentes
    // com página de erro solicitada: "503 Service Unavailable", "Try again later", "Logout" e opção de retry.
    console.log("Página de erro 503 corrigida com sucesso, multilíngue e tema ativos.");
