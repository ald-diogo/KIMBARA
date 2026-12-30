const $ = id => document.getElementById(id);
const WA = '244921151685', HOME = 'kimbara-home.html', DEF_AVATAR = '../../images/assets/validator/avatar-gamer.png';
const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t || 'Olá KIMBARA!')}`;

/* ===== Províncias e Municípios de Angola ===== */
const ANGOLA = {
  "Bengo": ["Ambriz", "Bula Atumba", "Dande", "Dembos", "Nambuangongo", "Pango Aluquém"],
  "Benguela": ["Baía Farta", "Balombo", "Benguela", "Bocoio", "Caimbambo", "Catumbela", "Chongorói", "Cubal", "Ganda", "Lobito"],
  "Bié": ["Andulo", "Camacupa", "Catabola", "Chinguar", "Chitembo", "Cuemba", "Cunhinga", "Kuito", "Nharea"],
  "Cabinda": ["Belize", "Buco-Zau", "Cabinda", "Cacongo"],
  "Cuando Cubango": ["Calai", "Cuangar", "Cuchi", "Cuito Cuanavale", "Dirico", "Mavinga", "Menongue", "Nancova", "Rivungo"],
  "Cuanza Norte": ["Ambaca", "Banga", "Bolongongo", "Cambambe", "Cazengo", "Golungo Alto", "Gonguembo", "Lucala", "Quiculungo", "Samba Caju"],
  "Cuanza Sul": ["Amboim", "Cassongue", "Cela", "Conda", "Ebo", "Libolo", "Mussende", "Porto Amboim", "Quibala", "Quilenda", "Seles", "Sumbe"],
  "Cunene": ["Cahama", "Cuanhama", "Curoca", "Cuvelai", "Namacunde", "Ombadja"],
  "Huambo": ["Bailundo", "Caála", "Catchiungo", "Ekunha", "Huambo", "Londuimbali", "Longonjo", "Mungo", "Tchicala-Tcholoanga", "Tchindjenje", "Ukuma"],
  "Huíla": ["Caconda", "Cacula", "Caluquembe", "Chiange", "Chibia", "Chicomba", "Chipindo", "Cuvango", "Humpata", "Jamba", "Lubango", "Matala", "Quilengues", "Quipungo"],
  "Luanda": ["Belas", "Cacuaco", "Cazenga", "Ícolo e Bengo", "Luanda", "Kilamba Kiaxi", "Quiçama", "Talatona", "Viana"],
  "Lunda Norte": ["Cambulo", "Capenda-Camulemba", "Caungula", "Chitato", "Cuango", "Cuílo", "Lóvua", "Lubalo", "Lucapa", "Xá-Muteba"],
  "Lunda Sul": ["Cacolo", "Dala", "Muconda", "Saurimo"],
  "Malanje": ["Cacuso", "Calandula", "Cambundi-Catembo", "Cangandala", "Caombo", "Cuaba Nzogo", "Cunda-Dia-Baze", "Luquembo", "Malanje", "Marimba", "Massango", "Mucari", "Quela", "Quirima"],
  "Moxico": ["Alto Zambeze", "Bundas", "Camanongue", "Léua", "Luau", "Luacano", "Luchazes", "Cameia", "Moxico"],
  "Namibe": ["Bibala", "Camucuio", "Moçâmedes", "Tômbwa", "Virei"],
  "Uíge": ["Alto Cauale", "Ambuila", "Bembe", "Buengas", "Bungo", "Damba", "Macocola", "Mucaba", "Negage", "Puri", "Quimbele", "Quitexe", "Sanza Pombo", "Songo", "Uíge", "Zombo"],
  "Zaire": ["Cuimba", "Mabanza Congo", "Nóqui", "Nezeto", "Soio", "Tomboco"]
};

const PROVINCES = Object.keys(ANGOLA).sort();

/* ===== Traduções ===== */
const I18N = {
pt:{title:"Definições",back:"Voltar ao início",nProfile:"Perfil & Conta",nLook:"Aparência",nLang:"Idioma & Acessibilidade",nNotif:"Notificações",nPriv:"Privacidade & Segurança",nPref:"Preferências",nHelp:"Ajuda & Sobre",kAcc:"Conta",kVis:"Visual",kLoc:"Localização",kAle:"Alertas",kSec:"Segurança",kPla:"Plataforma",kSup:"Suporte",
sugT:"Sugestão da NEXA",sugD:"Ative as notificações de emergência e o “Modo discreto” para maior segurança em situações sensíveis.",sugB:"Aplicar sugestão",
save:"Guardar alterações",cancel:"Cancelar",reset:"Repor predefinições",saved:"Definições guardadas com sucesso",dirty:"Tem alterações por guardar",
verified:"Verificado",fName:"Nome completo",fPhone:"Telefone",fEmail:"Email",fProvince:"Província",fMunicipality:"Município",changePass:"Alterar palavra-passe",changePhoto:"Alterar foto",
lookSub:"Personalize a experiência visual do KIMBARA.",dark:"Tema escuro",darkD:"Ideal para uso noturno e menor consumo de bateria",accent:"Cor de destaque",bgOn:"Mostrar imagem de fundo",bgOnD:"Fundo com a imagem do KIMBARA",bgOv:"Escurecimento do fundo",
ifLang:"Idioma da interface",big:"Tamanho de texto maior",bigD:"Melhora a legibilidade",hc:"Alto contraste",hcD:"Aumenta o contraste de cores",rm:"Reduzir animações",rmD:"Para maior conforto visual",
nEm:"Alertas de emergência",nEmD:"Sempre prioritários (não podem ser desativados completamente)",nCa:"Campanhas e iniciativas",nCaD:"Vacinação, distribuição de alimentos, etc.",nAc:"Atividade comunitária",nAcD:"Novos alertas e resoluções perto de si",nNx:"Mensagens da NEXA",nNxD:"Sugestões inteligentes e orientações",nWa:"WhatsApp",nWaD:"Receber alertas também no WhatsApp",nEmLock:"Os alertas de emergência não podem ser desativados.",
pLoc:"Partilhar localização",pLocD:"Necessário para o Mapa Vivo e serviços próximos",pDisc:"Modo discreto",pDiscD:"Oculta informações sensíveis e reduz notificações visíveis",p2:"Autenticação em dois fatores",p2D:"Proteção extra da conta",sess:"Ver sessões ativas",endAll:"Terminar todas as sessões",
mapV:"Vista padrão do mapa",mapA:"Mapa 2D (Leaflet / OSM)",mapB:"Globo 3D (Cesium)",mapC:"Google Maps",pNx:"Sugestões da NEXA",pNxD:"Receber cartões inteligentes personalizados",pFav:"Guardar localizações favoritas",pFavD:"Acesso rápido a sítios importantes",exp:"Exportar definições",
hHelp:"Centro de ajuda",hNexa:"Falar com a NEXA",hWa:"WhatsApp de suporte",hTerms:"Termos e Privacidade",ver:"Versão 2.4.1 · © 2026",tag:"KIMBARA · Proteção e alerta comunitário",
pwCur:"Palavra-passe atual",pwNew:"Nova palavra-passe",pwConf:"Confirmar nova palavra-passe",pwE1:"A nova palavra-passe deve ter 8+ caracteres e um número.",pwE2:"As palavras-passe não coincidem.",pwOk:"Palavra-passe atualizada.",
sessEnd:"Terminar",sessCur:"Esta sessão",endQ:"Terminar todas as sessões, exceto esta?",yes:"Confirmar",sessOk:"Sessão terminada.",
notifT:"Notificações",tfT:"Autenticação em dois fatores",tfD:"Introduza o código de 6 dígitos enviado para o seu telefone.",tfOk:"Ativar",tfBad:"Código inválido (6 dígitos).",
termsT:"Termos e Privacidade",termsD:"O KIMBARA trata os seus dados apenas para prestar apoio e alertas comunitários. A sua localização só é usada com a sua autorização e pode ser desativada a qualquer momento.",
resetQ:"Repor todas as definições para os valores predefinidos?",helpD:"Como posso alterar o idioma? Em Idioma & Acessibilidade. Como contacto o suporte? Pelo WhatsApp +244 921 151 685.",
locDenied:"Permissão de localização negada.",locOk:"Localização detectada via GPS.",locDetect:"A detectar localização…",exported:"Definições exportadas.",photoOk:"Foto atualizada (guarde para confirmar).",sugOk:"Sugestão aplicada.",selProvince:"Seleccione a província",selMunicipality:"Seleccione o município"},
en:{title:"Settings",back:"Back to home",nProfile:"Profile & Account",nLook:"Appearance",nLang:"Language & Accessibility",nNotif:"Notifications",nPriv:"Privacy & Security",nPref:"Preferences",nHelp:"Help & About",kAcc:"Account",kVis:"Visual",kLoc:"Locale",kAle:"Alerts",kSec:"Security",kPla:"Platform",kSup:"Support",
sugT:"NEXA suggestion",sugD:"Turn on emergency notifications and “Discreet mode” for extra safety.",sugB:"Apply suggestion",
save:"Save changes",cancel:"Cancel",reset:"Reset to defaults",saved:"Settings saved successfully",dirty:"You have unsaved changes",
verified:"Verified",fName:"Full name",fPhone:"Phone",fEmail:"Email",fProvince:"Province",fMunicipality:"Municipality",changePass:"Change password",changePhoto:"Change photo",
lookSub:"Customise the KIMBARA visual experience.",dark:"Dark theme",darkD:"Ideal for night use",accent:"Accent colour",bgOn:"Show background image",bgOnD:"Background with the KIMBARA image",bgOv:"Background darkening",
ifLang:"Interface language",big:"Larger text",bigD:"Improves readability",hc:"High contrast",hcD:"Increases colour contrast",rm:"Reduce animations",rmD:"For greater visual comfort",
nEm:"Emergency alerts",nEmD:"Always a priority",nCa:"Campaigns and initiatives",nCaD:"Vaccination, food distribution, etc.",nAc:"Community activity",nAcD:"New alerts near you",nNx:"NEXA messages",nNxD:"Smart suggestions",nWa:"WhatsApp",nWaD:"Also receive alerts on WhatsApp",nEmLock:"Emergency alerts cannot be disabled.",
pLoc:"Share location",pLocD:"Required for the Live Map",pDisc:"Discreet mode",pDiscD:"Hides sensitive information",p2:"Two-factor authentication",p2D:"Extra account protection",sess:"View active sessions",endAll:"End all sessions",
mapV:"Default map view",mapA:"2D map (Leaflet / OSM)",mapB:"3D globe (Cesium)",mapC:"Google Maps",pNx:"NEXA suggestions",pNxD:"Personalised smart cards",pFav:"Save favourite locations",pFavD:"Quick access to important places",exp:"Export settings",
hHelp:"Help centre",hNexa:"Talk to NEXA",hWa:"Support on WhatsApp",hTerms:"Terms and Privacy",ver:"Version 2.4.1 · © 2026",tag:"KIMBARA · Community protection and alerts",
pwCur:"Current password",pwNew:"New password",pwConf:"Confirm new password",pwE1:"New password must have 8+ characters and a number.",pwE2:"Passwords do not match.",pwOk:"Password updated.",
sessEnd:"End",sessCur:"This session",endQ:"End all sessions except this one?",yes:"Confirm",sessOk:"Session ended.",
notifT:"Notifications",tfT:"Two-factor authentication",tfD:"Enter the 6-digit code sent to your phone.",tfOk:"Enable",tfBad:"Invalid code (6 digits).",
termsT:"Terms and Privacy",termsD:"KIMBARA processes your data only to provide support and community alerts.",
resetQ:"Reset all settings to their defaults?",helpD:"How do I change the language? In Language & Accessibility. Support: WhatsApp +244 921 151 685.",
locDenied:"Location permission denied.",locOk:"Location detected via GPS.",locDetect:"Detecting location…",exported:"Settings exported.",photoOk:"Photo updated (save to confirm).",sugOk:"Suggestion applied.",selProvince:"Select province",selMunicipality:"Select municipality"},
fr:{title:"Paramètres",back:"Retour à l'accueil",nProfile:"Profil et compte",nLook:"Apparence",nLang:"Langue et accessibilité",nNotif:"Notifications",nPriv:"Confidentialité et sécurité",nPref:"Préférences",nHelp:"Aide et à propos",kAcc:"Compte",kVis:"Visuel",kLoc:"Localisation",kAle:"Alertes",kSec:"Sécurité",kPla:"Plateforme",kSup:"Assistance",
sugT:"Suggestion de NEXA",sugD:"Activez les notifications d'urgence et le « Mode discret ».",sugB:"Appliquer la suggestion",
save:"Enregistrer",cancel:"Annuler",reset:"Rétablir les valeurs par défaut",saved:"Paramètres enregistrés",dirty:"Modifications non enregistrées",
verified:"Vérifié",fName:"Nom complet",fPhone:"Téléphone",fEmail:"E-mail",fProvince:"Province",fMunicipality:"Municipalité",changePass:"Changer le mot de passe",changePhoto:"Changer la photo",
lookSub:"Personnalisez l'expérience visuelle de KIMBARA.",dark:"Thème sombre",darkD:"Idéal la nuit",accent:"Couleur d'accent",bgOn:"Afficher l'image de fond",bgOnD:"Fond avec l'image KIMBARA",bgOv:"Assombrissement du fond",
ifLang:"Langue de l'interface",big:"Texte plus grand",bigD:"Améliore la lisibilité",hc:"Contraste élevé",hcD:"Augmente le contraste",rm:"Réduire les animations",rmD:"Pour un meilleur confort",
nEm:"Alertes d'urgence",nEmD:"Toujours prioritaires",nCa:"Campagnes et initiatives",nCaD:"Vaccination, etc.",nAc:"Activité communautaire",nAcD:"Nouvelles alertes",nNx:"Messages de NEXA",nNxD:"Suggestions intelligentes",nWa:"WhatsApp",nWaD:"Recevoir aussi les alertes sur WhatsApp",nEmLock:"Les alertes d'urgence ne peuvent pas être désactivées.",
pLoc:"Partager la position",pLocD:"Nécessaire pour la carte vivante",pDisc:"Mode discret",pDiscD:"Masque les informations sensibles",p2:"Authentification à deux facteurs",p2D:"Protection supplémentaire",sess:"Voir les sessions actives",endAll:"Terminer toutes les sessions",
mapV:"Vue de carte par défaut",mapA:"Carte 2D (Leaflet / OSM)",mapB:"Globe 3D (Cesium)",mapC:"Google Maps",pNx:"Suggestions de NEXA",pNxD:"Cartes intelligentes",pFav:"Enregistrer les lieux favoris",pFavD:"Accès rapide",exp:"Exporter les paramètres",
hHelp:"Centre d'aide",hNexa:"Parler à NEXA",hWa:"Assistance WhatsApp",hTerms:"Conditions et confidentialité",ver:"Version 2.4.1 · © 2026",tag:"KIMBARA · Protection et alerte communautaire",
pwCur:"Mot de passe actuel",pwNew:"Nouveau mot de passe",pwConf:"Confirmer le mot de passe",pwE1:"8 caractères minimum avec un chiffre.",pwE2:"Les mots de passe ne correspondent pas.",pwOk:"Mot de passe mis à jour.",
sessEnd:"Terminer",sessCur:"Cette session",yes:"Confirmer",sessOk:"Session terminée.",notifT:"Notifications",tfT:"Authentification à deux facteurs",tfOk:"Activer",tfBad:"Code invalide (6 chiffres).",termsT:"Conditions et confidentialité",
locDenied:"Autorisation de localisation refusée.",locOk:"Localisation détectée via GPS.",locDetect:"Détection de la localisation…",exported:"Paramètres exportés.",photoOk:"Photo mise à jour.",sugOk:"Suggestion appliquée.",selProvince:"Sélectionnez la province",selMunicipality:"Sélectionnez la municipalité"},
es:{title:"Ajustes",back:"Volver al inicio",nProfile:"Perfil y cuenta",nLook:"Apariencia",nLang:"Idioma y accesibilidad",nNotif:"Notificaciones",nPriv:"Privacidad y seguridad",nPref:"Preferencias",nHelp:"Ayuda y acerca de",kAcc:"Cuenta",kVis:"Visual",kLoc:"Localización",kAle:"Alertas",kSec:"Seguridad",kPla:"Plataforma",kSup:"Soporte",
sugT:"Sugerencia de NEXA",sugD:"Active las notificaciones de emergencia y el «Modo discreto».",sugB:"Aplicar sugerencia",
save:"Guardar cambios",cancel:"Cancelar",reset:"Restablecer valores",saved:"Ajustes guardados",dirty:"Tiene cambios sin guardar",
verified:"Verificado",fName:"Nombre completo",fPhone:"Teléfono",fEmail:"Correo",fProvince:"Provincia",fMunicipality:"Municipio",changePass:"Cambiar contraseña",changePhoto:"Cambiar foto",
lookSub:"Personalice la experiencia visual de KIMBARA.",dark:"Tema oscuro",darkD:"Ideal para la noche",accent:"Color de acento",bgOn:"Mostrar imagen de fondo",bgOnD:"Fondo con la imagen de KIMBARA",bgOv:"Oscurecimiento del fondo",
ifLang:"Idioma de la interfaz",big:"Texto más grande",bigD:"Mejora la legibilidad",hc:"Alto contraste",hcD:"Aumenta el contraste",rm:"Reducir animaciones",rmD:"Para mayor comodidad",
nEm:"Alertas de emergencia",nEmD:"Siempre prioritarias",nCa:"Campañas e iniciativas",nCaD:"Vacunación, etc.",nAc:"Actividad comunitaria",nAcD:"Nuevas alertas",nNx:"Mensajes de NEXA",nNxD:"Sugerencias inteligentes",nWa:"WhatsApp",nWaD:"Recibir alertas también en WhatsApp",nEmLock:"Las alertas de emergencia no se pueden desactivar.",
pLoc:"Compartir ubicación",pLocD:"Necesario para el Mapa Vivo",pDisc:"Modo discreto",pDiscD:"Oculta información sensible",p2:"Autenticación en dos pasos",p2D:"Protección extra",sess:"Ver sesiones activas",endAll:"Cerrar todas las sesiones",
mapV:"Vista de mapa predeterminada",mapA:"Mapa 2D (Leaflet / OSM)",mapB:"Globo 3D (Cesium)",mapC:"Google Maps",pNx:"Sugerencias de NEXA",pNxD:"Tarjetas inteligentes",pFav:"Guardar ubicaciones favoritas",pFavD:"Acceso rápido",exp:"Exportar ajustes",
hHelp:"Centro de ayuda",hNexa:"Hablar con NEXA",hWa:"Soporte por WhatsApp",hTerms:"Términos y privacidad",ver:"Versión 2.4.1 · © 2026",tag:"KIMBARA · Protección y alerta comunitaria",
pwCur:"Contraseña actual",pwNew:"Nueva contraseña",pwConf:"Confirmar contraseña",pwE1:"Mínimo 8 caracteres y un número.",pwE2:"Las contraseñas no coinciden.",pwOk:"Contraseña actualizada.",
sessEnd:"Cerrar",sessCur:"Esta sesión",yes:"Confirmar",sessOk:"Sesión cerrada.",notifT:"Notificaciones",tfT:"Autenticación en dos pasos",tfOk:"Activar",tfBad:"Código no válido (6 dígitos).",termsT:"Términos y privacidad",
locDenied:"Permiso de ubicación denegado.",locOk:"Ubicación detectada vía GPS.",locDetect:"Detectando ubicación…",exported:"Ajustes exportados.",photoOk:"Foto actualizada.",sugOk:"Sugerencia aplicada.",selProvince:"Seleccione la provincia",selMunicipality:"Seleccione el municipio"}
};

const LANGS = [['pt','🇵🇹 Português'],['en','🇬🇧 English'],['fr','🇫🇷 Français'],['es','🇪🇸 Español'],['kmb','🇦🇴 Kimbundu'],['umb','🇦🇴 Umbundu'],['tch','🇦🇴 Tchokwe']];
const HTML_LANG = {pt:'pt',en:'en',fr:'fr',es:'es',kmb:'kmb',umb:'umb',tch:'cjk'};

/* ===== Estado ===== */
const ACCENTS = {red:['#CE1126','#FFCD00'],gold:['#FFCD00','#CE1126'],green:['#1b8a6b','#FFCD00'],purple:['#7209b7','#FFCD00']};
const DEFAULTS = {
  theme:'dark', lang:'pt', accent:'red', bgOn:true, bgOv:72,
  bigText:false, contrast:false, reduce:false,
  nEmerg:true, nCamp:true, nAct:true, nNexa:false, nWa:true,
  pLoc:true, pDisc:false, p2fa:false,
  mapView:'leaflet', prefNexa:true, prefFav:true,
  name:'João Miguel Santos',
  email:'joao.santos@kimbara.ao',
  phone:'+244 921 000 000',
  province:'Luanda',
  municipality:'Kilamba Kiaxi',
  avatar:''
};
const clone = o => JSON.parse(JSON.stringify(o));
let saved = (() => {
  let s = {};
  try { s = JSON.parse(localStorage.getItem('kimbaraSettings') || '{}'); } catch(e){}
  const th = localStorage.getItem('kimbaraTheme'), lg = localStorage.getItem('kimbaraLang');
  const m = {...DEFAULTS, ...s};
  if (!s.theme && th) m.theme = th;
  if (!s.lang && lg) m.lang = lg;
  // Compatibilidade com versão antiga que usava "region"
  if (s.region && !s.province) {
    const parts = (s.region || '').split(' · ');
    m.province = parts[0] || 'Luanda';
    m.municipality = parts[1] || 'Kilamba Kiaxi';
  }
  return m;
})();
let S = clone(saved), active = (location.hash || '#profile').slice(1);
const t = k => (I18N[S.lang] && I18N[S.lang][k]) || I18N.pt[k] || k;
const dirty = () => JSON.stringify(S) !== JSON.stringify(saved);
const PANELS = [
  ['profile','fa-user','nProfile','kAcc'],
  ['look','fa-palette','nLook','kVis'],
  ['lang','fa-language','nLang','kLoc'],
  ['notif','fa-bell','nNotif','kAle'],
  ['priv','fa-shield-halved','nPriv','kSec'],
  ['pref','fa-sliders','nPref','kPla'],
  ['help','fa-circle-question','nHelp','kSup']
];
if (!PANELS.some(p => p[0] === active)) active = 'profile';

/* ===== Utilitários UI ===== */
function toast(msg, type) {
  const d = document.createElement('div');
  d.className = 'toast-k ' + (type || '');
  d.innerHTML = `<span class="small fw-semibold">${msg}</span>`;
  $('toasts').appendChild(d);
  setTimeout(() => d.remove(), 4200);
}
function openModal(title, body) {
  $('kimModalTitle').innerHTML = title;
  $('kimModalBody').innerHTML = body;
  bootstrap.Modal.getOrCreateInstance($('kimModal')).show();
}
function closeModal() { bootstrap.Modal.getInstance($('kimModal'))?.hide(); }
window.closeModal = closeModal;
function mark() { $('saveBar').classList.toggle('show', dirty()); }

/* ===== Aplicar definições ===== */
function apply() {
  document.body.setAttribute('data-theme', S.theme);
  $('themeIcon').className = 'fa-solid ' + (S.theme === 'dark' ? 'fa-moon' : 'fa-sun');
  const [a, b] = ACCENTS[S.accent] || ACCENTS.red;
  document.documentElement.style.setProperty('--accent', a);
  document.documentElement.style.setProperty('--accent2', b);
  document.documentElement.style.setProperty('--bg-ov', S.bgOv / 100);
  document.body.classList.toggle('nobg', !S.bgOn);
  document.body.classList.toggle('hc', S.contrast);
  document.body.classList.toggle('rm', S.reduce);
  document.documentElement.classList.toggle('big', S.bigText);
  document.documentElement.lang = HTML_LANG[S.lang] || 'pt';
  document.querySelectorAll('.js-avatar').forEach(i => i.src = S.avatar || DEF_AVATAR);
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('tbTitle').textContent = '| ' + t('title');
  document.title = 'KIMBARA · ' + t('title');
  renderAll();
}

/* ===== Render ===== */
const sw = (k, l, d, extra) => `<div class="switch-row"><div><strong>${t(l)}</strong><p class="small text-secondary mb-0">${t(d)}</p></div><div class="switch ${S[k] ? 'on' : ''}" role="switch" tabindex="0" aria-checked="${!!S[k]}" aria-label="${t(l)}" data-k="${k}" ${extra || ''}></div></div>`;
const head = i => `<span class="section-kicker">${t(PANELS[i][3])}</span><h2 class="section-title">${t(PANELS[i][2])}</h2>`;
const field = (f, l, type) => `<div class="col-md-6"><label class="form-label small fw-semibold" for="f_${f}">${t(l)}</label><input id="f_${f}" type="${type || 'text'}" class="form-control" data-f="${f}" value="${S[f] || ''}"></div>`;

function buildProvinceOptions() {
  return PROVINCES.map(p => `<option value="${p}" ${S.province === p ? 'selected' : ''}>${p}</option>`).join('');
}
function buildMunicipalityOptions(province) {
  const list = ANGOLA[province] || [];
  return list.map(m => `<option value="${m}" ${S.municipality === m ? 'selected' : ''}>${m}</option>`).join('');
}

const PANEL_HTML = [
  // Profile
  () => `${head(0)}
  <div class="profile-header">
    <div class="avatar-wrap">
      <img class="avatar profile-big js-avatar" src="${S.avatar || DEF_AVATAR}" alt="Avatar">
      <button class="edit-avatar" id="editAvatar" title="${t('changePhoto')}" aria-label="${t('changePhoto')}"><i class="fa-solid fa-camera"></i></button>
    </div>
    <div>
      <h4 class="fw-bold mb-1" id="pName">${S.name}</h4>
      <p class="text-secondary mb-1">${S.email}</p>
      <span class="badge rounded-pill" style="background:var(--ao-gold);color:#111"><i class="fa-solid fa-circle-check me-1"></i>${t('verified')}</span>
    </div>
  </div>
  <div class="row g-3">
    ${field('name','fName')}
    ${field('phone','fPhone','tel')}
    ${field('email','fEmail','email')}
    <div class="col-md-6">
      <label class="form-label small fw-semibold" for="f_province">${t('fProvince')}</label>
      <select id="f_province" class="form-select" data-f="province">
        <option value="">${t('selProvince')}</option>
        ${buildProvinceOptions()}
      </select>
    </div>
    <div class="col-md-6">
      <label class="form-label small fw-semibold" for="f_municipality">${t('fMunicipality')}</label>
      <select id="f_municipality" class="form-select" data-f="municipality">
        <option value="">${t('selMunicipality')}</option>
        ${buildMunicipalityOptions(S.province)}
      </select>
    </div>
  </div>
  <div class="d-flex flex-wrap gap-2 mt-4">
    <button class="btn-success-custom" data-act="save">${t('save')}</button>
    <button class="btn-glass" data-act="pass"><i class="fa-solid fa-key me-2"></i>${t('changePass')}</button>
  </div>`,

  // Appearance
  () => `${head(1)}<p class="text-secondary mb-3">${t('lookSub')}</p>
  ${sw('dark','dark','darkD','data-theme-sw="1"').replace('class="switch ','class="switch ' + (S.theme === 'dark' ? 'on ' : '')).replace('data-k="dark"','data-k="dark"')}
  <div class="mt-4"><label class="form-label small fw-semibold">${t('accent')}</label>
  <div class="d-flex gap-3 mt-2">${Object.entries(ACCENTS).map(([n,[a,b]]) => `<button class="swatch ${S.accent === n ? 'active' : ''}" data-accent="${n}" aria-label="${n}" style="background:linear-gradient(135deg,${a} 55%,${b} 55%)"></button>`).join('')}</div></div>
  ${sw('bgOn','bgOn','bgOnD')}
  <div class="mt-3"><label class="form-label small fw-semibold d-flex justify-content-between"><span>${t('bgOv')}</span><span id="ovVal">${S.bgOv}%</span></label>
  <input type="range" id="bgOv" min="30" max="95" value="${S.bgOv}"></div>`,

  // Language
  () => `${head(2)}<p class="fw-semibold mb-2">${t('ifLang')}</p>
  <div class="d-flex flex-wrap">${LANGS.map(([c,n]) => `<button class="lang-pill ${S.lang === c ? 'active' : ''}" data-lang="${c}">${n}</button>`).join('')}</div>
  <hr class="my-4" style="border-color:var(--border-light)">
  ${sw('bigText','big','bigD')}${sw('contrast','hc','hcD')}${sw('reduce','rm','rmD')}`,

  // Notifications
  () => `${head(3)}${sw('nEmerg','nEm','nEmD')}${sw('nCamp','nCa','nCaD')}${sw('nAct','nAc','nAcD')}${sw('nNexa','nNx','nNxD')}${sw('nWa','nWa','nWaD')}`,

  // Privacy
  () => `${head(4)}${sw('pLoc','pLoc','pLocD')}
  <p class="gps-hint"><i class="fa-solid fa-location-crosshairs me-1"></i> GPS + OpenStreetMap (Nominatim)</p>
  ${sw('pDisc','pDisc','pDiscD')}${sw('p2fa','p2','p2D')}
  <div class="mt-4 d-flex flex-wrap gap-2">
    <button class="btn-glass" data-act="sessions"><i class="fa-solid fa-laptop me-2"></i>${t('sess')}</button>
    <button class="btn-danger-custom" data-act="endall"><i class="fa-solid fa-right-from-bracket me-2"></i>${t('endAll')}</button>
  </div>`,

  // Preferences
  () => `${head(5)}
  <div class="mb-3">
    <label class="form-label small fw-semibold" for="mapView">${t('mapV')}</label>
    <select class="form-select" id="mapView">
      ${[['leaflet','mapA'],['cesium','mapB'],['google','mapC']].map(([v,k]) => `<option value="${v}" ${S.mapView === v ? 'selected' : ''}>${t(k)}</option>`).join('')}
    </select>
  </div>
  ${sw('prefNexa','pNx','pNxD')}${sw('prefFav','pFav','pFavD')}
  <div class="mt-4 d-flex flex-wrap gap-2">
    <button class="btn-primary-custom" data-act="export"><i class="fa-solid fa-file-export me-2"></i>${t('exp')}</button>
    <button class="btn-warning-custom" data-act="reset"><i class="fa-solid fa-rotate-left me-2"></i>${t('reset')}</button>
  </div>`,

  // Help
  () => `${head(6)}
  <div class="d-grid gap-2">
    <a href="#" class="btn-glass text-start d-flex align-items-center gap-3" data-act="faq"><i class="fa-solid fa-book-open"></i>${t('hHelp')}</a>
    <a href="${HOME}" class="btn-glass text-start d-flex align-items-center gap-3"><i class="fa-solid fa-robot"></i>${t('hNexa')}</a>
    <a href="${waLink('Olá KIMBARA! Preciso de suporte.')}" target="_blank" rel="noopener" class="btn-glass text-start d-flex align-items-center gap-3" style="color:#25D366">
      <i class="fa-brands fa-whatsapp"></i>${t('hWa')} · +244 921 151 685
    </a>
    <a href="#" class="btn-glass text-start d-flex align-items-center gap-3" data-act="terms"><i class="fa-solid fa-file-lines"></i>${t('hTerms')}</a>
  </div>
  <hr class="my-4" style="border-color:var(--border-light)">
  <p class="small text-secondary mb-1">${t('tag')}</p>
  <p class="small text-secondary mb-0">${t('ver')}</p>`
];

function renderAll() {
  $('sidebar').innerHTML = PANELS.map(([id, ic, n]) =>
    `<button class="side-item ${id === active ? 'active' : ''}" role="tab" aria-selected="${id === active}" data-panel="${id}">
      <i class="fa-solid ${ic}"></i><span>${t(n)}</span>
    </button>`
  ).join('');
  $('panels').innerHTML = PANELS.map(([id], i) =>
    `<div class="content-panel ${id === active ? 'active' : ''}" id="panel-${id}">
      <div class="glass-panel">${PANEL_HTML[i]()}</div>
    </div>`
  ).join('');
}

/* ===== Eventos ===== */
$('sidebar').addEventListener('click', e => {
  const b = e.target.closest('[data-panel]');
  if (!b) return;
  active = b.dataset.panel;
  history.replaceState(null, '', '#' + active);
  document.querySelectorAll('.side-item').forEach(i => {
    const on = i.dataset.panel === active;
    i.classList.toggle('active', on);
    i.setAttribute('aria-selected', on);
  });
  document.querySelectorAll('.content-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + active));
  scrollTo({ top: 0, behavior: 'smooth' });
});

function toggleSwitch(el) {
  const k = el.dataset.k;
  if (k === 'dark') {
    S.theme = S.theme === 'dark' ? 'light' : 'dark';
    apply(); mark(); return;
  }
  if (k === 'nEmerg' && S.nEmerg) {
    toast(t('nEmLock'), 'err'); return;
  }
  if (k === 'pLoc' && !S.pLoc) {
    detectLocation();
    return;
  }
  if (k === 'p2fa' && !S.p2fa) {
    twoFA(); return;
  }
  S[k] = !S[k];
  apply(); mark();
}

/* ===== GPS + OpenStreetMap (Nominatim) ===== */
function detectLocation() {
  if (!navigator.geolocation) {
    toast(t('locDenied'), 'err');
    return;
  }
  toast(t('locDetect'), 'warn');
  navigator.geolocation.getCurrentPosition(async pos => {
    const { latitude, longitude } = pos.coords;
    try {
      // Reverse geocoding com Nominatim (OSM) – gratuito, sem API key
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`, {
        headers: { 'Accept-Language': 'pt' }
      });
      const data = await res.json();
      const addr = data.address || {};
      let province = addr.state || addr.region || '';
      let municipality = addr.city || addr.town || addr.municipality || addr.suburb || '';

      // Normalizar nomes de províncias
      const foundProv = PROVINCES.find(p => province.toLowerCase().includes(p.toLowerCase()) || p.toLowerCase().includes(province.toLowerCase()));
      if (foundProv) {
        S.province = foundProv;
        const munis = ANGOLA[foundProv] || [];
        const foundMuni = munis.find(m => municipality.toLowerCase().includes(m.toLowerCase()) || m.toLowerCase().includes(municipality.toLowerCase()));
        if (foundMuni) S.municipality = foundMuni;
        else if (munis.length) S.municipality = munis[0];
      }

      S.pLoc = true;
      apply();
      mark();
      toast(t('locOk') + ` (${S.province} · ${S.municipality})`, 'ok');
    } catch (err) {
      S.pLoc = true;
      apply();
      mark();
      toast(t('locOk'), 'ok');
    }
  }, () => {
    toast(t('locDenied'), 'err');
  }, { timeout: 12000, enableHighAccuracy: true });
}

$('panels').addEventListener('click', e => {
  const swEl = e.target.closest('.switch');
  if (swEl) { toggleSwitch(swEl); return; }
  const ac = e.target.closest('[data-accent]');
  if (ac) { S.accent = ac.dataset.accent; apply(); mark(); return; }
  const lg = e.target.closest('[data-lang]');
  if (lg) { S.lang = lg.dataset.lang; apply(); mark(); return; }
  if (e.target.closest('#editAvatar')) { $('avatarInput').click(); return; }
  const a = e.target.closest('[data-act]');
  if (!a) return;
  e.preventDefault();
  ACTS[a.dataset.act]?.();
});

$('panels').addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('switch')) {
    e.preventDefault();
    toggleSwitch(e.target);
  }
});

$('panels').addEventListener('input', e => {
  const f = e.target.dataset.f;
  if (f) {
    S[f] = e.target.value;
    if (f === 'name') $('pName').textContent = e.target.value || '—';
    mark();
  }
  if (e.target.id === 'bgOv') {
    S.bgOv = +e.target.value;
    $('ovVal').textContent = S.bgOv + '%';
    document.documentElement.style.setProperty('--bg-ov', S.bgOv / 100);
    mark();
  }
});

$('panels').addEventListener('change', e => {
  if (e.target.id === 'mapView') {
    S.mapView = e.target.value;
    mark();
  }
  // Filtro de municípios quando muda a província
  if (e.target.id === 'f_province') {
    S.province = e.target.value;
    S.municipality = '';
    const muniSelect = $('f_municipality');
    if (muniSelect) {
      muniSelect.innerHTML = `<option value="">${t('selMunicipality')}</option>` + buildMunicipalityOptions(S.province);
    }
    mark();
  }
  if (e.target.id === 'f_municipality') {
    S.municipality = e.target.value;
    mark();
  }
});

$('themeToggle').addEventListener('click', () => {
  S.theme = S.theme === 'dark' ? 'light' : 'dark';
  apply(); mark();
});

$('bellBtn').addEventListener('click', () => {
  $('bellDot').style.display = 'none';
  openModal('<i class="fa-solid fa-bell me-2"></i>' + t('notifT'), `
    <div class="k-list">
      <div class="row-i"><i class="fa-solid fa-triangle-exclamation" style="color:var(--ao-red)"></i>
        <div><strong>2 alertas comunitários</strong><br><small class="text-secondary">Luanda</small></div>
      </div>
      <div class="row-i"><i class="fa-solid fa-syringe" style="color:var(--ao-gold)"></i>
        <div><strong>Campanha de vacinação</strong><br><small class="text-secondary">Hoje, 09:00 · Kilamba</small></div>
      </div>
    </div>`);
});

$('sugClose').addEventListener('click', () => $('smartCard').remove());
$('sugApply').addEventListener('click', () => {
  S.nEmerg = true; S.pDisc = true;
  apply(); mark();
  toast(t('sugOk'), 'ok');
});
$('saveBtn').addEventListener('click', () => ACTS.save());
$('cancelBtn').addEventListener('click', () => { S = clone(saved); apply(); mark(); });
addEventListener('beforeunload', e => { if (dirty()) { e.preventDefault(); e.returnValue = ''; } });

/* Avatar */
$('avatarInput').addEventListener('change', e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const x = c.getContext('2d');
      const m = Math.min(im.width, im.height);
      x.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 256, 256);
      S.avatar = c.toDataURL('image/jpeg', .85);
      apply(); mark();
      toast(t('photoOk'), 'ok');
    };
    im.src = r.result;
  };
  r.readAsDataURL(f);
  e.target.value = '';
});

/* ===== Acções ===== */
const ACTS = {
  save() {
    saved = clone(S);
    try {
      localStorage.setItem('kimbaraSettings', JSON.stringify(saved));
      localStorage.setItem('kimbaraTheme', S.theme);
      localStorage.setItem('kimbaraLang', S.lang);
    } catch (e) {
      toast('Storage error', 'err');
      return;
    }
    mark();
    toast(t('saved'), 'ok');
  },
  pass() {
    openModal('<i class="fa-solid fa-key me-2"></i>' + t('changePass'), `
      <div class="mb-3"><label class="form-label small fw-semibold">${t('pwCur')}</label>
        <input type="password" id="pw0" class="form-control" autocomplete="current-password"></div>
      <div class="mb-3"><label class="form-label small fw-semibold">${t('pwNew')}</label>
        <input type="password" id="pw1" class="form-control" autocomplete="new-password">
        <div class="strength"><i id="pwBar"></i></div></div>
      <div class="mb-3"><label class="form-label small fw-semibold">${t('pwConf')}</label>
        <input type="password" id="pw2" class="form-control" autocomplete="new-password"></div>
      <button class="btn-success-custom w-100" id="pwSave">${t('save')}</button>`);
    $('pw1').addEventListener('input', e => {
      const v = e.target.value;
      let s = 0;
      if (v.length >= 8) s++;
      if (/\d/.test(v)) s++;
      if (/[A-Z]/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v)) s++;
      const b = $('pwBar');
      b.style.width = s * 25 + '%';
      b.style.background = ['#dc3545','#dc3545','#ffc107','#198754','#198754'][s];
    });
    $('pwSave').addEventListener('click', () => {
      const a = $('pw0').value, b = $('pw1').value, c = $('pw2').value;
      if (!a || b.length < 8 || !/\d/.test(b)) { toast(t('pwE1'), 'err'); return; }
      if (b !== c) { toast(t('pwE2'), 'err'); return; }
      closeModal();
      toast(t('pwOk'), 'ok');
    });
  },
  sessions() {
    const list = [
      ['Chrome · Windows','Luanda, AO','Agora',1],
      ['KIMBARA · Android','Luanda, AO','Há 2 h',0],
      ['Safari · iPhone','Benguela, AO','Ontem',0]
    ];
    openModal('<i class="fa-solid fa-laptop me-2"></i>' + t('sess'), `
      <div class="k-list">${list.map(([d,l,w,c]) => `
        <div class="row-i">
          <i class="fa-solid ${c ? 'fa-circle-check' : 'fa-mobile-screen'}" style="color:${c ? '#198754' : 'var(--ao-gold)'}"></i>
          <div class="flex-grow-1"><strong>${d}</strong><br><small class="text-secondary">${l} · ${w}</small></div>
          ${c ? `<span class="badge" style="background:var(--ao-gold);color:#111">${t('sessCur')}</span>` :
            `<button class="btn-danger-custom btn-sm js-end" style="padding:5px 14px">${t('sessEnd')}</button>`}
        </div>`).join('')}
      </div>`);
    $('kimModalBody').querySelectorAll('.js-end').forEach(b =>
      b.addEventListener('click', () => { b.closest('.row-i').remove(); toast(t('sessOk'), 'ok'); })
    );
  },
  endall() {
    openModal('<i class="fa-solid fa-right-from-bracket me-2"></i>' + t('endAll'), `
      <p>${t('endQ')}</p>
      <div class="d-flex gap-2">
        <button class="btn-danger-custom flex-fill" id="yesEnd">${t('yes')}</button>
        <button class="btn-glass flex-fill" data-bs-dismiss="modal">${t('cancel')}</button>
      </div>`);
    $('yesEnd').addEventListener('click', () => { closeModal(); toast(t('sessOk'), 'ok'); });
  },
  export() {
    const blob = new Blob([JSON.stringify({...S, avatar: S.avatar ? '(imagem)' : ''}, null, 2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'kimbara-definicoes.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(t('exported'), 'ok');
  },
  reset() {
    openModal('<i class="fa-solid fa-rotate-left me-2"></i>' + t('reset'), `
      <p>${t('resetQ')}</p>
      <div class="d-flex gap-2">
        <button class="btn-warning-custom flex-fill" id="yesReset">${t('yes')}</button>
        <button class="btn-glass flex-fill" data-bs-dismiss="modal">${t('cancel')}</button>
      </div>`);
    $('yesReset').addEventListener('click', () => {
      S = {...clone(DEFAULTS), theme: S.theme, lang: S.lang};
      closeModal(); apply(); mark();
    });
  },
  faq() {
    openModal('<i class="fa-solid fa-book-open me-2"></i>' + t('hHelp'), `
      <p>${t('helpD')}</p>
      <a class="btn-success-custom d-inline-block text-decoration-none" style="background:#25D366" target="_blank" rel="noopener"
         href="${waLink('Olá KIMBARA! Preciso de ajuda com as definições.')}">
        <i class="fa-brands fa-whatsapp me-2"></i>WhatsApp
      </a>`);
  },
  terms() {
    openModal('<i class="fa-solid fa-file-lines me-2"></i>' + t('termsT'), `<p>${t('termsD')}</p>`);
  }
};

function twoFA() {
  openModal('<i class="fa-solid fa-shield-halved me-2"></i>' + t('tfT'), `
    <p>${t('tfD')}</p>
    <input id="tfCode" class="form-control text-center mb-3" maxlength="6" inputmode="numeric" placeholder="••••••" style="letter-spacing:.5em;font-size:1.4rem">
    <button class="btn-success-custom w-100" id="tfOk">${t('tfOk')}</button>`);
  $('tfOk').addEventListener('click', () => {
    if (!/^\d{6}$/.test($('tfCode').value)) { toast(t('tfBad'), 'err'); return; }
    S.p2fa = true;
    closeModal(); apply(); mark();
  });
}

/* ===== Extras visuais ===== */
document.addEventListener('click', e => {
  const b = e.target.closest('.btn-success-custom,.btn-danger-custom,.btn-warning-custom,.btn-primary-custom,.btn-gold,.btn-glass');
  if (!b) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height);
  const s = document.createElement('span');
  s.className = 'ripple';
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d/2}px;top:${e.clientY - r.top - d/2}px`;
  b.appendChild(s);
  setTimeout(() => s.remove(), 600);
});
document.addEventListener('pointermove', e => {
  const el = e.target.closest && e.target.closest('.glass-panel');
  if (el) {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }
}, {passive: true});
addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  if (PANELS.some(p => p[0] === h)) { active = h; renderAll(); }
});

apply();
mark();
