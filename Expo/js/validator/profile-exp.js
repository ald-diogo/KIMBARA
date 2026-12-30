'use strict';

/* ================================================================
   NOVO FLUXO — BASE DE DADOS DE PROFISSIONAIS (SIMULADA)
   ================================================================ */

const professionalProfiles = {
    'psicologia': {
        name: 'Psicologia',
        icon: 'bi bi-heart-pulse',
        documents: ['Cédula Profissional', 'Diploma de Psicologia', 'Certificado de Especialidade'],
        services: ['Consulta de Psicologia', 'Apoio Psicológico Online', 'Terapia Familiar']
    },
    'medicina': {
        name: 'Medicina',
        icon: 'bi bi-heart-pulse-fill',
        documents: ['Cédula Profissional', 'Diploma de Medicina', 'Certificado de Especialidade'],
        services: ['Consulta de Clínica Geral', 'Telemedicina', 'Acompanhamento Crónico']
    },
    'enfermagem': {
        name: 'Enfermagem',
        icon: 'bi bi-bandaid',
        documents: ['Cédula Profissional', 'Diploma de Enfermagem'],
        services: ['Cuidados de Enfermagem', 'Aconselhamento de Saúde']
    },
    'servico-social': {
        name: 'Serviço Social',
        icon: 'bi bi-people-fill',
        documents: ['Cédula Profissional', 'Diploma de Serviço Social'],
        services: ['Orientação Social', 'Apoio a Famílias Vulneráveis']
    },
    'advocacia': {
        name: 'Advocacia',
        icon: 'bi bi-briefcase-fill',
        documents: ['Cédula Profissional', 'Diploma de Direito'],
        services: ['Orientação Jurídica', 'Consultoria Legal']
    },
    'educacao': {
        name: 'Educação',
        icon: 'bi bi-book-fill',
        documents: ['Cédula Profissional', 'Diploma de Educação'],
        services: ['Explicações', 'Orientação Académica']
    }
};

/* ================================================================
   HASH SHA-256 (MANTIDO PARA COMPATIBILIDADE)
   ================================================================ */

async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/* ================================================================
   TRADUÇÕES ADAPTADAS AO CENTRO DE PROFISSIONAIS
   ================================================================ */

const translations = {
    pt: {
        verifyTitle: 'Centro de Profissionais',
        verifySubtitle: 'Cria o teu perfil e oferece apoio especializado',
        keyLabel: 'Nome completo',
        pinLabel: 'Título profissional',
        validateBtnText: 'Submeter perfil para verificação',
        cancelBtnText: 'Cancelar e voltar',
        demoNote: '🔐 A tua cédula profissional será verificada antes da publicação do perfil. Não partilhes dados sensíveis.',
        keyHint: 'Nome como consta na cédula profissional, se aplicável.',
        pinHint: 'Indica a tua profissão regulamentada ou área de especialidade.',
        welcomeText: 'Bem-vindo(a). O teu conhecimento pode transformar vidas. Cria o teu perfil profissional, apresenta os teus serviços e facilita o acesso das pessoas a um apoio especializado e responsável.',
        keyRequired: 'O nome completo é obrigatório.',
        keyInvalid: 'Por favor, insere o nome completo.',
        keyNotFound: 'Perfil não encontrado.',
        pinRequired: 'O título profissional é obrigatório.',
        pinInvalid: 'Indica uma profissão válida.',
        pinNotFound: 'Título profissional inválido.',
        accessGranted: '✅ Perfil submetido para verificação. Receberás uma notificação após análise.',
        accessDenied: '❌ Não foi possível submeter o perfil. Tenta novamente.',
        sessionCancelled: 'Registo cancelado. A ser redirecionado...',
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
        searchPlaceholder: 'Pesquisar profissional ou local em Angola...',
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
        avatarNoCamera: 'Câmara não disponível neste dispositivo.',
        screenshotSaved: 'Captura de ecrã do mapa guardada!',
        screenshotError: 'Erro ao capturar o mapa. Tente novamente.',
        triangulationActive: 'Triangulando posição...',
        triangulationReady: 'Posição triangulada',
        triangulationInactive: 'GPS inativo',
        triangulationError: 'Erro de triangulação',
        realTimeTracking: 'Rastreamento em tempo real ativo',
        accuracy: 'Precisão'
    },
    en: {
        verifyTitle: 'Professionals Center',
        verifySubtitle: 'Create your profile and offer specialized support',
        keyLabel: 'Full name',
        pinLabel: 'Professional title',
        validateBtnText: 'Submit profile for verification',
        cancelBtnText: 'Cancel and go back',
        demoNote: '🔐 Your professional license will be verified before profile publication. Do not share sensitive data.',
        keyHint: 'Name as it appears on your professional license, if applicable.',
        pinHint: 'Indicate your regulated profession or specialty.',
        welcomeText: 'Welcome. Your knowledge can transform lives. Create your professional profile, showcase your services and make it easier for people to access specialized and responsible support.',
        keyRequired: 'Full name is required.',
        keyInvalid: 'Please enter your full name.',
        keyNotFound: 'Profile not found.',
        pinRequired: 'Professional title is required.',
        pinInvalid: 'Please enter a valid profession.',
        pinNotFound: 'Invalid professional title.',
        accessGranted: '✅ Profile submitted for verification. You will be notified after review.',
        accessDenied: '❌ Could not submit profile. Please try again.',
        sessionCancelled: 'Registration cancelled. Redirecting...',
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
        searchPlaceholder: 'Search professional or place in Angola...',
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
        avatarNoCamera: 'Camera not available on this device.',
        screenshotSaved: 'Map screenshot saved!',
        screenshotError: 'Error capturing map. Please try again.',
        triangulationActive: 'Triangulating position...',
        triangulationReady: 'Position triangulated',
        triangulationInactive: 'GPS inactive',
        triangulationError: 'Triangulation error',
        realTimeTracking: 'Real-time tracking active',
        accuracy: 'Accuracy'
    },
    fr: {
        verifyTitle: 'Centre de Professionnels',
        verifySubtitle: 'Créez votre profil et offrez un soutien spécialisé',
        keyLabel: 'Nom complet',
        pinLabel: 'Titre professionnel',
        validateBtnText: 'Soumettre le profil pour vérification',
        cancelBtnText: 'Annuler et revenir',
        demoNote: '🔐 Votre licence professionnelle sera vérifiée avant la publication du profil. Ne partagez pas de données sensibles.',
        keyHint: 'Nom tel qu\'il apparaît sur votre licence professionnelle, le cas échéant.',
        pinHint: 'Indiquez votre profession réglementée ou spécialité.',
        welcomeText: 'Bienvenue. Votre savoir peut transformer des vies. Créez votre profil professionnel, présentez vos services et facilitez l\'accès des personnes à un soutien spécialisé et responsable.',
        keyRequired: 'Le nom complet est obligatoire.',
        keyInvalid: 'Veuillez saisir votre nom complet.',
        keyNotFound: 'Profil non trouvé.',
        pinRequired: 'Le titre professionnel est obligatoire.',
        pinInvalid: 'Indiquez une profession valide.',
        pinNotFound: 'Titre professionnel invalide.',
        accessGranted: '✅ Profil soumis pour vérification. Vous serez notifié après analyse.',
        accessDenied: '❌ Impossible de soumettre le profil. Veuillez réessayer.',
        sessionCancelled: 'Inscription annulée. Redirection...',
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
        searchPlaceholder: 'Rechercher un professionnel ou lieu en Angola...',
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
        avatarNoCamera: 'Caméra non disponible sur cet appareil.',
        screenshotSaved: 'Capture d\'écran de la carte enregistrée!',
        screenshotError: 'Erreur lors de la capture de la carte. Réessayez.',
        triangulationActive: 'Triangulation de la position...',
        triangulationReady: 'Position triangulée',
        triangulationInactive: 'GPS inactif',
        triangulationError: 'Erreur de triangulation',
        realTimeTracking: 'Suivi en temps réel actif',
        accuracy: 'Précision'
    },
    es: {
        verifyTitle: 'Centro de Profesionales',
        verifySubtitle: 'Crea tu perfil y ofrece apoyo especializado',
        keyLabel: 'Nombre completo',
        pinLabel: 'Título profesional',
        validateBtnText: 'Enviar perfil para verificación',
        cancelBtnText: 'Cancelar y volver',
        demoNote: '🔐 Tu licencia profesional será verificada antes de la publicación del perfil. No compartas datos sensibles.',
        keyHint: 'Nombre como aparece en tu licencia profesional, si corresponde.',
        pinHint: 'Indica tu profesión regulada o especialidad.',
        welcomeText: 'Bienvenido(a). Tu conocimiento puede transformar vidas. Crea tu perfil profesional, presenta tus servicios y facilita el acceso de las personas a un apoyo especializado y responsable.',
        keyRequired: 'El nombre completo es obligatorio.',
        keyInvalid: 'Por favor, introduce tu nombre completo.',
        keyNotFound: 'Perfil no encontrado.',
        pinRequired: 'El título profesional es obligatorio.',
        pinInvalid: 'Indica una profesión válida.',
        pinNotFound: 'Título profesional inválido.',
        accessGranted: '✅ Perfil enviado para verificación. Serás notificado tras el análisis.',
        accessDenied: '❌ No se pudo enviar el perfil. Inténtalo de nuevo.',
        sessionCancelled: 'Registro cancelado. Redirigiendo...',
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
        searchPlaceholder: 'Buscar profesional o lugar en Angola...',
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
        avatarNoCamera: 'Cámara no disponible en este dispositivo.',
        screenshotSaved: '¡Captura de pantalla del mapa guardada!',
        screenshotError: 'Error al capturar el mapa. Inténtelo de nuevo.',
        triangulationActive: 'Triangulando posición...',
        triangulationReady: 'Posición triangulada',
        triangulationInactive: 'GPS inactivo',
        triangulationError: 'Error de triangulación',
        realTimeTracking: 'Seguimiento en tiempo real activo',
        accuracy: 'Precisión'
    },
    kmb: {
        verifyTitle: 'Kituwa kya Ngana',
        verifySubtitle: 'Tunga kituwa kya ngana ni kukwatekesa',
        keyLabel: 'Njila yose',
        pinLabel: 'Kya ukomo',
        validateBtnText: 'Tuma kituwa ku kusokola',
        cancelBtnText: 'Kukatula ni kubuya',
        demoNote: '🔐 Kya ukomo kya ngana ki sakolwa ku kisoneka. Kukatula ni kubuya.',
        keyHint: 'Njila yose mba ku kituwa kya ukomo.',
        pinHint: 'Tanga kya ukomo ni kutanga.',
        welcomeText: 'Muxima. Njila yove i kala ni kutangisa. Tunga kituwa kya ngana, tala mabota ni kukwatekesa.',
        keyRequired: 'Njila yose i kwakusala.',
        keyInvalid: 'Tanga njila yove yose.',
        keyNotFound: 'Kituwa ka kya mukana.',
        pinRequired: 'Kya ukomo ki kwakusala.',
        pinInvalid: 'Tanga kya ukomo kyabwila.',
        pinNotFound: 'Kya ukomo ka kyabwila.',
        accessGranted: '✅ Kituwa kyatumwa ku kusokola. Uka kumona ñanda.',
        accessDenied: '❌ Ka kya bwila kutuma kituwa. Tente vali.',
        sessionCancelled: 'Kusoneka kwa katulwa. Kukatula...',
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
        searchPlaceholder: 'Sanga ngana mba local mu Angola...',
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
        avatarNoCamera: 'Kamera ka yabwila mu kiki.',
        screenshotSaved: 'Kukwata kwa mapa kwabika!',
        screenshotError: 'Erro ku kwata mapa. Tente vali.',
        triangulationActive: 'Kulondola kwa posisaun...',
        triangulationReady: 'Posisaun yalondolwa',
        triangulationInactive: 'GPS kayabuka',
        triangulationError: 'Erro ya kulondola',
        realTimeTracking: 'Kulandula mu tempu real',
        accuracy: 'Precisaun'
    },
    umb: {
        verifyTitle: 'Ocisimpo ca Akua',
        verifySubtitle: 'Pangiya ocikolo cawe ni okutiwa okuyula',
        keyLabel: 'Ocikolo cose',
        pinLabel: 'Ocikolo ca okuyula',
        validateBtnText: 'Tuma ocikolo ku okusokola',
        cancelBtnText: 'Pangiya okuyula ni okuyula vali',
        demoNote: '🔐 Ocikolo ca okuyula ka kutiwa ni osokola. Ka kutiwa ni data.',
        keyHint: 'Ocikolo cose nga ca kutiwa ni ocikolo ca okuyula.',
        pinHint: 'Pangiya ocikolo ca okuyula.',
        welcomeText: 'Ondaka. Ocikolo cawe ci kala ni okuyula. Pangiya ocikolo cawe, tala imba ni okutiwa okuyula.',
        keyRequired: 'Ocikolo cose ca kutiwa.',
        keyInvalid: 'Pangiya ocikolo cose.',
        keyNotFound: 'Ocikolo ka ca mukana.',
        pinRequired: 'Ocikolo ca okuyula ca kutiwa.',
        pinInvalid: 'Pangiya ocikolo ca okuyula.',
        pinNotFound: 'Ocikolo ca okuyula ka ca bwa.',
        accessGranted: '✅ Ocikolo catumwa ku okusokola. Uka kumona ocitumbo.',
        accessDenied: '❌ Ka ca bwila kutuma ocikolo. Tente vali.',
        sessionCancelled: 'Okusoneka kwa katulwa. Kukatula...',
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
        searchPlaceholder: 'Sanga akua mba local mu Angola...',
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
        avatarNoCamera: 'Kamera ka yabwila mu kiki.',
        screenshotSaved: 'Kukwata kwa mapa kwabika!',
        screenshotError: 'Erro ku kwata mapa. Tente vali.',
        triangulationActive: 'Kulondola kwa posisaun...',
        triangulationReady: 'Posisaun yalondolwa',
        triangulationInactive: 'GPS kayabuka',
        triangulationError: 'Erro ya kulondola',
        realTimeTracking: 'Kulandula mu tempu real',
        accuracy: 'Precisaun'
    },
    tch: {
        verifyTitle: 'Kulondola kwa Akua',
        verifySubtitle: 'Tunga kituwa kya akua ni kukwatekesa',
        keyLabel: 'Njila yose',
        pinLabel: 'Kya ukomo',
        validateBtnText: 'Tuma kituwa ku kusokola',
        cancelBtnText: 'Kukatula ni kubuya',
        demoNote: '🔐 Kya ukomo kya akua ki sakolwa ku kisoneka. Kukatula ni kubuya.',
        keyHint: 'Njila yose mba ku kituwa kya ukomo.',
        pinHint: 'Tanga kya ukomo ni kutanga.',
        welcomeText: 'Muxima. Njila yove i kala ni kutangisa. Tunga kituwa kya akua, tala mabota ni kukwatekesa.',
        keyRequired: 'Njila yose i kwakusala.',
        keyInvalid: 'Tanga njila yove yose.',
        keyNotFound: 'Kituwa ka kya mukana.',
        pinRequired: 'Kya ukomo ki kwakusala.',
        pinInvalid: 'Tanga kya ukomo kyabwila.',
        pinNotFound: 'Kya ukomo ka kyabwila.',
        accessGranted: '✅ Kituwa kyatumwa ku kusokola. Uka kumona ñanda.',
        accessDenied: '❌ Ka kya bwila kutuma kituwa. Tente vali.',
        sessionCancelled: 'Kusoneka kwa katulwa. Kukatula...',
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
        searchPlaceholder: 'Sanga akua mba local mu Angola...',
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
        avatarNoCamera: 'Kamera ka yabwila mu kiki.',
        screenshotSaved: 'Kukwata kwa mapa kwabika!',
        screenshotError: 'Erro ku kwata mapa. Tente vali.',
        triangulationActive: 'Kulondola kwa posisaun...',
        triangulationReady: 'Posisaun yalondolwa',
        triangulationInactive: 'GPS kayabuka',
        triangulationError: 'Erro ya kulondola',
        realTimeTracking: 'Kulandula mu tempu real',
        accuracy: 'Precisaun'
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
let userAccuracyCircle = null;
let shareLinkActive = false;
let shareTimer = null;
let avatarStream = null;
let pendingAvatarData = null;
let triangulationWatchId = null;
let lastKnownPosition = null;

/* ================================================================
   REFERÊNCIAS DOM
   ================================================================ */

const themeBtn = document.getElementById('themeToggleBtn');
const institutionalKeyInput = document.getElementById('institutionalKeyInput');
const pinInput = document.getElementById('professionalTitle'); // reutilizado para título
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
const titleError = document.getElementById('titleError');
const licenseError = document.getElementById('licenseError');
const locationError = document.getElementById('locationError');
const termsError = document.getElementById('termsError');
const validateBtnText = document.getElementById('validateBtnText');
const validateSpinner = document.getElementById('validateSpinner');
const welcomeText = document.getElementById('welcomeText');
const togglePinBtn = document.getElementById('togglePinBtn');
const gpsStatus = document.getElementById('gpsStatus');
const gpsStatusText = document.getElementById('gpsStatusText');
const locationActions = document.getElementById('locationActions');
const shareModal = document.getElementById('shareModal');
const triangulationIndicator = document.getElementById('triangulationIndicator');
const triangulationText = document.getElementById('triangulationText');
const termsCheck = document.getElementById('termsCheck');
const licenseNumber = document.getElementById('licenseNumber');
const locationInput = document.getElementById('locationInput');

/* ================================================================
   TOAST NOTIFICATIONS
   ================================================================ */

function showToast(message, type = 'success', duration = 3500) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `nexus-toast ${type}`;
    const icon = type === 'error' ? 'bi-x-circle-fill' : type === 'info' ? 'bi-info-circle-fill' : 'bi-check-circle-fill';
    toast.innerHTML = `<i class="bi ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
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
    document.querySelector('label[for="professionalTitle"]').innerText = t.pinLabel;
    document.getElementById('demoNote').innerText = t.demoNote;
    document.getElementById('keyHint').innerHTML = t.keyHint;
    document.getElementById('pinHint').innerHTML = t.pinHint;
    document.getElementById('cancelBtnText').innerText = t.cancelBtnText;
    document.getElementById('validateBtnText').innerText = t.validateBtnText;
    document.getElementById('welcomeText').innerText = t.welcomeText;
    document.getElementById('mapSearchInput').placeholder = t.searchPlaceholder;

    // Avatar modal texts
    document.querySelector('#avatarModal h5').innerHTML = `<i class="bi bi-person-circle"></i> ${t.avatarEdit}`;
    document.getElementById('uploadPhotoBtn').innerHTML = `<i class="bi bi-upload"></i> ${t.avatarUpload}`;
    document.getElementById('takePhotoBtn').innerHTML = `<i class="bi bi-camera"></i> ${t.avatarTakePhoto}`;
    document.getElementById('capturePhotoBtn').innerHTML = `<i class="bi bi-camera-fill"></i> ${t.avatarCapture}`;
    document.getElementById('cancelAvatarBtn').innerHTML = `<i class="bi bi-x"></i> ${t.avatarCancel}`;
    document.getElementById('saveAvatarBtn').innerHTML = `<i class="bi bi-check"></i> ${t.avatarSave}`;

    // Update triangulation text
    if (triangulationWatchId) {
        triangulationText.innerText = t.realTimeTracking;
    } else {
        triangulationText.innerText = t.triangulationInactive;
    }

    clearValidationMessages();
}

/* ================================================================
   LIMPAR MENSAGENS
   ================================================================ */

function clearValidationMessages() {
    keyError.innerText = '';
    titleError.innerText = '';
    licenseError.innerText = '';
    locationError.innerText = '';
    termsError.innerText = '';
    globalError.style.display = 'none';
    globalSuccess.style.display = 'none';
}

/* ================================================================
   VALIDAR CAMPOS DO NOVO FLUXO
   ================================================================ */

function validateName() {
    const name = institutionalKeyInput.value.trim();
    if (!name) {
        keyError.innerText = translations[currentLang].keyRequired;
        return false;
    }
    if (name.length < 3) {
        keyError.innerText = 'Indica o nome completo (mínimo 3 caracteres).';
        return false;
    }
    keyError.innerText = '';
    return true;
}

function validateTitle() {
    const title = pinInput.value.trim();
    if (!title) {
        titleError.innerText = translations[currentLang].pinRequired;
        return false;
    }
    if (title.length < 3) {
        titleError.innerText = 'Indica uma profissão válida (mínimo 3 caracteres).';
        return false;
    }
    titleError.innerText = '';
    return true;
}

function validateLicense() {
    const license = licenseNumber.value.trim();
    if (!license) {
        licenseError.innerText = 'O número de cédula é obrigatório.';
        return false;
    }
    licenseError.innerText = '';
    return true;
}

function validateLocation() {
    const loc = locationInput.value.trim();
    if (!loc) {
        locationError.innerText = 'Indica a localização de atendimento.';
        return false;
    }
    locationError.innerText = '';
    return true;
}

function validateTerms() {
    if (!termsCheck.checked) {
        termsError.innerText = 'Deves aceitar os termos para continuar.';
        return false;
    }
    termsError.innerText = '';
    return true;
}

/* ================================================================
   SHOW/HIDE PROFILE
   ================================================================ */

function showProfile(data) {
    detectedProfileName.innerText = data.name || 'Profissional';
    detectedProfileRole.innerText = data.profile || 'Perfil em verificação';
    detectedProfileIcon.className = data.profileIcon || 'bi bi-person-badge';
    profileBadge.style.display = 'block';
}

function hideProfile() {
    profileBadge.style.display = 'none';
}

/* ================================================================
   REDIRECIONAMENTO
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
    licenseNumber.disabled = loading;
    locationInput.disabled = loading;
    termsCheck.disabled = loading;

    if (loading) {
        validateBtnText.classList.add('d-none');
        validateSpinner.classList.remove('d-none');
    } else {
        validateBtnText.classList.remove('d-none');
        validateSpinner.classList.add('d-none');
    }
}

/* ================================================================
   SUBMISSÃO DO FORMULÁRIO — NOVO FLUXO
   ================================================================ */

verifyForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (isProcessing || redirecting) return;

    clearValidationMessages();
    hideProfile();

    isProcessing = true;

    const nameValid = validateName();
    const titleValid = validateTitle();
    const licenseValid = validateLicense();
    const locationValid = validateLocation();
    const termsValid = validateTerms();

    if (!nameValid || !titleValid || !licenseValid || !locationValid || !termsValid) {
        isProcessing = false;
        showToast('Por favor, corrige os campos assinalados.', 'error');
        return;
    }

    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    // Simula deteção do perfil com base no título
    const titleLower = pinInput.value.trim().toLowerCase();
    let detected = null;

    if (titleLower.includes('psic')) {
        detected = { name: institutionalKeyInput.value.trim(), profile: 'Psicólogo(a) — em verificação', profileIcon: 'bi bi-heart-pulse' };
    } else if (titleLower.includes('médic') || titleLower.includes('medic')) {
        detected = { name: institutionalKeyInput.value.trim(), profile: 'Médico(a) — em verificação', profileIcon: 'bi bi-heart-pulse-fill' };
    } else if (titleLower.includes('enferm')) {
        detected = { name: institutionalKeyInput.value.trim(), profile: 'Enfermeiro(a) — em verificação', profileIcon: 'bi bi-bandaid' };
    } else if (titleLower.includes('advog') || titleLower.includes('juríd')) {
        detected = { name: institutionalKeyInput.value.trim(), profile: 'Advogado(a) — em verificação', profileIcon: 'bi bi-briefcase-fill' };
    } else if (titleLower.includes('assist') || titleLower.includes('social')) {
        detected = { name: institutionalKeyInput.value.trim(), profile: 'Assistente Social — em verificação', profileIcon: 'bi bi-people-fill' };
    } else {
        detected = { name: institutionalKeyInput.value.trim(), profile: 'Profissional — em verificação', profileIcon: 'bi bi-person-badge' };
    }

    showProfile(detected);
    setLoading(false);
    isProcessing = false;

    showToast(translations[currentLang].accessGranted, 'success');
    showSuccess(translations[currentLang].accessGranted, 3000);

    // Simula redirecionamento para painel de verificação
    setTimeout(() => {
        redirectTo('profissional-dashboard.html');
    }, 2200);
});

/* ================================================================
   CANCELAR
   ================================================================ */

cancelBtn.addEventListener('click', function () {
    if (isProcessing || redirecting) return;
    showToast(translations[currentLang].sessionCancelled, 'info');
    showSuccess(translations[currentLang].sessionCancelled, 1600);
    setTimeout(() => redirectTo('login.html'), 1200);
});

/* ================================================================
   INPUTS
   ================================================================ */

institutionalKeyInput.addEventListener('input', function () {
    keyError.innerText = '';
    hideProfile();
});

pinInput.addEventListener('input', function () {
    titleError.innerText = '';
    hideProfile();
});

licenseNumber.addEventListener('input', function () {
    licenseError.innerText = '';
});

locationInput.addEventListener('input', function () {
    locationError.innerText = '';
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
        showToast('Idioma alterado: ' + option.innerText.trim(), 'info', 2000);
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
            showToast(translations[currentLang].sessionCancelled, 'info');
            setTimeout(() => redirectTo('login.html'), 800);
        } else if (action === 'perfil') {
            openAvatarModal();
        } else {
            showToast('Funcionalidade: ' + this.innerText.trim(), 'info', 2000);
        }
        userSubmenu.classList.remove('active');
    });
});

/* ================================================================
   AVATAR — CARREGAR / TIRAR FOTO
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
            <text x="60" y="72" font-size="40" text-anchor="middle" fill="white" font-family="sans-serif">HN</text>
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
    } catch (e) {
        // localStorage may be full — ignore
    }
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

    // Custom SVG markers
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

    // Add some example markers in Angola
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

/* ================================================================
   SHOW MAP INFO PANEL
   ================================================================ */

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
   GPS — GEOLOCATION API with REAL-TIME TRIANGULATION
   ================================================================ */

function updateGpsStatus(state, text) {
    gpsStatus.className = 'gps-status ' + state;
    gpsStatusText.innerText = text;
}

function updateTriangulationIndicator(state, text) {
    triangulationIndicator.className = 'triangulation-indicator ' + state;
    triangulationText.innerText = text;
}

function startRealTimeTracking() {
    if (!navigator.geolocation) {
        updateGpsStatus('error', translations[currentLang].gpsUnavailable);
        updateTriangulationIndicator('error', translations[currentLang].triangulationError);
        showToast(translations[currentLang].gpsUnavailable, 'error');
        return;
    }

    if (triangulationWatchId) {
        navigator.geolocation.clearWatch(triangulationWatchId);
    }

    updateGpsStatus('loading', 'A obter localização...');
    updateTriangulationIndicator('inactive', translations[currentLang].triangulationActive);

    triangulationWatchId = navigator.geolocation.watchPosition(
        position => {
            const { latitude, longitude, accuracy } = position.coords;
            lastKnownPosition = { latitude, longitude, accuracy };

            updateGpsStatus('ok', translations[currentLang].gpsActive);
            updateTriangulationIndicator('', translations[currentLang].triangulationReady);

            if (userMarker) {
                map.removeLayer(userMarker);
            }
            if (userAccuracyCircle) {
                map.removeLayer(userAccuracyCircle);
            }

            const youAreHere = translations[currentLang].youAreHere;

            userAccuracyCircle = L.circle([latitude, longitude], {
                radius: accuracy,
                color: '#1f8a5b',
                fillColor: '#1f8a5b',
                fillOpacity: 0.1,
                weight: 1,
                dashArray: '5, 5'
            }).addTo(map);

            userMarker = L.marker([latitude, longitude], {
                icon: L.divIcon({
                    className: 'user-position-marker',
                    html: `<div style="position:relative;">
                        <div style="position:absolute; inset:-12px; border-radius:50%; background:rgba(31,138,91,0.25); animation:pulse 1.5s infinite;"></div>
                        <div style="width:18px; height:18px; border-radius:50%; background:#1f8a5b; border:3px solid #fff; box-shadow:0 2px 10px rgba(0,0,0,0.3); position:relative; z-index:2;"></div>
                    </div>`,
                    iconSize: [18, 18],
                    iconAnchor: [9, 9]
                })
            })
            .addTo(map)
            .bindPopup(`<strong>${youAreHere}</strong><br>${translations[currentLang].accuracy}: ${accuracy.toFixed(0)}m`)
            .openPopup();

            if (!locationActions.style.display || locationActions.style.display === 'none') {
                locationActions.style.display = 'flex';
            }
        },
        error => {
            let msg = translations[currentLang].gpsError;
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    msg = translations[currentLang].gpsDenied;
                    break;
                case error.POSITION_UNAVAILABLE:
                    msg = translations[currentLang].gpsUnavailable;
                    break;
                case error.TIMEOUT:
                    msg = translations[currentLang].gpsTimeout;
                    break;
            }
            updateGpsStatus('error', msg);
            updateTriangulationIndicator('error', translations[currentLang].triangulationError);
            showToast(msg, 'error');
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 }
    );

    showToast(translations[currentLang].realTimeTracking, 'success', 2500);
}

function stopRealTimeTracking() {
    if (triangulationWatchId) {
        navigator.geolocation.clearWatch(triangulationWatchId);
        triangulationWatchId = null;
    }
    updateGpsStatus('', translations[currentLang].gpsInactive);
    updateTriangulationIndicator('inactive', translations[currentLang].triangulationInactive);
    if (userMarker) {
        map.removeLayer(userMarker);
        userMarker = null;
    }
    if (userAccuracyCircle) {
        map.removeLayer(userAccuracyCircle);
        userAccuracyCircle = null;
    }
    locationActions.style.display = 'none';
}

document.getElementById('locateBtn').addEventListener('click', function() {
    if (triangulationWatchId) {
        stopRealTimeTracking();
        showToast('Rastreamento em tempo real desativado', 'info');
    } else {
        startRealTimeTracking();
    }
});

/* ================================================================
   MAP SCREENSHOT
   ================================================================ */

document.getElementById('screenshotBtn').addEventListener('click', function() {
    const mapElement = document.getElementById('map');
    if (!mapElement) return;

    try {
        if (typeof html2canvas !== 'undefined') {
            html2canvas(mapElement, {
                useCORS: true,
                allowTaint: false,
                backgroundColor: null,
                scale: 2
            }).then(canvas => {
                const link = document.createElement('a');
                link.download = `human-nexus-profissionais-map-${Date.now()}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
                showToast(translations[currentLang].screenshotSaved, 'success');
            }).catch(() => {
                fallbackScreenshot();
            });
        } else {
            fallbackScreenshot();
        }
    } catch (e) {
        showToast(translations[currentLang].screenshotError, 'error');
    }
});

function fallbackScreenshot() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    ctx.fillStyle = '#e8f5e9';
    ctx.fillRect(0, 0, 800, 600);

    ctx.strokeStyle = '#c8e6c9';
    ctx.lineWidth = 1;
    for (let i = 0; i < 800; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 600);
        ctx.stroke();
    }
    for (let i = 0; i < 600; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(800, i);
        ctx.stroke();
    }

    ctx.fillStyle = '#1f8a5b';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KIMBARA — Mapa de Profissionais', 400, 50);

    const center = map ? map.getCenter() : { lat: -11.2027, lng: 17.8739 };
    ctx.fillStyle = '#4a6a5e';
    ctx.font = '16px Inter, sans-serif';
    ctx.fillText(`Centro: Lat ${center.lat.toFixed(4)}, Lng ${center.lng.toFixed(4)}`, 400, 100);
    ctx.fillText(`Zoom: ${map ? map.getZoom() : 6}`, 400, 130);

    if (lastKnownPosition) {
        ctx.fillStyle = '#1f8a5b';
        ctx.beginPath();
        ctx.arc(400, 350, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillText('📍', 400, 355);

        ctx.fillStyle = '#0f2419';
        ctx.font = '14px Inter, sans-serif';
        ctx.fillText(`Posição: ${lastKnownPosition.latitude.toFixed(5)}, ${lastKnownPosition.longitude.toFixed(5)}`, 400, 400);
        ctx.fillText(`${translations[currentLang].accuracy}: ${lastKnownPosition.accuracy.toFixed(0)}m`, 400, 430);
    }

    ctx.fillStyle = '#a0b8b0';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(`Capturado em: ${new Date().toLocaleString()}`, 400, 570);

    const link = document.createElement('a');
    link.download = `human-nexus-profissionais-map-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast(translations[currentLang].screenshotSaved, 'success');
}

/* ================================================================
   MAP SEARCH (Nominatim geocoding)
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
   MAP FILTERS
   ================================================================ */

document.querySelectorAll('.map-filter-chip').forEach(chip => {
    chip.addEventListener('click', function () {
        document.querySelectorAll('.map-filter-chip').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        showToast('Filtro: ' + this.innerText, 'info', 1500);
    });
});

/* ================================================================
   TOGGLE VIEW (mapa/lista) & GLOBO
   ================================================================ */

let isListView = false;
document.getElementById('toggleViewBtn').addEventListener('click', function () {
    isListView = !isListView;
    this.classList.toggle('active');
    if (isListView) {
        this.innerHTML = '<i class="bi bi-map"></i> Mapa';
        document.getElementById('map').style.display = 'none';
        showToast('Modo lista ativado', 'info', 1500);
    } else {
        this.innerHTML = '<i class="bi bi-list-ul"></i> Lista';
        document.getElementById('map').style.display = 'block';
        showToast('Modo mapa ativado', 'info', 1500);
    }
});

document.getElementById('globeBtn').addEventListener('click', function () {
    showToast('🌍 Globo terrestre — integração Google Earth disponível em produção', 'info', 3000);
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

    if (lastKnownPosition) {
        const { latitude, longitude } = lastKnownPosition;
        const fakeToken = btoa(`${latitude},${longitude},${Date.now()}`).slice(0, 16);
        const link = `${window.location.origin}/share?token=${fakeToken}&lat=${latitude.toFixed(5)}&lng=${longitude.toFixed(5)}`;
        linkInput.value = link;
        modal.classList.add('active');
        shareLinkActive = true;
        document.getElementById('revokeShareBtn').style.display = 'inline-flex';
        showToast(t.shareCreated, 'success');
    } else {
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
    }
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
            await navigator.share({ title: 'KIMBARA Professionals — Localização', text: 'Veja a minha localização:', url: link });
        } catch (err) {
            console.log('Share cancelled', err);
        }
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
    if (lastKnownPosition) {
        const { latitude, longitude } = lastKnownPosition;
        navigator.clipboard.writeText(`${latitude},${longitude}`);
        showToast(t.coordsCopied, 'success');
    } else {
        navigator.geolocation.getCurrentPosition(pos => {
            const { latitude, longitude } = pos.coords;
            navigator.clipboard.writeText(`${latitude},${longitude}`);
            showToast(t.coordsCopied, 'success');
        }, () => showToast(t.gpsError, 'error'));
    }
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

function init() {
    setTheme(isDark);
    applyLanguage();
    initMap();
    updateGpsStatus('', translations[currentLang].gpsInactive);
    updateTriangulationIndicator('inactive', translations[currentLang].triangulationInactive);
    loadSavedAvatar();

    setTimeout(() => {
        if (navigator.geolocation) {
            navigator.permissions.query({ name: 'geolocation' }).then(result => {
                if (result.state === 'granted') {
                    startRealTimeTracking();
                }
            }).catch(() => {});
        }
    }, 1500);
}

init();

