  // ============================================================
    //  TRADUÇÕES (7 idiomas)
    // ============================================================
    const translations = {
        pt: {
            registerTitle: "Criar nova conta",
            registerSubtitle: "Preencha os dados para começar",
            sectionPersonal: "Dados Pessoais",
            sectionSecurity: "Segurança",
            sectionLocation: "Localização",
            nameLabel: "Nome completo",
            emailLabel: "E-mail institucional",
            phoneLabel: "Telefone",
            passwordLabel: "Senha",
            confirmLabel: "Confirmar senha",
            provinceLabel: "Província",
            locationLabel: "Localização no mapa",
            btnText: "Criar conta",
            demoNote: "🔐 O email é gerado automaticamente no formato: usuario@kimbara.ao",
            strengthPlaceholder: "Força: —",
            weak: "Fraca", medium: "Média", strong: "Forte",
            nameRequired: "Nome é obrigatório",
            emailRequired: "E-mail é obrigatório",
            emailInvalid: "Formato de e-mail inválido",
            passwordRequired: "Senha é obrigatória",
            passwordWeak: "A senha deve ter força Mínima: Média (use letras maiúsculas, números ou símbolos)",
            confirmMismatch: "As senhas não coincidem",
            termsRequired: "Deve aceitar os termos e condições",
            successMsg: "✅ Conta criada com sucesso! Redirecionando para o login...",
            errorMsg: "❌ Erro no registo. Verifique os campos e tente novamente.",
            waitingName: "Aguardando nome...",
            generatingEmail: "Gerando email...",
            emailGenerated: "Email gerado automaticamente",
            hasAccount: "Já tens uma conta?",
            loginLink: "Iniciar sessão",
            termsLabel: "Li e aceito os <a href='#'>Termos e Condições</a> e a <a href='#'>Política de Privacidade</a>.",
            mapDescription: "Ligando vidas através da tecnologia — sistema integrado de gestão hospitalar para uma saúde mais eficiente e humanizada.",
            loadingMap: "A carregar mapa de Angola...",
            searchPlaceholder: "Pesquisar locais em Angola...",
            myLocation: "Minha localização",
            all: "Todos", hospitals: "Hospitais", clinics: "Clínicas", pharmacies: "Farmácias",
            shareSuccess: "Localização copiada para partilha!",
            shareError: "Partilha não suportada neste navegador.",
            locationSuccess: "Localização obtida com sucesso!",
            locationError: "Não foi possível obter a sua localização.",
            selectProvince: "Selecione a província",
            generatePasswordText: "Gerar senha automática",
            autoPasswordLegendText: "Opção para utilizadores com dificuldades na criação de senhas. A senha será gerada com base no seu nome, substituindo caracteres por símbolos (A→@, E→3, I→1/!, O→0/#, S→$).",
            passwordGenerated: "✅ Senha automática gerada com base no seu nome!",
            nameRequiredForPassword: "⚠️ Por favor, preencha primeiro o nome completo para gerar a senha automática.",
            autoPasswordWeak: "A senha gerada é fraca. A adicionar caracteres aleatórios para a tornar forte...",
            autoPasswordStrong: "✅ Senha forte gerada automaticamente!"
        },
        en: {
            registerTitle: "Create new account",
            registerSubtitle: "Fill in the details to get started",
            sectionPersonal: "Personal Data",
            sectionSecurity: "Security",
            sectionLocation: "Location",
            nameLabel: "Full name",
            emailLabel: "Institutional Email",
            phoneLabel: "Phone",
            passwordLabel: "Password",
            confirmLabel: "Confirm password",
            provinceLabel: "Province",
            locationLabel: "Map location",
            btnText: "Sign up",
            demoNote: "🔐 Email is automatically generated in the format: username@kimbara.ao",
            strengthPlaceholder: "Strength: —",
            weak: "Weak", medium: "Medium", strong: "Strong",
            nameRequired: "Name is required",
            emailRequired: "Email is required",
            emailInvalid: "Invalid email format",
            passwordRequired: "Password is required",
            passwordWeak: "Password strength must be at least Medium (use uppercase, numbers or symbols)",
            confirmMismatch: "Passwords do not match",
            termsRequired: "You must accept the terms and conditions",
            successMsg: "✅ Account created successfully! Redirecting to login...",
            errorMsg: "❌ Registration failed. Check the fields and try again.",
            waitingName: "Waiting for name...",
            generatingEmail: "Generating email...",
            emailGenerated: "Email automatically generated",
            hasAccount: "Already have an account?",
            loginLink: "Sign in",
            termsLabel: "I accept the <a href='#'>Terms and Conditions</a> and <a href='#'>Privacy Policy</a>.",
            mapDescription: "Connecting lives through technology — integrated hospital management system for more efficient and humane healthcare.",
            loadingMap: "Loading Angola map...",
            searchPlaceholder: "Search places in Angola...",
            myLocation: "My location",
            all: "All", hospitals: "Hospitals", clinics: "Clinics", pharmacies: "Pharmacies",
            shareSuccess: "Location copied for sharing!",
            shareError: "Sharing not supported in this browser.",
            locationSuccess: "Location obtained successfully!",
            locationError: "Could not get your location.",
            selectProvince: "Select province",
            generatePasswordText: "Generate automatic password",
            autoPasswordLegendText: "Option for users with difficulties creating passwords. The password will be generated based on your name, replacing characters with symbols (A→@, E→3, I→1/!, O→0/#, S→$).",
            passwordGenerated: "✅ Automatic password generated based on your name!",
            nameRequiredForPassword: "⚠️ Please fill in your full name first to generate an automatic password.",
            autoPasswordWeak: "Generated password is weak. Adding random characters to make it strong...",
            autoPasswordStrong: "✅ Strong password generated automatically!"
        },
        fr: {
            registerTitle: "Créer un nouveau compte",
            registerSubtitle: "Remplissez les données pour commencer",
            sectionPersonal: "Données Personnelles",
            sectionSecurity: "Sécurité",
            sectionLocation: "Localisation",
            nameLabel: "Nom complet",
            emailLabel: "E-mail institutionnel",
            phoneLabel: "Téléphone",
            passwordLabel: "Mot de passe",
            confirmLabel: "Confirmer le mot de passe",
            provinceLabel: "Province",
            locationLabel: "Localisation sur la carte",
            btnText: "S'inscrire",
            demoNote: "🔐 L'e-mail est généré automatiquement au format: utilisateur@kimbara.ao",
            strengthPlaceholder: "Force: —",
            weak: "Faible", medium: "Moyen", strong: "Fort",
            nameRequired: "Le nom est obligatoire",
            emailRequired: "L'e-mail est obligatoire",
            emailInvalid: "Format d'e-mail invalide",
            passwordRequired: "Le mot de passe est obligatoire",
            passwordWeak: "La force du mot de passe doit être au moins Moyenne",
            confirmMismatch: "Les mots de passe ne correspondent pas",
            termsRequired: "Vous devez accepter les termes et conditions",
            successMsg: "✅ Compte créé avec succès! Redirection vers la connexion...",
            errorMsg: "❌ Échec de l'inscription. Vérifiez les champs et réessayez.",
            waitingName: "En attente du nom...",
            generatingEmail: "Génération de l'e-mail...",
            emailGenerated: "E-mail généré automatiquement",
            hasAccount: "Vous avez déjà un compte?",
            loginLink: "Se connecter",
            termsLabel: "J'accepte les <a href='#'>Termes et Conditions</a> et la <a href='#'>Politique de Confidentialité</a>.",
            mapDescription: "Relier des vies grâce à la technologie — système intégré de gestion hospitalière.",
            loadingMap: "Chargement de la carte de l'Angola...",
            searchPlaceholder: "Rechercher des lieux en Angola...",
            myLocation: "Ma position",
            all: "Tous", hospitals: "Hôpitaux", clinics: "Cliniques", pharmacies: "Pharmacies",
            shareSuccess: "Localisation copiée pour le partage!",
            shareError: "Partage non pris en charge par ce navigateur.",
            locationSuccess: "Localisation obtenue avec succès!",
            locationError: "Impossible d'obtenir votre localisation.",
            selectProvince: "Sélectionner la province",
            generatePasswordText: "Générer un mot de passe automatique",
            autoPasswordLegendText: "Option pour les utilisateurs ayant des difficultés à créer des mots de passe. Le mot de passe sera généré à partir de votre nom, en remplaçant les caractères par des symboles (A→@, E→3, I→1/!, O→0/#, S→$).",
            passwordGenerated: "✅ Mot de passe automatique généré à partir de votre nom!",
            nameRequiredForPassword: "⚠️ Veuillez d'abord remplir votre nom complet pour générer un mot de passe automatique.",
            autoPasswordWeak: "Le mot de passe généré est faible. Ajout de caractères aléatoires pour le renforcer...",
            autoPasswordStrong: "✅ Mot de passe fort généré automatiquement!"
        },
        es: {
            registerTitle: "Crear nueva cuenta",
            registerSubtitle: "Complete los datos para empezar",
            sectionPersonal: "Datos Personales",
            sectionSecurity: "Seguridad",
            sectionLocation: "Ubicación",
            nameLabel: "Nombre completo",
            emailLabel: "Correo institucional",
            phoneLabel: "Teléfono",
            passwordLabel: "Contraseña",
            confirmLabel: "Confirmar contraseña",
            provinceLabel: "Provincia",
            locationLabel: "Ubicación en el mapa",
            btnText: "Registrarse",
            demoNote: "🔐 El correo se genera automáticamente en el formato: usuario@kimbara.ao",
            strengthPlaceholder: "Fortaleza: —",
            weak: "Débil", medium: "Media", strong: "Fuerte",
            nameRequired: "El nombre es obligatorio",
            emailRequired: "El correo es obligatorio",
            emailInvalid: "Formato de correo inválido",
            passwordRequired: "La contraseña es obligatoria",
            passwordWeak: "La fuerza debe ser al menos Media",
            confirmMismatch: "Las contraseñas no coinciden",
            termsRequired: "Debe aceptar los términos y condiciones",
            successMsg: "✅ ¡Cuenta creada con éxito! Redirigiendo al login...",
            errorMsg: "❌ Error en el registro. Verifique los campos e intente de nuevo.",
            waitingName: "Esperando nombre...",
            generatingEmail: "Generando correo...",
            emailGenerated: "Correo generado automáticamente",
            hasAccount: "¿Ya tienes una cuenta?",
            loginLink: "Iniciar sesión",
            termsLabel: "Acepto los <a href='#'>Términos y Condiciones</a> y la <a href='#'>Política de Privacidad</a>.",
            mapDescription: "Conectando vidas a través de la tecnología — sistema integrado de gestión hospitalaria.",
            loadingMap: "Cargando mapa de Angola...",
            searchPlaceholder: "Buscar lugares en Angola...",
            myLocation: "Mi ubicación",
            all: "Todos", hospitals: "Hospitales", clinics: "Clínicas", pharmacies: "Farmacias",
            shareSuccess: "¡Ubicación copiada para compartir!",
            shareError: "Compartir no soportado en este navegador.",
            locationSuccess: "¡Ubicación obtenida con éxito!",
            locationError: "No se pudo obtener su ubicación.",
            selectProvince: "Seleccionar provincia",
            generatePasswordText: "Generar contraseña automática",
            autoPasswordLegendText: "Opción para usuarios con dificultades para crear contraseñas. La contraseña se generará basada en su nombre, reemplazando caracteres por símbolos (A→@, E→3, I→1/!, O→0/#, S→$).",
            passwordGenerated: "✅ ¡Contraseña automática generada basada en su nombre!",
            nameRequiredForPassword: "⚠️ Por favor, complete primero su nombre completo para generar la contraseña automática.",
            autoPasswordWeak: "La contraseña generada es débil. Agregando caracteres aleatorios para hacerla fuerte...",
            autoPasswordStrong: "✅ ¡Contraseña fuerte generada automáticamente!"
        },
        kmb: {
            registerTitle: "Kubanga conta mwaka",
            registerSubtitle: "Wanza mazwi mba kubanga",
            sectionPersonal: "Mazwi a Muntu",
            sectionSecurity: "Kukinga",
            sectionLocation: "Kubhita",
            nameLabel: "Njina yoso",
            emailLabel: "Email ya instituição",
            phoneLabel: "Telefone",
            passwordLabel: "Senha",
            confirmLabel: "Kukwakana senha",
            provinceLabel: "Província",
            locationLabel: "Kubhita pa mapa",
            btnText: "Kubanga conta",
            demoNote: "🔐 Email inabangwa ni kubhita: usuario@kimbara.ao",
            strengthPlaceholder: "Força: —",
            weak: "Fraca", medium: "Média", strong: "Forte",
            nameRequired: "Njina inabhingiwa",
            emailRequired: "Email inabhingiwa",
            emailInvalid: "Email kaxhi kaxhile",
            passwordRequired: "Senha inabhingiwa",
            passwordWeak: "Senha inabhingiwa média",
            confirmMismatch: "Senha kaxhi kwakana",
            termsRequired: "Wanza kubhita termos",
            successMsg: "✅ Conta ibangwa! Kubhita login...",
            errorMsg: "❌ Erro no registo. Wanza mazwi.",
            waitingName: "Wanza njina...",
            generatingEmail: "Kubanga email...",
            emailGenerated: "Email ibangwa",
            hasAccount: "Wena conta?",
            loginLink: "Kubhita sessão",
            termsLabel: "Ngwenza <a href='#'>Termos</a> ni <a href='#'>Privacidade</a>.",
            mapDescription: "Kukwatisa mwenyu ni tecnologia — sistema ya hospital.",
            loadingMap: "Kubhita mapa ya Angola...",
            searchPlaceholder: "Kusaka pa Angola...",
            myLocation: "Kubhita kwami",
            all: "Yoso", hospitals: "Hospital", clinics: "Clínica", pharmacies: "Farmácia",
            shareSuccess: "Kubhita ikwatwa!",
            shareError: "Kubhita kaxhi.",
            locationSuccess: "Kubhita ibangwa!",
            locationError: "Kubhita kaxhi ibangwa.",
            selectProvince: "Sola província",
            generatePasswordText: "Kubanga senha automática",
            autoPasswordLegendText: "Opção para utilizadores com dificuldades na criação de senhas. A senha será gerada com base no seu nome, substituindo caracteres por símbolos (A→@, E→3, I→1/!, O→0/#, S→$).",
            passwordGenerated: "✅ Senha automática gerada com base no seu nome!",
            nameRequiredForPassword: "⚠️ Por favor, preencha primeiro o nome completo para gerar a senha automática.",
            autoPasswordWeak: "A senha gerada é fraca. A adicionar caracteres aleatórios para a tornar forte...",
            autoPasswordStrong: "✅ Senha forte gerada automaticamente!"
        },
        umb: {
            registerTitle: "Okuvangola conta yipiko",
            registerSubtitle: "Wanza ombili okuvangola",
            sectionPersonal: "Ombili Yomuntu",
            sectionSecurity: "Okukinga",
            sectionLocation: "Okuhita",
            nameLabel: "Onduko yosi",
            emailLabel: "Email yoinstitusi",
            phoneLabel: "Telefone",
            passwordLabel: "Senha",
            confirmLabel: "Okwakana senha",
            provinceLabel: "Província",
            locationLabel: "Okuhita komapa",
            btnText: "Okuvangola conta",
            demoNote: "🔐 Email ivangwa: usuario@kimbara.ao",
            strengthPlaceholder: "Força: —",
            weak: "Fraca", medium: "Média", strong: "Forte",
            nameRequired: "Onduko ivangwa",
            emailRequired: "Email ivangwa",
            emailInvalid: "Email kavangile",
            passwordRequired: "Senha ivangwa",
            passwordWeak: "Senha ivangwa média",
            confirmMismatch: "Senha kavakana",
            termsRequired: "Wanza okuhita termos",
            successMsg: "✅ Conta ivangwa! Okuhita login...",
            errorMsg: "❌ Erro no registo. Wanza ombili.",
            waitingName: "Wanza onduko...",
            generatingEmail: "Okuvangola email...",
            emailGenerated: "Email ivangwa",
            hasAccount: "Wena conta?",
            loginLink: "Okuhita sessão",
            termsLabel: "Ngwenza <a href='#'>Termos</a> ni <a href='#'>Privacidade</a>.",
            mapDescription: "Okukwatisa omwenyo ni tecnologia — sistema ya hospital.",
            loadingMap: "Okuhita mapa ya Angola...",
            searchPlaceholder: "Okusaka pa Angola...",
            myLocation: "Okuhita kwange",
            all: "Yosi", hospitals: "Hospital", clinics: "Clínica", pharmacies: "Farmácia",
            shareSuccess: "Okuhita ikwatwa!",
            shareError: "Okuhita kavangile.",
            locationSuccess: "Okuhita ivangwa!",
            locationError: "Okuhita kavangile.",
            selectProvince: "Sola província",
            generatePasswordText: "Okuvangola senha automática",
            autoPasswordLegendText: "Opção para utilizadores com dificuldades na criação de senhas. A senha será gerada com base no seu nome, substituindo caracteres por símbolos (A→@, E→3, I→1/!, O→0/#, S→$).",
            passwordGenerated: "✅ Senha automática gerada com base no seu nome!",
            nameRequiredForPassword: "⚠️ Por favor, preencha primeiro o nome completo para gerar a senha automática.",
            autoPasswordWeak: "A senha gerada é fraca. A adicionar caracteres aleatórios para a tornar forte...",
            autoPasswordStrong: "✅ Senha forte gerada automaticamente!"
        },
        tck: {
            registerTitle: "Kubanga conta yipiko",
            registerSubtitle: "Wanza mazwi mba kubanga",
            sectionPersonal: "Mazwi a Muntu",
            sectionSecurity: "Kukinga",
            sectionLocation: "Kuya",
            nameLabel: "Njina yoso",
            emailLabel: "Email ya instituição",
            phoneLabel: "Telefone",
            passwordLabel: "Senha",
            confirmLabel: "Kukwakana senha",
            provinceLabel: "Província",
            locationLabel: "Kuya pa mapa",
            btnText: "Kubanga conta",
            demoNote: "🔐 Email inabangwa: usuario@kimbara.ao",
            strengthPlaceholder: "Força: —",
            weak: "Fraca", medium: "Média", strong: "Forte",
            nameRequired: "Njina inabhingiwa",
            emailRequired: "Email inabhingiwa",
            emailInvalid: "Email kaxhi kaxhile",
            passwordRequired: "Senha inabhingiwa",
            passwordWeak: "Senha inabhingiwa média",
            confirmMismatch: "Senha kaxhi kwakana",
            termsRequired: "Wanza kubhita termos",
            successMsg: "✅ Conta ibangwa! Kubhita login...",
            errorMsg: "❌ Erro no registo. Wanza mazwi.",
            waitingName: "Wanza njina...",
            generatingEmail: "Kubanga email...",
            emailGenerated: "Email ibangwa",
            hasAccount: "Wena conta?",
            loginLink: "Kubhita sessão",
            termsLabel: "Ngwenza <a href='#'>Termos</a> ni <a href='#'>Privacidade</a>.",
            mapDescription: "Kukwatisa mwenyu ni tecnologia — sistema ya hospital.",
            loadingMap: "Kubhita mapa ya Angola...",
            searchPlaceholder: "Kusaka pa Angola...",
            myLocation: "Kuya kwami",
            all: "Yoso", hospitals: "Hospital", clinics: "Clínica", pharmacies: "Farmácia",
            shareSuccess: "Kuya ikwatwa!",
            shareError: "Kuya kaxhi.",
            locationSuccess: "Kuya ibangwa!",
            locationError: "Kuya kaxhi ibangwa.",
            selectProvince: "Sola província",
            generatePasswordText: "Kubanga senha automática",
            autoPasswordLegendText: "Opção para utilizadores com dificuldades na criação de senhas. A senha será gerada com base no seu nome, substituindo caracteres por símbolos (A→@, E→3, I→1/!, O→0/#, S→$).",
            passwordGenerated: "✅ Senha automática gerada com base no seu nome!",
            nameRequiredForPassword: "⚠️ Por favor, preencha primeiro o nome completo para gerar a senha automática.",
            autoPasswordWeak: "A senha gerada é fraca. A adicionar caracteres aleatórios para a tornar forte...",
            autoPasswordStrong: "✅ Senha forte gerada automaticamente!"
        }
    };

    // ============================================================
    //  PROVÍNCIAS DE ANGOLA
    // ============================================================
    const provinces = [
        "Bengo", "Benguela", "Bié", "Cabinda", "Cuando Cubango", "Cuanza Norte",
        "Cuanza Sul", "Cunene", "Huambo", "Huíla", "Luanda", "Lunda Norte",
        "Lunda Sul", "Malanje", "Moxico", "Namibe", "Uíge", "Zaire"
    ];

    // ============================================================
    //  ESTADO GLOBAL
    // ============================================================
    let currentLang = localStorage.getItem('humanNexusLang') || 'pt';
    let isDark = localStorage.getItem('humanNexusTheme') === 'dark';
    let map = null;
    let markers = [];
    let selectedMarker = null;
    let userMarker = null;
    let currentFilter = 'all';

    // ============================================================
    //  DOM REFS
    // ============================================================
    const themeBtn = document.getElementById('themeToggleBtn');
    const fullNameInput = document.getElementById('fullNameInput');
    const emailInput = document.getElementById('emailInput');
    const emailStatus = document.getElementById('emailStatus');
    const emailAutoFill = document.getElementById('emailAutoFill');
    const phoneInput = document.getElementById('phoneInput');
    const passwordInput = document.getElementById('passwordInput');
    const confirmPasswordInput = document.getElementById('confirmPasswordInput');
    const provinceSelect = document.getElementById('provinceSelect');
    const locationInput = document.getElementById('locationInput');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    const registerForm = document.getElementById('registerForm');
    const registerBtn = document.getElementById('registerBtn');
    const btnTextSpan = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');
    const toastEl = document.getElementById('notificationToast');
    const toastMessageSpan = document.getElementById('toastMessage');
    const closeToastBtn = document.getElementById('closeToast');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const confirmError = document.getElementById('confirmError');
    const termsCheck = document.getElementById('termsCheck');
    const termsError = document.getElementById('termsError');
    const togglePasswordBtn = document.getElementById('togglePasswordBtn');
    const toggleConfirmBtn = document.getElementById('toggleConfirmBtn');
    const mapSearchInput = document.getElementById('mapSearchInput');
    const mapLoading = document.getElementById('mapLoading');
    const loadingText = document.getElementById('loadingText');
    const mapDetailPanel = document.getElementById('mapDetailPanel');
    const detailTitle = document.getElementById('detailTitle');
    const detailAddress = document.getElementById('detailAddress');
    const closeDetailBtn = document.getElementById('closeDetailBtn');
    const myLocationBtn = document.getElementById('myLocationBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const shareBtn = document.getElementById('shareBtn');
    const generatePasswordBtn = document.getElementById('generatePasswordBtn');
    const generatePasswordText = document.getElementById('generatePasswordText');
    const autoPasswordLegendText = document.getElementById('autoPasswordLegendText');

    const i18nEls = {
        registerTitle: document.getElementById('registerTitle'),
        registerSubtitle: document.getElementById('registerSubtitle'),
        sectionPersonal: document.getElementById('sectionPersonal'),
        sectionSecurity: document.getElementById('sectionSecurity'),
        sectionLocation: document.getElementById('sectionLocation'),
        nameLabel: document.getElementById('nameLabel'),
        emailLabel: document.getElementById('emailLabel'),
        phoneLabel: document.getElementById('phoneLabel'),
        passwordLabel: document.getElementById('passwordLabel'),
        confirmLabel: document.getElementById('confirmLabel'),
        provinceLabel: document.getElementById('provinceLabel'),
        locationLabel: document.getElementById('locationLabel'),
        demoNote: document.getElementById('demoNote'),
        hasAccountText: document.getElementById('hasAccountText'),
        loginLink: document.getElementById('loginLink'),
        termsLabel: document.getElementById('termsLabel'),
        mapDescription: document.getElementById('mapDescription'),
        filterAll: document.getElementById('filterAll'),
        filterHospital: document.getElementById('filterHospital'),
        filterClinic: document.getElementById('filterClinic'),
        filterPharmacy: document.getElementById('filterPharmacy'),
        mapSearchInput: mapSearchInput,
        generatePasswordText: generatePasswordText,
        autoPasswordLegendText: autoPasswordLegendText
    };

    // ============================================================
    //  POPULAR PROVÍNCIAS
    // ============================================================
    function populateProvinces() {
        provinceSelect.innerHTML = `<option value="">${translations[currentLang].selectProvince}</option>`;
        provinces.forEach(p => {
            const opt = document.createElement('option');
            opt.value = p;
            opt.textContent = p;
            provinceSelect.appendChild(opt);
        });
    }

    // ============================================================
    //  FUNÇÃO GERAR EMAIL INSTITUCIONAL (domínio kimbara.ao)
    // ============================================================
    function generateInstitutionalEmail(name) {
        if (!name || name.trim().length < 3) return null;
        let cleanName = name.trim().toLowerCase().normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s.-]/g, '')
            .replace(/\s+/g, '.');
        cleanName = cleanName.replace(/\.+/g, '.').replace(/^\.|\.$/g, '');
        if (!cleanName || cleanName.length < 3) return null;
        return `${cleanName}@kimbara.ao`;
    }

    function updateEmailField(name) {
        const t = translations[currentLang];
        if (!name || name.trim().length < 3) {
            emailInput.value = '';
            emailInput.placeholder = 'username@kimbara.ao';
            emailStatus.textContent = t.waitingName || 'Aguardando nome...';
            emailAutoFill.style.opacity = '0.7';
            return;
        }
        const email = generateInstitutionalEmail(name);
        if (email) {
            emailInput.value = email;
            emailInput.placeholder = email;
            emailStatus.textContent = t.emailGenerated || 'Email gerado automaticamente';
            emailAutoFill.style.opacity = '1';
            validateEmail();
        } else {
            emailInput.value = '';
            emailInput.placeholder = 'username@kimbara.ao';
            emailStatus.textContent = t.generatingEmail || 'Gerando email...';
            emailAutoFill.style.opacity = '0.7';
        }
    }

    // ============================================================
    //  GERAR SENHA AUTOMÁTICA COM BASE NO NOME
    // ============================================================
    function generatePasswordFromName(name) {
        if (!name || name.trim().length < 2) return null;

        // Remove acentos e caracteres especiais, mantém apenas letras e espaços
        let cleanName = name.trim().normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-zA-Z\s]/g, '')
            .trim();

        if (!cleanName) return null;

        // Pega a primeira letra do nome e sobrenome, ou o nome completo se for curto
        const nameParts = cleanName.split(/\s+/).filter(p => p.length > 0);
        let baseName = '';
        if (nameParts.length >= 2) {
            // Usa primeiro nome + último sobrenome
            baseName = nameParts[0] + nameParts[nameParts.length - 1];
        } else {
            baseName = nameParts[0] || '';
        }

        if (baseName.length < 3) return null;

        // Aplica substituições: A/a→@, E/e→3, I/i→1/!, O/o→0/#
        // Usamos alternância para I→1 e !, O→0 e #, para variar
        let password = '';
        let iCount = 0;
        let oCount = 0;

        for (let i = 0; i < baseName.length; i++) {
            const ch = baseName[i];
            const lower = ch.toLowerCase();
            switch (lower) {
                case 'a':
                    password += '@';
                    break;
                case 'e':
                    password += '3';
                    break;
                case 'i':
                    iCount++;
                    password += (iCount % 2 === 1) ? '1' : '!';
                    break;
                case 'o':
                    oCount++;
                    password += (oCount % 2 === 1) ? '0' : '#';
                    break;
                case 's':
                    password += '$';
                    break;
                default:
                    password += ch;
                    break;
            }
        }

        // Garantir que tem pelo menos uma maiúscula (transformar primeira letra restante)
        let hasUpper = /[A-Z]/.test(password);
        if (!hasUpper) {
            // Transformar primeiro caractere alfabético em maiúscula
            for (let i = 0; i < password.length; i++) {
                if (/[a-z]/.test(password[i])) {
                    password = password.slice(0, i) + password[i].toUpperCase() + password.slice(i + 1);
                    hasUpper = true;
                    break;
                }
            }
            // Se ainda não tem maiúscula, adicionar uma no início
            if (!hasUpper) {
                password = 'N' + password;
            }
        }

        // Garantir comprimento mínimo de 8 caracteres
        while (password.length < 8) {
            password += String.fromCharCode(33 + Math.floor(Math.random() * 94)); // ASCII imprimível
        }

        // Garantir que tem pelo menos um número (já tem pelos menos um dos substituídos, mas pode não ter)
        if (!/[0-9]/.test(password)) {
            password += Math.floor(Math.random() * 10);
        }

        // Garantir que tem pelo menos um símbolo (já tem @,3,1,0,$ etc)
        // Se por acaso não tiver, adicionar
        if (!/[^A-Za-z0-9]/.test(password)) {
            password += '!';
        }

        return password;
    }

    function handleGeneratePassword() {
        const name = fullNameInput.value.trim();
        const t = translations[currentLang];

        if (!name || name.trim().length < 3) {
            showToast(t.nameRequiredForPassword, true);
            fullNameInput.focus();
            return;
        }

        let generatedPassword = generatePasswordFromName(name);

        if (!generatedPassword) {
            showToast(t.nameRequiredForPassword, true);
            return;
        }

        // Verificar força da senha gerada
        const strength = checkPasswordStrength(generatedPassword);

        // Se a senha gerada for fraca, adicionar caracteres aleatórios para a tornar forte
        if (strength.level === 'weak') {
            showToast(t.autoPasswordWeak);
            // Adicionar letras maiúsculas, números e símbolos aleatórios
            const extraChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*';
            while (checkPasswordStrength(generatedPassword).level === 'weak') {
                generatedPassword += extraChars[Math.floor(Math.random() * extraChars.length)];
            }
        }

        // Preencher os campos
        passwordInput.value = generatedPassword;
        confirmPasswordInput.value = generatedPassword;
        updateStrengthTextAndBar();
        validateConfirmPassword();
        validatePasswordStrength();

        showToast(t.passwordGenerated + ' ' + generatedPassword);
    }

    // ============================================================
    //  APLICAR IDIOMA
    // ============================================================
    function applyLanguage() {
        const t = translations[currentLang];
        if (i18nEls.registerTitle) i18nEls.registerTitle.innerText = t.registerTitle;
        if (i18nEls.registerSubtitle) i18nEls.registerSubtitle.innerText = t.registerSubtitle;
        if (i18nEls.sectionPersonal) i18nEls.sectionPersonal.innerText = t.sectionPersonal;
        if (i18nEls.sectionSecurity) i18nEls.sectionSecurity.innerText = t.sectionSecurity;
        if (i18nEls.sectionLocation) i18nEls.sectionLocation.innerText = t.sectionLocation;
        if (i18nEls.nameLabel) i18nEls.nameLabel.innerText = t.nameLabel;
        if (i18nEls.emailLabel) i18nEls.emailLabel.innerText = t.emailLabel;
        if (i18nEls.phoneLabel) i18nEls.phoneLabel.innerText = t.phoneLabel;
        if (i18nEls.passwordLabel) i18nEls.passwordLabel.innerText = t.passwordLabel;
        if (i18nEls.confirmLabel) i18nEls.confirmLabel.innerText = t.confirmLabel;
        if (i18nEls.provinceLabel) i18nEls.provinceLabel.innerText = t.provinceLabel;
        if (i18nEls.locationLabel) i18nEls.locationLabel.innerText = t.locationLabel;
        if (i18nEls.demoNote) i18nEls.demoNote.innerText = t.demoNote;
        if (btnTextSpan) btnTextSpan.innerText = t.btnText;
        if (i18nEls.hasAccountText) i18nEls.hasAccountText.innerText = t.hasAccount;
        if (i18nEls.loginLink) i18nEls.loginLink.innerText = t.loginLink;
        if (i18nEls.termsLabel) i18nEls.termsLabel.innerHTML = t.termsLabel;
        if (i18nEls.mapDescription) i18nEls.mapDescription.innerText = t.mapDescription;
        if (i18nEls.filterAll) i18nEls.filterAll.innerText = t.all;
        if (i18nEls.filterHospital) i18nEls.filterHospital.innerText = t.hospitals;
        if (i18nEls.filterClinic) i18nEls.filterClinic.innerText = t.clinics;
        if (i18nEls.filterPharmacy) i18nEls.filterPharmacy.innerText = t.pharmacies;
        if (i18nEls.mapSearchInput) i18nEls.mapSearchInput.placeholder = t.searchPlaceholder;
        if (myLocationBtn) myLocationBtn.title = t.myLocation;
        if (loadingText) loadingText.innerText = t.loadingMap;
        if (i18nEls.generatePasswordText) i18nEls.generatePasswordText.innerText = t.generatePasswordText;
        if (i18nEls.autoPasswordLegendText) i18nEls.autoPasswordLegendText.innerText = t.autoPasswordLegendText;

        populateProvinces();
        updateStrengthTextAndBar();
        updateEmailField(fullNameInput.value.trim());
        validateAllFields();
        updateMapMarkers();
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
        strengthText.innerText = pwd ? `Força: ${levelText}` : t.strengthPlaceholder;
        strengthBar.style.backgroundColor = color;
        return level;
    }

    // ============================================================
    //  VALIDAÇÕES
    // ============================================================
    function validateName() {
        const name = fullNameInput.value.trim();
        if (!name) {
            nameError.innerText = translations[currentLang].nameRequired;
            return false;
        }
        nameError.innerText = '';
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        if (!email) {
            emailError.innerText = translations[currentLang].emailRequired;
            return false;
        }
        const emailRegex = /^[^\s@]+@kimbara\.ao$/;
        if (!emailRegex.test(email)) {
            emailError.innerText = translations[currentLang].emailInvalid + ' (@kimbara.ao)';
            return false;
        }
        emailError.innerText = '';
        return true;
    }

    function validatePasswordStrength() {
        const pwd = passwordInput.value;
        if (!pwd) return false;
        const level = checkPasswordStrength(pwd).level;
        return level === 'medium' || level === 'strong';
    }

    function validateConfirmPassword() {
        const pwd = passwordInput.value;
        const confirm = confirmPasswordInput.value;
        if (!confirm) { confirmError.innerText = ""; return false; }
        if (pwd !== confirm) {
            confirmError.innerText = translations[currentLang].confirmMismatch;
            return false;
        }
        confirmError.innerText = '';
        return true;
    }

    function validateTerms() {
        if (!termsCheck.checked) {
            termsError.innerText = translations[currentLang].termsRequired;
            return false;
        }
        termsError.innerText = '';
        return true;
    }

    function validateAllFields() {
        const isNameOk = validateName();
        const isEmailOk = validateEmail();
        const isPasswordStrong = validatePasswordStrength();
        const isConfirmOk = validateConfirmPassword();
        const isTermsOk = validateTerms();
        return isNameOk && isEmailOk && isPasswordStrong && isConfirmOk && isTermsOk;
    }

    // ============================================================
    //  TOAST
    // ============================================================
    function showToast(message, isError = false) {
        toastMessageSpan.innerText = message;
        toastEl.classList.remove('d-none');
        toastEl.style.borderLeftColor = isError ? '#e53e3e' : 'var(--accent-green)';
        setTimeout(() => toastEl.classList.add('d-none'), 5000);
    }

    // ============================================================
    //  SIMULAÇÃO REGISTO
    // ============================================================
    async function simulateRegistration(email, name) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ success: true, message: translations[currentLang].successMsg });
            }, 1200);
        });
    }

    // ============================================================
    //  MAPA INTERATIVO
    // ============================================================
    const locationsData = [
        { name: "Hospital Josina Machel", type: "hospital", lat: -8.8383, lng: 13.2344, address: "Luanda" },
        { name: "Hospital Central de Luanda", type: "hospital", lat: -8.8150, lng: 13.2300, address: "Luanda" },
        { name: "Clínica Sagrada Esperança", type: "clinic", lat: -8.8200, lng: 13.2400, address: "Luanda" },
        { name: "Farmácia Popular", type: "pharmacy", lat: -8.8300, lng: 13.2500, address: "Luanda" },
        { name: "Hospital Provincial de Benguela", type: "hospital", lat: -12.5763, lng: 13.4055, address: "Benguela" },
        { name: "Clínica de Benguela", type: "clinic", lat: -12.5800, lng: 13.4100, address: "Benguela" },
        { name: "Hospital Central do Huambo", type: "hospital", lat: -12.7761, lng: 15.7392, address: "Huambo" },
        { name: "Farmácia Huambo", type: "pharmacy", lat: -12.7800, lng: 15.7400, address: "Huambo" },
        { name: "Hospital da Huíla", type: "hospital", lat: -14.9177, lng: 13.4925, address: "Lubango" },
        { name: "Clínica do Lubango", type: "clinic", lat: -14.9200, lng: 13.5000, address: "Lubango" },
        { name: "Hospital de Cabinda", type: "hospital", lat: -5.5500, lng: 12.2000, address: "Cabinda" },
        { name: "Hospital do Namibe", type: "hospital", lat: -15.1961, lng: 12.1522, address: "Namibe" },
    ];

    function getMarkerIcon(type) {
        const colors = {
            hospital: '#e53e3e',
            clinic: '#2b7a4b',
            pharmacy: '#ed8936'
        };
        const icons = {
            hospital: '🏥',
            clinic: '⚕️',
            pharmacy: '💊'
        };
        return L.divIcon({
            className: 'custom-marker',
            html: `<div style="background:${colors[type]};width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);font-size:14px;">${icons[type]}</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
    }

    function initMap() {
        if (map) return;
        map = L.map('map', {
            center: [-11.2027, 17.8739],
            zoom: 5,
            zoomControl: false
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap',
            maxZoom: 19
        }).addTo(map);

        // Adicionar marcadores
        locationsData.forEach(loc => {
            const marker = L.marker([loc.lat, loc.lng], { icon: getMarkerIcon(loc.type) })
                .addTo(map)
                .bindPopup(`<strong>${loc.name}</strong><br><small>${loc.address}</small>`);
            marker.locationData = loc;
            markers.push(marker);

            marker.on('click', () => {
                selectedMarker = marker;
                detailTitle.textContent = loc.name;
                detailAddress.textContent = loc.address;
                mapDetailPanel.classList.add('show');
                locationInput.value = `${loc.name}, ${loc.address}`;
                if (provinceSelect.value !== loc.address) {
                    provinceSelect.value = loc.address;
                }
            });
        });

        mapLoading.classList.add('hide');
    }

    function updateMapMarkers() {
        if (!map) return;
        markers.forEach(m => {
            const type = m.locationData.type;
            if (currentFilter === 'all' || type === currentFilter) {
                if (!map.hasLayer(m)) m.addTo(map);
            } else {
                if (map.hasLayer(m)) map.removeLayer(m);
            }
        });
    }

    function searchLocation(query) {
        if (!map || !query || query.trim().length < 2) return;
        const q = query.toLowerCase();
        const found = locationsData.find(loc =>
            loc.name.toLowerCase().includes(q) || loc.address.toLowerCase().includes(q)
        );
        if (found) {
            map.setView([found.lat, found.lng], 12);
            const marker = markers.find(m => m.locationData === found);
            if (marker) marker.openPopup();
            detailTitle.textContent = found.name;
            detailAddress.textContent = found.address;
            mapDetailPanel.classList.add('show');
        }
    }

    // ============================================================
    //  GEOLOCALIZAÇÃO
    // ============================================================
    function getUserLocation() {
        if (!navigator.geolocation) {
            showToast(translations[currentLang].locationError, true);
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                if (!map) return;
                map.setView([latitude, longitude], 13);
                if (userMarker) map.removeLayer(userMarker);
                userMarker = L.circleMarker([latitude, longitude], {
                    radius: 10, color: '#2b7a4b', fillColor: '#2b7a4b', fillOpacity: 0.4, weight: 3
                }).addTo(map);
                userMarker.bindPopup('<strong>Minha localização</strong>').openPopup();
                locationInput.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
                showToast(translations[currentLang].locationSuccess);
            },
            () => {
                showToast(translations[currentLang].locationError, true);
            }
        );
    }

    // ============================================================
    //  PARTILHA
    // ============================================================
    function shareLocation() {
        const text = locationInput.value || 'Angola, Luanda';
        if (navigator.share) {
            navigator.share({ title: 'KIMBARA', text: `Localização: ${text}`, url: window.location.href })
                .catch(() => {});
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(`${text} - ${window.location.href}`)
                .then(() => showToast(translations[currentLang].shareSuccess))
                .catch(() => showToast(translations[currentLang].shareError, true));
        } else {
            showToast(translations[currentLang].shareError, true);
        }
    }

    // ============================================================
    //  EVENTOS DO FORMULÁRIO
    // ============================================================
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const isNameOk = validateName();
        const isEmailOk = validateEmail();
        const isPasswordStrong = validatePasswordStrength();
        const isConfirmOk = validateConfirmPassword();
        const isTermsOk = validateTerms();

        if (!isNameOk || !isEmailOk || !isPasswordStrong || !isConfirmOk || !isTermsOk) {
            let errorMsg = translations[currentLang].errorMsg;
            if (!isPasswordStrong) errorMsg = translations[currentLang].passwordWeak;
            if (!isTermsOk) errorMsg = translations[currentLang].termsRequired;
            showToast(errorMsg, true);
            return;
        }

        btnTextSpan.classList.add('d-none');
        btnSpinner.classList.remove('d-none');
        registerBtn.disabled = true;

        const email = emailInput.value.trim();
        const name = fullNameInput.value.trim();
        const result = await simulateRegistration(email, name);

        btnTextSpan.classList.remove('d-none');
        btnSpinner.classList.add('d-none');
        registerBtn.disabled = false;

        showToast(result.message, !result.success);
        if (result.success) {
            setTimeout(() => { window.location.href = "login.html"; }, 2000);
        }
    });

    // ============================================================
    //  EVENTOS DE INPUT
    // ============================================================
    fullNameInput.addEventListener('input', function() {
        validateName();
        updateEmailField(this.value.trim());
        validateEmail();
    });

    passwordInput.addEventListener('input', () => {
        updateStrengthTextAndBar();
        validateConfirmPassword();
    });
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);
    termsCheck.addEventListener('change', validateTerms);

    // ============================================================
    //  GERAR SENHA AUTOMÁTICA (evento)
    // ============================================================
    generatePasswordBtn.addEventListener('click', handleGeneratePassword);

    // ============================================================
    //  TEMA
    // ============================================================
    function setTheme(enableDark) {
        if (enableDark) {
            document.body.classList.add('dark');
            localStorage.setItem('humanNexusTheme', 'dark');
            themeBtn.querySelector('i').className = 'bi bi-sun-fill';
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('humanNexusTheme', 'light');
            themeBtn.querySelector('i').className = 'bi bi-moon-stars';
        }
    }

    themeBtn.addEventListener('click', () => {
        isDark = !isDark;
        setTheme(isDark);
    });

    // ============================================================
    //  IDIOMA
    // ============================================================
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            currentLang = option.getAttribute('data-lang');
            localStorage.setItem('humanNexusLang', currentLang);
            applyLanguage();
            validateAllFields();
        });
    });

    // ============================================================
    //  MOSTRAR/OCULTAR SENHA
    // ============================================================
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePasswordBtn.querySelector('i').className = type === 'text' ? 'bi bi-eye' : 'bi bi-eye-slash';
    });

    toggleConfirmBtn.addEventListener('click', () => {
        const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordInput.setAttribute('type', type);
        toggleConfirmBtn.querySelector('i').className = type === 'text' ? 'bi bi-eye' : 'bi bi-eye-slash';
    });

    // ============================================================
    //  EVENTOS DO MAPA
    // ============================================================
    myLocationBtn.addEventListener('click', getUserLocation);
    zoomInBtn.addEventListener('click', () => { if (map) map.zoomIn(); });
    zoomOutBtn.addEventListener('click', () => { if (map) map.zoomOut(); });
    shareBtn.addEventListener('click', shareLocation);

    mapSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchLocation(mapSearchInput.value);
        }
    });

    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.getAttribute('data-filter');
            updateMapMarkers();
        });
    });

    closeDetailBtn.addEventListener('click', () => {
        mapDetailPanel.classList.remove('show');
    });

    // ============================================================
    //  FECHAR TOAST
    // ============================================================
    if (closeToastBtn) {
        closeToastBtn.addEventListener('click', () => toastEl.classList.add('d-none'));
    }

    // ============================================================
    //  INICIALIZAÇÃO
    // ============================================================
    setTheme(isDark);
    applyLanguage();
    initMap();
    populateProvinces();
    validateAllFields();

    if (fullNameInput.value.trim().length >= 3) {
        updateEmailField(fullNameInput.value.trim());
    }
