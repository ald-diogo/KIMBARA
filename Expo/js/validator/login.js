// ============================================================
//  TRADUÇÕES — 7 idiomas
// ============================================================
const translations = {
    pt: {
        loginTitle: "Acesso seguro",
        loginSubtitle: "Entre no sistema KIMBARA",
        emailLabel: "E-mail",
        passwordLabel: "Senha",
        tokenLabel: "Código de verificação (2FA)",
        tokenHint: "Clique em \"Solicitar\" para receber (simulação) um token de 6 dígitos.",
        btnText: "Entrar na plataforma",
        demoNote: "🔐 Credencial: demo@kimbara.ao | Senha: Demo@123",
        strengthPlaceholder: "Força: —",
        weak: "Fraca", medium: "Média", strong: "Forte",
        emailRequired: "E-mail é obrigatório",
        emailInvalid: "Formato de e-mail inválido",
        tokenInvalid: "Token deve conter 6 dígitos numéricos",
        loginError: "❌ Falha: verifique e-mail, força da senha (mín. Média), token e perfil.",
        codeSent: "📧 Código enviado para {email} (simulação): {code}",
        profileLabel: "Perfil de acesso",
        profileRequired: "Selecione um perfil de acesso",
        tokenMismatch: "Código inválido. Peça um novo.",
        profilePlaceholder: "Selecione o seu perfil",
        sendCodeBtn: "Solicitar Código",
        emailPlaceholder: "exemplo@kimbara.ao",
        passwordPlaceholder: "••••••••",
        tokenPlaceholder: "000000",
        forgotLink: "🔐 Esqueci-me da senha",
        signupLink: "📝 Criar conta",
        locationLabel: "Localização",
        locationPlaceholder: "Luanda, Angola",
        locationSuccess: "📍 Localização detectada: {loc}",
        locationDenied: "❌ Permissão de localização recusada. Pesquise manualmente.",
        locationUnavailable: "❌ GPS indisponível neste dispositivo.",
        locationTimeout: "❌ Tempo esgotado ao obter localização.",
        locationError: "❌ Não foi possível determinar a posição.",
        mapSearch: "Pesquisar local em Angola…",
        myLocation: "Minha localização",
        youAreHere: "Você está aqui",
        shareLocation: "Partilhar localização",
        copyLink: "Copiar link",
        share: "Partilhar",
        revoke: "Revogar",
        linkCopied: "✅ Link copiado!",
        shareSuccess: "✅ Partilha activa até {expiry}",
        shareRevoked: "🔒 Partilha revogada",
        details: "Detalhes do local",
        category: "Categoria",
        all: "Todos",
        delivery: "Entregas",
        service: "Serviços",
        institutional: "Institucional",
        routes: "Rotas (Google Maps)",
        profileMenu: { perfil: "Perfil", config: "Configurações", privacidade: "Privacidade", sair: "Sair" }
    },
    en: {
        loginTitle: "Secure Access",
        loginSubtitle: "Login to KIMBARA system",
        emailLabel: "Email",
        passwordLabel: "Password",
        tokenLabel: "Verification code (2FA)",
        tokenHint: "Click \"Request\" to receive (simulation) a 6-digit token.",
        btnText: "Sign in",
        demoNote: "🔐 Credential: demo@kimbara.ao | Password: Demo@123",
        strengthPlaceholder: "Strength: —",
        weak: "Weak", medium: "Medium", strong: "Strong",
        emailRequired: "Email is required",
        emailInvalid: "Invalid email format",
        tokenInvalid: "Token must be 6 numeric digits",
        loginError: "❌ Authentication failed: check email, password strength (min. Medium), token and profile.",
        codeSent: "📧 Code sent to {email} (simulation): {code}",
        profileLabel: "Access profile",
        profileRequired: "Select an access profile",
        tokenMismatch: "Invalid code. Request a new one.",
        profilePlaceholder: "Select your profile",
        sendCodeBtn: "Request Code",
        emailPlaceholder: "example@kimbara.ao",
        passwordPlaceholder: "••••••••",
        tokenPlaceholder: "000000",
        forgotLink: "🔐 Forgot password",
        signupLink: "📝 Create account",
        locationLabel: "Location",
        locationPlaceholder: "Luanda, Angola",
        locationSuccess: "📍 Location detected: {loc}",
        locationDenied: "❌ Location permission denied. Search manually.",
        locationUnavailable: "❌ GPS unavailable on this device.",
        locationTimeout: "❌ Timeout getting location.",
        locationError: "❌ Could not determine position.",
        mapSearch: "Search location in Angola…",
        myLocation: "My location",
        youAreHere: "You are here",
        shareLocation: "Share location",
        copyLink: "Copy link",
        share: "Share",
        revoke: "Revoke",
        linkCopied: "✅ Link copied!",
        shareSuccess: "✅ Sharing active until {expiry}",
        shareRevoked: "🔒 Sharing revoked",
        details: "Location details",
        category: "Category",
        all: "All",
        delivery: "Deliveries",
        service: "Services",
        institutional: "Institutional",
        routes: "Routes (Google Maps)",
        profileMenu: { perfil: "Profile", config: "Settings", privacidade: "Privacy", sair: "Sign out" }
    },
    fr: {
        loginTitle: "Accès sécurisé",
        loginSubtitle: "Connectez-vous au système KIMBARA",
        emailLabel: "E-mail",
        passwordLabel: "Mot de passe",
        tokenLabel: "Code de vérification (2FA)",
        tokenHint: "Cliquez sur \"Demander\" pour recevoir (simulation) un token à 6 chiffres.",
        btnText: "Se connecter",
        demoNote: "🔐 Identifiant : demo@kimbara.ao | Mot de passe : Demo@123",
        strengthPlaceholder: "Force : —",
        weak: "Faible", medium: "Moyenne", strong: "Forte",
        emailRequired: "L'e-mail est obligatoire",
        emailInvalid: "Format d'e-mail invalide",
        tokenInvalid: "Le token doit contenir 6 chiffres",
        loginError: "❌ Échec : vérifiez e-mail, force du mot de passe (min. Moyenne), token et profil.",
        codeSent: "📧 Code envoyé à {email} (simulation) : {code}",
        profileLabel: "Profil d'accès",
        profileRequired: "Sélectionnez un profil d'accès",
        tokenMismatch: "Code invalide. Demandez-en un nouveau.",
        profilePlaceholder: "Sélectionnez votre profil",
        sendCodeBtn: "Demander le code",
        emailPlaceholder: "exemple@kimbara.ao",
        passwordPlaceholder: "••••••••",
        tokenPlaceholder: "000000",
        forgotLink: "🔐 Mot de passe oublié",
        signupLink: "📝 Créer un compte",
        locationLabel: "Localisation",
        locationPlaceholder: "Luanda, Angola",
        locationSuccess: "📍 Localisation détectée : {loc}",
        locationDenied: "❌ Permission refusée. Recherchez manuellement.",
        locationUnavailable: "❌ GPS indisponible sur cet appareil.",
        locationTimeout: "❌ Délai dépassé pour la localisation.",
        locationError: "❌ Impossible de déterminer la position.",
        mapSearch: "Rechercher un lieu en Angola…",
        myLocation: "Ma position",
        youAreHere: "Vous êtes ici",
        shareLocation: "Partager la position",
        copyLink: "Copier le lien",
        share: "Partager",
        revoke: "Révoquer",
        linkCopied: "✅ Lien copié !",
        shareSuccess: "✅ Partage actif jusqu'à {expiry}",
        shareRevoked: "🔒 Partage révoqué",
        details: "Détails du lieu",
        category: "Catégorie",
        all: "Tous",
        delivery: "Livraisons",
        service: "Services",
        institutional: "Institutionnel",
        routes: "Itinéraires (Google Maps)",
        profileMenu: { perfil: "Profil", config: "Paramètres", privacidade: "Confidentialité", sair: "Déconnexion" }
    },
    es: {
        loginTitle: "Acceso Seguro",
        loginSubtitle: "Ingrese al sistema KIMBARA",
        emailLabel: "Correo",
        passwordLabel: "Contraseña",
        tokenLabel: "Código de verificación (2FA)",
        tokenHint: "Haga clic en \"Solicitar\" para recibir (simulación) un token de 6 dígitos.",
        btnText: "Iniciar sesión",
        demoNote: "🔐 Credencial: demo@kimbara.ao | Contraseña: Demo@123",
        strengthPlaceholder: "Fortaleza: —",
        weak: "Débil", medium: "Media", strong: "Fuerte",
        emailRequired: "El correo es obligatorio",
        emailInvalid: "Formato de correo inválido",
        tokenInvalid: "El token debe tener 6 dígitos numéricos",
        loginError: "❌ Fallo: verifique correo, fortaleza de contraseña (min. Media), token y perfil.",
        codeSent: "📧 Código enviado a {email} (simulación): {code}",
        profileLabel: "Perfil de acceso",
        profileRequired: "Seleccione un perfil de acceso",
        tokenMismatch: "Código inválido. Solicite uno nuevo.",
        profilePlaceholder: "Seleccione su perfil",
        sendCodeBtn: "Solicitar Código",
        emailPlaceholder: "ejemplo@kimbara.ao",
        passwordPlaceholder: "••••••••",
        tokenPlaceholder: "000000",
        forgotLink: "🔐 Olvidé mi contraseña",
        signupLink: "📝 Crear cuenta",
        locationLabel: "Ubicación",
        locationPlaceholder: "Luanda, Angola",
        locationSuccess: "📍 Ubicación detectada: {loc}",
        locationDenied: "❌ Permiso denegado. Busque manualmente.",
        locationUnavailable: "❌ GPS no disponible en este dispositivo.",
        locationTimeout: "❌ Tiempo agotado al obtener ubicación.",
        locationError: "❌ No se pudo determinar la posición.",
        mapSearch: "Buscar lugar en Angola…",
        myLocation: "Mi ubicación",
        youAreHere: "Estás aquí",
        shareLocation: "Compartir ubicación",
        copyLink: "Copiar enlace",
        share: "Compartir",
        revoke: "Revocar",
        linkCopied: "✅ ¡Enlace copiado!",
        shareSuccess: "✅ Compartido activo hasta {expiry}",
        shareRevoked: "🔒 Compartido revocado",
        details: "Detalles del lugar",
        category: "Categoría",
        all: "Todos",
        delivery: "Entregas",
        service: "Servicios",
        institutional: "Institucional",
        routes: "Rutas (Google Maps)",
        profileMenu: { perfil: "Perfil", config: "Configuración", privacidade: "Privacidad", sair: "Salir" }
    },
    kmb: {
        loginTitle: "Kubuela kwa Kituma",
        loginSubtitle: "Kubuela mu KIMBARA",
        emailLabel: "E-mail",
        passwordLabel: "Kixingu",
        tokenLabel: "Kódigu ya 2FA",
        tokenHint: "Kanda \"Lomba Kódigu\" mu kubata kódigu ya 6.",
        btnText: "Kubuela",
        demoNote: "🔐 E-mail: demo@kimbara.ao | Kixingu: Demo@123",
        strengthPlaceholder: "Kukola: —",
        weak: "Kukolesa", medium: "Kukola", strong: "Kukola kwavulu",
        emailRequired: "E-mail yafu",
        emailInvalid: "E-mail yambote",
        tokenInvalid: "Kódigu yafu 6",
        loginError: "❌ Kubuela kulemba. Talakana e-mail, kixingu, kódigu ni profilu.",
        codeSent: "📧 Kódigu ituminiwa ku {email}: {code}",
        profileLabel: "Profilu",
        profileRequired: "Sola profilo",
        tokenMismatch: "Kódigu yambote. Lomba wenga.",
        profilePlaceholder: "Sola profilo yê",
        sendCodeBtn: "Lomba Kódigu",
        emailPlaceholder: "exemplo@kimbara.ao",
        passwordPlaceholder: "••••••••",
        tokenPlaceholder: "000000",
        forgotLink: "🔐 Ndigibala kixingu",
        signupLink: "📝 Tunga akantu",
        locationLabel: "Kisanga",
        locationPlaceholder: "Luanda, Angola",
        locationSuccess: "📍 Kisanga: {loc}",
        locationDenied: "❌ Kisanga kelakana. Bakula.",
        locationUnavailable: "❌ GPS kazakala.",
        locationTimeout: "❌ Kisanga kitambula.",
        locationError: "❌ Kisanga kyambote.",
        mapSearch: "Bakula kisanga mu Angola…",
        myLocation: "Kisanga kyami",
        youAreHere: "Wê uli kwáka",
        shareLocation: "Tuma kisanga",
        copyLink: "Kopa link",
        share: "Tuma",
        revoke: "Kutula",
        linkCopied: "✅ Link ikopa!",
        shareSuccess: "✅ Tuma yabuka {expiry}",
        shareRevoked: "🔒 Tuma yatula",
        details: "Mbondo ya kisanga",
        category: "Kategoria",
        all: "Yoso",
        delivery: "Utumingu",
        service: "Mikalatu",
        institutional: "Instituisaun",
        routes: "Njila (Google Maps)",
        profileMenu: { perfil: "Profilu", config: "Mubandu", privacidade: "Kisemba", sair: "Fukula" }
    },
    umb: {
        loginTitle: "Okuyula Kwovakwavo",
        loginSubtitle: "Okuyula mu KIMBARA",
        emailLabel: "E-mail",
        passwordLabel: "Ovisenha",
        tokenLabel: "Otokoni ya 2FA",
        tokenHint: "Kanda \"Sola Otokoni\" okutambula otokoni 6.",
        btnText: "Okuyula",
        demoNote: "🔐 E-mail: demo@kimbara.ao | Ovisenha: Demo@123",
        strengthPlaceholder: "Ovisenha: —",
        weak: "Kalele", medium: "Kovola", strong: "Kovola vuluka",
        emailRequired: "E-mail yatelo",
        emailInvalid: "E-mail kavali",
        tokenInvalid: "Otokoni 6",
        loginError: "❌ Okuyula kulemba. Tala e-mail, ovisenha, otokoni ni profilu.",
        codeSent: "📧 Otokoni itumiwa ku {email}: {code}",
        profileLabel: "Profilu",
        profileRequired: "Sola profilo",
        tokenMismatch: "Otokoni kavali. Sola wenga.",
        profilePlaceholder: "Sola profilo yove",
        sendCodeBtn: "Sola Otokoni",
        emailPlaceholder: "exemplo@kimbara.ao",
        passwordPlaceholder: "••••••••",
        tokenPlaceholder: "000000",
        forgotLink: "🔐 Ndeciwa ovisenha",
        signupLink: "📝 Tunga akantu",
        locationLabel: "Ombela",
        locationPlaceholder: "Luanda, Angola",
        locationSuccess: "📍 Ombela: {loc}",
        locationDenied: "❌ Ombela kelakana. Bakula.",
        locationUnavailable: "❌ GPS kazakala.",
        locationTimeout: "❌ Ombela kitambula.",
        locationError: "❌ Ombela kyambote.",
        mapSearch: "Bakula ombela mu Angola…",
        myLocation: "Ombela yange",
        youAreHere: "Ove uli kwáka",
        shareLocation: "Tuma ombela",
        copyLink: "Kopa link",
        share: "Tuma",
        revoke: "Kutula",
        linkCopied: "✅ Link ikopa!",
        shareSuccess: "✅ Tuma yabuka {expiry}",
        shareRevoked: "🔒 Tuma yatula",
        details: "Mbondo yombela",
        category: "Kategoria",
        all: "Yoso",
        delivery: "Utumingu",
        service: "Mikalatu",
        institutional: "Instituisaun",
        routes: "Njila (Google Maps)",
        profileMenu: { perfil: "Profilu", config: "Mubandu", privacidade: "Kisemba", sair: "Fukula" }
    },
    tck: {
        loginTitle: "Kwingila kwa Kituma",
        loginSubtitle: "Kwingila mu KIMBARA",
        emailLabel: "E-mail",
        passwordLabel: "Paswedi",
        tokenLabel: "Koodi ya 2FA",
        tokenHint: "Kanda \"Lomba Koodi\" okutambula koodi 6.",
        btnText: "Kwingila",
        demoNote: "🔐 E-mail: demo@kimbara.ao | Paswedi: Demo@123",
        strengthPlaceholder: "Kukola: —",
        weak: "Kukolesa", medium: "Kukola", strong: "Kukola tupu",
        emailRequired: "E-mail yatelo",
        emailInvalid: "E-mail kavali",
        tokenInvalid: "Koodi 6",
        loginError: "❌ Kwingila kulemba. Tala e-mail, paswedi, koodi ni profilu.",
        codeSent: "📧 Koodi itumiwa ku {email}: {code}",
        profileLabel: "Profilu",
        profileRequired: "Sola profilo",
        tokenMismatch: "Koodi kavali. Lomba wenga.",
        profilePlaceholder: "Sola profilo yove",
        sendCodeBtn: "Lomba Koodi",
        emailPlaceholder: "exemplo@kimbara.ao",
        passwordPlaceholder: "••••••••",
        tokenPlaceholder: "000000",
        forgotLink: "🔐 Ndivalele paswedi",
        signupLink: "📝 Tunga akantu",
        locationLabel: "Kisanga",
        locationPlaceholder: "Luanda, Angola",
        locationSuccess: "📍 Kisanga: {loc}",
        locationDenied: "❌ Kisanga kelakana. Bakula.",
        locationUnavailable: "❌ GPS kazakala.",
        locationTimeout: "❌ Kisanga kitambula.",
        locationError: "❌ Kisanga kyambote.",
        mapSearch: "Bakula kisanga mu Angola…",
        myLocation: "Kisanga kyami",
        youAreHere: "Ove uli kwáka",
        shareLocation: "Tuma kisanga",
        copyLink: "Kopa link",
        share: "Tuma",
        revoke: "Kutula",
        linkCopied: "✅ Link ikopa!",
        shareSuccess: "✅ Tuma yabuka {expiry}",
        shareRevoked: "🔒 Tuma yatula",
        details: "Mbondo ya kisanga",
        category: "Kategoria",
        all: "Yoso",
        delivery: "Utumingu",
        service: "Mikalatu",
        institutional: "Instituisaun",
        routes: "Njila (Google Maps)",
        profileMenu: { perfil: "Profilu", config: "Mubandu", privacidade: "Kisemba", sair: "Fukula" }
    }
};

// ============================================================
//  ESTADO GLOBAL
// ============================================================
let currentLang = localStorage.getItem('nexusLang') || 'pt';
let isDark = localStorage.getItem('nexusTheme') === 'dark';
let currentVerificationCode = null;
let currentUserPosition = null;
let currentMarker = null;
let locationWatchId = null;
let currentFilter = 'all';
let currentView = 'map';
let shareActive = false;

// ============================================================
//  DOM REFS
// ============================================================
const themeBtn = document.getElementById('themeToggleBtn');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const tokenInput = document.getElementById('tokenInput');
const profileSelect = document.getElementById('profileSelect');
const locationInput = document.getElementById('locationInput');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const btnTextSpan = document.getElementById('btnText');
const btnSpinner = document.getElementById('btnSpinner');
const emailError = document.getElementById('emailError');
const tokenError = document.getElementById('tokenError');
const profileError = document.getElementById('profileError');
const locationError = document.getElementById('locationError');
const sendCodeBtn = document.getElementById('sendCodeBtn');
const sendCodeText = document.getElementById('sendCodeText');
const togglePasswordBtn = document.getElementById('togglePasswordBtn');
const globalErrorDiv = document.getElementById('globalErrorMessage');
const globalSuccessDiv = document.getElementById('globalSuccessMessage');
const forgotLink = document.getElementById('forgotLink');
const signupLink = document.getElementById('signupLink');
const toastContainer = document.getElementById('toastContainer');

const i18nEls = {
    loginTitle: document.getElementById('loginTitle'),
    loginSubtitle: document.getElementById('loginSubtitle'),
    emailLabel: document.getElementById('emailLabel'),
    passwordLabel: document.getElementById('passwordLabel'),
    tokenLabel: document.getElementById('tokenLabel'),
    tokenHint: document.getElementById('tokenHint'),
    demoNote: document.getElementById('demoNote'),
    profileLabel: document.getElementById('profileLabel'),
    locationLabel: document.getElementById('locationLabel')
};

// ============================================================
//  MAPEAMENTO DE PERFIS — apenas cidadão para client.html, todos os outros para profile.html
// ============================================================
const profileRedirects = {
    'cidadao': '../../citizen/dashboard-citizen.html',
    'moderador': 'profile.html',
    'analista': 'profile.html',
    'gestor_institucional': 'profile.html',
    'tecnico': 'profile.html',
    'gestor_equipa': 'profile.html',
    'admin_sistema': 'profile.html',
    'ong': 'profile.html',
    'desenvolvedor': 'profile.html'
};

// ============================================================
//  TOASTS
// ============================================================
function showToast(message, type = 'info', duration = 4000) {
    const toast = document.createElement('div');
    toast.className = `toast-custom ${type}`;
    const icon = type === 'success' ? 'check-circle-fill' : type === 'error' ? 'x-circle-fill' : 'info-circle-fill';
    toast.innerHTML = `<i class="bi bi-${icon}" style="font-size:1.1rem;"></i><span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

function showGlobalSuccess(message) {
    globalSuccessDiv.innerText = message;
    globalSuccessDiv.style.display = 'block';
    setTimeout(() => { globalSuccessDiv.style.display = 'none'; }, 4000);
}

function showGlobalError(message) {
    globalErrorDiv.innerText = message;
    globalErrorDiv.style.display = 'block';
    setTimeout(() => { globalErrorDiv.style.display = 'none'; }, 5000);
}

// ============================================================
//  IDIOMA
// ============================================================
function applyLanguage() {
    const t = translations[currentLang];
    Object.keys(i18nEls).forEach(key => {
        if (i18nEls[key] && t[key]) i18nEls[key].innerText = t[key];
    });
    if (btnTextSpan) btnTextSpan.innerText = t.btnText;
    if (sendCodeText) sendCodeText.innerText = t.sendCodeBtn;
    if (emailInput) emailInput.placeholder = t.emailPlaceholder;
    if (passwordInput) passwordInput.placeholder = t.passwordPlaceholder;
    if (tokenInput) tokenInput.placeholder = t.tokenPlaceholder;
    if (locationInput) locationInput.placeholder = t.locationPlaceholder;
    if (forgotLink) forgotLink.innerText = t.forgotLink;
    if (signupLink) signupLink.innerText = t.signupLink;

    const searchInput = document.getElementById('mapSearchInput');
    if (searchInput) searchInput.placeholder = t.mapSearch;
    const btnMyLoc = document.getElementById('btnMyLocationText');
    if (btnMyLoc) btnMyLoc.innerText = t.myLocation;

    const menuItems = document.querySelectorAll('.dropdown-menu-custom .dropdown-item');
    const keys = ['perfil', 'config', 'privacidade', 'sair'];
    let menuIndex = 0;
    menuItems.forEach((item) => {
        if (item.id === 'editAvatarBtn') return;
        if (keys[menuIndex] && translations[currentLang].profileMenu[keys[menuIndex]]) {
            const icon = item.querySelector('i');
            item.innerText = translations[currentLang].profileMenu[keys[menuIndex]];
            if (icon) item.prepend(icon);
        }
        menuIndex++;
    });

    updateStrengthTextAndBar();
    updateProfileOptions();
}

function updateProfileOptions() {
    const defaultOption = profileSelect.querySelector('option[value=""]');
    if (defaultOption) defaultOption.textContent = translations[currentLang].profilePlaceholder;
}

// ============================================================
//  FORÇA DE SENHA
// ============================================================
function checkPasswordStrength(password) {
    let score = 0;
    if (!password) return { score: 0, level: 'weak' };
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    let level = 'weak';
    if (score >= 4) level = 'strong';
    else if (score >= 2) level = 'medium';
    return { score: Math.min(100, score * 20), level };
}

function updateStrengthTextAndBar() {
    const pwd = passwordInput.value;
    const { score, level } = checkPasswordStrength(pwd);
    strengthBar.style.width = `${score}%`;
    const t = translations[currentLang];
    let levelText = '', color = '';
    if (level === 'weak') { levelText = t.weak; color = 'var(--progress-weak)'; }
    else if (level === 'medium') { levelText = t.medium; color = 'var(--progress-medium)'; }
    else { levelText = t.strong; color = 'var(--progress-strong)'; }
    strengthText.innerText = pwd ? `${t.strengthPlaceholder.split(':')[0]}: ${levelText}` : t.strengthPlaceholder;
    strengthBar.style.backgroundColor = color;
    return level;
}

// ============================================================
//  VALIDAÇÕES
// ============================================================
function validateEmail() {
    const email = emailInput.value.trim();
    if (!email) {
        emailError.innerText = translations[currentLang].emailRequired;
        return false;
    }
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailError.innerText = translations[currentLang].emailInvalid;
        return false;
    }
    emailError.innerText = '';
    return true;
}

function validateToken() {
    const token = tokenInput.value.trim();
    if (token.length === 0) { tokenError.innerText = ''; return false; }
    const isValid = /^\d{6}$/.test(token);
    if (!isValid) {
        tokenError.innerText = translations[currentLang].tokenInvalid;
        return false;
    }
    if (currentVerificationCode && token !== currentVerificationCode) {
        tokenError.innerText = translations[currentLang].tokenMismatch;
        return false;
    }
    tokenError.innerText = '';
    return true;
}

function validateProfile() {
    const profile = profileSelect.value;
    if (!profile) {
        profileError.innerText = translations[currentLang].profileRequired;
        return false;
    }
    profileError.innerText = '';
    return true;
}

// ============================================================
//  ENVIAR CÓDIGO
// ============================================================
function sendVerificationCode() {
    if (!validateEmail()) {
        showToast(translations[currentLang].emailInvalid, 'error');
        return;
    }
    const email = emailInput.value.trim();
    const randomCode = Math.floor(100000 + Math.random() * 900000).toString();
    currentVerificationCode = randomCode;
    const msg = translations[currentLang].codeSent.replace('{email}', email).replace('{code}', randomCode);
    showToast(msg, 'success', 7000);
    tokenError.innerText = '';
    tokenInput.value = '';
}

// ============================================================
//  AUTENTICAÇÃO
// ============================================================
async function authenticate(email, password, token) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const emailValid = email && /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/.test(email);
            const pwdStrength = checkPasswordStrength(password).level;
            const tokenValid = token && currentVerificationCode && token === currentVerificationCode;
            const isTestAccount = (email === 'demo@kimbara.ao' && password === 'Demo@123');
            if (emailValid && (pwdStrength === 'medium' || pwdStrength === 'strong' || isTestAccount) && tokenValid) {
                resolve({ success: true });
            } else {
                resolve({ success: false, error: translations[currentLang].loginError });
            }
        }, 600);
    });
}

// ============================================================
//  GEOLOCALIZAÇÃO
// ============================================================
function requestGeolocation(onSuccess, onError) {
    if (!navigator.geolocation) {
        onError('unavailable');
        return;
    }
    navigator.geolocation.getCurrentPosition(
        (pos) => onSuccess(pos),
        (err) => {
            if (err.code === err.PERMISSION_DENIED) onError('denied');
            else if (err.code === err.POSITION_UNAVAILABLE) onError('unavailable');
            else if (err.code === err.TIMEOUT) onError('timeout');
            else onError('error');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
}

function handleGeoError(type) {
    const t = translations[currentLang];
    const msg = t[`location${type.charAt(0).toUpperCase() + type.slice(1)}`] || t.locationError;
    showToast(msg, 'error');
}

// ============================================================
//  MAPA (Leaflet + OSM)
// ============================================================
let map;
let markersLayer;
let userMarker;

function initMap() {
    map = L.map('nexusMap', {
        center: [-11.2027, 17.8739],
        zoom: 6,
        zoomControl: true,
        attributionControl: true
    });

    const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
        attribution: 'Tiles © Esri'
    });

    L.control.layers({
        "Mapa (OSM)": osm,
        "Satélite": satellite
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);

    const locations = [
        { lat: -8.8390, lng: 13.2894, name: "Luanda", cat: "institucional", icon: "building" },
        { lat: -12.5763, lng: 13.4055, name: "Benguela", cat: "servico", icon: "tools" },
        { lat: -14.9177, lng: 13.4925, name: "Lubango", cat: "entrega", icon: "truck" },
        { lat: -9.5402, lng: 16.3410, name: "Malanje", cat: "ong", icon: "heart" },
        { lat: -12.3540, lng: 16.6570, name: "Huambo", cat: "servico", icon: "gear" }
    ];

    locations.forEach(loc => {
        addCustomMarker(loc.lat, loc.lng, loc.name, loc.cat, loc.icon);
    });

    map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        updateDetailPanel(lat, lng, null, null);
        const panel = document.getElementById('mapDetailPanel');
        panel.classList.remove('collapsed');
    });

    renderListItems(locations);
}

function addCustomMarker(lat, lng, name, category, icon) {
    const svgIcon = L.divIcon({
        className: 'custom-marker-pin',
        html: `<div style="width:32px;height:32px;background:#1f8a5b;border:2px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.35);">
                  <i class="bi bi-${icon}" style="transform:rotate(45deg);color:#fff;font-size:0.85rem;"></i>
               </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32]
    });

    const marker = L.marker([lat, lng], { icon: svgIcon })
        .bindPopup(`<strong>${name}</strong><br><span style="font-size:0.75rem;color:#666;">${category}</span>`)
        .addTo(markersLayer);

    marker._nexusData = { lat, lng, name, category, icon };
    marker.on('click', () => {
        updateDetailPanel(lat, lng, name, category);
        document.getElementById('mapDetailPanel').classList.remove('collapsed');
    });

    return marker;
}

function updateDetailPanel(lat, lng, name, category) {
    const t = translations[currentLang];
    document.getElementById('detailTitle').innerText = name || t.details;
    document.getElementById('detailCoords').innerText = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    document.getElementById('detailLat').innerText = lat.toFixed(6);
    document.getElementById('detailLng').innerText = lng.toFixed(6);
    document.getElementById('detailAccuracy').innerText = '—';
    document.getElementById('detailCategory').innerText = category || '—';

    const frame = document.getElementById('googleRouteFrame');
    frame.src = `https://maps.google.com/maps?q=${lat},${lng}&z=12&output=embed`;
}

function goToMyLocation() {
    requestGeolocation(
        (pos) => {
            const { latitude, longitude, accuracy } = pos.coords;
            currentUserPosition = { lat: latitude, lng: longitude, accuracy };
            map.setView([latitude, longitude], 14);

            if (userMarker) map.removeLayer(userMarker);
            const youIcon = L.divIcon({
                className: 'custom-marker-pin',
                html: `<div class="you-are-here-marker"></div>`,
                iconSize: [22, 22],
                iconAnchor: [11, 11]
            });
            userMarker = L.marker([latitude, longitude], { icon: youIcon })
                .bindPopup(`<strong>${translations[currentLang].youAreHere}</strong><br>±${Math.round(accuracy)}m`)
                .addTo(map);

            updateDetailPanel(latitude, longitude, translations[currentLang].youAreHere, 'GPS');
            document.getElementById('mapDetailPanel').classList.remove('collapsed');

            locationInput.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;

            showToast(translations[currentLang].locationSuccess.replace('{loc}', `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`), 'success');
        },
        (errType) => handleGeoError(errType)
    );
}

// ============================================================
//  LISTA DE LOCAIS
// ============================================================
function renderListItems(locations) {
    const container = document.getElementById('mapListItems');
    container.innerHTML = locations.map(loc => `
        <div class="map-list-item" data-lat="${loc.lat}" data-lng="${loc.lng}" data-name="${loc.name}" data-cat="${loc.cat}">
            <div class="icon-wrap"><i class="bi bi-${loc.icon}"></i></div>
            <div>
                <div style="font-weight:600;font-size:0.85rem;">${loc.name}</div>
                <div style="font-size:0.72rem;color:var(--text-secondary);">${loc.cat}</div>
            </div>
        </div>
    `).join('');

    container.querySelectorAll('.map-list-item').forEach(item => {
        item.addEventListener('click', () => {
            const lat = parseFloat(item.dataset.lat);
            const lng = parseFloat(item.dataset.lng);
            map.setView([lat, lng], 12);
            updateDetailPanel(lat, lng, item.dataset.name, item.dataset.cat);
            document.getElementById('mapDetailPanel').classList.remove('collapsed');
            toggleView('map');
        });
    });
}

// ============================================================
//  VIEWS DO MAPA
// ============================================================
function toggleView(view) {
    currentView = view;
    const mapEl = document.getElementById('nexusMap');
    const listEl = document.getElementById('mapListView');
    const detailPanel = document.getElementById('mapDetailPanel');

    document.querySelectorAll('.view-toggle button').forEach(b => b.classList.remove('active'));

    if (view === 'map') {
        mapEl.style.display = 'block';
        listEl.classList.remove('visible');
        detailPanel.classList.remove('collapsed');
        document.getElementById('viewMapBtn').classList.add('active');
        setTimeout(() => map.invalidateSize(), 100);
    } else if (view === 'list') {
        mapEl.style.display = 'none';
        listEl.classList.add('visible');
        document.getElementById('viewListBtn').classList.add('active');
    } else if (view === 'globe') {
        mapEl.style.display = 'none';
        listEl.classList.remove('visible');
        document.getElementById('viewGlobeBtn').classList.add('active');
        const existing = document.getElementById('globeFrame');
        if (!existing) {
            const iframe = document.createElement('iframe');
            iframe.id = 'globeFrame';
            iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:none;z-index:300;';
            iframe.src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15784008.464574!2d12.5!3d-11.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a8f0e0e0e0e0e0f%3A0x0!2sAngola!5e0!3m2!1spt-PT!2sao!4v1700000000000';
            iframe.allowFullscreen = true;
            document.querySelector('.map-panel').appendChild(iframe);
        } else {
            existing.style.display = 'block';
        }
    }

    const globeFrame = document.getElementById('globeFrame');
    if (globeFrame && view !== 'globe') globeFrame.style.display = 'none';
}

// ============================================================
//  PARTILHA DE LOCALIZAÇÃO
// ============================================================
function toggleSharePanel() {
    const panel = document.getElementById('sharePanel');
    panel.classList.toggle('visible');
    if (panel.classList.contains('visible')) {
        if (!currentUserPosition) {
            requestGeolocation(
                (pos) => {
                    currentUserPosition = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy };
                    document.getElementById('shareCoords').innerText = `${currentUserPosition.lat.toFixed(4)}, ${currentUserPosition.lng.toFixed(4)}`;
                },
                (errType) => {
                    handleGeoError(errType);
                    document.getElementById('shareCoords').innerText = '—';
                }
            );
        } else {
            document.getElementById('shareCoords').innerText = `${currentUserPosition.lat.toFixed(4)}, ${currentUserPosition.lng.toFixed(4)}`;
        }
    }
}

function generateShareLink() {
    if (!currentUserPosition) {
        showToast(translations[currentLang].locationError, 'error');
        return null;
    }
    const expiry = document.getElementById('shareExpiry').value;
    const token = btoa(`${currentUserPosition.lat},${currentUserPosition.lng},${Date.now()}`);
    const link = `https://kimbara.ao/share/loc?t=${encodeURIComponent(token)}&exp=${expiry}`;
    return link;
}

function copyShareLink() {
    const link = generateShareLink();
    if (!link) return;
    navigator.clipboard.writeText(link).then(() => {
        showToast(translations[currentLang].linkCopied, 'success');
        const expiry = document.getElementById('shareExpiry').value;
        document.getElementById('shareStatus').innerText = translations[currentLang].shareSuccess.replace('{expiry}', expiry);
        shareActive = true;
    }).catch(() => showToast('Falha ao copiar', 'error'));
}

function shareNative() {
    const link = generateShareLink();
    if (!link) return;
    if (navigator.share) {
        navigator.share({
            title: 'KIMBARA — Localização',
            text: 'Partilho a minha localização no KIMBARA',
            url: link
        }).then(() => {
            showToast(translations[currentLang].shareSuccess.replace('{expiry}', document.getElementById('shareExpiry').value), 'success');
            shareActive = true;
        }).catch(() => {});
    } else {
        copyShareLink();
    }
}

function revokeShare() {
    shareActive = false;
    document.getElementById('shareStatus').innerText = translations[currentLang].shareRevoked;
    showToast(translations[currentLang].shareRevoked, 'info');
}

// ============================================================
//  TEMA
// ============================================================
function setTheme(enableDark) {
    if (enableDark) {
        document.body.classList.add('dark');
        localStorage.setItem('nexusTheme', 'dark');
        themeBtn.querySelector('i').className = 'bi bi-sun-fill';
    } else {
        document.body.classList.remove('dark');
        localStorage.setItem('nexusTheme', 'light');
        themeBtn.querySelector('i').className = 'bi bi-moon-stars';
    }
}

// ============================================================
//  AVATAR — UPLOAD / CÂMARA / REMOÇÃO
// ============================================================
const profileAvatar = document.getElementById('profileAvatar');
const avatarIcon = document.getElementById('avatarIcon');
const avatarModalEl = document.getElementById('avatarModal');
const avatarModal = new bootstrap.Modal(avatarModalEl);
const avatarPreview = document.getElementById('avatarPreview');
const avatarPlaceholder = document.getElementById('avatarPlaceholder');
const avatarUploadInput = document.getElementById('avatarUploadInput');
const avatarCameraBtn = document.getElementById('avatarCameraBtn');
const avatarRemoveBtn = document.getElementById('avatarRemoveBtn');

function loadAvatar() {
    const stored = localStorage.getItem('nexusAvatar');
    if (stored) {
        profileAvatar.innerHTML = `<img src="${stored}" alt="Avatar">`;
    } else {
        profileAvatar.innerHTML = `<i class="bi bi-person-fill" id="avatarIcon"></i>`;
    }
}

function updateAvatarPreview(dataUrl) {
    if (dataUrl) {
        avatarPreview.src = dataUrl;
        avatarPreview.style.display = 'block';
        avatarPlaceholder.style.display = 'none';
    } else {
        avatarPreview.style.display = 'none';
        avatarPlaceholder.style.display = 'flex';
    }
}

document.getElementById('editAvatarBtn').addEventListener('click', (e) => {
    e.preventDefault();
    const stored = localStorage.getItem('nexusAvatar');
    updateAvatarPreview(stored || null);
    avatarModal.show();
});

avatarUploadInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        showToast('Por favor, selecione uma imagem válida.', 'error');
        return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        updateAvatarPreview(dataUrl);
        localStorage.setItem('nexusAvatar', dataUrl);
        loadAvatar();
        showToast('✅ Foto de perfil atualizada!', 'success');
    };
    reader.readAsDataURL(file);
});

avatarCameraBtn.addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const video = document.createElement('video');
        video.srcObject = stream;
        video.play();
        video.style.cssText = 'width:100%; border-radius:12px;';
        
        const modalBody = avatarModalEl.querySelector('.modal-body');
        const originalContent = modalBody.innerHTML;
        modalBody.innerHTML = `
            <div class="text-center">
                <video id="cameraPreview" autoplay playsinline style="width:100%; max-height:300px; border-radius:12px; background:#000;"></video>
                <div class="d-flex gap-2 mt-3">
                    <button class="btn btn-login flex-grow-1" id="captureBtn"><i class="bi bi-camera"></i> Capturar</button>
                    <button class="btn btn-outline-send flex-grow-1" id="cancelCameraBtn"><i class="bi bi-x-lg"></i> Cancelar</button>
                </div>
            </div>
        `;
        document.getElementById('cameraPreview').srcObject = stream;

        document.getElementById('captureBtn').addEventListener('click', () => {
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth || 640;
            canvas.height = video.videoHeight || 480;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
            
            stream.getTracks().forEach(t => t.stop());
            modalBody.innerHTML = originalContent;
            updateAvatarPreview(dataUrl);
            localStorage.setItem('nexusAvatar', dataUrl);
            loadAvatar();
            showToast('✅ Foto capturada com sucesso!', 'success');
        });

        document.getElementById('cancelCameraBtn').addEventListener('click', () => {
            stream.getTracks().forEach(t => t.stop());
            modalBody.innerHTML = originalContent;
        });
    } catch (err) {
        showToast('❌ Não foi possível acessar a câmara.', 'error');
    }
});

avatarRemoveBtn.addEventListener('click', () => {
    localStorage.removeItem('nexusAvatar');
    updateAvatarPreview(null);
    loadAvatar();
    showToast('🗑️ Foto removida.', 'info');
});

// ============================================================
//  EVENTOS DO FORMULÁRIO
// ============================================================
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    globalErrorDiv.style.display = 'none';
    globalSuccessDiv.style.display = 'none';

    const isEmailOk = validateEmail();
    const isTokenOk = validateToken();
    const isProfileOk = validateProfile();
    const password = passwordInput.value;
    const strengthLevel = checkPasswordStrength(password).level;
    let pwdOk = (strengthLevel === 'medium' || strengthLevel === 'strong');
    if (emailInput.value.trim() === 'demo@kimbara.ao' && password === 'Demo@123') pwdOk = true;

    if (!isEmailOk || !isTokenOk || !pwdOk || !isProfileOk) {
        showGlobalError(translations[currentLang].loginError);
        return;
    }

    btnTextSpan.classList.add('d-none');
    btnSpinner.classList.remove('d-none');
    loginBtn.disabled = true;

    const emailVal = emailInput.value.trim();
    const tokenVal = tokenInput.value.trim();
    const result = await authenticate(emailVal, password, tokenVal);

    btnTextSpan.classList.remove('d-none');
    btnSpinner.classList.add('d-none');
    loginBtn.disabled = false;

    if (result.success) {
        const chosenProfile = profileSelect.value;
        const redirectUrl = profileRedirects[chosenProfile] || 'profile.html';
        showGlobalSuccess('✅ Autenticado! A redirecionar…');
        showToast('✅ Login com sucesso! A redirecionar…', 'success');
        setTimeout(() => { window.location.href = redirectUrl; }, 1200);
    } else {
        showGlobalError(result.error);
        showToast(result.error, 'error');
    }
});

// Eventos de input
sendCodeBtn.addEventListener('click', sendVerificationCode);
emailInput.addEventListener('input', validateEmail);
tokenInput.addEventListener('input', () => {
    tokenInput.value = tokenInput.value.replace(/\D/g, '').slice(0, 6);
    validateToken();
});
profileSelect.addEventListener('change', validateProfile);
passwordInput.addEventListener('input', updateStrengthTextAndBar);

// Tema
themeBtn.addEventListener('click', () => {
    isDark = !isDark;
    setTheme(isDark);
});

// Idioma
document.querySelectorAll('.lang-option').forEach(option => {
    option.addEventListener('click', (e) => {
        e.preventDefault();
        currentLang = option.getAttribute('data-lang');
        localStorage.setItem('nexusLang', currentLang);
        applyLanguage();
        validateEmail();
        validateToken();
        updateStrengthTextAndBar();
        showToast(`🌐 ${option.innerText.trim()}`, 'info', 2000);
    });
});

// Mostrar/ocultar senha
togglePasswordBtn.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    const icon = togglePasswordBtn.querySelector('i');
    icon.className = type === 'text' ? 'bi bi-eye' : 'bi bi-eye-slash';
});

// Detectar localização no formulário
document.getElementById('btnDetectLocation').addEventListener('click', () => {
    requestGeolocation(
        (pos) => {
            const { latitude, longitude } = pos.coords;
            locationInput.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
            showToast(translations[currentLang].locationSuccess.replace('{loc}', locationInput.value), 'success');
            currentUserPosition = { lat: latitude, lng: longitude, accuracy: pos.coords.accuracy };
            map.setView([latitude, longitude], 14);
            if (userMarker) map.removeLayer(userMarker);
            const youIcon = L.divIcon({
                className: 'custom-marker-pin',
                html: `<div class="you-are-here-marker"></div>`,
                iconSize: [22, 22],
                iconAnchor: [11, 11]
            });
            userMarker = L.marker([latitude, longitude], { icon: youIcon })
                .bindPopup(translations[currentLang].youAreHere)
                .addTo(map);
        },
        (errType) => handleGeoError(errType)
    );
});

// ============================================================
//  EVENTOS DO MAPA
// ============================================================
document.getElementById('btnMyLocation').addEventListener('click', goToMyLocation);
document.getElementById('btnToggleShare').addEventListener('click', toggleSharePanel);
document.getElementById('viewMapBtn').addEventListener('click', () => toggleView('map'));
document.getElementById('viewListBtn').addEventListener('click', () => toggleView('list'));
document.getElementById('viewGlobeBtn').addEventListener('click', () => toggleView('globe'));
document.getElementById('btnCopyLink').addEventListener('click', copyShareLink);
document.getElementById('btnShareNative').addEventListener('click', shareNative);
document.getElementById('btnRevokeShare').addEventListener('click', revokeShare);
document.getElementById('panelToggleBtn').addEventListener('click', () => {
    document.getElementById('mapDetailPanel').classList.toggle('collapsed');
});

// Pesquisa no mapa
document.getElementById('mapSearchInput').addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
        const q = e.target.value.trim();
        if (!q) return;
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q + ', Angola')}&limit=1`);
            const data = await res.json();
            if (data.length > 0) {
                const { lat, lon, display_name } = data[0];
                map.setView([parseFloat(lat), parseFloat(lon)], 12);
                updateDetailPanel(parseFloat(lat), parseFloat(lon), display_name, 'Pesquisa');
                document.getElementById('mapDetailPanel').classList.remove('collapsed');
            } else {
                showToast('Local não encontrado em Angola', 'error');
            }
        } catch (err) {
            showToast('Erro ao pesquisar. Tente novamente.', 'error');
        }
    }
});

// Filtros de categoria
document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentFilter = chip.dataset.cat;

        markersLayer.eachLayer(marker => {
            if (currentFilter === 'all' || (marker._nexusData && marker._nexusData.category === currentFilter)) {
                marker.setOpacity(1);
                if (!markersLayer.hasLayer(marker)) markersLayer.addLayer(marker);
            } else {
                marker.setOpacity(0.15);
            }
        });
    });
});

// ============================================================
//  INICIALIZAÇÃO
// ============================================================
setTheme(isDark);
applyLanguage();
updateStrengthTextAndBar();
loadAvatar();

window.addEventListener('load', () => {
    document.getElementById('mapLoading').classList.add('visible');
    setTimeout(() => {
        initMap();
        document.getElementById('mapLoading').classList.remove('visible');
    }, 600);
});

window.addEventListener('beforeunload', () => {
    if (locationWatchId) navigator.geolocation.clearWatch(locationWatchId);
});
