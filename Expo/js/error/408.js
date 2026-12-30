// ---------- TRADUÇÕES COMPLETAS (PT, EN, FR) PARA PÁGINA DE ERRO 408 ----------
    const translations = {
        pt: {
            error_title: "Tempo Limite Excedido",
            error_subtitle: "Solicitação Expirada – Sem Resposta",
            error_description: "O servidor não recebeu uma solicitação completa dentro do período de tempo limite. Verifique sua conexão de rede ou tente novamente mais tarde.",
            retry_button: "Tentar Novamente",
            logout_button: "Sair",
            timeout_badge: "Erro de Timeout",
            bg_info: "Imagem de fundo ID 408 (Picsum) | Página de Erro 408",
            footer_msg: "✨ BG 408 | Tempo Limite Excedido • Verifique sua rede",
            multilang_hint: "🌐 Multilíngue | Tema claro/escuro"
        },
        en: {
            error_title: "Request Timeout",
            error_subtitle: "Request Timed Out – No Response",
            error_description: "The server did not receive a complete request within the timeout period. Please check your network connection or try again later.",
            retry_button: "Try Again",
            logout_button: "Logout",
            timeout_badge: "Timeout Error",
            bg_info: "Background ID 408 (Picsum) | Error 408 Page",
            footer_msg: "✨ BG 408 | Request Timeout • Check your connection",
            multilang_hint: "🌐 Multilingual | Light/Dark theme"
        },
        fr: {
            error_title: "Délai d'attente dépassé",
            error_subtitle: "Requête expirée – Pas de réponse",
            error_description: "Le serveur n'a pas reçu de requête complète dans le délai imparti. Vérifiez votre connexion réseau ou réessayez plus tard.",
            retry_button: "Réessayer",
            logout_button: "Déconnexion",
            timeout_badge: "Erreur de temporisation",
            bg_info: "Fond d'écran ID 408 (Picsum) | Page d'erreur 408",
            footer_msg: "✨ BG 408 | Délai d'attente dépassé • Vérifiez votre connexion",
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
        if (lang === 'pt') document.title = "408 Tempo Limite Excedido | BG 408";
        else if (lang === 'en') document.title = "408 Request Timeout | BG 408";
        else if (lang === 'fr') document.title = "408 Délai d'attente dépassé | BG 408";
        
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
    
    // Adiciona pequeno efeito visual para simular erro 408 e garantir que os textos sejam realmente coerentes
    // com página de erro solicitada: "408 Request Timeout", "No Response", "Logout" e opção de retry.
    console.log("Página de erro 408 corrigida com sucesso, multilíngue e tema ativos.");
