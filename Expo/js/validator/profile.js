'use strict';

/* ================================================================
   BASE DE DADOS — PERFIS (Cidadão EXCLUÍDO)
   PINs armazenados como hash SHA-256
   ================================================================
   CREDENCIAIS DE TESTE:

   Chave                  | PIN    | Perfil                     | Dashboard
   -----------------------|--------|-----------------------------|-----------------------------
   KMB-ADM-000001         | 1234   | Administrador(a)           | dashboard-admin.html
   KMB-GES-000001         | 2345   | Gestor(a) de Equipa        | dashboard-gestor.html
   KMB-GIN-000001         | 3456   | Gestor(a) Institucional    | dashboard-institucional.html
   KMB-TEC-000001         | 4567   | Técnico(a)/Operacional     | dashboard-tecnico.html
   KMB-MOD-000001         | 5678   | Moderador(a)               | dashboard-moderador.html
   KMB-ANA-000001         | 6789   | Analista                   | dashboard-analista.html
   KMB-ONG-000001         | 7890   | Organização / ONG          | dashboard-ong.html
   KMB-DEV-000001         | 8901   | Desenvolvedor(a) Web       | dashboard-dev.html
   ================================================================ */

const institutionalKeys = {
    // PIN em claro: 1234
    'KMB-ADM-000001': {
        name: 'Administrador(a) do Sistema',
        profile: 'Administrador(a) do Sistema',
        profileIcon: 'bi bi-shield-fill-check',
        pinHash: '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4',
        redirect: '../../admin/dashboard-admin.html',
        hierarchy: 1
    },
    // PIN em claro: 2345
    'KMB-GES-000001': {
        name: 'Gestor(a) de Equipa',
        profile: 'Gestor(a) de Equipa',
        profileIcon: 'bi bi-briefcase-fill',
        pinHash: '38083c7ee9121e17401883566a148aa5c2e2d55dc53bc4a94a026517dbff3c6b',
        redirect: '../../institutional-manager/dashboard-gestor.html',
        hierarchy: 5
    },
    // PIN em claro: 3456
    'KMB-GIN-000001': {
        name: 'Gestor(a) Institucional',
        profile: 'Gestor(a) Institucional',
        profileIcon: 'bi bi-building-fill',
        pinHash: 'ceaa28bba4caba687dc31b1bbe79eca3c70c33f871f1ce8f528cf9ab5cfd76dd',
        redirect: '../../team-work/dashboard-institucional.html',
        hierarchy: 2
    },
    // PIN em claro: 4567
    'KMB-TEC-000001': {
        name: 'Técnico(a)/Operacional',
        profile: 'Técnico(a)/Operacional',
        profileIcon: 'bi bi-tools',
        pinHash: 'db2e7f1bd5ab9968ae76199b7cc74795ca7404d5a08d78567715ce532f9d2669',
        redirect: '../../technician-operator/dashboard-tecnico.html',
        hierarchy: 6
    },
    // PIN em claro: 5678
    'KMB-MOD-000001': {
        name: 'Moderador(a)',
        profile: 'Moderador(a)',
        profileIcon: 'bi bi-person-check-fill',
        pinHash: 'f8638b979b2f4f793ddb6dbd197e0ee25a7a6ea32b0ae22f5e3c5d119d839e75',
        redirect: '../../moderator/dashboard-moderador.html',
        hierarchy: 4
    },
    // PIN em claro: 6789
    'KMB-ANA-000001': {
        name: 'Analista',
        profile: 'Analista',
        profileIcon: 'bi bi-graph-up',
        pinHash: '499bc7df9d8873c1c38e6898177c343b2a34d2eb43178a9eb4efcb993366c8cd',
        redirect: '../../analist/dashboard-analista.html',
        hierarchy: 3
    },
    // PIN em claro: 7890
    'KMB-ONG-000001': {
        name: 'Organização / ONG',
        profile: 'Organização / ONG',
        profileIcon: 'bi bi-heart-fill',
        pinHash: '6a95bbab63d587b596398c4bd7e91a132f24032d2007d107e5ea71967724b092',
        redirect: '../../ong/dashboard-ong.html',
        hierarchy: 7
    },
    // PIN em claro: 8901
    'KMB-DEV-000001': {
        name: 'Desenvolvedor(a) Web',
        profile: 'Desenvolvedor(a) Web',
        profileIcon: 'bi bi-code-slash',
        pinHash: '213fc33d8f2dbde3207734e3097ea72a69fb8b009f2878468cdd9e74b70a1e59',
        redirect: '../../developer/dashboard-dev.html',
        hierarchy: 8
    }
};

/* ================================================================
   HASH SHA-256
   ================================================================ */

async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/* ================================================================
   JWT — GERAÇÃO E VALIDAÇÃO (Frontend Demo)
   ================================================================ */

const JWT_SECRET = 'KIMBARA_SECRET_KEY_NEXUS_2024'; // Apenas para demonstração

function base64UrlEncode(str) {
    return btoa(str)
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}

function base64UrlDecode(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    return atob(str);
}

async function generateJWT(payload) {
    const header = { alg: 'HS256', typ: 'JWT' };
    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedPayload = base64UrlEncode(JSON.stringify(payload));
    const data = `${encodedHeader}.${encodedPayload}`;

    // Assinatura simples (SHA-256 do data + secret)
    const signatureHash = await sha256(data + '.' + JWT_SECRET);
    const encodedSignature = base64UrlEncode(signatureHash).slice(0, 43);

    return `${data}.${encodedSignature}`;
}

async function verifyJWT(token) {
    try {
        if (!token || typeof token !== 'string') return null;

        const parts = token.split('.');
        if (parts.length !== 3) return null;

        const [encodedHeader, encodedPayload, encodedSignature] = parts;
        const data = `${encodedHeader}.${encodedPayload}`;

        // Verificar assinatura
        const expectedHash = await sha256(data + '.' + JWT_SECRET);
        const expectedSignature = base64UrlEncode(expectedHash).slice(0, 43);

        if (encodedSignature !== expectedSignature) {
            console.warn('JWT: assinatura inválida');
            return null;
        }

        // Decodificar payload
        const payload = JSON.parse(base64UrlDecode(encodedPayload));

        // Verificar expiração
        if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
            console.warn('JWT: token expirado');
            localStorage.removeItem('kimbara_token');
            localStorage.removeItem('kimbara_user');
            return null;
        }

        return payload;
    } catch (err) {
        console.error('JWT verify error:', err);
        return null;
    }
}

/* ================================================================
   TRADUÇÕES (7 idiomas)
   ================================================================ */

const translations = {
    pt: {
        verifyTitle: 'Verificação de Segurança',
        verifySubtitle: 'Confirme a sua identidade para aceder ao sistema',
        keyLabel: 'Chave Institucional',
        pinLabel: 'PIN de Segurança',
        validateBtnText: 'Validar Acesso',
        cancelBtnText: 'Cancelar Sessão',
        demoNote: '🔐 A Chave Institucional e PIN são atribuídos exclusivamente ao funcionário.',
        keyHint: 'Formato: <code>KMB-PERFIL-NÚMERO</code> (ex: KMB-ADM-000001)',
        pinHint: 'PIN de 4 a 6 dígitos (atribuído pela administração)',
        welcomeText: 'Bem-vindo(a). Para concluir o acesso ao sistema KIMBARA, introduza a sua Chave Institucional e PIN de Segurança.',
        keyRequired: 'A Chave Institucional é obrigatória.',
        keyInvalid: 'Chave Institucional inválida. Use o formato KMB-ADM-000001.',
        keyNotFound: 'Chave Institucional não encontrada.',
        pinRequired: 'O PIN de Segurança é obrigatório.',
        pinInvalid: 'PIN inválido. Deve ter 4 a 6 dígitos.',
        pinNotFound: 'PIN incorreto. Verifique e tente novamente.',
        accessGranted: '✅ Acesso concedido. Redirecionando...',
        accessDenied: '❌ Acesso negado. Redirecionando...',
        sessionCancelled: 'Sessão cancelada. Redirecionando...',
        gpsInactive: 'GPS inativo',
        gpsActive: 'GPS ativo',
        gpsDenied: 'Permissão de GPS negada',
        gpsUnavailable: 'GPS indisponível',
        gpsTimeout: 'Tempo de GPS esgotado',
        gpsError: 'Erro ao obter localização',
        shareCreated: 'Link de partilha criado com sucesso!',
        shareCopied: 'Link copiado para a área de transferência!',
        coordsCopied: 'Coordenadas copiadas!',
        placeCopied: 'Nome do local copiado!',
        shareRevoked: 'Partilha revogada.',
        searchPlaceholder: 'Pesquisar local em Angola...',
        mapInfoTitle: 'Local selecionado',
        youAreHere: 'Você está aqui',
        avatarUpload: 'Carregar Foto',
        avatarTakePhoto: 'Tirar Foto',
        avatarCapture: 'Capturar',
        avatarCancel: 'Cancelar',
        avatarSave: 'Guardar',
        avatarEdit: 'Editar Avatar',
        avatarSaved: 'Avatar atualizado com sucesso!',
        avatarError: 'Erro ao processar a imagem.',
        avatarCameraError: 'Não foi possível aceder à câmara.',
        avatarNoCamera: 'Câmara não disponível neste dispositivo.'
    },
    en: {
        verifyTitle: 'Security Verification',
        verifySubtitle: 'Confirm your identity to access the system',
        keyLabel: 'Institutional Key',
        pinLabel: 'Security PIN',
        validateBtnText: 'Validate Access',
        cancelBtnText: 'Cancel Session',
        demoNote: '🔐 The Institutional Key and PIN are assigned exclusively to the employee.',
        keyHint: 'Format: <code>KMB-PROFILE-NUMBER</code> (e.g.: KMB-ADM-000001)',
        pinHint: '4 to 6 digit PIN (assigned by administration)',
        welcomeText: 'Welcome. To complete KIMBARA system access, enter your Institutional Key and Security PIN.',
        keyRequired: 'Institutional Key is required.',
        keyInvalid: 'Invalid Institutional Key. Use the format KMB-ADM-000001.',
        keyNotFound: 'Institutional Key not found.',
        pinRequired: 'Security PIN is required.',
        pinInvalid: 'Invalid PIN. It must contain 4 to 6 digits.',
        pinNotFound: 'Incorrect PIN. Check and try again.',
        accessGranted: '✅ Access granted. Redirecting...',
        accessDenied: '❌ Access denied. Redirecting...',
        sessionCancelled: 'Session cancelled. Redirecting...',
        gpsInactive: 'GPS inactive',
        gpsActive: 'GPS active',
        gpsDenied: 'GPS permission denied',
        gpsUnavailable: 'GPS unavailable',
        gpsTimeout: 'GPS timeout',
        gpsError: 'Error getting location',
        shareCreated: 'Share link created successfully!',
        shareCopied: 'Link copied to clipboard!',
        coordsCopied: 'Coordinates copied!',
        placeCopied: 'Place name copied!',
        shareRevoked: 'Sharing revoked.',
        searchPlaceholder: 'Search place in Angola...',
        mapInfoTitle: 'Selected location',
        youAreHere: 'You are here',
        avatarUpload: 'Upload Photo',
        avatarTakePhoto: 'Take Photo',
        avatarCapture: 'Capture',
        avatarCancel: 'Cancel',
        avatarSave: 'Save',
        avatarEdit: 'Edit Avatar',
        avatarSaved: 'Avatar updated successfully!',
        avatarError: 'Error processing image.',
        avatarCameraError: 'Could not access camera.',
        avatarNoCamera: 'Camera not available on this device.'
    },
    fr: {
        verifyTitle: 'Vérification de Sécurité',
        verifySubtitle: 'Confirmez votre identité pour accéder au système',
        keyLabel: 'Clé Institutionnelle',
        pinLabel: 'PIN de Sécurité',
        validateBtnText: 'Valider l\'Accès',
        cancelBtnText: 'Annuler la Session',
        demoNote: '🔐 La Clé Institutionnelle et le PIN sont attribués exclusivement à l\'employé.',
        keyHint: 'Format: <code>KMB-PROFIL-NUMÉRO</code> (ex: KMB-ADM-000001)',
        pinHint: 'PIN de 4 à 6 chiffres (attribué par l\'administration)',
        welcomeText: 'Bienvenue. Pour accéder au système KIMBARA, entrez votre Clé Institutionnelle et PIN de Sécurité.',
        keyRequired: 'La Clé Institutionnelle est obligatoire.',
        keyInvalid: 'Clé Institutionnelle invalide. Utilisez le format KMB-ADM-000001.',
        keyNotFound: 'Clé Institutionnelle non trouvée.',
        pinRequired: 'Le PIN de Sécurité est obligatoire.',
        pinInvalid: 'PIN invalide. Il doit contenir 4 à 6 chiffres.',
        pinNotFound: 'PIN incorrect. Vérifiez et réessayez.',
        accessGranted: '✅ Accès accordé. Redirection...',
        accessDenied: '❌ Accès refusé. Redirection...',
        sessionCancelled: 'Session annulée. Redirection...',
        gpsInactive: 'GPS inactif',
        gpsActive: 'GPS actif',
        gpsDenied: 'Permission GPS refusée',
        gpsUnavailable: 'GPS indisponible',
        gpsTimeout: 'Délai GPS dépassé',
        gpsError: 'Erreur de localisation',
        shareCreated: 'Lien de partage créé avec succès!',
        shareCopied: 'Lien copié dans le presse-papiers!',
        coordsCopied: 'Coordonnées copiées!',
        placeCopied: 'Nom du lieu copié!',
        shareRevoked: 'Partage révoqué.',
        searchPlaceholder: 'Rechercher un lieu en Angola...',
        mapInfoTitle: 'Lieu sélectionné',
        youAreHere: 'Vous êtes ici',
        avatarUpload: 'Charger Photo',
        avatarTakePhoto: 'Prendre Photo',
        avatarCapture: 'Capturer',
        avatarCancel: 'Annuler',
        avatarSave: 'Enregistrer',
        avatarEdit: 'Modifier l\'Avatar',
        avatarSaved: 'Avatar mis à jour avec succès!',
        avatarError: 'Erreur lors du traitement de l\'image.',
        avatarCameraError: 'Impossible d\'accéder à la caméra.',
        avatarNoCamera: 'Caméra non disponible sur cet appareil.'
    },
    es: {
        verifyTitle: 'Verificación de Seguridad',
        verifySubtitle: 'Confirme su identidad para acceder al sistema',
        keyLabel: 'Clave Institucional',
        pinLabel: 'PIN de Seguridad',
        validateBtnText: 'Validar Acceso',
        cancelBtnText: 'Cancelar Sesión',
        demoNote: '🔐 La Clave Institucional y PIN se asignan exclusivamente al empleado.',
        keyHint: 'Formato: <code>KMB-PERFIL-NÚMERO</code> (ej.: KMB-ADM-000001)',
        pinHint: 'PIN de 4 a 6 dígitos (asignado por la administración)',
        welcomeText: 'Bienvenido(a). Para completar el acceso al sistema KIMBARA, introduzca su Clave Institucional y PIN de Seguridad.',
        keyRequired: 'La Clave Institucional es obligatoria.',
        keyInvalid: 'Clave Institucional inválida. Use el formato KMB-ADM-000001.',
        keyNotFound: 'Clave Institucional no encontrada.',
        pinRequired: 'El PIN de Seguridad es obligatorio.',
        pinInvalid: 'PIN inválido. Debe tener de 4 a 6 dígitos.',
        pinNotFound: 'PIN incorrecto. Verifique e intente de nuevo.',
        accessGranted: '✅ Acceso concedido. Redirigiendo...',
        accessDenied: '❌ Acceso denegado. Redirigiendo...',
        sessionCancelled: 'Sesión cancelada. Redirigiendo...',
        gpsInactive: 'GPS inactivo',
        gpsActive: 'GPS activo',
        gpsDenied: 'Permiso de GPS denegado',
        gpsUnavailable: 'GPS no disponible',
        gpsTimeout: 'Tiempo de GPS agotado',
        gpsError: 'Error al obtener ubicación',
        shareCreated: '¡Enlace de compartir creado con éxito!',
        shareCopied: '¡Enlace copiado al portapapeles!',
        coordsCopied: '¡Coordenadas copiadas!',
        placeCopied: '¡Nombre del lugar copiado!',
        shareRevoked: 'Compartir revocado.',
        searchPlaceholder: 'Buscar lugar en Angola...',
        mapInfoTitle: 'Lugar seleccionado',
        youAreHere: 'Estás aquí',
        avatarUpload: 'Subir Foto',
        avatarTakePhoto: 'Tomar Foto',
        avatarCapture: 'Capturar',
        avatarCancel: 'Cancelar',
        avatarSave: 'Guardar',
        avatarEdit: 'Editar Avatar',
        avatarSaved: '¡Avatar actualizado con éxito!',
        avatarError: 'Error al procesar la imagen.',
        avatarCameraError: 'No se pudo acceder a la cámara.',
        avatarNoCamera: 'Cámara no disponible en este dispositivo.'
    },
    kmb: {
        verifyTitle: 'Kukakula kwa Kitadi',
        verifySubtitle: 'Kukakula kwa muxima mwene ku jimbote',
        keyLabel: 'Kya Institusional',
        pinLabel: 'PIN ya Kitadi',
        validateBtnText: 'Kukakula Kufuma',
        cancelBtnText: 'Kukatula Sessão',
        demoNote: '🔐 Kya Institusional ni PIN i kala ni muntu wakusala.',
        keyHint: 'Formatu: <code>KMB-PERFIL-NUMERU</code> (ex: KMB-ADM-000001)',
        pinHint: 'PIN ya 4 to 6 digitos (i kala ni administrasaun)',
        welcomeText: 'Muxima. Ku jimbote KIMBARA, twala Kya Institusional ni PIN ya Kitadi.',
        keyRequired: 'Kya Institusional i kwakusala.',
        keyInvalid: 'Kya Institusional ka kyabwila. Twala formatu KMB-ADM-000001.',
        keyNotFound: 'Kya Institusional ka kyamukane.',
        pinRequired: 'PIN ya Kitadi i kwakusala.',
        pinInvalid: 'PIN ka yabwila. I kala ni 4 to 6 digitos.',
        pinNotFound: 'PIN ka yabwila. Talanga ni kukatula.',
        accessGranted: '✅ Kufuma kwatambula. Kukatula...',
        accessDenied: '❌ Kufuma kukanwa. Kukatula...',
        sessionCancelled: 'Sessão yakatulwa. Kukatula...',
        gpsInactive: 'GPS kayabuka',
        gpsActive: 'GPS yabuka',
        gpsDenied: 'GPS kya kukanwa',
        gpsUnavailable: 'GPS ka kyabwila',
        gpsTimeout: 'GPS yapwa',
        gpsError: 'Erro ku kusanga local',
        shareCreated: 'Link ya kusangula yabwila!',
        shareCopied: 'Link yakatulwa!',
        coordsCopied: 'Coordenadas yakatulwa!',
        placeCopied: 'Kya local kakatulwa!',
        shareRevoked: 'Kusangula kwakatulwa.',
        searchPlaceholder: 'Sanga local mu Angola...',
        mapInfoTitle: 'Local yakasala',
        youAreHere: 'Wi mu kiki',
        avatarUpload: 'Tula Foto',
        avatarTakePhoto: 'Kwata Foto',
        avatarCapture: 'Kwata',
        avatarCancel: 'Kukatula',
        avatarSave: 'Kubika',
        avatarEdit: 'Kulonga Avatar',
        avatarSaved: 'Avatar yalongiwa!',
        avatarError: 'Erro ku longa foto.',
        avatarCameraError: 'Ka kukwata kwa kamera.',
        avatarNoCamera: 'Kamera ka yabwila mu kiki.'
    },
    umb: {
        verifyTitle: 'Ocisimpo ca Ekolelo',
        verifySubtitle: 'Pangiya ukuti wa yakula ku system',
        keyLabel: 'Ocikolo ca Institusional',
        pinLabel: 'PIN ya Ekolelo',
        validateBtnText: 'Pangiya Okuyula',
        cancelBtnText: 'Pangiya Okuyula Sessão',
        demoNote: '🔐 Ocikolo ca Institusional ni PIN ya kutiwa ni ombuto.',
        keyHint: 'Oformat: <code>KMB-PERFIL-NUMERO</code> (ex: KMB-ADM-000001)',
        pinHint: 'PIN ya 4 to 6 digitos (ya kutiwa ni administrasaun)',
        welcomeText: 'Ondaka. Ku yakula KIMBARA, twala Ocikolo ca Institusional ni PIN ya Ekolelo.',
        keyRequired: 'Ocikolo ca Institusional ca kutiwa.',
        keyInvalid: 'Ocikolo ca Institusional ka ca bwa. Twala oformat KMB-ADM-000001.',
        keyNotFound: 'Ocikolo ca Institusional ka ca mukana.',
        pinRequired: 'PIN ya Ekolelo ya kutiwa.',
        pinInvalid: 'PIN ka ya bwa. I kala ni 4 to 6 digitos.',
        pinNotFound: 'PIN ka ya bwa. Talanga ni kutiwa vali.',
        accessGranted: '✅ Okuyula kwa tumbwa. Kukatula...',
        accessDenied: '❌ Okuyula kwa kanwa. Kukatula...',
        sessionCancelled: 'Sessão ya katulwa. Kukatula...',
        gpsInactive: 'GPS ka ya buka',
        gpsActive: 'GPS ya buka',
        gpsDenied: 'GPS ya kukanwa',
        gpsUnavailable: 'GPS ka ya bwila',
        gpsTimeout: 'GPS ya pwa',
        gpsError: 'Erro ku sanga local',
        shareCreated: 'Link ya kusangula ya bwila!',
        shareCopied: 'Link ya katulwa!',
        coordsCopied: 'Coordenadas ya katulwa!',
        placeCopied: 'Ocikolo ca local ca katulwa!',
        shareRevoked: 'Kusangula kwa katulwa.',
        searchPlaceholder: 'Sanga local mu Angola...',
        mapInfoTitle: 'Local ya sala',
        youAreHere: 'Wi mu kiki',
        avatarUpload: 'Tula Foto',
        avatarTakePhoto: 'Kwata Foto',
        avatarCapture: 'Kwata',
        avatarCancel: 'Kukatula',
        avatarSave: 'Kubika',
        avatarEdit: 'Kulonga Avatar',
        avatarSaved: 'Avatar yalongiwa!',
        avatarError: 'Erro ku longa foto.',
        avatarCameraError: 'Ka kukwata kwa kamera.',
        avatarNoCamera: 'Kamera ka yabwila mu kiki.'
    },
    tch: {
        verifyTitle: 'Kulondola kwa Kitadi',
        verifySubtitle: 'Londola muntu wove ku jimbote',
        keyLabel: 'Kya Institusional',
        pinLabel: 'PIN ya Kitadi',
        validateBtnText: 'Londola Kufuma',
        cancelBtnText: 'Kulonda Sessão',
        demoNote: '🔐 Kya Institusional ni PIN i kala ni muntu wakusala.',
        keyHint: 'Formatu: <code>KMB-PERFIL-NUMERO</code> (ex: KMB-ADM-000001)',
        pinHint: 'PIN ya 4 to 6 digitos (i kala ni administrasaun)',
        welcomeText: 'Muxima. Ku jimbote KIMBARA, twala Kya Institusional ni PIN ya Kitadi.',
        keyRequired: 'Kya Institusional i kwakusala.',
        keyInvalid: 'Kya Institusional ka kyabwila. Twala formatu KMB-ADM-000001.',
        keyNotFound: 'Kya Institusional ka kyamukane.',
        pinRequired: 'PIN ya Kitadi i kwakusala.',
        pinInvalid: 'PIN ka yabwila. I kala ni 4 to 6 digitos.',
        pinNotFound: 'PIN ka yabwila. Talanga ni kukatula vali.',
        accessGranted: '✅ Kufuma kwatambula. Kukatula...',
        accessDenied: '❌ Kufuma kukanwa. Kukatula...',
        sessionCancelled: 'Sessão yakatulwa. Kukatula...',
        gpsInactive: 'GPS kayabuka',
        gpsActive: 'GPS yabuka',
        gpsDenied: 'GPS kya kukanwa',
        gpsUnavailable: 'GPS ka kyabwila',
        gpsTimeout: 'GPS yapwa',
        gpsError: 'Erro ku kusanga local',
        shareCreated: 'Link ya kusangula yabwila!',
        shareCopied: 'Link yakatulwa!',
        coordsCopied: 'Coordenadas yakatulwa!',
        placeCopied: 'Kya local kakatulwa!',
        shareRevoked: 'Kusangula kwakatulwa.',
        searchPlaceholder: 'Sanga local mu Angola...',
        mapInfoTitle: 'Local yakasala',
        youAreHere: 'Wi mu kiki',
        avatarUpload: 'Tula Foto',
        avatarTakePhoto: 'Kwata Foto',
        avatarCapture: 'Kwata',
        avatarCancel: 'Kukatula',
        avatarSave: 'Kubika',
        avatarEdit: 'Kulonga Avatar',
        avatarSaved: 'Avatar yalongiwa!',
        avatarError: 'Erro ku longa foto.',
        avatarCameraError: 'Ka kukwata kwa kamera.',
        avatarNoCamera: 'Kamera ka yabwila mu kiki.'
    }
};

/* ================================================================
   ESTADO GLOBAL
   ================================================================ */

const savedLang = localStorage.getItem('nexusLang');
const savedTheme = localStorage.getItem('nexusTheme');

let currentLang = translations[savedLang] ? savedLang : 'pt';
let isDark = savedTheme === 'dark';
let isProcessing = false;
let redirecting = false;
let map = null;
let userMarker = null;
let shareLinkActive = false;
let avatarStream = null;
let pendingAvatarData = null;

/* ================================================================
   REFERÊNCIAS DOM
   ================================================================ */

const themeBtn = document.getElementById('themeToggleBtn');
const institutionalKeyInput = document.getElementById('institutionalKeyInput');
const pinInput = document.getElementById('pinInput');
const validateBtn = document.getElementById('validateBtn');
const cancelBtn = document.getElementById('cancelBtn');
const verifyForm = document.getElementById('verifyForm');
const globalError = document.getElementById('globalErrorMessage');
const globalSuccess = document.getElementById('globalSuccessMessage');
const profileBadge = document.getElementById('profileBadge');
const detectedProfileName = document.getElementById('detectedProfileName');
const detectedProfileRole = document.getElementById('detectedProfileRole');
const detectedProfileIcon = document.getElementById('detectedProfileIcon');
const keyError = document.getElementById('keyError');
const pinError = document.getElementById('pinError');
const validateBtnText = document.getElementById('validateBtnText');
const validateSpinner = document.getElementById('validateSpinner');
const togglePinBtn = document.getElementById('togglePinBtn');
const gpsStatus = document.getElementById('gpsStatus');
const gpsStatusText = document.getElementById('gpsStatusText');
const locationActions = document.getElementById('locationActions');

/* ================================================================
   TOAST + SUCCESS MESSAGE
   ================================================================ */

function showToast(message, type = 'success', duration = 2800) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `nexus-toast ${type}`;
    const icon = type === 'error' ? 'bi-x-circle-fill' : type === 'info' ? 'bi-info-circle-fill' : 'bi-check-circle-fill';
    toast.innerHTML = `<i class="bi ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 250);
    }, duration);
}

function showSuccess(message, duration = 2000) {
    globalSuccess.innerText = message;
    globalSuccess.style.display = 'block';
    globalError.style.display = 'none';
    setTimeout(() => {
        globalSuccess.style.display = 'none';
    }, duration);
}

/* ================================================================
   APLICAR IDIOMA
   ================================================================ */

function applyLanguage() {
    const t = translations[currentLang] || translations.pt;

    document.getElementById('verifyTitle').innerText = t.verifyTitle;
    document.getElementById('verifySubtitle').innerText = t.verifySubtitle;
    document.getElementById('keyLabel').innerText = t.keyLabel;
    document.getElementById('pinLabel').innerText = t.pinLabel;
    document.getElementById('demoNote').innerText = t.demoNote;
    document.getElementById('keyHint').innerHTML = t.keyHint;
    document.getElementById('pinHint').innerHTML = t.pinHint;
    document.getElementById('cancelBtnText').innerText = t.cancelBtnText;
    document.getElementById('validateBtnText').innerText = t.validateBtnText;
    document.getElementById('welcomeText').innerText = t.welcomeText;
    document.getElementById('mapSearchInput').placeholder = t.searchPlaceholder;

    document.querySelector('#avatarModal h5').innerHTML = `<i class="bi bi-person-circle"></i> ${t.avatarEdit}`;
    document.getElementById('uploadPhotoBtn').innerHTML = `<i class="bi bi-upload"></i> ${t.avatarUpload}`;
    document.getElementById('takePhotoBtn').innerHTML = `<i class="bi bi-camera"></i> ${t.avatarTakePhoto}`;
    document.getElementById('capturePhotoBtn').innerHTML = `<i class="bi bi-camera-fill"></i> ${t.avatarCapture}`;
    document.getElementById('cancelAvatarBtn').innerHTML = `<i class="bi bi-x"></i> ${t.avatarCancel}`;
    document.getElementById('saveAvatarBtn').innerHTML = `<i class="bi bi-check"></i> ${t.avatarSave}`;

    clearValidationMessages();
}

/* ================================================================
   LIMPAR MENSAGENS
   ================================================================ */

function clearValidationMessages() {
    keyError.innerText = '';
    pinError.innerText = '';
    globalError.style.display = 'none';
    globalSuccess.style.display = 'none';
}

/* ================================================================
   VALIDAR CHAVE / PIN
   ================================================================ */

function validateKey() {
    const key = institutionalKeyInput.value.trim().toUpperCase();
    if (!key) {
        keyError.innerText = translations[currentLang].keyRequired;
        return false;
    }
    if (!/^KMB-[A-Z]{3}-\d{6}$/.test(key)) {
        keyError.innerText = translations[currentLang].keyInvalid;
        return false;
    }
    keyError.innerText = '';
    return true;
}

function validatePin() {
    const pin = pinInput.value.trim();
    if (!pin) {
        pinError.innerText = translations[currentLang].pinRequired;
        return false;
    }
    if (!/^\d{4,6}$/.test(pin)) {
        pinError.innerText = translations[currentLang].pinInvalid;
        return false;
    }
    pinError.innerText = '';
    return true;
}

/* ================================================================
   SHOW/HIDE PROFILE
   ================================================================ */

function showProfile(data) {
    detectedProfileName.innerText = data.name;
    detectedProfileRole.innerText = data.profile;
    detectedProfileIcon.className = data.profileIcon || 'bi bi-person-badge';
    profileBadge.style.display = 'block';
}

function hideProfile() {
    profileBadge.style.display = 'none';
}

/* ================================================================
   REDIRECIONAMENTO RÁPIDO
   ================================================================ */

function redirectTo(url) {
    if (redirecting) return;
    redirecting = true;
    window.location.replace(url);
}

function redirectTo508() {
    redirectTo('508.html');
}

/* ================================================================
   LOADING STATE
   ================================================================ */

function setLoading(loading) {
    validateBtn.disabled = loading;
    cancelBtn.disabled = loading;
    institutionalKeyInput.disabled = loading;
    pinInput.disabled = loading;
    togglePinBtn.disabled = loading;

    if (loading) {
        validateBtnText.classList.add('d-none');
        validateSpinner.classList.remove('d-none');
    } else {
        validateBtnText.classList.remove('d-none');
        validateSpinner.classList.add('d-none');
    }
}

/* ================================================================
   SUBMISSÃO DO FORMULÁRIO — COM JWT + REDIRECIONAMENTO RÁPIDO
   ================================================================ */

verifyForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (isProcessing || redirecting) return;

    clearValidationMessages();
    hideProfile();

    isProcessing = true;

    const keyValid = validateKey();
    const pinValid = validatePin();

    if (!keyValid || !pinValid) {
        isProcessing = false;
        setTimeout(() => redirectTo508(), 150); // muito rápido
        return;
    }

    setLoading(true);

    // Pequeno delay apenas para feedback visual do spinner (máximo 300ms)
    await new Promise(resolve => setTimeout(resolve, 300));

    const key = institutionalKeyInput.value.trim().toUpperCase();
    const pin = pinInput.value.trim();

    const keyData = institutionalKeys[key];

    if (!keyData) {
        setLoading(false);
        isProcessing = false;
        showToast(translations[currentLang].keyNotFound, 'error');
        setTimeout(() => redirectTo508(), 400);
        return;
    }

    // Verificar PIN
    const pinHash = await sha256(pin);

    if (pinHash !== keyData.pinHash) {
        setLoading(false);
        isProcessing = false;
        showToast(translations[currentLang].pinNotFound, 'error');
        setTimeout(() => redirectTo508(), 400);
        return;
    }

    // ✅ CREDENCIAL CORRETA — GERA JWT + REDIRECIONA RÁPIDO
    showProfile(keyData);

    // Gerar JWT
    const now = Math.floor(Date.now() / 1000);
    const tokenPayload = {
        sub: key,
        name: keyData.name,
        profile: keyData.profile,
        hierarchy: keyData.hierarchy,
        iat: now,
        exp: now + (8 * 3600) // 8 horas
    };

    try {
        const token = await generateJWT(tokenPayload);
        localStorage.setItem('kimbara_token', token);
        localStorage.setItem('kimbara_user', JSON.stringify({
            key,
            name: keyData.name,
            profile: keyData.profile,
            hierarchy: keyData.hierarchy,
            redirect: keyData.redirect
        }));
    } catch (err) {
        console.error('Erro ao gerar JWT:', err);
    }

    setLoading(false);
    isProcessing = false;

    showToast(translations[currentLang].accessGranted, 'success', 1200);
    showSuccess(translations[currentLang].accessGranted, 1000);

    // Redirecionamento quase imediato (400ms apenas para o utilizador ver o feedback)
    setTimeout(() => {
        redirectTo(keyData.redirect);
    }, 400);
});

/* ================================================================
   CANCELAR SESSÃO — REDIRECIONAMENTO IMEDIATO
   ================================================================ */

cancelBtn.addEventListener('click', function () {
    if (isProcessing || redirecting) return;

    // Limpar tokens se existirem
    localStorage.removeItem('kimbara_token');
    localStorage.removeItem('kimbara_user');

    showToast(translations[currentLang].sessionCancelled, 'info', 900);
    showSuccess(translations[currentLang].sessionCancelled, 800);

    // Redirecionamento quase imediato
    setTimeout(() => {
        redirectTo('login.html');
    }, 350);
});

/* ================================================================
   INPUTS
   ================================================================ */

institutionalKeyInput.addEventListener('input', function () {
    this.value = this.value.toUpperCase().replace(/\s/g, '');
    keyError.innerText = '';
    hideProfile();
});

pinInput.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 6);
    pinError.innerText = '';
    hideProfile();
});

/* ================================================================
   TOGGLE PIN
   ================================================================ */

togglePinBtn.addEventListener('click', function () {
    const isPassword = pinInput.type === 'password';
    pinInput.type = isPassword ? 'text' : 'password';
    const icon = togglePinBtn.querySelector('i');
    icon.className = isPassword ? 'bi bi-eye' : 'bi bi-eye-slash';
    togglePinBtn.setAttribute('aria-label', isPassword ? 'Ocultar PIN' : 'Mostrar PIN');
    togglePinBtn.setAttribute('title', isPassword ? 'Ocultar PIN' : 'Mostrar PIN');
});

/* ================================================================
   TEMA
   ================================================================ */

function setTheme(enableDark) {
    isDark = Boolean(enableDark);
    const icon = themeBtn.querySelector('i');
    if (isDark) {
        document.body.classList.add('dark');
        localStorage.setItem('nexusTheme', 'dark');
        icon.className = 'bi bi-sun-fill';
        themeBtn.setAttribute('aria-label', 'Ativar tema claro');
        themeBtn.setAttribute('title', 'Ativar tema claro');
    } else {
        document.body.classList.remove('dark');
        localStorage.setItem('nexusTheme', 'light');
        icon.className = 'bi bi-moon-stars';
        themeBtn.setAttribute('aria-label', 'Ativar tema escuro');
        themeBtn.setAttribute('title', 'Ativar tema escuro');
    }
}

themeBtn.addEventListener('click', () => setTheme(!isDark));

/* ================================================================
   IDIOMA
   ================================================================ */

document.querySelectorAll('.lang-option').forEach(option => {
    option.addEventListener('click', function (event) {
        event.preventDefault();
        const selectedLang = option.getAttribute('data-lang');
        if (!translations[selectedLang]) return;
        currentLang = selectedLang;
        localStorage.setItem('nexusLang', currentLang);
        applyLanguage();
        showToast('Idioma alterado: ' + option.innerText.trim(), 'info', 1800);
    });
});

/* ================================================================
   USER SUBMENU
   ================================================================ */

const userAvatarBtn = document.getElementById('userAvatarBtn');
const userSubmenu = document.getElementById('userSubmenu');

userAvatarBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    userSubmenu.classList.toggle('active');
});

document.addEventListener('click', function () {
    userSubmenu.classList.remove('active');
});

document.querySelectorAll('.submenu-item').forEach(item => {
    item.addEventListener('click', function () {
        const action = this.getAttribute('data-action');
        if (action === 'sair') {
            localStorage.removeItem('kimbara_token');
            localStorage.removeItem('kimbara_user');
            showToast(translations[currentLang].sessionCancelled, 'info', 800);
            setTimeout(() => redirectTo('login.html'), 300);
        } else if (action === 'perfil') {
            openAvatarModal();
        } else {
            showToast('Funcionalidade: ' + this.innerText.trim(), 'info', 1800);
        }
        userSubmenu.classList.remove('active');
    });
});

/* ================================================================
   AVATAR
   ================================================================ */

const avatarModal = document.getElementById('avatarModal');
const avatarPreviewLarge = document.getElementById('avatarPreviewLarge');
const avatarFileInput = document.getElementById('avatarFileInput');
const avatarVideo = document.getElementById('avatarVideo');
const avatarCanvas = document.getElementById('avatarCanvas');
const uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
const takePhotoBtn = document.getElementById('takePhotoBtn');
const capturePhotoBtn = document.getElementById('capturePhotoBtn');
const cancelAvatarBtn = document.getElementById('cancelAvatarBtn');
const saveAvatarBtn = document.getElementById('saveAvatarBtn');

function getInitialsAvatar() {
    return 'data:image/svg+xml,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="60" fill="#1f8a5b"/>
            <text x="60" y="72" font-size="40" text-anchor="middle" fill="white" font-family="sans-serif">KB</text>
        </svg>`
    );
}

function openAvatarModal() {
    pendingAvatarData = null;
    avatarPreviewLarge.src = getInitialsAvatar();
    avatarVideo.style.display = 'none';
    capturePhotoBtn.style.display = 'none';
    uploadPhotoBtn.disabled = false;
    takePhotoBtn.disabled = false;
    stopAvatarStream();

    const savedAvatar = localStorage.getItem('nexusAvatar');
    if (savedAvatar) {
        avatarPreviewLarge.src = savedAvatar;
        pendingAvatarData = savedAvatar;
    }

    avatarModal.classList.add('active');
}

function closeAvatarModal() {
    avatarModal.classList.remove('active');
    stopAvatarStream();
    pendingAvatarData = null;
}

function stopAvatarStream() {
    if (avatarStream) {
        avatarStream.getTracks().forEach(track => track.stop());
        avatarStream = null;
    }
}

function applyAvatar(dataUrl) {
    const initials = document.getElementById('avatarInitials');
    const existingImg = userAvatarBtn.querySelector('img');

    if (existingImg) {
        existingImg.src = dataUrl;
    } else {
        initials.style.display = 'none';
        const img = document.createElement('img');
        img.src = dataUrl;
        img.alt = 'Avatar';
        userAvatarBtn.insertBefore(img, userAvatarBtn.querySelector('.avatar-overlay'));
    }

    try {
        localStorage.setItem('nexusAvatar', dataUrl);
    } catch (e) {}
}

function loadSavedAvatar() {
    const savedAvatar = localStorage.getItem('nexusAvatar');
    if (savedAvatar) {
        applyAvatar(savedAvatar);
    }
}

uploadPhotoBtn.addEventListener('click', function () {
    avatarFileInput.click();
});

avatarFileInput.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            const maxSize = 256;
            let width = img.width;
            let height = img.height;

            if (width > maxSize || height > maxSize) {
                if (width > height) {
                    height = (height / width) * maxSize;
                    width = maxSize;
                } else {
                    width = (width / height) * maxSize;
                    height = maxSize;
                }
            }

            avatarCanvas.width = width;
            avatarCanvas.height = height;
            const ctx = avatarCanvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            const dataUrl = avatarCanvas.toDataURL('image/jpeg', 0.85);
            pendingAvatarData = dataUrl;
            avatarPreviewLarge.src = dataUrl;
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    this.value = '';
});

takePhotoBtn.addEventListener('click', async function () {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast(translations[currentLang].avatarNoCamera, 'error');
        return;
    }

    try {
        stopAvatarStream();
        avatarStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user', width: { ideal: 400 }, height: { ideal: 400 } },
            audio: false
        });

        avatarVideo.srcObject = avatarStream;
        avatarVideo.style.display = 'block';
        capturePhotoBtn.style.display = 'inline-flex';
        avatarPreviewLarge.style.display = 'none';
        uploadPhotoBtn.disabled = true;
        takePhotoBtn.disabled = true;
    } catch (err) {
        showToast(translations[currentLang].avatarCameraError, 'error');
    }
});

capturePhotoBtn.addEventListener('click', function () {
    if (!avatarVideo.videoWidth) return;

    const size = Math.min(avatarVideo.videoWidth, avatarVideo.videoHeight);
    const sx = (avatarVideo.videoWidth - size) / 2;
    const sy = (avatarVideo.videoHeight - size) / 2;

    avatarCanvas.width = 256;
    avatarCanvas.height = 256;
    const ctx = avatarCanvas.getContext('2d');
    ctx.drawImage(avatarVideo, sx, sy, size, size, 0, 0, 256, 256);

    const dataUrl = avatarCanvas.toDataURL('image/jpeg', 0.85);
    pendingAvatarData = dataUrl;

    avatarPreviewLarge.src = dataUrl;
    avatarPreviewLarge.style.display = 'block';
    avatarVideo.style.display = 'none';
    capturePhotoBtn.style.display = 'none';
    uploadPhotoBtn.disabled = false;
    takePhotoBtn.disabled = false;

    stopAvatarStream();
});

saveAvatarBtn.addEventListener('click', function () {
    if (pendingAvatarData) {
        applyAvatar(pendingAvatarData);
        showToast(translations[currentLang].avatarSaved, 'success');
    }
    closeAvatarModal();
});

cancelAvatarBtn.addEventListener('click', function () {
    closeAvatarModal();
});

avatarModal.addEventListener('click', function (e) {
    if (e.target === avatarModal) {
        closeAvatarModal();
    }
});

/* ================================================================
   LEAFLET MAP — ANGOLA
   ================================================================ */

function initMap() {
    map = L.map('map', {
        center: [-11.2027, 17.8739],
        zoom: 6,
        zoomControl: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);

    const markerIcon = L.divIcon({
        className: 'custom-marker',
        html: `<svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.268 21.732 0 14 0z" fill="#1f8a5b"/>
            <circle cx="14" cy="14" r="5" fill="#fff"/>
        </svg>`,
        iconSize: [28, 36],
        iconAnchor: [14, 36],
        popupAnchor: [0, -36]
    });

    const points = [
        { lat: -8.8390, lng: 13.2894, name: 'Luanda - Hospital Josina Machel', type: 'hospital' },
        { lat: -12.5763, lng: 13.4055, name: 'Benguela - Escola Primária', type: 'school' },
        { lat: -14.9177, lng: 13.4925, name: 'Huambo - Governo Provincial', type: 'gov' },
        { lat: -9.5402, lng: 16.3410, name: 'Malanje - Mercado Central', type: 'market' },
        { lat: -11.2027, lng: 17.8739, name: 'Centro de Angola', type: 'all' }
    ];

    points.forEach(p => {
        L.marker([p.lat, p.lng], { icon: markerIcon })
            .addTo(map)
            .bindPopup(`<strong>${p.name}</strong><br><small>Lat: ${p.lat.toFixed(4)}, Lng: ${p.lng.toFixed(4)}</small>`)
            .on('click', () => showMapInfo(p));
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const baseLayers = {
        'OpenStreetMap': L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
        'OpenTopoMap': L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png')
    };
    L.control.layers(baseLayers).addTo(map);
}

function showMapInfo(p) {
    const panel = document.getElementById('mapInfoPanel');
    const t = translations[currentLang];
    panel.innerHTML = `
        <strong>${t.mapInfoTitle}:</strong> ${p.name}<br>
        <small>Lat: ${p.lat.toFixed(5)}, Lng: ${p.lng.toFixed(5)}</small>
    `;
    panel.classList.add('active');
}

/* ================================================================
   GPS
   ================================================================ */

function updateGpsStatus(state, text) {
    gpsStatus.className = 'gps-status ' + state;
    gpsStatusText.innerText = text;
}

function locateUser() {
    if (!navigator.geolocation) {
        updateGpsStatus('error', translations[currentLang].gpsUnavailable);
        showToast(translations[currentLang].gpsUnavailable, 'error');
        return;
    }

    updateGpsStatus('loading', 'A obter localização...');

    navigator.geolocation.getCurrentPosition(
        position => {
            const { latitude, longitude, accuracy } = position.coords;
            updateGpsStatus('ok', translations[currentLang].gpsActive);

            if (userMarker) map.removeLayer(userMarker);

            const youAreHere = translations[currentLang].youAreHere;
            userMarker = L.marker([latitude, longitude])
                .addTo(map)
                .bindPopup(`<strong>${youAreHere}</strong><br>Precisão: ${accuracy.toFixed(0)}m`)
                .openPopup();

            map.setView([latitude, longitude], 13);
            locationActions.style.display = 'flex';
            showToast(translations[currentLang].gpsActive, 'success');
        },
        error => {
            let msg = translations[currentLang].gpsError;
            switch (error.code) {
                case error.PERMISSION_DENIED: msg = translations[currentLang].gpsDenied; break;
                case error.POSITION_UNAVAILABLE: msg = translations[currentLang].gpsUnavailable; break;
                case error.TIMEOUT: msg = translations[currentLang].gpsTimeout; break;
            }
            updateGpsStatus('error', msg);
            showToast(msg, 'error');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
}

document.getElementById('locateBtn').addEventListener('click', locateUser);

/* ================================================================
   MAP SEARCH
   ================================================================ */

const searchInput = document.getElementById('mapSearchInput');
const searchResults = document.getElementById('mapSearchResults');
let searchTimeout = null;

searchInput.addEventListener('input', function () {
    clearTimeout(searchTimeout);
    const query = this.value.trim();
    if (query.length < 3) {
        searchResults.classList.remove('active');
        return;
    }
    searchTimeout = setTimeout(async () => {
        try {
            const resp = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=ao&limit=5`,
                { headers: { 'Accept-Language': currentLang } }
            );
            const data = await resp.json();
            searchResults.innerHTML = '';
            if (data.length === 0) {
                searchResults.innerHTML = '<div class="result-item">Nenhum resultado encontrado.</div>';
            } else {
                data.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'result-item';
                    div.innerText = item.display_name;
                    div.addEventListener('click', () => {
                        const lat = parseFloat(item.lat);
                        const lng = parseFloat(item.lon);
                        map.setView([lat, lng], 14);
                        L.marker([lat, lng])
                            .addTo(map)
                            .bindPopup(`<strong>${item.display_name}</strong>`)
                            .openPopup();
                        showMapInfo({ lat, lng, name: item.display_name });
                        searchResults.classList.remove('active');
                        searchInput.value = item.display_name;
                    });
                    searchResults.appendChild(div);
                });
            }
            searchResults.classList.add('active');
        } catch (err) {
            console.error(err);
        }
    }, 400);
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.map-search-box')) {
        searchResults.classList.remove('active');
    }
});

/* ================================================================
   MAP FILTERS + TOGGLE VIEW + GLOBE
   ================================================================ */

document.querySelectorAll('.map-filter-chip').forEach(chip => {
    chip.addEventListener('click', function () {
        document.querySelectorAll('.map-filter-chip').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        showToast('Filtro: ' + this.innerText, 'info', 1400);
    });
});

let isListView = false;
document.getElementById('toggleViewBtn').addEventListener('click', function () {
    isListView = !isListView;
    this.classList.toggle('active');
    if (isListView) {
        this.innerHTML = '<i class="bi bi-map"></i> Mapa';
        document.getElementById('map').style.display = 'none';
        showToast('Modo lista ativado', 'info', 1400);
    } else {
        this.innerHTML = '<i class="bi bi-list-ul"></i> Lista';
        document.getElementById('map').style.display = 'block';
        showToast('Modo mapa ativado', 'info', 1400);
    }
});

document.getElementById('globeBtn').addEventListener('click', function () {
    showToast('🌍 Globo terrestre — integração Google Earth disponível em produção', 'info', 2800);
});

/* ================================================================
   SHARE LOCATION
   ================================================================ */

document.getElementById('shareLocationBtn').addEventListener('click', function () {
    const t = translations[currentLang];
    const linkInput = document.getElementById('shareLinkInput');
    const modal = document.getElementById('shareModal');

    if (!navigator.geolocation) {
        showToast(t.gpsUnavailable, 'error');
        return;
    }

    navigator.geolocation.getCurrentPosition(
        position => {
            const { latitude, longitude } = position.coords;
            const fakeToken = btoa(`${latitude},${longitude},${Date.now()}`).slice(0, 16);
            const link = `${window.location.origin}/share?token=${fakeToken}&lat=${latitude.toFixed(5)}&lng=${longitude.toFixed(5)}`;
            linkInput.value = link;
            modal.classList.add('active');
            shareLinkActive = true;
            document.getElementById('revokeShareBtn').style.display = 'inline-flex';
            showToast(t.shareCreated, 'success');
        },
        error => {
            showToast(t.gpsError, 'error');
        }
    );
});

document.getElementById('copyShareLinkBtn').addEventListener('click', function () {
    const input = document.getElementById('shareLinkInput');
    input.select();
    document.execCommand('copy');
    showToast(translations[currentLang].shareCopied, 'success');
});

document.getElementById('shareNativeBtn').addEventListener('click', async function () {
    const link = document.getElementById('shareLinkInput').value;
    if (navigator.share) {
        try {
            await navigator.share({ title: 'KIMBARA — Localização', text: 'Veja a minha localização:', url: link });
        } catch (err) {}
    } else {
        showToast('Partilha nativa não suportada neste navegador', 'info');
    }
});

document.getElementById('closeShareModalBtn').addEventListener('click', function () {
    document.getElementById('shareModal').classList.remove('active');
});

document.getElementById('revokeShareBtn').addEventListener('click', function () {
    shareLinkActive = false;
    document.getElementById('shareLinkInput').value = '';
    document.getElementById('shareModal').classList.remove('active');
    this.style.display = 'none';
    showToast(translations[currentLang].shareRevoked, 'info');
});

/* ================================================================
   COPY COORDS / PLACE
   ================================================================ */

document.getElementById('copyCoordsBtn').addEventListener('click', function () {
    const t = translations[currentLang];
    navigator.geolocation.getCurrentPosition(pos => {
        const { latitude, longitude } = pos.coords;
        navigator.clipboard.writeText(`${latitude},${longitude}`);
        showToast(t.coordsCopied, 'success');
    }, () => showToast(t.gpsError, 'error'));
});

document.getElementById('copyPlaceBtn').addEventListener('click', function () {
    const t = translations[currentLang];
    const panel = document.getElementById('mapInfoPanel');
    const text = panel.innerText || 'Local não selecionado';
    navigator.clipboard.writeText(text);
    showToast(t.placeCopied, 'success');
});

/* ================================================================
   INICIALIZAÇÃO
   ================================================================ */

async function init() {
    setTheme(isDark);
    applyLanguage();
    initMap();
    updateGpsStatus('', translations[currentLang].gpsInactive);
    loadSavedAvatar();

    // Opcional: verificar se já existe um JWT válido
    const existingToken = localStorage.getItem('kimbara_token');
    if (existingToken) {
        const payload = await verifyJWT(existingToken);
        if (payload) {
            console.log('Sessão JWT válida encontrada:', payload.name);
        }
    }
}

init();

