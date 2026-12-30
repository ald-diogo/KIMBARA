// ===== util =====
const $ = id => document.getElementById(id);
const go = id => $(id)?.scrollIntoView({behavior:'smooth'});
const LUANDA = {lat:-8.8383, lng:13.2344};
let userCoords = null;
const icons = () => window.lucide && lucide.createIcons();
// ===== WhatsApp KIMBARA (+244 921 151 685) =====
const WHATSAPP_NUMBER='244921151685';
const waLink=txt=>`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(txt||'Olá KIMBARA!')}`;
function openWhatsApp(txt){window.open(waLink(txt),'_blank','noopener');}
window.openWhatsApp=openWhatsApp;
const SOCIAL_PAGE='kimb-whats.html'; // página da rede social (a criar)

// ===== traduções (PT/EN/FR/ES; restantes idiomas usam PT como base) =====
const translations = {
  pt:{heroTitle:"A força da união.<br> A inteligência da proteção.",heroSubtitle:"O KIMBARA conecta comunidades, instituições e serviços de resposta para apoiar a proteção e a assistência em situações de emergência.",heroComplement:"Comunique alertas, encontre apoio, descubra serviços e acompanhe iniciativas que reforçam a segurança da sua comunidade.",btnHelp:"Preciso de ajuda",btnReport:"Comunicar um problema",btnFindService:"Encontrar um serviço",btnProtection:"Ajuda e proteção",btnVolunteer:"Quero ajudar",btnMap:"Consultar o mapa",smartCardTitle:"Sugestão inteligente",smartCardText:"Com base na sua localização (Luanda), existem 3 campanhas de vacinação ativas e 2 alertas comunitários na sua área.",card_help_title:"Preciso de Ajuda",card_help_desc:"Encontre orientação, apoio e informações úteis.",card_report_title:"Comunicar um Problema",card_report_desc:"Ajude a melhorar a sua comunidade.",card_service_title:"Encontrar um Serviço",card_service_desc:"Localize serviços públicos, instituições e apoio social.",card_protection_title:"Ajuda e Proteção",card_protection_desc:"Em situações sensíveis, fale de forma segura e confidencial."},
  en:{heroTitle:"A more connected community.<br> A future with more solutions.",heroSubtitle:"KIMBARA brings people, services and institutions together to turn needs into concrete responses.",heroComplement:"Find support, report problems, discover services and follow initiatives that make a difference in your community.",btnHelp:"I need help",btnReport:"Report a problem",btnFindService:"Find a service",btnProtection:"Help and protection",btnVolunteer:"I want to help",btnMap:"Check the map",smartCardTitle:"Smart suggestion",smartCardText:"Based on your location (Luanda), there are 3 active vaccination campaigns and 2 community alerts in your area.",card_help_title:"I Need Help",card_help_desc:"Find guidance, support and useful information.",card_report_title:"Report a Problem",card_report_desc:"Help improve your community.",card_service_title:"Find a Service",card_service_desc:"Locate public services, institutions and social support.",card_protection_title:"Help and Protection",card_protection_desc:"In sensitive situations, speak safely and confidentially."},
  fr:{heroTitle:"Une communauté plus connectée.<br> Un avenir avec plus de solutions.",heroSubtitle:"KIMBARA rapproche les personnes, les services et les institutions pour transformer les besoins en réponses concrètes.",heroComplement:"Trouvez du soutien, signalez des problèmes, découvrez des services et suivez les initiatives qui font la différence dans votre communauté.",btnHelp:"J'ai besoin d'aide",btnReport:"Signaler un problème",btnFindService:"Trouver un service",btnProtection:"Aide et protection",btnVolunteer:"Je veux aider",btnMap:"Consulter la carte",smartCardTitle:"Suggestion intelligente",smartCardText:"D'après votre localisation (Luanda), il y a 3 campagnes de vaccination actives et 2 alertes communautaires dans votre région.",card_help_title:"J'ai besoin d'aide",card_help_desc:"Trouvez des conseils, du soutien et des informations utiles.",card_report_title:"Signaler un problème",card_report_desc:"Aidez à améliorer votre communauté.",card_service_title:"Trouver un service",card_service_desc:"Localisez les services publics, les institutions et le soutien social.",card_protection_title:"Aide et protection",card_protection_desc:"Dans les situations sensibles, parlez en toute sécurité et confidentialité."},
  es:{heroTitle:"Una comunidad más conectada.<br> Un futuro con más soluciones.",heroSubtitle:"KIMBARA acerca a personas, servicios e instituciones para transformar necesidades en respuestas concretas.",heroComplement:"Encuentre apoyo, comunique problemas, descubra servicios y siga iniciativas que marcan la diferencia en su comunidad.",btnHelp:"Necesito ayuda",btnReport:"Reportar un problema",btnFindService:"Encontrar un servicio",btnProtection:"Ayuda y protección",btnVolunteer:"Quiero ayudar",btnMap:"Consultar el mapa",smartCardTitle:"Sugerencia inteligente",smartCardText:"Según su ubicación (Luanda), hay 3 campañas de vacunación activas y 2 alertas comunitarias en su área.",card_help_title:"Necesito ayuda",card_help_desc:"Encuentre orientación, apoyo e información útil.",card_report_title:"Reportar un problema",card_report_desc:"Ayude a mejorar su comunidad.",card_service_title:"Encontrar un servicio",card_service_desc:"Localice servicios públicos, instituciones y apoyo social.",card_protection_title:"Ayuda y protección",card_protection_desc:"En situaciones sensibles, hable de forma segura y confidencial."}
};

// ---- idiomas angolanos (textos fornecidos pelo autor, sem alterações) ----
Object.assign(translations,{
  kmb:{heroTitle:"Mukanda wa kusangana.<br> Mwaka wa njila ya kusolola.",heroSubtitle:"KIMBARA isanga anthu, misulu ni mavulu kusolola mwaka wa kusukinina.",heroComplement:"Sanga kisuku, tumba mwaka, sanga misulu ni kusolola mwaka wa kusukinina mu mukanda wenu.",btnHelp:"Ngenda kisuku",btnReport:"Tumba mwaka",btnFindService:"Sanga misulu",btnProtection:"Kisuku ni kuzakala",btnVolunteer:"Ngenda kusukinina",btnMap:"Tala mapa",smartCardTitle:"Ngizulu ya kusolola",smartCardText:"Mu Luanda, kuli 3 misulu ya kusolola ni 2 mwaka ya kuzakala mu kibanza kyenu.",servicesTitle:"Misulu ya mukanda",mapTitle:"Mapa wa mukanda",activityTitle:"Mwaka wa kusolola",campaignsTitle:"Misulu ni mavulu",welcomeMsg:"Twabula kwa KIMBARA. Tala mukanda.",card_help_title:"Ngenda kisuku",card_help_desc:"Sanga ngizulu, kisuku ni mwaka wa kusolola.",card_report_title:"Tumba mwaka",card_report_desc:"Kusukinina mukanda wenu.",card_service_title:"Sanga misulu",card_service_desc:"Sanga misulu ya mukanda, mavulu ni kisuku.",card_protection_title:"Kisuku ni kuzakala",card_protection_desc:"Mu mwaka wa kuzakala, tumba mu kusolola ni kusukinina."},
  umb:{heroTitle:"Ombia yokusangana.<br> Ukuti wokusolola.",heroSubtitle:"KIMBARA yisanga ovo, ovilinga ni ovimbundo kusolola ombia yokusukinina.",heroComplement:"Sanga ekwavo, tumba ombia, sanga ovilinga ni kusolola ombia yokusukinina mu ombia yove.",btnHelp:"Ndinga ekwavo",btnReport:"Tumba ombia",btnFindService:"Sanga ovilinga",btnProtection:"Ekwavo ni okusakala",btnVolunteer:"Ndinga okusukinina",btnMap:"Tala omapa",smartCardTitle:"Ondaka yokusolola",smartCardText:"Mu Luanda, kuli 3 ovilinga yokusolola ni 2 ombia yokusakala mu ombia yove.",servicesTitle:"Ovilinga vyombia",mapTitle:"Omapa wombia",activityTitle:"Ombia yokusolola",campaignsTitle:"Ovilinga ni ovimbundo",welcomeMsg:"Twabula kwa KIMBARA. Tala ombia.",card_help_title:"Ndinga ekwavo",card_help_desc:"Sanga ondaka, ekwavo ni ombia yokusolola.",card_report_title:"Tumba ombia",card_report_desc:"Kusukinina ombia yove.",card_service_title:"Sanga ovilinga",card_service_desc:"Sanga ovilinga vyombia, ovimbundo ni ekwavo.",card_protection_title:"Ekwavo ni okusakala",card_protection_desc:"Mu ombia yokusakala, tumba mu ombia yokusukinina."},
  tch:{heroTitle:"Mukanda wa kusangana.<br> Mwaka wa kusolola.",heroSubtitle:"KIMBARA isanga anthu, misulu ni mavulu kusolola mwaka wa kusukinina.",heroComplement:"Sanga kisuku, tumba mwaka, sanga misulu ni kusolola mwaka wa kusukinina mu mukanda wenu.",btnHelp:"Ngenda kisuku",btnReport:"Tumba mwaka",btnFindService:"Sanga misulu",btnProtection:"Kisuku ni kuzakala",btnVolunteer:"Ngenda kusukinina",btnMap:"Tala mapa",smartCardTitle:"Ngizulu ya kusolola",smartCardText:"Mu Luanda, kuli 3 misulu ya kusolola ni 2 mwaka ya kuzakala mu kibanza kyenu.",servicesTitle:"Misulu ya mukanda",mapTitle:"Mapa wa mukanda",activityTitle:"Mwaka wa kusolola",campaignsTitle:"Misulu ni mavulu",welcomeMsg:"Twabula kwa KIMBARA. Tala mukanda.",card_help_title:"Ngenda kisuku",card_help_desc:"Sanga ngizulu, kisuku ni mwaka wa kusolola.",card_report_title:"Tumba mwaka",card_report_desc:"Kusukinina mukanda wenu.",card_service_title:"Sanga misulu",card_service_desc:"Sanga misulu ya mukanda, mavulu ni kisuku.",card_protection_title:"Kisuku ni kuzakala",card_protection_desc:"Mu mwaka wa kuzakala, tumba mu kusolola ni kusukinina."}
});
// ---- chaves adicionais (PT/EN/FR/ES). Nos 3 idiomas angolanos, chaves sem tradução usam PT ----
const extraI18n={
  pt:{servicesTitle:"Serviços comunitários",mapTitle:"Mapa Vivo da Comunidade",activityTitle:"Atividade recente",campaignsTitle:"Campanhas e iniciativas",welcomeMsg:"Bem-vindo ao KIMBARA. Explore a plataforma.",statProv:"Províncias cobertas",statServ:"Serviços registados",statAlerts:"Alertas resolvidos",stat24:"Atendimento 24h / 7 dias",howKicker:"Como funciona",howTitle:"Três passos para agir",step1t:"Comunique",step1d:"Reporte uma ocorrência ou alerta com informação clara, por texto ou por voz.",step2t:"Validação",step2d:"A equipa e as entidades competentes verificam a informação antes da divulgação.",step3t:"Ação comunitária",step3d:"A comunidade e os serviços de resposta são mobilizados na zona certa.",carKicker:"Em destaque",carTitle:"Iniciativas e serviços perto de si",car1t:"Campanha de vacinação",car1d:"Hoje às 09:00 no Centro de Saúde do Kilamba.",car2t:"Distribuição de alimentos",car2d:"Amanhã às 14:00 no bairro Cazenga.",car3t:"Hospital Josina Machel",car3d:"Urgências, maternidade e pediatria em Luanda.",car4t:"Alerta comunitário",car4d:"Uma informação pode ajudar a encontrar alguém.",carBtnMap:"Ver no Google Maps",carBtnAlert:"Comunicar alerta"},
  en:{servicesTitle:"Community services",mapTitle:"Community Live Map",activityTitle:"Recent activity",campaignsTitle:"Campaigns and initiatives",welcomeMsg:"Welcome to KIMBARA. Explore the platform.",statProv:"Provinces covered",statServ:"Registered services",statAlerts:"Alerts resolved",stat24:"Support 24h / 7 days",howKicker:"How it works",howTitle:"Three steps to act",step1t:"Report",step1d:"Report an incident or alert with clear information, by text or voice.",step2t:"Validation",step2d:"The team and competent bodies verify the information before it is shared.",step3t:"Community action",step3d:"The community and response services are mobilised in the right area.",carKicker:"Featured",carTitle:"Initiatives and services near you",car1t:"Vaccination campaign",car1d:"Today at 09:00 at the Kilamba Health Centre.",car2t:"Food distribution",car2d:"Tomorrow at 14:00 in the Cazenga neighbourhood.",car3t:"Josina Machel Hospital",car3d:"Emergency, maternity and paediatrics in Luanda.",car4t:"Community alert",car4d:"A piece of information can help find someone.",carBtnMap:"View on Google Maps",carBtnAlert:"Report an alert"},
  fr:{servicesTitle:"Services communautaires",mapTitle:"Carte vivante de la communauté",activityTitle:"Activité récente",campaignsTitle:"Campagnes et initiatives",welcomeMsg:"Bienvenue sur KIMBARA. Explorez la plateforme.",statProv:"Provinces couvertes",statServ:"Services enregistrés",statAlerts:"Alertes résolues",stat24:"Assistance 24h / 7 jours",howKicker:"Comment ça marche",howTitle:"Trois étapes pour agir",step1t:"Signalez",step1d:"Signalez un incident ou une alerte avec des informations claires, par texte ou par voix.",step2t:"Validation",step2d:"L'équipe et les entités compétentes vérifient l'information avant sa diffusion.",step3t:"Action communautaire",step3d:"La communauté et les services d'intervention sont mobilisés au bon endroit.",carKicker:"À la une",carTitle:"Initiatives et services près de chez vous",car1t:"Campagne de vaccination",car1d:"Aujourd'hui à 09h00 au centre de santé de Kilamba.",car2t:"Distribution de nourriture",car2d:"Demain à 14h00 dans le quartier de Cazenga.",car3t:"Hôpital Josina Machel",car3d:"Urgences, maternité et pédiatrie à Luanda.",car4t:"Alerte communautaire",car4d:"Une information peut aider à retrouver quelqu'un.",carBtnMap:"Voir sur Google Maps",carBtnAlert:"Signaler une alerte"},
  es:{servicesTitle:"Servicios comunitarios",mapTitle:"Mapa vivo de la comunidad",activityTitle:"Actividad reciente",campaignsTitle:"Campañas e iniciativas",welcomeMsg:"Bienvenido a KIMBARA. Explore la plataforma.",statProv:"Provincias cubiertas",statServ:"Servicios registrados",statAlerts:"Alertas resueltas",stat24:"Atención 24h / 7 días",howKicker:"Cómo funciona",howTitle:"Tres pasos para actuar",step1t:"Comunique",step1d:"Reporte un incidente o alerta con información clara, por texto o por voz.",step2t:"Validación",step2d:"El equipo y las entidades competentes verifican la información antes de difundirla.",step3t:"Acción comunitaria",step3d:"La comunidad y los servicios de respuesta se movilizan en la zona correcta.",carKicker:"Destacado",carTitle:"Iniciativas y servicios cerca de usted",car1t:"Campaña de vacunación",car1d:"Hoy a las 09:00 en el Centro de Salud de Kilamba.",car2t:"Distribución de alimentos",car2d:"Mañana a las 14:00 en el barrio Cazenga.",car3t:"Hospital Josina Machel",car3d:"Urgencias, maternidad y pediatría en Luanda.",car4t:"Alerta comunitaria",car4d:"Una información puede ayudar a encontrar a alguien.",carBtnMap:"Ver en Google Maps",carBtnAlert:"Comunicar alerta"}
};
for(const l in extraI18n) Object.assign(translations[l],extraI18n[l]);
const extra2={
  pt:{volKicker:"Voluntariado",volTitle:"Junte-se à rede KIMBARA",volDesc:"Partilhe o seu tempo e competências, ligue-se a outros voluntários na nossa rede social e fale connosco diretamente no WhatsApp.",volBtnSocial:"Rede social KIMBARA",volBtnWa:"Falar no WhatsApp"},
  en:{volKicker:"Volunteering",volTitle:"Join the KIMBARA network",volDesc:"Share your time and skills, connect with other volunteers on our social network and talk to us directly on WhatsApp.",volBtnSocial:"KIMBARA social network",volBtnWa:"Chat on WhatsApp"},
  fr:{volKicker:"Bénévolat",volTitle:"Rejoignez le réseau KIMBARA",volDesc:"Partagez votre temps et vos compétences, connectez-vous avec d'autres bénévoles sur notre réseau social et écrivez-nous directement sur WhatsApp.",volBtnSocial:"Réseau social KIMBARA",volBtnWa:"Écrire sur WhatsApp"},
  es:{volKicker:"Voluntariado",volTitle:"Únase a la red KIMBARA",volDesc:"Comparta su tiempo y sus habilidades, conéctese con otros voluntarios en nuestra red social y hable con nosotros directamente por WhatsApp.",volBtnSocial:"Red social KIMBARA",volBtnWa:"Hablar por WhatsApp"}
};
for(const l in extra2) Object.assign(translations[l],extra2[l]);
const extra3={
  pt:{rot1:"Alertar",rot2:"Proteger",rot3:"Apoiar",rot4:"Unir",emTitle:"Linhas de emergência",emPol:"Polícia",emFire:"Bombeiros",emMed:"Emergência médica",emSup:"Linha de apoio",emChild:"Linha da Criança"},
  en:{rot1:"Alert",rot2:"Protect",rot3:"Support",rot4:"Unite",emTitle:"Emergency lines",emPol:"Police",emFire:"Fire brigade",emMed:"Medical emergency",emSup:"Support line",emChild:"Child helpline"},
  fr:{rot1:"Alerter",rot2:"Protéger",rot3:"Soutenir",rot4:"Unir",emTitle:"Lignes d'urgence",emPol:"Police",emFire:"Pompiers",emMed:"Urgence médicale",emSup:"Ligne d'aide",emChild:"Ligne enfance"},
  es:{rot1:"Alertar",rot2:"Proteger",rot3:"Apoyar",rot4:"Unir",emTitle:"Líneas de emergencia",emPol:"Policía",emFire:"Bomberos",emMed:"Emergencia médica",emSup:"Línea de apoyo",emChild:"Línea de la infancia"}
};
for(const l in extra3) Object.assign(translations[l],extra3[l]);
const HTML_LANG={pt:'pt',en:'en',fr:'fr',es:'es',kmb:'kmb',umb:'umb',tch:'cjk'};
function applyLanguage(lang){
  const t = {...translations.pt, ...(translations[lang]||{})};
  document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n; if(t[k]) el.innerHTML=t[k];});
  $('smartCardTitle').textContent=t.smartCardTitle; $('smartCardText').textContent=t.smartCardText;
  document.documentElement.lang = HTML_LANG[lang]||'pt';
}
const langSelect=$('languageSelect');
function setLanguage(lang,notify){
  localStorage.setItem('kimbaraLang',lang); langSelect.value=lang; applyLanguage(lang);
  if(notify) showNotification('Idioma: '+langSelect.options[langSelect.selectedIndex].text,'info');
}
langSelect.addEventListener('change',e=>setLanguage(e.target.value,true));
setLanguage(localStorage.getItem('kimbaraLang')||'pt',false);

// ===== tema =====
function setTheme(dark){document.body.classList.toggle('dark',dark);localStorage.setItem('kimbaraTheme',dark?'dark':'light');}
const st=localStorage.getItem('kimbaraTheme');
setTheme(st?st==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
$('themeSwitch').addEventListener('click',()=>setTheme(!document.body.classList.contains('dark')));

// ===== notificações toast =====
function showNotification(message,type='info'){
  const ic={success:'check-circle',warning:'alert-triangle',error:'x-circle',info:'info'};
  const co={success:'var(--color-success)',warning:'var(--color-warning)',error:'var(--color-danger)',info:'var(--color-info)'};
  const toast=document.createElement('div'); toast.className='toast-notification';
  toast.innerHTML=`<div class="d-flex align-items-center gap-2"><i data-lucide="${ic[type]||'info'}" style="width:18px;color:${co[type]||co.info};"></i><strong>${type[0].toUpperCase()+type.slice(1)}</strong></div><span class="small">${message}</span>`;
  $('notificationArea').appendChild(toast); icons(); setTimeout(()=>toast.remove(),4500);
}

// ===== MODAL GENÉRICO (Bootstrap, igual ao modal publicitário) =====
function openModal(title,body){
  $('kimModalTitle').innerHTML=title; $('kimModalBody').innerHTML=body;
  bootstrap.Modal.getOrCreateInstance($('kimModal')).show(); icons();
}
function closeModal(){bootstrap.Modal.getInstance($('kimModal'))?.hide();}
window.openModal=openModal; window.closeModal=closeModal; window.showNotification=showNotification;
const linkRow=(href,color,ico,title,sub)=>`<a href="${href}"><span class="ico" style="background:${color}"><i class="fa-solid ${ico}"></i></span><span><strong>${title}</strong><br><small class="text-secondary">${sub}</small></span></a>`;
const waRow=(txt,title,sub)=>`<a href="${waLink(txt)}" target="_blank" rel="noopener"><span class="ico" style="background:#25D366"><i class="fa-brands fa-whatsapp"></i></span><span><strong>${title}</strong><br><small class="text-secondary">${sub}</small></span></a>`;
const socialRow=()=>`<a href="${SOCIAL_PAGE}"><span class="ico" style="background:linear-gradient(135deg,#7209b7,#e53935)"><i class="fa-solid fa-people-group"></i></span><span><strong>Rede social KIMBARA</strong><br><small class="text-secondary">Ligue-se a outros voluntários</small></span></a>`;
const swRow=(id,label,on)=>`<div class="k-row"><span>${label}</span><div class="switch ${on?'on':''}" id="${id}" role="switch" style="cursor:pointer" onclick="this.classList.toggle('on')"></div></div>`;
const field=(l,t,ph,id)=>`<div class="mb-3"><label class="form-label">${l}</label><input type="${t||'text'}" class="form-control" placeholder="${ph||''}" id="${id||''}"></div>`;

const MODALS={
  help:()=>['<i class="fa-solid fa-hand-holding-heart me-2"></i>Preciso de ajuda',`<p class="small text-secondary">Escolha o apoio de que precisa. Em perigo imediato, ligue já.</p><div class="k-list">${linkRow('tel:113','#c62828','fa-shield','Polícia Nacional · 113','Emergência 24h')}${linkRow('tel:115','#ed6c02','fa-fire-extinguisher','Bombeiros · 115','Incêndios e resgates')}${linkRow('tel:112','#2e7d32','fa-truck-medical','Emergência médica · 112','Ambulância e urgências')}${linkRow('tel:111','#1b4d3e','fa-headset','Linha de apoio · 111','Orientação e apoio')}${waRow('Olá KIMBARA! Preciso de ajuda.','WhatsApp KIMBARA · +244 921 151 685','Fale connosco por mensagem')}</div><button class="btn-primary-custom w-100 mt-2" onclick="closeModal();$('nexaChatWindow').classList.add('open')">Falar com a NEXA</button><p class="small text-secondary mt-3 mb-0">Números de demonstração; confirme os oficiais.</p>`],
  report:()=>['<i class="fa-solid fa-bullhorn me-2"></i>Comunicar um problema',`<div class="mb-3"><label class="form-label">Tipo de ocorrência</label><select class="form-select" id="reportType"><option>Saúde</option><option>Segurança</option><option>Infraestrutura</option><option>Desaparecimento</option><option>Outro</option></select></div><div class="mb-3"><label class="form-label">Descrição</label><textarea class="form-control" rows="3" id="reportDesc" placeholder="Descreva o que aconteceu"></textarea></div><button class="btn-glass btn-sm mb-3" onclick="locateUser(true)"><i class="fa-solid fa-crosshairs"></i> Anexar a minha localização</button><button class="btn-primary-custom btn-wa w-100 mb-2" onclick="sendReportWA()"><i class="fa-brands fa-whatsapp me-2"></i>Enviar por WhatsApp</button><button class="btn-primary-custom w-100" onclick="closeModal();showNotification('Ocorrência enviada para validação (demo)','success')">Enviar (demo)</button>`],
  protection:()=>['<i class="fa-solid fa-shield-halved me-2"></i>Ajuda e proteção',`<p class="small text-secondary">Fale de forma segura e confidencial.</p><div class="k-list">${linkRow('tel:150','#7209b7','fa-child','Linha da Criança · 150','Apoio a crianças e jovens')}${linkRow('tel:113','#c62828','fa-shield','Polícia · 113','Perigo imediato')}${linkRow('kimbara-emergency.html','#1b4d3e','fa-door-open','Pedir proteção','Abrir página de emergência')}</div>`],
  volunteer:()=>['<i class="fa-solid fa-hands-holding-circle me-2"></i>Quero ajudar',`<div class="k-list">${socialRow()}</div>${field('Nome','text','O seu nome','volName')}${field('Telefone','tel','+244 ...','volPhone')}<div class="mb-3"><label class="form-label">Área</label><select class="form-select" id="volArea"><option>Saúde</option><option>Educação</option><option>Assistência social</option><option>Logística</option></select></div><button class="btn-primary-custom btn-wa w-100" onclick="sendVolunteerWA()"><i class="fa-brands fa-whatsapp me-2"></i>Inscrever-me por WhatsApp</button>`],
  notifications:()=>['<i class="fa-solid fa-bell me-2"></i>Notificações',`<div class="k-list">${linkRow('#map-section','#c62828','fa-triangle-exclamation','2 alertas comunitários','Na sua área · Luanda')}${linkRow('#','#2e7d32','fa-syringe','Campanha de vacinação','Hoje, 09:00 · Kilamba')}${linkRow('#','#e9b35f','fa-bowl-food','Distribuição de alimentos','Amanhã, 14:00 · Cazenga')}</div>`],
  profile:()=>['<i class="fa-solid fa-user me-2"></i>Perfil',`<div class="text-center mb-3"><img src="../../images/assets/validator/avatar-gamer.png" class="profile-avatar" style="width:84px;height:84px" alt="Avatar"></div>${field('Nome','text','Utilizador KIMBARA')}${field('Email','email','nome@exemplo.ao')}${field('Província','text','Luanda')}<button class="btn-primary-custom w-100" onclick="closeModal();showNotification('Perfil guardado (demo)','success')">Guardar</button>`],
  settings:()=>['<i class="fa-solid fa-gear me-2"></i>Configurações',`<div class="k-row"><span>Idioma</span><select class="form-select w-auto" onchange="setLanguage(this.value,true)">${[...langSelect.options].map(o=>`<option value="${o.value}" ${o.value===langSelect.value?'selected':''}>${o.text}</option>`).join('')}</select></div><div class="k-row"><span>Tema escuro</span><div class="switch ${document.body.classList.contains('dark')?'on':''}" style="cursor:pointer" onclick="this.classList.toggle('on');setTheme(this.classList.contains('on'))"></div></div>${swRow('s1','Notificações de alertas',true)}${swRow('s2','Sons do chat',false)}`],
  privacy:()=>['<i class="fa-solid fa-shield me-2"></i>Privacidade',`${swRow('p1','Partilhar localização aproximada',false)}${swRow('p2','Mostrar perfil à comunidade',false)}${swRow('p3','Receber alertas por proximidade',true)}<p class="small text-secondary mt-3 mb-0">A partilha contínua de localização está desativada por defeito.</p>`],
  saved:()=>['<i class="fa-solid fa-bookmark me-2"></i>Localizações guardadas',`<div class="k-list">${['Hospital Josina Machel|-8.8147,13.2302','Escola Primária do Kilamba|-8.9936,13.2467','Centro de Saúde do Cazenga|-8.8478,13.2833'].map(s=>{const[n,c]=s.split('|');return `<a href="#" onclick="closeModal();openGMap('${n}, Luanda','${n}');return false"><span class="ico" style="background:#e9b35f"><i class="fa-solid fa-star"></i></span><span><strong>${n}</strong><br><small class="text-secondary">Abrir no Google Maps</small></span></a>`}).join('')}</div>`]
};
function openNamed(k){const [t,b]=MODALS[k](); openModal(t,b);}

// FAB alerta
$('missingAlertFab').addEventListener('click',()=>bootstrap.Modal.getOrCreateInstance($('missingAlertModal')).show());
$('notificationBtn').addEventListener('click',()=>{$('notifDot').style.display='none';openNamed('notifications');});

// perfil
const profileMenu=$('profileMenu');
$('profileBtn').addEventListener('click',e=>{e.stopPropagation();profileMenu.classList.toggle('show');});
document.addEventListener('click',()=>profileMenu.classList.remove('show'));
profileMenu.addEventListener('click',e=>{
  if(e.target.closest('.theme-switch')){e.stopPropagation();return;}
  const l=e.target.closest('[data-profile]'); if(!l) return; e.preventDefault();
  l.dataset.profile==='logout'?showNotification('Sessão terminada (demo)','info'):openNamed(l.dataset.profile);
});
document.querySelectorAll('[data-info]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openModal(a.dataset.info,a.dataset.info==='Contactos'?`<div class="k-list">${waRow('Olá KIMBARA!','WhatsApp · +244 921 151 685','Resposta por mensagem')}${socialRow()}</div>`:'<p>Conteúdo demonstrativo. Numa versão real, esta secção apresentaria a informação oficial do KIMBARA.</p>');}));

// envios por WhatsApp
function sendReportWA(){
  const t=$('reportType')?.value||'Outro',d=($('reportDesc')?.value||'').trim();
  const loc=userCoords?`\nLocalização: https://www.google.com/maps?q=${userCoords.lat},${userCoords.lng}`:'';
  openWhatsApp(`*KIMBARA · Ocorrência*\nTipo: ${t}\nDescrição: ${d||'—'}${loc}`);
  closeModal();showNotification('A abrir o WhatsApp...','success');
}
function sendVolunteerWA(){
  const n=($('volName')?.value||'').trim(),ph=($('volPhone')?.value||'').trim(),a=$('volArea')?.value||'';
  openWhatsApp(`*KIMBARA · Voluntariado*\nNome: ${n||'—'}\nTelefone: ${ph||'—'}\nÁrea: ${a}\nQuero ser voluntário.`);
  closeModal();showNotification('A abrir o WhatsApp...','success');
}
window.sendReportWA=sendReportWA;window.sendVolunteerWA=sendVolunteerWA;
// hero
document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>{
  const a=b.dataset.action;
  if(MODALS[a]) openNamed(a);
  else if(a==='findService'){go('services');showNotification('A explorar serviços comunitários','info');}
  else if(a==='map'){go('map-section');showNotification('A abrir mapa comunitário','info');}
}));
$('heroNexaCard')?.addEventListener('click',()=>$('nexaChatWindow').classList.add('open'));

// ===== MAPA LEAFLET =====
let map,markersLayer,userMarker,cesiumViewer=null,currentView='map';
function locateUser(forModal){
  if(!navigator.geolocation) return showNotification('Geolocalização não suportada','error');
  showNotification('A obter localização...','info');
  navigator.geolocation.getCurrentPosition(pos=>{
    const {latitude,longitude}=pos.coords; userCoords={lat:latitude,lng:longitude};
    if(map){map.setView([latitude,longitude],12);
      if(userMarker) markersLayer.removeLayer(userMarker);
      userMarker=L.marker([latitude,longitude],{icon:L.divIcon({className:'',html:'<div style="background:#1b4d3e;color:#fff;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.3)">👤</div>',iconSize:[36,36],iconAnchor:[18,18]})}).addTo(markersLayer).bindPopup('Você está aqui');}
    showNotification(forModal?'Localização anexada à ocorrência':'Localização obtida com sucesso','success');
    if($('gmapModal').classList.contains('show')) openGMap('', 'A minha localização');
  },err=>showNotification(err.code===1?'Permissão de localização negada. Use pesquisa manual.':'Localização indisponível. Use pesquisa manual.',err.code===1?'warning':'error'),{timeout:10000});
}
window.locateUser=locateUser;

function initMap(){
  if(typeof L==='undefined') return console.warn('Leaflet não carregado.');
  map=L.map('map-container').setView([-11.2027,17.8739],5.5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap'}).addTo(map);
  markersLayer=L.layerGroup().addTo(map);
  const demo=[{lat:-8.8383,lng:13.2344,title:'Centro de Saúde (demo)',cat:'saude'},{lat:-12.5763,lng:13.4055,title:'Escola Primária (demo)',cat:'educacao'},{lat:-9.5451,lng:16.3443,title:'Assistência Social (demo)',cat:'social'},{lat:-14.9177,lng:13.49,title:'Proteção (demo)',cat:'protecao'}];
  const em={saude:'🏥',educacao:'🏫',social:'🤝',protecao:'🛡️'};
  demo.forEach(m=>{
    const mk=L.marker([m.lat,m.lng],{icon:L.divIcon({className:'',html:`<div style="font-size:24px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.4))">${em[m.cat]}</div>`,iconSize:[30,30],iconAnchor:[15,30]})}).addTo(markersLayer);
    mk.cat=m.cat; mk.bindPopup(`<strong>${m.title}</strong><br>Categoria: ${m.cat}<br><span class="badge bg-warning text-dark">em validação</span><br><button class="btn btn-sm btn-success mt-2" onclick="openGMap(\'${m.lat},${m.lng}\',\'${m.title}\')">Google Maps</button>`);
    mk.on('click',()=>{$('locationDetailsPanel').style.display='block';$('detailTitle').textContent=m.title;$('detailCategory').textContent='Categoria: '+m.cat;$('detailDistance').textContent='Distância: ~'+(Math.random()*10+.5).toFixed(1)+' km';$('detailRouteBtn').onclick=()=>openGMap(`${m.lat},${m.lng}`,m.title);});
  });
  $('locateMeBtn').addEventListener('click',()=>locateUser());
  $('clearFiltersBtn').addEventListener('click',()=>{map.setView([-11.2027,17.8739],5.5);$('mapCategoryFilter').value='all';markersLayer.eachLayer(l=>l.setOpacity&&l.setOpacity(1));showNotification('Filtros limpos','info');});
  $('mapCategoryFilter').addEventListener('change',e=>{const c=e.target.value;markersLayer.eachLayer(l=>{if(l.cat) l.setOpacity(c==='all'||l.cat===c?1:.2);});});
  $('zoomInBtn').addEventListener('click',()=>map.zoomIn());
  $('zoomOutBtn').addEventListener('click',()=>map.zoomOut());
  $('layerToggleBtn').addEventListener('click',()=>{const on=map.hasLayer(markersLayer);on?map.removeLayer(markersLayer):map.addLayer(markersLayer);showNotification('Marcadores '+(on?'ocultos':'visíveis'),'info');});
  $('shareLocationBtn').addEventListener('click',()=>{
    const c=userCoords||LUANDA;
    const share=()=>{const link=`https://kimbara.demo/share?lat=${c.lat.toFixed(4)}&lng=${c.lng.toFixed(4)}&exp=24h`;
      openModal('<i class="fa-solid fa-share-nodes me-2"></i>Partilhar localização',`<p class="small mb-2">O link expira em 24 horas.</p><div class="share-link mb-3">${link}</div><div class="d-flex gap-2"><button class="btn-glass btn-sm flex-fill" onclick="navigator.clipboard?.writeText('${link}');showNotification('Link copiado','success')">Copiar link</button><a class="btn-glass btn-sm flex-fill text-center text-decoration-none" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(link)}">WhatsApp</a></div><p class="small text-secondary mt-3 mb-0">A partilha contínua está desativada por defeito.</p>`);};
    if(userCoords||!navigator.geolocation) share();
    else navigator.geolocation.getCurrentPosition(p=>{userCoords={lat:p.coords.latitude,lng:p.coords.longitude};share();},()=>{showNotification('Sem localização: a usar Luanda como referência','warning');share();});
  });
  $('savedLocationsBtn').addEventListener('click',()=>openNamed('saved'));
  $('mapSearchInput').addEventListener('keypress',e=>{if(e.key==='Enter'){openGMap(e.target.value,e.target.value);}});
}

function initCesium(){
  if(typeof Cesium==='undefined'||cesiumViewer) return;
  cesiumViewer=new Cesium.Viewer('cesiumContainer',{baseLayerPicker:false,geocoder:false,homeButton:false,sceneModePicker:false,navigationHelpButton:false,animation:false,timeline:false,fullscreenButton:false,baseLayer:new Cesium.ImageryLayer(new Cesium.OpenStreetMapImageryProvider({url:'https://a.tile.openstreetmap.org/'}))});
  [[-8.8383,13.2344,'Centro de Saúde (demo)'],[-12.5763,13.4055,'Escola Primária (demo)'],[-9.5451,16.3443,'Assistência Social (demo)'],[-14.9177,13.49,'Proteção (demo)']].forEach(([la,ln,t])=>cesiumViewer.entities.add({position:Cesium.Cartesian3.fromDegrees(ln,la,100),point:{pixelSize:12,color:Cesium.Color.GOLD,outlineColor:Cesium.Color.WHITE,outlineWidth:2},label:{text:t,font:'12px sans-serif',fillColor:Cesium.Color.WHITE,outlineColor:Cesium.Color.BLACK,outlineWidth:2,style:Cesium.LabelStyle.FILL_AND_OUTLINE,verticalOrigin:Cesium.VerticalOrigin.BOTTOM,pixelOffset:new Cesium.Cartesian2(0,-20)}}));
  cesiumViewer.camera.flyTo({destination:Cesium.Cartesian3.fromDegrees(17.8739,-11.2027,3000000)});
}
// alternar vistas: mapa 2D / globo 3D / Google
function showView(v){
  $('map-container').classList.toggle('hidden',v!=='map');
  $('globe-container').classList.toggle('active',v==='globe');
  $('googleMaps-container').classList.toggle('active',v==='google');
  $('mapViewLabel').textContent=v==='map'?'Globo 3D':v==='globe'?'Google Maps':'Mapa 2D';
  currentView=v;
  if(v==='map') map?.invalidateSize();
  if(v==='globe'){cesiumViewer?cesiumViewer.resize():initCesium();}
  if(v==='google'){const c=userCoords||LUANDA;$('googleMapIframe').src=`https://maps.google.com/maps?q=${c.lat},${c.lng}&z=13&output=embed&hl=pt`;}
}
$('toggleMapView').addEventListener('click',()=>showView(currentView==='map'?'globe':currentView==='globe'?'google':'map'));
$('toggleGoogleMaps').addEventListener('click',()=>showView(currentView==='google'?'map':'google'));
$('openGmapModalBtn').addEventListener('click',()=>openGMap('','Google Maps'));
initMap();

// ===== GOOGLE MAPS MODAL (sincronizado com chat e mapa principal) =====
const GOOGLE_MAPS_API_KEY=''; // opcional: com chave usa a Maps Embed API; sem chave usa o embed gratuito
const gm={term:'',label:'Google Maps'};
function gmapUrls(){
  const c=userCoords||LUANDA, raw=gm.term, isCoord=/^-?\d+(\.\d+)?,\s*-?\d+/.test(raw);
  const q=!raw?`${c.lat},${c.lng}`:isCoord?raw:(userCoords?`${raw} near ${c.lat},${c.lng}`:`${raw} Luanda Angola`);
  const z=raw&&!isCoord?13:15;
  return {embed:GOOGLE_MAPS_API_KEY?`https://www.google.com/maps/embed/v1/search?key=${GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(q)}&zoom=${z}&language=pt`:`https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&output=embed&hl=pt`,
          ext:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,
          route:`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(raw&&!isCoord?raw+' Luanda':`${c.lat},${c.lng}`)}${userCoords?`&origin=${c.lat},${c.lng}`:''}`};
}
function openGMap(term='',label='Google Maps'){
  gm.term=(term||'').trim(); gm.label=label||'Google Maps';
  const u=gmapUrls();
  $('gmapFrame').src=u.embed; $('gmapExternal').href=u.ext; $('gmapWA').href=waLink('Localização (KIMBARA): '+u.ext); $('gmapRoute').href=u.route+'&travelmode='+$('gmapMode').value;
  $('gmapTitleText').textContent=gm.label; $('gmapSearch').value=gm.term&&!/^-?\d/.test(gm.term)?gm.term:'';
  document.querySelectorAll('#gmapChips .chip').forEach(ch=>ch.classList.toggle('active',ch.dataset.q===gm.term&&gm.term!==''));
  bootstrap.Modal.getOrCreateInstance($('gmapModal')).show();
}
window.openGMap=openGMap;
$('gmapMode').addEventListener('change',()=>{$('gmapRoute').href=gmapUrls().route+'&travelmode='+$('gmapMode').value;});
$('gmapSearchBtn').addEventListener('click',()=>openGMap($('gmapSearch').value,$('gmapSearch').value||'Google Maps'));
$('gmapSearch').addEventListener('keypress',e=>{if(e.key==='Enter')$('gmapSearchBtn').click();});
$('gmapChips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)openGMap(c.dataset.q,c.textContent.trim());});
$('gmapLocate').addEventListener('click',()=>{
  if(userCoords) return openGMap('','A minha localização');
  locateUser(); // ao obter, o modal recarrega-se sozinho
});
$('gmapToChat').addEventListener('click',()=>{
  bootstrap.Modal.getInstance($('gmapModal'))?.hide();
  $('nexaChatWindow').classList.add('open');
  const u=gmapUrls(); addGoogleChatMap(u.embed,gm.label);
});
// o modal do Google fica por cima do chat: ao fechar, o chat continua intacto

// ===== CHAT =====
const chatWindow=$('nexaChatWindow'),chatMessages=$('chatMessages'),chatInput=$('chatInput');
$('nexaFab').addEventListener('click',()=>chatWindow.classList.toggle('open'));
$('closeChatBtn').addEventListener('click',()=>chatWindow.classList.remove('open'));
$('clearChatBtn').addEventListener('click',()=>{chatMessages.innerHTML='<div class="message bot">Conversa limpa. Como posso ajudar?</div>';showNotification('Histórico limpo','info');});
function addMessage(t,s){const m=document.createElement('div');m.className='message '+s;m.textContent=t.replace(/\*\*/g,'');chatMessages.appendChild(m);chatMessages.scrollTop=chatMessages.scrollHeight;return m;}
function botSay(t,cb,delay=450){
  const tp=document.createElement('div');tp.className='message bot';tp.innerHTML='<span class="typing"><i></i><i></i><i></i></span>';chatMessages.appendChild(tp);chatMessages.scrollTop=chatMessages.scrollHeight;
  setTimeout(()=>{tp.remove();addMessage(t,'bot');cb&&cb();},delay);
}
// mapa Google inline no chat com botão "expandir" que abre o modal sincronizado
function addGoogleChatMap(embedUrl,title){
  const old=chatMessages.querySelectorAll('.chat-map-wrapper'); if(old.length>=3) old[0].remove();
  const w=document.createElement('div');w.className='chat-map-wrapper';
  const term=gm.term;
  w.innerHTML=`<div class="chat-map-header"><span><i class="fa-brands fa-google me-1"></i>${title}</span><span><button type="button" title="Expandir" class="exp">⛶</button><button type="button" aria-label="Fechar mapa" class="cls">✕</button></span></div><iframe title="${title}" src="${embedUrl}" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  w.querySelector('.cls').onclick=()=>w.remove();
  w.querySelector('.exp').onclick=()=>openGMap(term,title);
  chatMessages.appendChild(w);chatMessages.scrollTop=chatMessages.scrollHeight;
}
function chatGoogle(term,title,openModalToo){
  gm.term=term; gm.label=title;
  addGoogleChatMap(gmapUrls().embed,title);
  if(openModalToo) setTimeout(()=>openGMap(term,title),350);
}

// carrossel de serviços dentro do chat
function addChatCarousel(){
  const items=[['🏥','Hospitais','hospitais'],['💊','Farmácias','farmácias'],['🚔','Polícia','esquadra de polícia'],['🚒','Bombeiros','bombeiros'],['🏫','Escolas','escolas'],['🤝','Ação social','assistência social']];
  const w=document.createElement('div');w.className='chat-carousel';
  w.innerHTML=items.map(([e,t,q])=>`<div class="cc-card"><div class="cc-ico">${e}</div><strong>${t}</strong><button class="btn-glass btn-sm" data-q="${q}" data-t="${t}">Abrir mapa</button></div>`).join('');
  w.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)chatGoogle(b.dataset.q,b.dataset.t,true);});
  chatMessages.appendChild(w);chatMessages.scrollTop=chatMessages.scrollHeight;
}
function addChatAction(href,label,bg,icon,blank){
  const d=document.createElement('div');d.className='message bot';d.style.padding='8px';
  d.innerHTML=`<a class="btn-primary-custom d-inline-flex align-items-center gap-2 text-decoration-none" style="background:${bg};padding:10px 20px" href="${href}" ${blank?'target="_blank" rel="noopener"':''}><i class="${icon}"></i>${label}</a>`;
  chatMessages.appendChild(d);chatMessages.scrollTop=chatMessages.scrollHeight;
}
function addChatWA(txt){addChatAction(waLink(txt||'Olá KIMBARA! Vim pelo chat NEXA e preciso de apoio.'),'Abrir WhatsApp','#25D366','fa-brands fa-whatsapp',true);}
// IA simples
const sensitive=['suicídio','suicida','matar','violência','abuso','emergência','socorro','ajuda urgente','perigo','ameaça','agressão','violação'];
const offensive=['idiota','estúpido','imbecil','burro','merda','foder','puta','cabra','racista','nazi'];
const has=(t,list)=>list.some(s=>t.includes(s));
const rules=[
  [/whatsapp|zap|falar com (uma )?pessoa|contacto|contato/,()=>botSay('💬 Fale connosco diretamente no WhatsApp: +244 921 151 685.',()=>addChatWA())],
  [/rede social|comunidade online/,()=>botSay('👥 Conheça a rede social KIMBARA e ligue-se a outros voluntários.',()=>addChatAction(SOCIAL_PAGE,'Abrir rede social','linear-gradient(135deg,#7209b7,#e53935)','fa-solid fa-people-group',false))],
  [/rota|dire[çc][õo]es|como chegar/,()=>botSay('🧭 Abro o Google Maps com rotas. Escolha o modo de viagem (carro, a pé, transportes ou bicicleta) e toque em "Rotas".',()=>openGMap(gm.term||'', 'Rotas e direções'))],
  [/google|mapa no chat|mapa aqui/,t=>{botSay('A abrir o Google Maps. Pode pesquisar, usar a sua localização e expandir. 🗺️',()=>chatGoogle(userCoords?'':'',userCoords?'A sua localização':'Luanda, Angola',true));}],
  [/\bmapa\b/,()=>{botSay('A abrir o Mapa Vivo da Comunidade...',()=>go('map-section'));}],
  [/minha localiza|gps/,()=>{botSay('A obter a sua localização. Autorize o acesso quando solicitado.',()=>{locateUser();setTimeout(()=>userCoords&&chatGoogle('','A sua localização',false),2500);});}],
  [/notifica/,()=>botSay('A abrir as suas notificações...',()=>$('notificationBtn').click())],
  [/guardada/,()=>botSay('A mostrar localizações guardadas...',()=>openNamed('saved'))],
  [/partilh.*localiza/,()=>botSay('A abrir a partilha segura de localização...',()=>$('shareLocationBtn').click())],
  [/farm[áa]cia/,()=>botSay('💊 Farmácias próximas: Farmácia Popular (Ingombota), Sagrada Esperança (Miramar), Kifica (Talatona).',()=>chatGoogle('farmácias','Farmácias',true))],
  [/pol[íi]cia|113/,()=>botSay('🚔 Polícia Nacional: 113 (24h). Em perigo imediato, ligue já. Mostro as esquadras próximas:',()=>chatGoogle('esquadra de polícia','Polícia',false))],
  [/bombeiro|115/,()=>botSay('🚒 Bombeiros: 115 (24h) para incêndios, resgates e acidentes.',()=>chatGoogle('bombeiros','Bombeiros',false))],
  [/hospital|emerg[êe]ncia m[ée]dica/,()=>botSay('🏥 Referência em Luanda: Josina Machel (Maianga), Girassol (Talatona). Emergência médica: 112.',()=>chatGoogle('hospitais','Hospitais',true))],
  [/[áa]gua|comida|alimento/,()=>botSay('🤝 Assistência: alimentos no Cazenga (amanhã 14h), água em Viana (hoje 16h), kit de higiene no Kilamba (sábado 10h).',()=>chatGoogle('Cazenga, Luanda','Pontos de assistência',false))],
  [/volunt[áa]rio/,()=>botSay('💚 Obrigado! Abro o formulário de voluntariado.',()=>openNamed('volunteer'))],
  [/ajuda|como utilizar/,()=>botSay('Posso ajudar com: 🗺️ "Abre o mapa", 📍 "Minha localização", 🔔 "Notificações", ⭐ "Guardadas", 💊 "Farmácias", 🚔 "Polícia", 🚒 "Bombeiros", 🏥 "Hospitais", 🤝 "Água/Comida", 💚 "Voluntário", 🌗 "Tema", 🗺️ "Google Maps".')],
  [/servi[çc]os|sa[úu]de|perto/,()=>botSay('Aqui estão serviços úteis. Deslize e toque para abrir no Google Maps 👉',()=>addChatCarousel())],
  [/campanha/,()=>botSay('Veja "Campanhas e iniciativas" na secção de atividade recente.',()=>go('campaignsList'))],
  [/tema|escuro|claro/,()=>botSay('A alternar o tema...',()=>$('themeSwitch').click())],
  [/obrigad/,()=>botSay('De nada! Estou sempre disponível. 💚')],
  [/dashboard|painel/,()=>botSay('A rolar para o topo...',()=>scrollTo({top:0,behavior:'smooth'}))]
];
function executeBotAction(text){
  const t=text.toLowerCase();
  if(has(t,sensitive)){addMessage('⚠️ Detetei que pode estar a passar por uma situação difícil. Ligue já para a Linha de Apoio 111 ou 150 (Criança). Precisa de apoio humano especializado. 💚','bot');addMessage('🔗 Use o botão "Falar com especialista" abaixo para ser conectado a um profissional.','bot');addChatWA('Olá KIMBARA, preciso de apoio urgente.');return;}
  if(has(t,offensive)){botSay('Por favor, mantenha um tom respeitoso. Como posso ajudar?');return;}
  const r=rules.find(([re])=>re.test(t));
  r?r[1](t):botSay('Ainda estou a aprender. Pode reformular? Experimente: "Abre o mapa", "Minha localização", "Hospitais", "Google Maps".');
}
function send(text){if(!text) return;addMessage(text,'user');executeBotAction(text);}
$('sendChatBtn').addEventListener('click',()=>{const t=chatInput.value.trim();chatInput.value='';send(t);});
chatInput.addEventListener('keypress',e=>{if(e.key==='Enter')$('sendChatBtn').click();});
document.querySelectorAll('[data-suggestion]').forEach(b=>b.addEventListener('click',()=>send(b.dataset.suggestion)));
$('specialistBtn').addEventListener('click',()=>{
  addMessage('🔗 A conectar a um especialista humano... (demo)','bot');
  openModal('<i class="fa-solid fa-user-doctor me-2"></i>Falar com especialista',`<p class="small text-secondary">Escolha como prefere ser contactado. Numa versão real, seria iniciada uma chamada ou chat.</p><div class="k-list">${linkRow('tel:111','#c62828','fa-phone','Ligar agora · 111','Linha de apoio')}${waRow('Olá KIMBARA! Preciso de falar com um especialista.','Chat com profissional (WhatsApp)','Tempo médio: 2 min')}</div>`);
});
// voz
let rec=null,recording=false;const voiceBtn=$('voiceRecordBtn');
voiceBtn.addEventListener('click',()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR) return showNotification('Reconhecimento de voz não suportado neste navegador','warning');
  if(recording&&rec){rec.stop();return;}
  rec=new SR();rec.lang='pt-PT';rec.interimResults=false;rec.continuous=false;
  rec.onstart=()=>{recording=true;voiceBtn.classList.add('recording');showNotification('🎤 A ouvir... Fale agora.','info');};
  rec.onresult=e=>send(e.results[0][0].transcript);
  rec.onerror=e=>showNotification(e.error==='no-speech'?'Não ouvi nada. Tente novamente.':e.error==='not-allowed'?'Permissão de microfone negada.':'Erro de voz: '+e.error,e.error==='no-speech'?'warning':'error');
  rec.onend=()=>{recording=false;voiceBtn.classList.remove('recording');};
  try{rec.start();}catch(e){showNotification('Erro ao iniciar microfone','error');}
});

// ===== pesquisa global =====
const gsi=$('globalSearchInput'),sug=$('searchSuggestions');
gsi.addEventListener('focus',()=>sug.classList.add('show'));
gsi.addEventListener('input',e=>{const v=e.target.value.toLowerCase();sug.querySelectorAll('div').forEach(d=>d.style.display=d.textContent.toLowerCase().includes(v)?'block':'none');});
function runSearch(v){
  v=v.trim().toLowerCase();
  if(/mapa|map/.test(v)) go('map-section');
  else if(/servi|saúde/.test(v)) go('services');
  else if(/localiza|location/.test(v)) $('locateMeBtn').click();
  else if(/campanha|campaign/.test(v)) go('campaignsList');
  else if(v) openGMap(v,v);
}
gsi.addEventListener('keypress',e=>{if(e.key==='Enter'){sug.classList.remove('show');runSearch(e.target.value);}});
document.addEventListener('click',e=>{if(!gsi.contains(e.target)&&!sug.contains(e.target))sug.classList.remove('show');});
sug.querySelectorAll('[data-nav]').forEach(d=>d.addEventListener('click',()=>{
  sug.classList.remove('show');const n=d.dataset.nav;
  n==='map'?go('map-section'):n==='services'?go('services'):n==='campaigns'?go('campaignsList'):n==='location'?$('locateMeBtn').click():openNamed('saved');
}));
// mobile
document.querySelectorAll('#mobileNav [data-nav]').forEach(l=>l.addEventListener('click',e=>{
  e.preventDefault();const n=l.dataset.nav;n==='home'?scrollTo({top:0,behavior:'smooth'}):go(n==='map'?'map-section':'services');
  bootstrap.Collapse.getOrCreateInstance($('mobileNav')).hide();
}));
$('mobileSearchInput').addEventListener('keypress',e=>{if(e.key==='Enter')runSearch(e.target.value);});
// cartões
document.querySelectorAll('[data-mapview]').forEach(b=>b.addEventListener('click',()=>openGMap('Hospital Josina Machel, Luanda','Hospital Josina Machel')));
document.querySelectorAll('[data-details]').forEach(b=>b.addEventListener('click',()=>openModal('<i class="fa-solid fa-hospital me-2"></i>Hospital Josina Machel','<p class="small">Hospital de referência em Luanda. Serviços: urgências, consultas externas, maternidade, pediatria.</p><p class="small text-secondary">Estado: verificado · Distância: ~2.3 km</p><button class="btn-primary-custom w-100" onclick="closeModal();openGMap(\'Hospital Josina Machel, Luanda\',\'Hospital Josina Machel\')">Ver no Google Maps</button>')));

// ===== extras de UI moderna =====
addEventListener('scroll',()=>$('topbar').classList.toggle('scrolled',scrollY>40),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return; e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(n=>{const to=+n.dataset.count;let c=0;const step=Math.max(1,Math.ceil(to/60));const iv=setInterval(()=>{c=Math.min(to,c+step);n.textContent=c.toLocaleString('pt-PT');if(c>=to)clearInterval(iv);},22);delete n.dataset.count;});
  io.unobserve(e.target);
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// ligações WhatsApp declarativas (data-wa) e botão do chat
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=waLink(a.dataset.wa);a.target='_blank';a.rel='noopener';});
$('waChatBtn').addEventListener('click',()=>openWhatsApp('Olá KIMBARA! Vim pelo chat NEXA e preciso de apoio.'));

// ===== DESIGN v2: interatividade =====
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  // barra de progresso + voltar ao topo
  const bar=$('scrollProgress'),topBtn=$('toTop');
  const onScroll=()=>{const h=document.documentElement,max=h.scrollHeight-innerHeight||1;bar.style.width=(scrollY/max*100)+'%';topBtn.classList.toggle('show',scrollY>600);};
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  // preloader
  const pre=$('preloader'),hide=()=>pre&&pre.classList.add('hide');
  addEventListener('load',()=>setTimeout(hide,350));setTimeout(hide,2500);
  // palavras rotativas do hero
  const chips=[...document.querySelectorAll('.rot-chip')];let ri=0;
  if(chips.length&&!reduce) setInterval(()=>{chips.forEach((c,i)=>c.classList.toggle('on',i===ri));ri=(ri+1)%chips.length;},1800);
  // ripple nos botões
  document.addEventListener('click',e=>{
    const b=e.target.closest('.btn-primary-custom,.btn-secondary-custom,.btn-glass,.btn-alert-campaign');if(!b)return;
    const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');
    s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
    b.appendChild(s);setTimeout(()=>s.remove(),600);
  });
  // spotlight nos cartões + brilho do cursor
  const glow=$('cursorGlow');
  document.addEventListener('pointermove',e=>{
    const el=e.target.closest&&e.target.closest('.glass-panel,.location-card');
    if(el){const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');}
    if(fine&&!reduce){glow.style.opacity=1;glow.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`;}
  },{passive:true});
  document.addEventListener('pointerleave',()=>{glow.style.opacity=0;});
  if(!fine||reduce) return;
  // parallax do hero
  const hero=document.querySelector('.hero-section');
  hero.addEventListener('pointermove',e=>{
    const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    hero.querySelectorAll('.orb').forEach(o=>{const d=+o.dataset.depth;o.style.transform=`translate3d(${x*d}px,${y*d}px,0)`;});
  });
  // inclinação 3D
  document.querySelectorAll('.action-card,#heroNexaCard,.social-orb').forEach(el=>{
    el.addEventListener('pointermove',e=>{
      const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(900px) rotateX(${(-y*10).toFixed(2)}deg) rotateY(${(x*12).toFixed(2)}deg) translateY(-8px)`;
    });
    el.addEventListener('pointerleave',()=>{el.style.transform='';});
  });
  // botões magnéticos no hero
  document.querySelectorAll('.hero-content .d-flex.mt-4 > *').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left-r.width/2)*.18).toFixed(1)}px,${((e.clientY-r.top-r.height/2)*.28).toFixed(1)}px)`;});
    el.addEventListener('pointerleave',()=>{el.style.transform='';});
  });
})();
icons();
