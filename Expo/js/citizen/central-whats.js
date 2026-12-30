/* ============================================================
   KIMBARA — v4.0 (com PROFESSIONALS) - VERSÃO CORRIGIDA E COMPLETA
   ============================================================ */
const LS = {
  get(k, d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
  del(k){localStorage.removeItem(k)}
};

/* ---------- USER PROFILE ---------- */
let userProfile = LS.get('kimbaraProfile', {
  name:'Anthony Dev',
  bio:'Técnico Operacional — KIMBARA · Malanje, Angola',
  avatar:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
  cover:'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1200&auto=format&fit=crop'
});

/* ---------- DATA (existente) ---------- */
let conversationsData = LS.get('kimbaraConvs', [
  {id:'kimbara-ai',name:'KIMBARA AI',avatar:'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=100&auto=format&fit=crop',lastMessage:'Posso ajudar a preparar o relatório.',time:'09:42',unread:2,online:true,verified:true,type:'ai',priority:true,pinned:true,encryptionDuration:0,messages:[
    {id:'m1',sender:'incoming',text:'Olá Anthony! Sou a KIMBARA AI. Como posso apoiar hoje?',time:'09:30',status:'read',reactions:{}},
    {id:'m2',sender:'outgoing',text:'Preciso de ajuda com a intervenção #0184.',time:'09:35',status:'read',reactions:{}},
    {id:'m3',sender:'incoming',text:'Para a #0184 os materiais são: tubos PVC, vedantes, chaves e fita teflon. Posso preparar o relatório.',time:'09:38',status:'read',reactions:{}}
  ]},
  {id:'equipa-05',name:'Equipa 05 — Canalização',avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',lastMessage:'Maria: Já estou a caminho.',time:'09:15',unread:5,online:false,verified:false,type:'group',priority:false,pinned:false,encryptionDuration:0,messages:[
    {id:'m4',sender:'incoming',senderName:'Maria Santos',text:'Bom dia equipa! #0183 a correr bem.',time:'08:45',status:'read',reactions:{}},
    {id:'m5',sender:'outgoing',text:'Bom trabalho! Vou verificar #0184.',time:'08:50',status:'read',reactions:{}},
    {id:'m6',sender:'incoming',senderName:'Maria Santos',text:'Já estou a caminho do local.',time:'09:15',status:'delivered',reactions:{}}
  ]},
  {id:'gestor-antonio',name:'António Gestor',avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',lastMessage:'#0184 prazo às 14:00.',time:'08:55',unread:0,online:true,verified:true,type:'institutional',priority:true,pinned:true,encryptionDuration:7,messages:[
    {id:'m7',sender:'incoming',text:'#0184 atribuída a ti. Prioridade alta.',time:'08:30',status:'read',reactions:{}},
    {id:'m8',sender:'outgoing',text:'Já vi. Vou aceitar.',time:'08:35',status:'read',reactions:{}},
    {id:'m9',sender:'incoming',text:'#0184 prazo às 14:00.',time:'08:55',status:'read',reactions:{}}
  ]},
  {id:'cidadao-joaquim',name:'Joaquim Cidadão',avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',lastMessage:'A fuga ainda não foi resolvida?',time:'Ontem',unread:1,online:false,verified:false,type:'citizen',priority:false,pinned:false,encryptionDuration:1,messages:[
    {id:'m10',sender:'incoming',text:'Reportei uma fuga. Estado da intervenção?',time:'Ontem 10:00',status:'read',reactions:{}},
    {id:'m11',sender:'outgoing',text:'Registada como #0184. Prazo hoje 14:00.',time:'Ontem 10:15',status:'read',reactions:{}},
    {id:'m12',sender:'incoming',text:'A fuga ainda não foi resolvida?',time:'Ontem 18:00',status:'delivered',reactions:{}}
  ]}
]);

let statusData = LS.get('kimbaraStatuses', [
  {id:'s1',name:'Maria Santos',avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',time:'Há 15 min',bg:'linear-gradient(135deg,#059669,#10b981)',text:'Equipa em ação! 💪',own:false,createdAt:Date.now()-900000},
  {id:'s2',name:'João Silva',avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',time:'Há 1 hora',bg:'linear-gradient(135deg,#2563eb,#3b82f6)',text:'Obras concluídas!',own:false,createdAt:Date.now()-3600000}
]);

let callsData = LS.get('kimbaraCalls', [
  {name:'António Gestor',avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',type:'Recebida',time:'Hoje 08:30',missed:false,duration:'5 min'},
  {name:'Maria Santos',avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',type:'Efetuada',time:'Hoje 07:50',missed:false,duration:'2 min'},
  {name:'Joaquim Cidadão',avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',type:'Perdida',time:'Ontem 18:20',missed:true,duration:''}
]);

const contactsData = [
  {id:'anthony',name:'Anthony Dev',avatar:userProfile.avatar,type:'Técnico / Operacional',badge:'Eu'},
  {id:'kimbara-ai',name:'KIMBARA AI',avatar:'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=100&auto=format&fit=crop',type:'Assistente IA',badge:'IA'},
  {id:'antonio',name:'António Gestor',avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',type:'Gestor de Equipa',badge:'Verificado'},
  {id:'maria',name:'Maria Santos',avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',type:'Técnica — Equipa 05',badge:''},
  {id:'joao',name:'João Silva',avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',type:'Logística — Equipa 05',badge:''},
  {id:'joaquim',name:'Joaquim Cidadão',avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',type:'Cidadão',badge:''}
];

let groupsData = LS.get('kimbaraGroups', [
  {id:'g1',name:'Equipa 05 — Canalização',icon:'fa-solid fa-wrench',meta:'5 membros',type:'Equipa Operacional',duration:0},
  {id:'g2',name:'Equipa 03 — Manutenção',icon:'fa-solid fa-road',meta:'8 membros',type:'Equipa Operacional',duration:7},
  {id:'g3',name:'Coordenação',icon:'fa-solid fa-clipboard-list',meta:'12 membros',type:'Grupo de Trabalho',duration:0}
]);

let feedPosts = LS.get('kimbaraPosts', [
  {id:'p1',author:'Maria Santos',avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',text:'Equipa 05 concluiu a intervenção #0183 com sucesso! 🎉',time:'Há 2 horas',likes:12,liked:false,comments:[{author:'João Silva',text:'Excelente trabalho! 👏'}],image:null}
]);

let currentChatId = null;
let currentFilter = 'all';
let editingMessageId = null;
let reactionTargetMsg = null;
let mediaRecorder = null, recordingChunks = [], recordingInterval = null, recordingSeconds = 0;

/* ============================================================
   PROFESSIONALS — DADOS
   ============================================================ */
let professionalProfile = LS.get('kimbaraProfProfile', {
  completed:false,
  verification:'incomplete', // incomplete | pending | verified | rejected
  name:'',
  title:'',
  specialty:'',
  license:'',
  country:'Angola',
  province:'',
  municipality:'',
  languages:'Português',
  bio:'',
  photo:'',
  qualifications:[],
  specialties:[],
  services:[],
  availability:[],
  requests:[],
  reviews:[],
  documents:[]
});

// Serviços iniciais de exemplo (apenas leitura para o diretório público)
const publicProfessionalsSeed = [
  {id:'pro1',name:'Ana Manuel',title:'Psicóloga',specialty:'Psicologia clínica',location:'Luanda, Angola',languages:'Português, Inglês',bio:'Psicóloga com experiência em acompanhamento responsável e promoção do bem-estar psicológico.',verified:true,tags:['Psicologia clínica','Apoio a famílias','Online'],services:['Consulta de Psicologia'],rate:4.8},
  {id:'pro2',name:'Carlos Neto',title:'Enfermeiro',specialty:'Enfermagem comunitária',location:'Huambo, Angola',languages:'Português',bio:'Enfermeiro dedicado ao apoio comunitário e educação para a saúde.',verified:true,tags:['Enfermagem','Apoio social','Presencial'],services:['Consulta de Enfermagem'],rate:4.6},
  {id:'pro3',name:'Sofia Lopes',title:'Assistente Social',specialty:'Serviço social',location:'Benguela, Angola',languages:'Português',bio:'Assistente social focada no apoio a famílias vulneráveis e orientação para serviços sociais.',verified:false,tags:['Serviço social','Famílias','Online'],services:['Orientação Social'],rate:null}
];

let profTab = 'overview';
let profWizardStep = 0;
const profWizardTotal = 5;
let profWizardDraft = {};

function saveProfessionalProfile(){ LS.set('kimbaraProfProfile', professionalProfile); }

/* ============================================================
   CRYPTO (AES-GCM + PBKDF2)
   ============================================================ */
let cryptoKey = null;
let cryptoKeyRaw = null;

async function initCrypto(){
  const stored = LS.get('nexusKeyB64', null);
  if(stored){
    try{
      const raw = Uint8Array.from(atob(stored), c=>c.charCodeAt(0));
      cryptoKey = await crypto.subtle.importKey('raw', raw, {name:'AES-GCM'}, false, ['encrypt','decrypt']);
      cryptoKeyRaw = raw;
      updateSecurityKeyDisplay();
      return;
    }catch(e){}
  }
  await generateNewKey();
}

async function generateNewKey(){
  const key = await crypto.subtle.generateKey({name:'AES-GCM',length:256}, true, ['encrypt','decrypt']);
  const raw = await crypto.subtle.exportKey('raw', key);
  cryptoKey = key;
  cryptoKeyRaw = raw;
  LS.set('nexusKeyB64', btoa(String.fromCharCode(...new Uint8Array(raw))));
  updateSecurityKeyDisplay();
}

function updateSecurityKeyDisplay(){
  const el = document.getElementById('securityKeyDisplay');
  if(!el || !cryptoKeyRaw) return;
  const hex = Array.from(new Uint8Array(cryptoKeyRaw)).map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32)+'...';
  el.textContent = 'Chave: '+hex;
}

async function encryptMessage(text){
  if(!cryptoKey) return '🔒'+text;
  try{
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const enc = new TextEncoder().encode(text);
    const cipher = await crypto.subtle.encrypt({name:'AES-GCM',iv}, cryptoKey, enc);
    const combined = new Uint8Array(iv.length + cipher.byteLength);
    combined.set(iv,0);
    combined.set(new Uint8Array(cipher), iv.length);
    return '🔒'+btoa(String.fromCharCode(...combined));
  }catch(e){ return '🔒'+text; }
}

async function decryptMessage(stored){
  if(!stored.startsWith('🔒') || !cryptoKey) return stored;
  try{
    const data = Uint8Array.from(atob(stored.slice(2)), c=>c.charCodeAt(0));
    const iv = data.slice(0,12);
    const cipher = data.slice(12);
    const plain = await crypto.subtle.decrypt({name:'AES-GCM',iv}, cryptoKey, cipher);
    return new TextDecoder().decode(plain);
  }catch(e){ return stored; }
}

function copySecurityKey(){
  if(!cryptoKeyRaw) return;
  const b64 = btoa(String.fromCharCode(...new Uint8Array(cryptoKeyRaw)));
  navigator.clipboard.writeText(b64).then(()=>alert('Chave copiada.')).catch(()=>{});
}

function exportSecurityKey(){
  if(!cryptoKeyRaw) return;
  const b64 = btoa(String.fromCharCode(...new Uint8Array(cryptoKeyRaw)));
  const blob = new Blob([b64],{type:'text/plain'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'kimbara-key.txt';
  a.click();
}

async function deriveKeyFromPassword(password, salt){
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    {name:'PBKDF2',salt,iterations:100000,hash:'SHA-256'},
    base,
    {name:'AES-GCM',length:256},
    true,
    ['encrypt','decrypt']
  );
}

async function setMasterPassword(){
  const p1 = document.getElementById('masterPasswordInput').value;
  const p2 = document.getElementById('masterPasswordConfirm').value;
  if(p1.length < 8){ alert('Mínimo 8 caracteres.'); return; }
  if(p1 !== p2){ alert('As passwords não coincidem.'); return; }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  LS.set('nexusSalt', btoa(String.fromCharCode(...salt)));
  const key = await deriveKeyFromPassword(p1, salt);
  const raw = await crypto.subtle.exportKey('raw', key);
  cryptoKey = key;
  cryptoKeyRaw = raw;
  LS.set('nexusKeyB64', btoa(String.fromCharCode(...new Uint8Array(raw))));
  LS.set('nexusMasterPwdHash', true);
  updateSecurityKeyDisplay();
  bootstrap.Modal.getInstance(document.getElementById('masterPasswordModal')).hide();
  alert('Password mestra definida com sucesso!');
}

function openMasterPasswordModal(){
  new bootstrap.Modal(document.getElementById('masterPasswordModal')).show();
}

/* ============================================================
   UI CORE
   ============================================================ */
function openPanel(panel){
  document.querySelectorAll('.rail-btn').forEach(b=>b.classList.remove('active'));
  const btn = document.querySelector(`.rail-btn[data-panel="${panel}"]`);
  if(btn) btn.classList.add('active');

  document.querySelectorAll('.panel-base, .professionals-panel, .security-panel, .feed-panel, .profile-panel').forEach(p=>p.classList.remove('visible'));
  document.getElementById('chatListPanel').style.display = '';
  document.getElementById('conversationPanel').style.display = '';
  document.getElementById('infoPanel').classList.remove('visible');

  if(panel === 'chats'){ renderChatList(); }
  else if(panel === 'status'){ document.getElementById('statusPanel').classList.add('visible'); renderStatusGrid(); }
  else if(panel === 'calls'){ document.getElementById('callsPanel').classList.add('visible'); renderCallsList(); }
  else if(panel === 'contacts'){ document.getElementById('contactsPanel').classList.add('visible'); renderContactsList(); }
  else if(panel === 'groups'){ document.getElementById('groupsPanel').classList.add('visible'); renderGroupsList(); }
  else if(panel === 'ai'){ document.getElementById('aiPanel').classList.add('visible'); }
  else if(panel === 'professionals'){ document.getElementById('professionalsPanel').classList.add('visible'); renderProfTab('overview'); }
  else if(panel === 'security'){ document.getElementById('securityPanel').classList.add('visible'); }
  else if(panel === 'feed'){ document.getElementById('feedPanel').classList.add('visible'); renderFeed(); }
  else if(panel === 'profile'){ document.getElementById('profilePanel').classList.add('visible'); renderProfile(); }
  else if(panel === 'alerts'){ 
    let ap = document.getElementById('alertsPanel');
    if(!ap){
      ap = document.createElement('section');
      ap.className = 'panel-base alerts-panel';
      ap.id = 'alertsPanel';
      document.querySelector('.app-container').appendChild(ap);
    }
    ap.classList.add('visible');
    renderAlertsPanel();
  }
}

/* ============================================================
   CHAT LIST
   ============================================================ */
function renderChatList(){
  const list = document.getElementById('chatList');
  list.innerHTML = '';
  let filtered = [...conversationsData];
  if(currentFilter === 'unread') filtered = filtered.filter(c=>c.unread > 0);
  else if(currentFilter === 'favorites') filtered = filtered.filter(c=>c.pinned);
  else if(currentFilter === 'groups') filtered = filtered.filter(c=>c.type === 'group');
  else if(currentFilter === 'institutional') filtered = filtered.filter(c=>c.type === 'institutional');
  else if(currentFilter === 'ai') filtered = filtered.filter(c=>c.type === 'ai');
  else if(currentFilter === 'archived') filtered = filtered.filter(c=>c.archived);
  else filtered = filtered.filter(c=>!c.archived);

  filtered.sort((a,b)=>{
    if(a.pinned && !b.pinned) return -1;
    if(!a.pinned && b.pinned) return 1;
    return 0;
  });

  filtered.forEach(conv=>{
    const item = document.createElement('div');
    item.className = 'chat-item' + (conv.id === currentChatId ? ' active' : '');
    item.onclick = ()=> loadConversation(conv.id);
    item.innerHTML = `
      <div style="position:relative;flex-shrink:0">
        <img src="${conv.avatar}" alt="${conv.name}" class="chat-avatar">
        ${conv.online ? '<span class="online-dot"></span>' : ''}
        ${conv.verified ? '<span class="verified-badge"><i class="fa-solid fa-check"></i></span>' : ''}
      </div>
      <div class="chat-info">
        <div class="chat-name-row">
          <span class="chat-name">${conv.pinned ? '<i class="fa-solid fa-thumbtack pinned-icon me-1"></i>' : ''}${conv.name}</span>
          <span class="chat-time ${conv.unread > 0 ? 'unread' : ''}">${conv.time}</span>
        </div>
        <div class="chat-preview-row">
          <span class="chat-preview">
            ${conv.encryptionDuration > 0 ? '<i class="fa-solid fa-lock" style="color:var(--kimbara-accent);font-size:.65rem;margin-right:3px"></i>' : ''}
            ${conv.priority ? '<i class="fa-solid fa-flag priority-flag me-1"></i>' : ''}
            ${escapeHTML(conv.lastMessage)}
          </span>
          ${conv.unread > 0 ? `<span class="unread-badge">${conv.unread}</span>` : ''}
        </div>
      </div>
    `;
    list.appendChild(item);
  });
  updateChatBadge();
}

function updateChatBadge(){
  const total = conversationsData.filter(c=>!c.archived).reduce((s,c)=>s+(c.unread||0),0);
  const badge = document.getElementById('chatBadge');
  if(badge){ badge.textContent = total; badge.style.display = total > 0 ? 'flex' : 'none'; }
}

function filterByType(type, btn){
  currentFilter = type;
  document.querySelectorAll('.filter-chip').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderChatList();
}

function filterChats(query){
  const q = query.toLowerCase().trim();
  document.querySelectorAll('.chat-item').forEach(item=>{
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(q) ? '' : 'none';
  });
}

/* ============================================================
   CONVERSAÇÃO
   ============================================================ */
async function loadConversation(convId){
  const conv = conversationsData.find(c=>c.id === convId);
  if(!conv) return;
  currentChatId = convId;
  conv.unread = 0;
  document.getElementById('convAvatar').src = conv.avatar;
  document.getElementById('convName').innerHTML = escapeHTML(conv.name) + (conv.verified ? ' <span style="color:#1d9bf0;font-size:.7rem"><i class="fa-solid fa-circle-check"></i></span>' : '');
  const statusEl = document.getElementById('convStatus');
  if(conv.type === 'ai'){ statusEl.innerHTML = '<i class="fa-solid fa-lock" style="font-size:.5rem;color:var(--kimbara-accent)"></i> Encriptação ativa'; statusEl.className = 'conv-status online'; }
  else if(conv.online){ statusEl.innerHTML = '<i class="fa-solid fa-circle" style="font-size:.4rem"></i> Online'; statusEl.className = 'conv-status online'; }
  else{ statusEl.innerHTML = 'Visto por último hoje às ' + conv.time; statusEl.className = 'conv-status'; }

  await renderMessages(conv);

  document.getElementById('infoAvatar').src = conv.avatar;
  document.getElementById('infoName').textContent = conv.name;
  const durLabels = {0:'Sem limite',1:'24 horas',7:'7 dias',30:'30 dias',90:'90 dias'};
  const dv = conv.encryptionDuration || 0;
  document.getElementById('conversationDurationValue').textContent = durLabels[dv] || 'Sem limite';
  const ds = document.getElementById('durationSelect');
  if(ds) ds.value = String(dv);
  const ts = document.getElementById('infoTempSwitch');
  if(ts) ts.classList.toggle('on', dv > 0);
  document.getElementById('tempMsgValue').textContent = dv > 0 ? durLabels[dv] : 'Desativadas';

  if(window.innerWidth <= 991){
    document.getElementById('chatListPanel').classList.add('mobile-hidden');
    document.getElementById('conversationPanel').classList.add('mobile-visible');
  }
  renderChatList();
  saveAll();
}

async function renderMessages(conv){
  const area = document.getElementById('messagesArea');
  area.innerHTML = '';
  const dateDiv = document.createElement('div');
  dateDiv.className = 'date-divider';
  dateDiv.innerHTML = '<span>Hoje</span>';
  area.appendChild(dateDiv);

  for(const msg of conv.messages){
    const row = document.createElement('div');
    row.className = 'message-row ' + (msg.sender === 'outgoing' ? 'outgoing' : 'incoming');

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';

    if(msg.senderName && msg.sender === 'incoming'){
      const s = document.createElement('div');
      s.className = 'bubble-sender';
      s.textContent = msg.senderName;
      bubble.appendChild(s);
    }

    let displayText = msg.text || '';
    if(displayText.startsWith('🔒') && conv.type !== 'ai'){
      const dec = await decryptMessage(displayText);
      displayText = dec.startsWith('[') ? displayText : dec;
    }

    if(displayText){
      const textEl = document.createElement('div');
      textEl.className = 'bubble-text';
      textEl.textContent = displayText;
      bubble.appendChild(textEl);
    }

    const meta = document.createElement('div');
    meta.className = 'bubble-meta';
    if(conv.encryptionDuration > 0)
      meta.innerHTML += '<i class="fa-solid fa-lock lock-icon"></i>';
    meta.innerHTML += `<span>${msg.time || ''}</span>`;
    if(msg.edited) meta.innerHTML += '<span class="bubble-edited">editada</span>';
    if(msg.sender === 'outgoing'){
      const map = {sending:'<i class="fa-regular fa-clock status-icon"></i>',sent:'<i class="fa-solid fa-check status-icon"></i>',delivered:'<i class="fa-solid fa-check-double status-icon"></i>',read:'<i class="fa-solid fa-check-double status-icon read"></i>'};
      meta.innerHTML += map[msg.status] || '';
    }
    bubble.appendChild(meta);

    if(msg.reactions && Object.keys(msg.reactions).length > 0){
      const r = document.createElement('div');
      r.className = 'reactions';
      for(const [emoji, users] of Object.entries(msg.reactions)){
        if(!users || users.length === 0) continue;
        const chip = document.createElement('span');
        chip.className = 'reaction-chip' + (users.includes('me') ? ' mine' : '');
        chip.textContent = `${emoji} ${users.length}`;
        chip.onclick = ()=> toggleReaction(msg, emoji);
        r.appendChild(chip);
      }
      bubble.appendChild(r);
    }

    const actions = document.createElement('div');
    actions.className = 'msg-actions';
    actions.innerHTML = `
      <button title="Responder" onclick="event.stopPropagation(); replyToMessage('${msg.id}')"><i class="fa-solid fa-reply"></i></button>
      <button title="Reagir" onclick="event.stopPropagation(); openReactionPicker(event,'${msg.id}')"><i class="fa-regular fa-face-smile"></i></button>
      ${msg.sender === 'outgoing' ? `<button title="Editar" onclick="event.stopPropagation(); editMessage('${msg.id}')"><i class="fa-solid fa-pen"></i></button>` : ''}
      ${msg.sender === 'outgoing' ? `<button title="Excluir" onclick="event.stopPropagation(); deleteMessage('${msg.id}')"><i class="fa-solid fa-trash"></i></button>` : ''}
    `;
    bubble.appendChild(actions);
    row.appendChild(bubble);
    area.appendChild(row);
  }
  setTimeout(()=>{ area.scrollTop = area.scrollHeight; }, 50);
  scheduleDeletion(conv);
}

function escapeHTML(s){ return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ============================================================
   AÇÕES EM MENSAGENS
   ============================================================ */
function replyToMessage(msgId){
  const conv = conversationsData.find(c=>c.id === currentChatId);
  const msg = conv?.messages.find(m=>m.id === msgId);
  if(!msg) return;
  const input = document.getElementById('messageInput');
  const preview = (msg.text||'').replace('🔒','').slice(0,40);
  input.value = `↪ "${preview}..."\n`;
  input.focus();
}

function editMessage(msgId){
  const conv = conversationsData.find(c=>c.id === currentChatId);
  const msg = conv?.messages.find(m=>m.id === msgId);
  if(!msg) return;
  const currentText = msg.plaintext || (msg.text||'').replace('🔒','');
  const newText = prompt('Editar mensagem:', currentText);
  if(newText === null || newText.trim() === '' || newText === currentText) return;
  msg.plaintext = newText;
  msg.edited = true;
  if(conv.type !== 'ai'){ encryptMessage(newText).then(enc=>{ msg.text = enc; renderMessages(conv); saveAll(); }); }
  else{ msg.text = newText; renderMessages(conv); saveAll(); }
}

function deleteMessage(msgId){
  if(!confirm('Excluir esta mensagem?')) return;
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(!conv) return;
  conv.messages = conv.messages.filter(m=>m.id !== msgId);
  renderMessages(conv);
  renderChatList();
  saveAll();
}

function openReactionPicker(e, msgId){
  e.stopPropagation();
  reactionTargetMsg = msgId;
  const picker = document.getElementById('reactionPicker');
  const rect = e.target.closest('button').getBoundingClientRect();
  picker.style.top = (rect.top - 60) + 'px';
  picker.style.left = Math.max(10, rect.left - 100) + 'px';
  picker.classList.add('visible');
}

function pickReaction(emoji){
  const picker = document.getElementById('reactionPicker');
  picker.classList.remove('visible');
  if(!reactionTargetMsg) return;
  const conv = conversationsData.find(c=>c.id === currentChatId);
  const msg = conv?.messages.find(m=>m.id === reactionTargetMsg);
  if(!msg) return;
  msg.reactions = msg.reactions || {};
  if(!msg.reactions[emoji]) msg.reactions[emoji] = [];
  const idx = msg.reactions[emoji].indexOf('me');
  if(idx >= 0) msg.reactions[emoji].splice(idx,1);
  else msg.reactions[emoji].push('me');
  if(msg.reactions[emoji].length === 0) delete msg.reactions[emoji];
  renderMessages(conv);
  saveAll();
  reactionTargetMsg = null;
}

function toggleReaction(msg, emoji){ pickReaction(emoji); }

/* ============================================================
   ENVIO
   ============================================================ */
async function sendMessage(){
  const input = document.getElementById('messageInput');
  const text = input.value.trim();
  if(!text) return;
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(!conv) return;
  const now = new Date();
  const timeStr = now.toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'});
  let stored = text;
  if(conv.type !== 'ai') stored = await encryptMessage(text);

  const msg = {
    id:'m_' + Date.now(),
    sender:'outgoing',
    text:stored,
    plaintext:text,
    time:timeStr,
    status:'sending',
    reactions:{}
  };
  conv.messages.push(msg);
  conv.lastMessage = text;
  conv.time = timeStr;
  conv.unread = 0;
  input.value = '';
  autoResizeTextarea(input);
  await renderMessages(conv);
  renderChatList();
  saveAll();

  setTimeout(()=>{ msg.status = 'sent'; renderMessages(conv); }, 700);
  setTimeout(()=>{ msg.status = 'delivered'; renderMessages(conv); }, 1500);
  setTimeout(()=>{ msg.status = 'read'; renderMessages(conv); }, 2800);

  if(conv.type === 'ai'){
    setTimeout(async ()=>{
      const reply = getAIReply(text);
      const t = new Date().toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'});
      conv.messages.push({id:'m_'+Date.now(),sender:'incoming',text:reply,time:t,status:'read',reactions:{}});
      conv.lastMessage = reply;
      conv.time = t;
      await renderMessages(conv);
      renderChatList();
      saveAll();
    }, 1200);
  }
}

function handleComposerKeydown(e){
  if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); sendMessage(); }
}

function autoResizeTextarea(el){
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 100) + 'px';
}

/* ============================================================
   IA
   ============================================================ */
function getAIReply(msg){
  const m = msg.toLowerCase();
  if(/interven|tarefa|prioridade/.test(m)) return 'As suas intervenções prioritárias: #0184 — Fuga de água (prazo hoje 14:00) e #0183 — Iluminação (prazo 18:00). Deseja preparar resumo?';
  if(/material|equipamento/.test(m)) return 'Para #0184: tubos PVC, vedantes, chaves de aperto, fita teflon. Para #0183: 2 postes LED, cabos e fixações.';
  if(/resumo|relat[óo]rio/.test(m)) return 'Resumo de hoje: 1 em execução (#0183), 1 a caminho (#0182), 1 a aguardar (#0184), 5 concluídas. 8h registadas.';
  if(/impedimento|bloqueio/.test(m)) return 'Para comunicar impedimento: selecione a intervenção → "Comunicar impedimento" → descreva motivo → anexe evidências. Gestor notificado.';
  if(/obrigad|agradec|ol[áa]|oi|bom dia|boa tarde/.test(m)) return 'De nada! Estou aqui para apoiar o seu trabalho no terreno. 💪';
  if(/grupo|criar grupo/.test(m)) return 'Para criar grupo: painel "Grupos" → botão "+". Defina nome, ícone, participantes e duração das mensagens.';
  if(/encript|seguran|chave|biometria/.test(m)) return 'Mensagens protegidas com AES-GCM 256 + PBKDF2. Biometria via WebAuthn. Pode gerir tudo em "Segurança".';
  if(/perfil|editar/.test(m)) return 'Para editar perfil: painel "Perfil" → "Editar perfil". Pode alterar nome, bio, avatar e capa.';
  if(/profissional|psic[óo]log|advogad|enfermeir|m[ée]dic|assistente social/.test(m)) return 'O Centro de Profissionais permite criar perfis verificados, publicar serviços e receber solicitações de atendimento. Aceda pelo ícone de profissional na barra lateral.';
  return 'Compreendo. Posso ajudar com: intervenções, materiais, resumos, impedimentos, grupos, segurança, perfil, feed e o Centro de Profissionais. Sobre o que quer saber?';
}

function initAIChat(){
  const area = document.getElementById('aiChatArea');
  area.innerHTML = '';
  addAIMessage('bot','Olá Anthony! Sou a KIMBARA AI. Posso ajudar com:\n\n• Intervenções prioritárias\n• Resumos de atividades\n• Materiais necessários\n• Registar impedimentos\n• Configurar grupos e segurança\n• Editar o seu perfil\n• Centro de Profissionais\n\nComo posso apoiar hoje?');
}

function addAIMessage(sender, text){
  const area = document.getElementById('aiChatArea');
  const row = document.createElement('div');
  row.className = 'ai-msg-row ' + sender;
  const bubble = document.createElement('div');
  bubble.className = 'ai-msg-bubble';
  if(sender === 'bot'){
    bubble.innerHTML = `<div class="ai-bot-name"><i class="fa-solid fa-robot"></i> KIMBARA AI <button class="btn btn-sm btn-link p-0 ms-1" onclick="speakAI(\`${text.replace(/`/g,'').replace(/\n/g,' ')}\`)" title="Ouvir"><i class="fa-solid fa-volume-high" style="font-size:.7rem"></i></button></div><div>${text.replace(/\n/g,'<br>')}</div>`;
    setTimeout(()=>speakAI(text.replace(/\n/g,' ')), 300);
  } else bubble.textContent = text;
  row.appendChild(bubble);
  area.appendChild(row);
  area.scrollTop = area.scrollHeight;
}

function sendAIMessage(){
  const input = document.getElementById('aiInput');
  const text = input.value.trim();
  if(!text) return;
  addAIMessage('user', text);
  input.value = '';
  autoResizeTextarea(input);
  setTimeout(()=>{ addAIMessage('bot', getAIReply(text)); }, 900);
}

function handleAIKeydown(e){
  if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); sendAIMessage(); }
}

function clearAIChat(){ if(confirm('Limpar conversa com KIMBARA AI?')) initAIChat(); }

function showAISuggestions(){
  const suggestions = [
    'Quais as minhas intervenções prioritárias?',
    'Prepara um resumo do meu dia.',
    'Que materiais preciso para a #0184?',
    'Como criar um grupo?',
    'Como funciona o Centro de Profissionais?'
  ];
  const area = document.getElementById('aiChatArea');
  const row = document.createElement('div');
  row.className = 'ai-msg-row bot';
  const bubble = document.createElement('div');
  bubble.className = 'ai-msg-bubble';
  bubble.innerHTML = `<div class="ai-bot-name"><i class="fa-solid fa-lightbulb"></i> Sugestões</div>` +
    suggestions.map(s=>`<div style="margin:6px 0;cursor:pointer;color:var(--wa-green-light);text-decoration:underline" onclick="document.getElementById('aiInput').value='${s}';sendAIMessage();">${s}</div>`).join('');
  row.appendChild(bubble);
  area.appendChild(row);
  area.scrollTop = area.scrollHeight;
}

/* ============================================================
   DURAÇÃO DE MENSAGENS
   ============================================================ */
function toggleTempMessages(el){
  el.classList.toggle('on');
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(!conv) return;
  if(el.classList.contains('on')){
    conv.encryptionDuration = 7;
    document.getElementById('tempMsgValue').textContent = '7 dias';
    document.getElementById('durationSelect').value = '7';
  } else{
    conv.encryptionDuration = 0;
    document.getElementById('tempMsgValue').textContent = 'Desativadas';
    document.getElementById('durationSelect').value = '0';
  }
  saveAll();
}

function setConversationDuration(val){
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(!conv) return;
  conv.encryptionDuration = parseInt(val);
  const labels = {0:'Sem limite',1:'24 horas',7:'7 dias',30:'30 dias',90:'90 dias'};
  document.getElementById('conversationDurationValue').textContent = labels[val] || 'Sem limite';
  const sw = document.getElementById('infoTempSwitch');
  if(sw){ sw.classList.toggle('on', parseInt(val) > 0); document.getElementById('tempMsgValue').textContent = parseInt(val) > 0 ? labels[val] : 'Desativadas'; }
  saveAll();
}

function setGlobalDuration(val){
  const labels = {0:'Sem limite',1:'24 horas',7:'7 dias',30:'30 dias',90:'90 dias'};
  LS.set('kimbaraGlobalDuration', val);
  alert('Duração padrão: ' + labels[val]);
}

function onTempMsgToggle(el){ LS.set('kimbaraTempGlobal', el.checked); }

function scheduleDeletion(conv){
  if(!conv.encryptionDuration || conv.encryptionDuration === 0) return;
  const ms = conv.encryptionDuration * 24 * 60 * 60 * 1000;
  conv.messages.forEach(msg=>{
    if(!msg._sched){
      msg._sched = true;
      setTimeout(()=>{
        const i = conv.messages.indexOf(msg);
        if(i !== -1) conv.messages.splice(i,1);
        if(conv.id === currentChatId) renderMessages(conv);
        renderChatList();
        saveAll();
      }, ms);
    }
  });
}

/* ============================================================
   GRUPOS
   ============================================================ */
let createGroupModalInstance = null;

function openCreateGroupModal(){
  renderGroupParticipantCheckboxes();
  if(!createGroupModalInstance) createGroupModalInstance = new bootstrap.Modal(document.getElementById('createGroupModal'));
  createGroupModalInstance.show();
}

function renderGroupParticipantCheckboxes(){
  const c = document.getElementById('groupParticipantsList');
  if(!c) return;
  c.innerHTML = contactsData.filter(x=>x.id !== 'anthony').map(x=>`
    <div class="form-check d-flex align-items-center gap-2 py-1">
      <input class="form-check-input group-participant-cb" type="checkbox" value="${x.id}" id="gcb_${x.id}">
      <img src="${x.avatar}" alt="${x.name}" style="width:28px;height:28px;border-radius:50%;object-fit:cover">
      <label class="form-check-label small" for="gcb_${x.id}">${x.name}</label>
    </div>
  `).join('');
}

function createGroup(){
  const name = document.getElementById('groupNameInput').value.trim();
  if(!name){ alert('Nome obrigatório.'); return; }
  const desc = document.getElementById('groupDescInput').value.trim();
  const icon = document.getElementById('groupIconInput').value;
  const dur = parseInt(document.getElementById('groupDurationInput').value) || 0;
  const selected = Array.from(document.querySelectorAll('.group-participant-cb:checked')).map(cb=>cb.value);
  if(selected.length === 0){ alert('Selecione pelo menos um participante.'); return; }

  const newGroup = {id:'g_'+Date.now(), name, icon, meta:`${selected.length+1} membros`, type:'Grupo Criado', duration:dur};
  groupsData.push(newGroup);
  LS.set('kimbaraGroups', groupsData);

  const newConv = {
    id:newGroup.id, name, avatar:userProfile.avatar,
    lastMessage:'Grupo criado. Bem-vindos!', time:new Date().toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}),
    unread:0, online:false, verified:false, type:'group', priority:false, pinned:false,
    encryptionDuration:dur,
    messages:[{id:'m_'+Date.now(),sender:'incoming',senderName:'Sistema',text:`Grupo "${name}" criado.`,time:new Date().toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}),status:'read',reactions:{}}]
  };
  conversationsData.unshift(newConv);
  saveAll();
  renderGroupsList();
  renderChatList();
  if(createGroupModalInstance) createGroupModalInstance.hide();
  openPanel('chats');
  setTimeout(()=> loadConversation(newGroup.id), 300);
  alert(`Grupo "${name}" criado com ${selected.length+1} membros.`);
}

/* ============================================================
   FUNDO
   ============================================================ */
let bgModalInstance = null;

function openBackgroundSettings(){
  const current = getComputedStyle(document.documentElement).getPropertyValue('--bg-image').trim();
  const m = current.match(/url\(['"]?(.+?)['"]?\)/);
  document.getElementById('bgImageUrl').value = m ? m[1] : (LS.get('kimbaraBgVideo','') || '');
  const storedOp = LS.get('kimbaraBgOpacity', '0.04');
  document.getElementById('bgOpacity').value = storedOp;
  document.documentElement.style.setProperty('--bg-opacity', storedOp);
  if(!bgModalInstance) bgModalInstance = new bootstrap.Modal(document.getElementById('backgroundModal'));
  bgModalInstance.show();
}

function updateBgOpacity(val){
  document.documentElement.style.setProperty('--bg-opacity', val);
  const v = document.getElementById('bgVideo');
  if(v) v.style.opacity = val;
  LS.set('kimbaraBgOpacity', val);
}

function isVideoUrl(u){ return /\.(mp4|webm|ogg)(\?|$)/i.test(u) || u.startsWith('data:video'); }

function applyBgMedia(src, isVideo, opacity){
  const videoEl = document.getElementById('bgVideo');
  document.documentElement.style.setProperty('--bg-opacity', opacity);
  LS.set('kimbaraBgOpacity', opacity);
  if(isVideo){
    document.body.classList.add('video-bg');
    videoEl.src = src;
    videoEl.muted = document.getElementById('bgVideoMuted')?.checked !== false;
    videoEl.classList.add('active');
    videoEl.play().catch(()=>{});
    LS.set('kimbaraBgVideo', src);
    LS.del('kimbaraBgImage');
    document.documentElement.style.setProperty('--bg-image', 'none');
  } else {
    document.body.classList.remove('video-bg');
    videoEl.classList.remove('active');
    videoEl.removeAttribute('src');
    document.documentElement.style.setProperty('--bg-image', `url('${src}')`);
    LS.set('kimbaraBgImage', src);
    LS.del('kimbaraBgVideo');
  }
  if(bgModalInstance) bgModalInstance.hide();
  alert(isVideo ? 'Fundo de vídeo aplicado!' : 'Fundo de imagem aplicado!');
}

function applyBackground(){
  const url = document.getElementById('bgImageUrl').value.trim();
  const file = document.getElementById('bgImageFile').files[0];
  const opacity = document.getElementById('bgOpacity').value;
  if(file){
    if(file.size > 15*1024*1024){ alert('Ficheiro demasiado grande (máx. ~15MB recomendado para fundo).'); return; }
    const reader = new FileReader();
    reader.onload = e=> applyBgMedia(e.target.result, file.type.startsWith('video/'), opacity);
    reader.readAsDataURL(file);
  } else if(url){
    applyBgMedia(url, isVideoUrl(url), opacity);
  } else alert('Introduza URL ou ficheiro (imagem ou vídeo).');
}

function resetBackground(){
  const def = 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1920&auto=format&fit=crop';
  document.body.classList.remove('video-bg');
  const v = document.getElementById('bgVideo');
  if(v){ v.classList.remove('active'); v.removeAttribute('src'); }
  document.documentElement.style.setProperty('--bg-image', `url('${def}')`);
  document.documentElement.style.setProperty('--bg-opacity', '0.04');
  LS.set('kimbaraBgImage', def);
  LS.set('kimbaraBgOpacity', '0.04');
  LS.del('kimbaraBgVideo');
  document.getElementById('bgImageUrl').value = def;
  document.getElementById('bgOpacity').value = '0.04';
}

function loadSavedBackground(){
  const op = LS.get('kimbaraBgOpacity', '0.04');
  document.documentElement.style.setProperty('--bg-opacity', op);
  const vid = LS.get('kimbaraBgVideo', null);
  const img = LS.get('kimbaraBgImage', null);
  if(vid){
    document.body.classList.add('video-bg');
    const v = document.getElementById('bgVideo');
    v.src = vid; v.muted = true; v.classList.add('active');
    v.play().catch(()=>{});
  } else if(img){
    document.documentElement.style.setProperty('--bg-image', `url('${img}')`);
  }
}

/* ============================================================
   PERFIL
   ============================================================ */
function renderProfile(){
  document.getElementById('profileAvatar').src = userProfile.avatar;
  document.getElementById('coverImg').src = userProfile.cover;
  document.getElementById('profileName').textContent = userProfile.name;
  document.getElementById('profileBio').textContent = userProfile.bio;
  document.getElementById('navAvatar').src = userProfile.avatar;
  document.getElementById('statPosts').textContent = feedPosts.filter(p=>p.author === userProfile.name).length;
  document.getElementById('statContacts').textContent = contactsData.length;
  document.getElementById('statGroups').textContent = groupsData.length;
}

function changeAvatar(e){
  const f = e.target.files[0];
  if(!f) return;
  const reader = new FileReader();
  reader.onload = ev=>{
    userProfile.avatar = ev.target.result;
    LS.set('kimbaraProfile', userProfile);
    renderProfile();
    renderChatList();
    updateContactsUser();
    alert('Avatar atualizado!');
  };
  reader.readAsDataURL(f);
}

function changeCover(e){
  const f = e.target.files[0];
  if(!f) return;
  const reader = new FileReader();
  reader.onload = ev=>{
    userProfile.cover = ev.target.result;
    LS.set('kimbaraProfile', userProfile);
    renderProfile();
    alert('Capa atualizada!');
  };
  reader.readAsDataURL(f);
}

function openEditProfileModal(){
  document.getElementById('editNameInput').value = userProfile.name;
  document.getElementById('editBioInput').value = userProfile.bio;
  document.getElementById('editAvatarUrlInput').value = userProfile.avatar.startsWith('http') ? userProfile.avatar : '';
  new bootstrap.Modal(document.getElementById('editProfileModal')).show();
}

function saveProfile(){
  const name = document.getElementById('editNameInput').value.trim();
  const bio = document.getElementById('editBioInput').value.trim();
  const avatarUrl = document.getElementById('editAvatarUrlInput').value.trim();
  if(name) userProfile.name = name;
  if(bio !== undefined) userProfile.bio = bio;
  if(avatarUrl) userProfile.avatar = avatarUrl;
  LS.set('kimbaraProfile', userProfile);
  renderProfile();
  renderChatList();
  updateContactsUser();
  bootstrap.Modal.getInstance(document.getElementById('editProfileModal')).hide();
  alert('Perfil atualizado!');
}

function updateContactsUser(){
  const me = contactsData.find(c=>c.id === 'anthony');
  if(me){ me.name = userProfile.name; me.avatar = userProfile.avatar; }
}

function shareProfile(){
  if(navigator.share){
    navigator.share({title:userProfile.name, text:userProfile.bio}).catch(()=>{});
  } else {
    navigator.clipboard.writeText(`${userProfile.name} — ${userProfile.bio}`);
    alert('Perfil copiado para a área de transferência.');
  }
}

/* ============================================================
   ESTADOS
   ============================================================ */
let statusModalInstance = null;
let pendingStatusImage = null;

function openCreateStatusModal(){
  document.getElementById('statusTextInput').value = '';
  document.getElementById('statusImageInput').value = '';
  pendingStatusImage = null;
  if(!statusModalInstance) statusModalInstance = new bootstrap.Modal(document.getElementById('createStatusModal'));
  statusModalInstance.show();
}

document.getElementById('statusImageInput')?.addEventListener('change', e=>{
  const f = e.target.files[0];
  if(!f) return;
  const reader = new FileReader();
  reader.onload = ev=>{ pendingStatusImage = ev.target.result; };
  reader.readAsDataURL(f);
});

function publishStatus(){
  const text = document.getElementById('statusTextInput').value.trim();
  const color = document.getElementById('statusColorInput').value;
  if(!text && !pendingStatusImage){ alert('Adicione texto ou imagem.'); return; }
  const newStatus = {
    id:'s_'+Date.now(),
    name:userProfile.name,
    avatar:userProfile.avatar,
    time:'Agora',
    bg:`linear-gradient(135deg,${color},${color}88)`,
    text,
    image:pendingStatusImage,
    own:true,
    createdAt:Date.now()
  };
  statusData.unshift(newStatus);
  LS.set('kimbaraStatuses', statusData);
  renderStatusGrid();
  if(statusModalInstance) statusModalInstance.hide();
  alert('Estado publicado! Expira em 24h.');
}

function renderStatusGrid(){
  const grid = document.getElementById('statusGrid');
  grid.innerHTML = '';
  const myCard = document.createElement('div');
  myCard.className = 'status-card my-status';
  myCard.onclick = openCreateStatusModal;
  myCard.innerHTML = '<div class="text-center"><div class="plus-icon"><i class="fa-solid fa-plus"></i></div><div style="font-size:.85rem;font-weight:600">Criar estado</div></div>';
  grid.appendChild(myCard);

  const now = Date.now();
  statusData = statusData.filter(s=> (now - s.createdAt) < 86400000);
  LS.set('kimbaraStatuses', statusData);

  statusData.forEach(s=>{
    const card = document.createElement('div');
    card.className = 'status-card';
    card.innerHTML = `
      <div class="status-img" style="background:${s.bg};display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden">
        ${s.image ? `<img src="${s.image}" style="width:100%;height:100%;object-fit:cover">` : `<img src="${s.avatar}" style="width:70px;height:70px;border-radius:50%;border:3px solid rgba(255,255,255,.6);object-fit:cover">`}
        ${s.text ? `<div style="position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,.7));color:#fff;padding:8px;font-size:.75rem">${escapeHTML(s.text)}</div>` : ''}
      </div>
      <div class="status-info"><div class="status-name">${escapeHTML(s.name)}</div><div class="status-time">${s.time}</div></div>
      ${s.own ? `<button class="delete-status" onclick="event.stopPropagation(); deleteStatus('${s.id}')"><i class="fa-solid fa-xmark"></i></button>` : ''}
    `;
    card.onclick = ()=> alert(`Estado de ${s.name}\n${s.text || ''}\nPartilhado ${s.time}. Expira em 24h.`);
    grid.appendChild(card);
  });
}

function deleteStatus(id){
  if(!confirm('Excluir este estado?')) return;
  statusData = statusData.filter(s=>s.id !== id);
  LS.set('kimbaraStatuses', statusData);
  renderStatusGrid();
}

/* ============================================================
   FEED
   ============================================================ */
function renderFeed(){
  const container = document.getElementById('feedPosts');
  container.innerHTML = '';
  feedPosts.forEach(p=>{
    const post = document.createElement('div');
    post.className = 'feed-post';
    post.innerHTML = `
      <div class="feed-post-header">
        <img src="${p.avatar}" alt="${p.author}">
        <div><div class="post-author">${escapeHTML(p.author)}</div><div class="post-time">${p.time}</div></div>
      </div>
      <div class="feed-post-body">${escapeHTML(p.text)}${p.image ? `<img src="${p.image}" alt="post">` : ''}</div>
      <div class="feed-post-actions">
        <button class="${p.liked ? 'liked' : ''}" onclick="toggleLike('${p.id}')"><i class="fa-${p.liked ? 'solid' : 'regular'} fa-heart"></i> ${p.likes}</button>
        <button onclick="toggleComments('${p.id}')"><i class="fa-regular fa-comment"></i> ${p.comments.length}</button>
        <button onclick="alert('Partilhado!')"><i class="fa-solid fa-share"></i></button>
      </div>
      <div class="feed-comments" id="comments_${p.id}">
        ${p.comments.map(c=>`<div class="feed-comment"><div><b>${escapeHTML(c.author)}</b> ${escapeHTML(c.text)}</div></div>`).join('')}
        <div class="comment-input-row">
          <input type="text" placeholder="Escrever comentário..." onkeydown="if(event.key==='Enter') addComment('${p.id}', this)">
        </div>
      </div>
    `;
    container.appendChild(post);
  });
}

function publishPost(){
  const text = document.getElementById('postInput').value.trim();
  if(!text) { alert('Escreva algo.'); return; }
  const newPost = {
    id:'p_'+Date.now(),
    author:userProfile.name,
    avatar:userProfile.avatar,
    text,
    image:pendingPostImage,
    time:'Agora',
    likes:0,
    liked:false,
    comments:[]
  };
  feedPosts.unshift(newPost);
  LS.set('kimbaraPosts', feedPosts);
  document.getElementById('postInput').value = '';
  pendingPostImage = null;
  document.getElementById('postImgPreview').innerHTML = '';
  renderFeed();
  alert('Publicado!');
}

let pendingPostImage = null;
function previewPostImage(e){
  const f = e.target.files[0];
  if(!f) return;
  const reader = new FileReader();
  reader.onload = ev=>{
    pendingPostImage = ev.target.result;
    document.getElementById('postImgPreview').innerHTML = `<img src="${ev.target.result}" style="max-height:120px;border-radius:8px">`;
  };
  reader.readAsDataURL(f);
}

function toggleLike(postId){
  const p = feedPosts.find(x=>x.id === postId);
  if(!p) return;
  p.liked = !p.liked;
  p.likes += p.liked ? 1 : -1;
  LS.set('kimbaraPosts', feedPosts);
  renderFeed();
}

function toggleComments(postId){
  document.getElementById('comments_'+postId)?.classList.toggle('visible');
}

function addComment(postId, input){
  const text = input.value.trim();
  if(!text) return;
  const p = feedPosts.find(x=>x.id === postId);
  if(!p) return;
  p.comments.push({author:userProfile.name, text});
  input.value = '';
  LS.set('kimbaraPosts', feedPosts);
  renderFeed();
}

/* ============================================================
   CALLS
   ============================================================ */
let callModalInstance = null, callTimer = null, callSeconds = 0;

function startCall(type){
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(!conv) return;
  document.getElementById('callAvatar').src = conv.avatar;
  document.getElementById('callName').textContent = conv.name;
  document.getElementById('callStatus').textContent = type === 'video' ? 'Videochamada a iniciar...' : 'A chamar...';
  if(!callModalInstance) callModalInstance = new bootstrap.Modal(document.getElementById('callModal'), {backdrop:'static'});
  callModalInstance.show();
  callSeconds = 0;
  clearInterval(callTimer);
  callTimer = setInterval(()=>{
    callSeconds++;
    document.getElementById('callStatus').textContent = `Em chamada — ${Math.floor(callSeconds/60)}:${(callSeconds%60).toString().padStart(2,'0')}`;
  }, 1000);
}

function endCall(){
  clearInterval(callTimer);
  if(callModalInstance) callModalInstance.hide();
}

function toggleMute(btn){
  const i = btn.querySelector('i');
  i.classList.toggle('fa-microphone');
  i.classList.toggle('fa-microphone-slash');
}

function toggleSpeaker(btn){
  const i = btn.querySelector('i');
  i.classList.toggle('fa-volume-high');
  i.classList.toggle('fa-volume-xmark');
}

/* ============================================================
   GRAVAÇÃO
   ============================================================ */
function toggleRecording(){
  if(mediaRecorder && mediaRecorder.state === 'recording'){ stopAndSendRecording(); return; }
  startRecording();
}

function startRecording(){
  if(!navigator.mediaDevices?.getUserMedia){ alert('Navegador sem suporte.'); return; }
  navigator.mediaDevices.getUserMedia({audio:true}).then(stream=>{
    mediaRecorder = new MediaRecorder(stream);
    recordingChunks = [];
    mediaRecorder.ondataavailable = e=>{ if(e.data.size > 0) recordingChunks.push(e.data); };
    mediaRecorder.onstop = async ()=>{
      const conv = conversationsData.find(c=>c.id === currentChatId);
      if(conv){
        const t = new Date().toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'});
        const voiceText = '🎤 Mensagem de voz (' + formatDuration(recordingSeconds) + ')';
        conv.messages.push({id:'m_'+Date.now(),sender:'outgoing',text:voiceText,time:t,status:'sent',reactions:{}});
        conv.lastMessage = '🎤 Mensagem de voz';
        conv.time = t;
        await renderMessages(conv);
        renderChatList();
        saveAll();
      }
      stream.getTracks().forEach(t=>t.stop());
      recordingSeconds = 0;
      clearInterval(recordingInterval);
    };
    mediaRecorder.start();
    recordingSeconds = 0;
    recordingInterval = setInterval(()=>{ recordingSeconds++; }, 1000);
    const modal = new bootstrap.Modal(document.getElementById('recordingModal'), {backdrop:'static'});
    modal.show();
    const wave = document.getElementById('recordingWaveform');
    wave.innerHTML = '';
    for(let i=0;i<20;i++){
      const b = document.createElement('div');
      b.style.cssText = `width:4px;border-radius:2px;background:var(--wa-green-light);height:${8+Math.random()*24}px`;
      wave.appendChild(b);
    }
    clearInterval(window._recTimer);
    window._recTimer = setInterval(()=>{
      document.getElementById('recordingTimer').textContent = formatDuration(recordingSeconds);
    }, 500);
  }).catch(()=> alert('Sem acesso ao microfone.'));
}

function stopAndSendRecording(){
  if(mediaRecorder && mediaRecorder.state === 'recording') mediaRecorder.stop();
  const m = bootstrap.Modal.getInstance(document.getElementById('recordingModal'));
  if(m) m.hide();
  clearInterval(window._recTimer);
}

function cancelRecording(){
  if(mediaRecorder && mediaRecorder.state === 'recording'){
    mediaRecorder.onstop = null;
    mediaRecorder.stop();
    if(mediaRecorder.stream) mediaRecorder.stream.getTracks().forEach(t=>t.stop());
  }
  const m = bootstrap.Modal.getInstance(document.getElementById('recordingModal'));
  if(m) m.hide();
  clearInterval(window._recTimer);
  recordingSeconds = 0;
}

function formatDuration(s){ return Math.floor(s/60)+':'+(s%60).toString().padStart(2,'0'); }

/* ============================================================
   ANEXOS
   ============================================================ */
async function handleFileAttach(event){
  const file = event.target.files[0];
  if(!file) return;
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(!conv) return;
  const t = new Date().toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'});
  const size = (file.size/1024).toFixed(0) + ' KB';
  conv.messages.push({id:'m_'+Date.now(),sender:'outgoing',text:`📎 ${file.name} (${size})`,time:t,status:'sent',reactions:{}});
  conv.lastMessage = `📎 ${file.name}`;
  conv.time = t;
  await renderMessages(conv);
  renderChatList();
  saveAll();
  event.target.value = '';
}

/* ============================================================
   RENDER OUTROS PAINÉIS
   ============================================================ */
function renderCallsList(){
  const list = document.getElementById('callsList');
  list.innerHTML = '';
  callsData.forEach(c=>{
    const item = document.createElement('div');
    item.className = 'call-item';
    item.innerHTML = `
      <img src="${c.avatar}" alt="${c.name}" class="call-avatar">
      <div class="call-info">
        <div class="call-name">${escapeHTML(c.name)}</div>
        <div class="call-meta ${c.missed ? 'missed' : ''}">
          <i class="fa-solid ${c.missed ? 'fa-phone-slash' : (c.type === 'Efetuada' ? 'fa-arrow-up' : 'fa-arrow-down')}"></i>
          ${c.type} · ${c.time}${c.duration ? ' · ' + c.duration : ''}
        </div>
      </div>
      <button class="call-action" onclick="event.stopPropagation(); startCall('voice')"><i class="fa-solid fa-phone"></i></button>
    `;
    item.onclick = ()=> startCall('voice');
    list.appendChild(item);
  });
}

function renderContactsList(){
  const list = document.getElementById('contactsList');
  list.innerHTML = '';
  contactsData.forEach(c=>{
    const item = document.createElement('div');
    item.className = 'contact-item';
    item.innerHTML = `
      <img src="${c.avatar}" alt="${c.name}" class="contact-avatar">
      <div class="contact-info"><div class="contact-name">${escapeHTML(c.name)}</div><div class="contact-type">${escapeHTML(c.type)}</div></div>
      ${c.badge ? `<span class="contact-badge">${c.badge}</span>` : ''}
    `;
    item.onclick = ()=> alert(`Contacto: ${c.name}\nTipo: ${c.type}\n\nAções: enviar mensagem, ligar, ver perfil.`);
    list.appendChild(item);
  });
}

function renderGroupsList(){
  const list = document.getElementById('groupsList');
  list.innerHTML = '';
  groupsData.forEach(g=>{
    const item = document.createElement('div');
    item.className = 'group-item';
    const durLabel = g.duration > 0 ? ` · ${g.duration} dias` : '';
    item.innerHTML = `
      <div class="group-icon"><i class="${g.icon}"></i></div>
      <div class="group-info">
        <div class="group-name">${escapeHTML(g.name)}</div>
        <div class="group-meta">${escapeHTML(g.meta)} · ${escapeHTML(g.type)}${durLabel}</div>
      </div>
    `;
    item.onclick = ()=>{
      const conv = conversationsData.find(c=>c.id === g.id);
      if(conv){ openPanel('chats'); loadConversation(g.id); }
      else alert(`Grupo: ${g.name}\n${g.meta}`);
    };
    list.appendChild(item);
  });
}

/* ============================================================
   INFO PANEL EXTRAS
   ============================================================ */
function toggleInfoPanel(){ document.getElementById('infoPanel').classList.toggle('visible'); }
function toggleInfoSwitch(el){ el.classList.toggle('on'); }
function togglePinChat(el){
  el.classList.toggle('on');
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(conv){ conv.pinned = el.classList.contains('on'); renderChatList(); saveAll(); }
}
function clearChatHistory(){
  if(!confirm('Limpar histórico desta conversa?')) return;
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(!conv) return;
  conv.messages = [];
  conv.lastMessage = '';
  renderMessages(conv);
  renderChatList();
  saveAll();
}
function blockContact(){
  if(!confirm('Bloquear contacto? Não receberá mais mensagens.')) return;
  const conv = conversationsData.find(c=>c.id === currentChatId);
  if(conv){ conv.blocked = true; alert('Contacto bloqueado.'); }
}

/* ============================================================
   TEMA
   ============================================================ */
function toggleTheme(){
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  LS.set('kimbaraTheme', next);
  document.getElementById('themeIcon').className = next === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

function applyThemeFromStorage(){
  const saved = LS.get('kimbaraTheme', 'light');
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('themeIcon').className = saved === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
function closeMobileConversation(){
  document.getElementById('chatListPanel').classList.remove('mobile-hidden');
  document.getElementById('conversationPanel').classList.remove('mobile-visible');
}

window.addEventListener('resize', ()=>{
  if(window.innerWidth > 991){
    document.getElementById('chatListPanel').classList.remove('mobile-hidden');
    document.getElementById('conversationPanel').classList.remove('mobile-visible');
  }
});

/* ============================================================
   PERSISTÊNCIA
   ============================================================ */
function saveAll(){
  LS.set('kimbaraConvs', conversationsData);
  LS.set('kimbaraGroups', groupsData);
  LS.set('kimbaraStatuses', statusData);
  LS.set('kimbaraCalls', callsData);
  LS.set('kimbaraPosts', feedPosts);
  LS.set('kimbaraProfile', userProfile);
  saveProfessionalProfile();
}

function exportAllData(){
  const data = {
    profile:userProfile, conversations:conversationsData, groups:groupsData,
    statuses:statusData, calls:callsData, posts:feedPosts,
    professional:professionalProfile,
    exportedAt:new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `kimbara-backup-${Date.now()}.json`;
  a.click();
  alert('Backup exportado.');
}

function wipeAllData(){
  if(!confirm('Apagar TODOS os dados locais? Esta ação é irreversível.')) return;
  if(!confirm('Tem certeza absoluta?')) return;
  localStorage.clear();
  alert('Dados apagados. Recarregando...');
  location.reload();
}

/* ============================================================
   PROFESSIONALS — LÓGICA
   ============================================================ */
function profTabLabel(tab){
  return {overview:'Visão geral',profile:'Meu perfil',credentials:'Formação e credenciais',
    services:'Meus serviços',requests:'Solicitações',agenda:'Agenda',reviews:'Avaliações',
    verification:'Verificação',aiprof:'KIMBARA AI Pro',public:'Diretório público'}[tab] || tab;
}

function switchProfTab(tab){
  profTab = tab;
  document.querySelectorAll('#profSidebar .prof-nav-item').forEach(b=>{
    b.classList.toggle('active', b.dataset.pftab === tab);
  });
  renderProfTab(tab);
}

function renderProfTab(tab){
  const c = document.getElementById('profContent');
  if(!c) return;
  if(tab === 'overview') c.innerHTML = renderProfOverview();
  else if(tab === 'profile') c.innerHTML = renderProfProfile();
  else if(tab === 'credentials') c.innerHTML = renderProfCredentials();
  else if(tab === 'services') c.innerHTML = renderProfServices();
  else if(tab === 'requests') c.innerHTML = renderProfRequests();
  else if(tab === 'agenda') c.innerHTML = renderProfAgenda();
  else if(tab === 'reviews') c.innerHTML = renderProfReviews();
  else if(tab === 'verification') c.innerHTML = renderProfVerification();
  else if(tab === 'aiprof') c.innerHTML = renderProfAI();
  else if(tab === 'public') c.innerHTML = renderProfDirectory();
}

function profCompletion(){
  const p = professionalProfile;
  let done = 0;
  if(p.name && p.title) done++;
  if(p.bio) done++;
  if(p.documents && p.documents.length > 0) done++;
  if(p.services && p.services.length > 0) done++;
  if(p.verification === 'verified') done++;
  return Math.round((done/5)*100);
}

function renderProfOverview(){
  const p = professionalProfile;
  const pct = profCompletion();
  const verifLabel = {incomplete:'Perfil incompleto',pending:'Em verificação',verified:'Profissional verificado',rejected:'Documentação pendente'}[p.verification];
  const verifColor = {incomplete:'#667781',pending:'#f59e0b',verified:'#059669',rejected:'#dc3545'}[p.verification];
  const requests = (p.requests||[]).filter(r=>r.status === 'new').length;
  const upcoming = (p.requests||[]).filter(r=>r.status === 'scheduled').length;
  const services = (p.services||[]).length;
  const ratings = (p.reviews||[]);
  const avg = ratings.length ? (ratings.reduce((s,r)=>s+r.rating,0)/ratings.length).toFixed(1) : null;

  return `
    <div class="prof-progress-card">
      <h6>Progresso do perfil</h6>
      <div class="prof-progress-bar"><div class="fill" style="width:${pct}%"></div></div>
      <div style="font-size:.75rem;color:var(--wa-text-secondary)">${pct}% concluído</div>
      <div class="prof-steps">
        <span class="prof-step ${p.name && p.title ? 'done' : 'current'}">Dados pessoais</span>
        <span class="prof-step ${p.documents && p.documents.length ? 'done' : ''}">Formação</span>
        <span class="prof-step ${p.verification === 'verified' ? 'done' : (p.verification === 'pending' ? 'current' : '')}">Verificação</span>
        <span class="prof-step ${p.services && p.services.length ? 'done' : ''}">Serviços</span>
        <span class="prof-step ${p.verification === 'verified' ? 'done' : ''}">Publicação</span>
      </div>
      ${!p.completed ? '<div class="mt-2"><button class="btn btn-sm btn-success rounded-pill" onclick="openProfessionalWizard()"><i class="fa-solid fa-id-card me-1"></i> Completar perfil</button></div>' : ''}
    </div>

    <div class="prof-kpis">
      <div class="prof-kpi" onclick="switchProfTab('profile')">
        <div class="kpi-icon" style="background:rgba(5,150,105,.12);color:var(--kimbara-accent)"><i class="fa-solid fa-user-check"></i></div>
        <div class="kpi-value">${pct}%</div>
        <div class="kpi-label">Perfil profissional</div>
      </div>
      <div class="prof-kpi" onclick="switchProfTab('verification')">
        <div class="kpi-icon" style="background:rgba(245,158,11,.12);color:#f59e0b"><i class="fa-solid fa-shield-halved"></i></div>
        <div class="kpi-value" style="font-size:.9rem;color:${verifColor}">${verifLabel}</div>
        <div class="kpi-label">Estado de verificação</div>
      </div>
      <div class="prof-kpi" onclick="switchProfTab('requests')">
        <div class="kpi-icon" style="background:rgba(37,211,102,.12);color:var(--wa-green-light)"><i class="fa-solid fa-inbox"></i></div>
        <div class="kpi-value">${requests}</div>
        <div class="kpi-label">Solicitações recebidas</div>
        ${requests === 0 ? '<div class="kpi-hint">Nenhuma solicitação no momento.</div>' : ''}
      </div>
      <div class="prof-kpi" onclick="switchProfTab('agenda')">
        <div class="kpi-icon" style="background:rgba(124,58,237,.12);color:var(--kimbara-purple)"><i class="fa-regular fa-calendar-check"></i></div>
        <div class="kpi-value">${upcoming}</div>
        <div class="kpi-label">Próximos atendimentos</div>
        ${upcoming === 0 ? '<div class="kpi-hint">Sem atendimentos agendados.</div>' : ''}
      </div>
      <div class="prof-kpi" onclick="switchProfTab('services')">
        <div class="kpi-icon" style="background:rgba(29,155,240,.12);color:#1d9bf0"><i class="fa-solid fa-briefcase"></i></div>
        <div class="kpi-value">${services}</div>
        <div class="kpi-label">Serviços publicados</div>
        ${services === 0 ? '<div class="kpi-hint">Ainda não publicou serviços.</div>' : ''}
      </div>
      <div class="prof-kpi" onclick="switchProfTab('reviews')">
        <div class="kpi-icon" style="background:rgba(220,53,69,.12);color:#dc3545"><i class="fa-solid fa-star"></i></div>
        <div class="kpi-value">${avg || '—'}</div>
        <div class="kpi-label">Avaliação dos utentes</div>
        ${!avg ? '<div class="kpi-hint">Sem avaliações ainda.</div>' : ''}
      </div>
    </div>

    <div class="prof-section">
      <h5><i class="fa-solid fa-circle-info" style="color:var(--wa-green-light)"></i> Bem-vindo ao teu espaço profissional</h5>
      <p style="font-size:.82rem;color:var(--wa-text-secondary);line-height:1.6">Completa o teu perfil, submete as credenciais necessárias à verificação e publica os serviços que estás habilitado a prestar. A plataforma distingue a profissão declarada da profissão efetivamente verificada — o selo de verificação só é atribuído após análise efetiva.</p>
    </div>
  `;
}

function renderProfProfile(){
  const p = professionalProfile;
  return `
    <div class="prof-section">
      <h5><i class="fa-solid fa-id-badge" style="color:var(--wa-green-light)"></i> Identificação profissional</h5>
      ${p.name ? `
        <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px">
          <img src="${p.photo || userProfile.avatar}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid var(--wa-teal)">
          <div>
            <div style="font-weight:700;font-size:1rem">${escapeHTML(p.name)}</div>
            <div style="font-size:.82rem;color:var(--wa-text-secondary)">${escapeHTML(p.title || '')}${p.specialty ? ' · ' + escapeHTML(p.specialty) : ''}</div>
            <div style="font-size:.75rem;color:var(--wa-text-secondary);margin-top:2px"><i class="fa-solid fa-location-dot me-1"></i>${escapeHTML(p.municipality || '')}${p.province ? ', ' + escapeHTML(p.province) : ''}${p.country ? ', ' + escapeHTML(p.country) : ''}</div>
          </div>
        </div>
      ` : '<div class="prof-empty"><i class="fa-solid fa-id-card"></i>Perfil ainda não preenchido.<br><button class="btn btn-sm btn-success rounded-pill mt-2" onclick="openProfessionalWizard()">Criar perfil</button></div>'}
      ${p.bio ? `<p style="font-size:.82rem;color:var(--wa-text-secondary);line-height:1.6">${escapeHTML(p.bio)}</p>` : ''}
      ${p.name ? `<button class="btn btn-sm btn-outline-secondary rounded-pill mt-2" onclick="openProfessionalWizard()"><i class="fa-solid fa-pen me-1"></i> Editar dados</button>` : ''}
    </div>
    ${p.name ? `
    <div class="prof-section">
      <h5><i class="fa-solid fa-language" style="color:var(--wa-green-light)"></i> Idiomas e modalidades</h5>
      <div style="font-size:.82rem;color:var(--wa-text-secondary)"><b>Idiomas:</b> ${escapeHTML(p.languages || '—')}</div>
    </div>
    <div class="prof-section">
      <h5><i class="fa-solid fa-list-check" style="color:var(--wa-green-light)"></i> Áreas de atuação</h5>
      ${(p.specialties && p.specialties.length) ? `<div class="pub-tags">${p.specialties.map(s=>`<span class="pub-tag">${escapeHTML(s)}</span>`).join('')}</div>` : '<div class="prof-empty" style="padding:8px"><i class="fa-solid fa-tags"></i>Sem áreas selecionadas.</div>'}
    </div>
    ` : ''}
  `;
}

function renderProfCredentials(){
  const p = professionalProfile;
  return `
    <div class="prof-section">
      <h5><i class="fa-solid fa-graduation-cap" style="color:var(--wa-green-light)"></i> Formação e qualificações</h5>
      ${(p.qualifications && p.qualifications.length) ? p.qualifications.map(q=>`
        <div class="prof-verif-row"><i class="fa-solid fa-certificate" style="color:var(--wa-green-light)"></i><div><b>${escapeHTML(q.course)}</b><div style="font-size:.72rem;color:var(--wa-text-secondary)">${escapeHTML(q.institution)} · ${q.year}</div></div><span class="verif-status" style="background:rgba(37,211,102,.12);color:var(--wa-green-light)">Declarada</span></div>
      `).join('') : '<div class="prof-empty"><i class="fa-solid fa-graduation-cap"></i>Nenhuma qualificação registada.<br><button class="btn btn-sm btn-success rounded-pill mt-2" onclick="openProfessionalWizard(1)">Adicionar formação</button></div>'}
    </div>
    <div class="prof-section">
      <h5><i class="fa-solid fa-file-shield" style="color:var(--wa-green-light)"></i> Documentos comprovativos</h5>
      ${(p.documents && p.documents.length) ? p.documents.map(d=>`
        <div class="prof-verif-row"><i class="fa-solid fa-file-lines" style="color:var(--wa-green-light)"></i><div><b>${escapeHTML(d.name)}</b><div style="font-size:.72rem;color:var(--wa-text-secondary)">${escapeHTML(d.type || 'Documento')}</div></div><span class="verif-status" style="background:rgba(245,158,11,.12);color:#f59e0b">${d.status || 'Submetido'}</span></div>
      `).join('') : '<div class="prof-empty"><i class="fa-solid fa-file-circle-plus"></i>Nenhum documento submetido.<br><button class="btn btn-sm btn-success rounded-pill mt-2" onclick="openProfessionalWizard(1)">Submeter documentos</button></div>'}
    </div>
    <div class="prof-section">
      <h5><i class="fa-solid fa-id-card" style="color:var(--wa-green-light)"></i> Registo profissional</h5>
      <div style="font-size:.82rem;color:var(--wa-text-secondary)"><b>Cédula/registo:</b> ${escapeHTML(p.license || 'Não indicado')}</div>
    </div>
  `;
}

function renderProfServices(){
  const p = professionalProfile;
  return `
    <div class="prof-section">
      <h5><i class="fa-solid fa-briefcase" style="color:var(--wa-green-light)"></i> Serviços publicados</h5>
      ${(p.services && p.services.length) ? p.services.map(s=>`
        <div class="prof-service-card">
          <div class="svc-name">${escapeHTML(s.name)}</div>
          <div class="svc-desc">${escapeHTML(s.description || '')}</div>
          <div class="svc-meta">
            <span><i class="fa-solid fa-users"></i>${escapeHTML(s.audience || '—')}</span>
            <span><i class="fa-solid fa-wifi"></i>${escapeHTML(s.mode || '—')}</span>
            <span><i class="fa-regular fa-clock"></i>${escapeHTML(s.duration || '—')}</span>
            <span><i class="fa-solid fa-money-bill"></i>${escapeHTML(s.price || 'A combinar')}</span>
          </div>
          <div class="svc-actions">
            <button class="btn btn-sm btn-outline-secondary" onclick="editService('${s.id}')"><i class="fa-solid fa-pen me-1"></i>Editar</button>
            <button class="btn btn-sm btn-outline-danger" onclick="removeService('${s.id}')"><i class="fa-solid fa-trash me-1"></i>Remover</button>
          </div>
        </div>
      `).join('') : '<div class="prof-empty"><i class="fa-solid fa-briefcase"></i>Nenhum serviço publicado.<br><button class="btn btn-sm btn-success rounded-pill mt-2" onclick="openServiceModal()"><i class="fa-solid fa-plus me-1"></i>Publicar serviço</button></div>'}
      ${(p.services && p.services.length) ? '<div class="mt-2"><button class="btn btn-sm btn-success rounded-pill" onclick="openServiceModal()"><i class="fa-solid fa-plus me-1"></i>Adicionar serviço</button></div>' : ''}
    </div>
  `;
}

function renderProfRequests(){
  const p = professionalProfile;
  const groups = {new:'Novas solicitações',scheduled:'Atendimentos agendados',history:'Histórico'};
  let html = '';
  for(const [key,label] of Object.entries(groups)){
    const items = (p.requests||[]).filter(r=>r.status === key);
    html += `<div class="prof-section"><h5><i class="fa-solid fa-inbox" style="color:var(--wa-green-light)"></i> ${label}</h5>`;
    if(!items.length){
      html += `<div class="prof-empty"><i class="fa-solid fa-inbox"></i>Nenhum registo nesta secção.</div>`;
    } else {
      items.forEach(r=>{
        const badge = {new:'#f59e0b',scheduled:'#059669',history:'#667781'}[key];
        html += `<div class="prof-request-item">
          <img src="${r.avatar || userProfile.avatar}" alt="">
          <div class="req-info"><div class="req-name">${escapeHTML(r.person)}</div><div class="req-meta">${escapeHTML(r.service)} · ${escapeHTML(r.date)} · ${escapeHTML(r.mode || 'Online')}</div></div>
          <span class="req-badge" style="background:${badge}22;color:${badge}">${{new:'Nova',scheduled:'Agendada',history:'Concluída'}[key]}</span>
        </div>`;
      });
    }
    html += `</div>`;
  }
  return html;
}

function renderProfAgenda(){
  const days = ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
  let html = `<div class="prof-section"><h5><i class="fa-regular fa-calendar-days" style="color:var(--wa-green-light)"></i> Disponibilidade semanal</h5>`;
  html += `<div class="prof-agenda-grid">` + days.map(d=>`<div class="prof-agenda-day">${d}</div>`).join('') + `</div>`;
  html += `<div class="prof-agenda-grid">`;
  for(let i=0;i<7;i++){
    const busy = [0,2,3,5].includes(i);
    html += `<div class="prof-agenda-cell ${busy ? 'busy' : ''}" onclick="toggleAgendaDay(${i})">${busy ? '<i class="fa-solid fa-check"></i>' : '<span style="opacity:.4">Livre</span>'}</div>`;
  }
  html += `</div>`;
  html += `<p style="font-size:.75rem;color:var(--wa-text-secondary);margin-top:10px">Clique num dia para alternar disponibilidade. Atendimentos confirmados aparecem na agenda do cidadão.</p>`;
  html += `</div>`;
  return html;
}

function renderProfReviews(){
  const p = professionalProfile;
  return `
    <div class="prof-section">
      <h5><i class="fa-solid fa-star" style="color:#f59e0b"></i> Avaliações dos utentes</h5>
      ${(p.reviews && p.reviews.length) ? p.reviews.map(r=>`
        <div class="prof-request-item" style="flex-direction:column;align-items:flex-start">
          <div style="display:flex;align-items:center;gap:8px;width:100%">
            <div style="font-weight:600;font-size:.82rem">${escapeHTML(r.author)}</div>
            <div style="margin-left:auto;color:#f59e0b;font-size:.8rem">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
          </div>
          <div style="font-size:.75rem;color:var(--wa-text-secondary);margin-top:4px">${escapeHTML(r.text)}</div>
        </div>
      `).join('') : '<div class="prof-empty"><i class="fa-solid fa-star"></i>Sem avaliações ainda. As avaliações só aparecem após atendimentos concluídos e verificados.</div>'}
    </div>
  `;
}

function renderProfVerification(){
  const p = professionalProfile;
  const verifLabel = {incomplete:'Perfil incompleto',pending:'Em verificação',verified:'Profissional verificado',rejected:'Documentação pendente'}[p.verification];
  const verifColor = {incomplete:'#667781',pending:'#f59e0b',verified:'#059669',rejected:'#dc3545'}[p.verification];
  return `
    <div class="prof-section">
      <h5><i class="fa-solid fa-shield-halved" style="color:var(--wa-green-light)"></i> Estado de verificação</h5>
      <div style="padding:12px;border-radius:10px;background:${verifColor}15;border:1px solid ${verifColor}40;margin-bottom:14px">
        <div style="font-weight:700;color:${verifColor};font-size:.9rem">${verifLabel}</div>
        <div style="font-size:.75rem;color:var(--wa-text-secondary);margin-top:2px">A verificação confirma a identidade e as credenciais definidas pela política. Confirmar identidade não equivale a confirmar qualificações ou autorização para exercer profissão regulamentada.</div>
      </div>
      <div class="prof-verif-row"><i class="fa-solid fa-user-check" style="color:${p.name ? 'var(--wa-green-light)' : 'var(--wa-text-secondary)'}"></i><div>Identidade</div><span class="verif-status" style="background:var(--wa-sidebar);color:var(--wa-text-secondary)">${p.name ? 'Declarada' : 'Pendente'}</span></div>
      <div class="prof-verif-row"><i class="fa-solid fa-file-shield" style="color:${p.documents && p.documents.length ? 'var(--wa-green-light)' : 'var(--wa-text-secondary)'}"></i><div>Documentos</div><span class="verif-status" style="background:var(--wa-sidebar);color:var(--wa-text-secondary)">${p.documents && p.documents.length ? p.documents.length + ' submetido(s)' : 'Nenhum'}</span></div>
      <div class="prof-verif-row"><i class="fa-solid fa-certificate" style="color:${p.verification === 'verified' ? 'var(--wa-green-light)' : 'var(--wa-text-secondary)'}"></i><div>Credenciais</div><span class="verif-status" style="background:var(--wa-sidebar);color:var(--wa-text-secondary)">${p.verification === 'verified' ? 'Verificadas' : 'Em análise'}</span></div>
      <div class="mt-2 d-flex gap-2 flex-wrap">
        <button class="btn btn-sm btn-success rounded-pill" onclick="requestVerification()"><i class="fa-solid fa-paper-plane me-1"></i>Submeter para verificação</button>
        <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="reportProfile()"><i class="fa-solid fa-flag me-1"></i>Denunciar perfil</button>
      </div>
    </div>
  `;
}

function renderProfAI(){
  return `
    <div class="prof-section">
      <h5><i class="fa-solid fa-robot" style="color:var(--kimbara-accent)"></i> KIMBARA AI Pro — Assistente do profissional</h5>
      <p style="font-size:.82rem;color:var(--wa-text-secondary);line-height:1.6">A IA ajuda em tarefas administrativas. Não substitui avaliação clínica, julgamento profissional nem a relação entre profissional e paciente. Não diagnostica nem prescreve. Dados de pacientes exigem regras específicas de acesso e minimização.</p>
      <div class="prof-ai-suggestions">
        <button onclick="profAISend('Redigir descrição do meu serviço')">Redigir descrição</button>
        <button onclick="profAISend('Organizar a minha agenda')">Organizar agenda</button>
        <button onclick="profAISend('Preparar mensagem administrativa')">Mensagem administrativa</button>
        <button onclick="profAISend('Resumir documento autorizado')">Resumir documento</button>
        <button onclick="profAISend('Criar lembrete de compromisso')">Criar lembrete</button>
      </div>
      <div id="profAIResult" style="margin-top:12px"></div>
    </div>
  `;
}

function profAISend(prompt){
  const el = document.getElementById('profAIResult');
  if(!el) return;
  el.innerHTML = '<div class="prof-empty" style="padding:10px"><i class="fa-solid fa-spinner fa-spin"></i>A processar...</div>';
  setTimeout(()=>{
    const responses = {
      'Redigir descrição do meu serviço':'Sugestão de descrição: “Atendimento profissional focado no acolhimento, escuta ativa e orientação responsável, respeitando os limites das competências e os princípios éticos da profissão.” Pode ajustar ao seu serviço.',
      'Organizar a minha agenda':'Sugestão: reserve blocos de 45 minutos com 10 minutos de intervalo; mantenha 2 blocos livres por dia para pedidos urgentes; evite mais de 5 atendimentos seguidos.',
      'Preparar mensagem administrativa':'Modelo: “Olá [nome], confirmamos o seu atendimento em [data] às [hora], na modalidade [online/presencial]. Em caso de impossibilidade, agradecemos aviso com 24h de antecedência. Obrigado.”',
      'Resumir documento autorizado':'Cole o documento autorizado no campo de mensagem. A IA resume apenas conteúdo não identificável, sem extrair dados sensíveis de pacientes.',
      'Criar lembrete de compromisso':'Lembrete criado: “Revisão de processos administrativos” — amanhã às 09:00. Será notificado 15 minutos antes.'
    };
    el.innerHTML = `<div class="prof-service-card" style="margin:0"><div class="svc-desc" style="margin:0">${responses[prompt] || 'Não foi possível gerar sugestão.'}</div></div>`;
  }, 600);
}

function renderProfDirectory(){
  return `
    <div class="prof-section">
      <h5><i class="fa-solid fa-magnifying-glass" style="color:var(--wa-green-light)"></i> Diretório público de profissionais</h5>
      <div class="prof-search-bar">
        <input type="text" id="dirSearch" placeholder="Pesquisar por nome, especialidade..." oninput="filterDirectory()">
        <select id="dirSpecialty" onchange="filterDirectory()"><option value="">Todas as especialidades</option><option>Psicologia clínica</option><option>Enfermagem comunitária</option><option>Serviço social</option></select>
        <select id="dirMode" onchange="filterDirectory()"><option value="">Todas as modalidades</option><option>Online</option><option>Presencial</option></select>
      </div>
      <div id="directoryList">${publicProfessionalsSeed.map(renderPublicProCard).join('')}</div>
    </div>
  `;
}

function renderPublicProCard(p){
  return `
    <div class="prof-public-card" data-name="${p.name.toLowerCase()}" data-specialty="${p.specialty.toLowerCase()}" data-mode="${p.tags.join(' ').toLowerCase()}">
      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt="">
      <div class="pub-info">
        <div class="pub-name">${escapeHTML(p.name)} ${p.verified ? '<span class="prof-verified-badge"><i class="fa-solid fa-circle-check"></i> Verificado</span>' : '<span style="font-size:.65rem;color:#f59e0b">Em análise</span>'}</div>
        <div class="pub-title">${escapeHTML(p.title)} · ${escapeHTML(p.specialty)}</div>
        <div class="pub-bio">${escapeHTML(p.bio)}</div>
        <div class="pub-tags">${p.tags.map(t=>`<span class="pub-tag">${escapeHTML(t)}</span>`).join('')}</div>
        <div class="pub-title"><i class="fa-solid fa-location-dot me-1"></i>${escapeHTML(p.location)} · <i class="fa-solid fa-language me-1"></i>${escapeHTML(p.languages)}${p.rate ? ' · <i class="fa-solid fa-star" style="color:#f59e0b"></i> ' + p.rate : ''}</div>
        <div class="pub-actions">
          <button class="btn btn-sm btn-success" onclick="requestProfessionalService('${p.id}')"><i class="fa-solid fa-hand-holding-heart me-1"></i>Solicitar atendimento</button>
          <button class="btn btn-sm btn-outline-secondary" onclick="alert('Mensagem enviada ao profissional.')"><i class="fa-regular fa-comment me-1"></i>Mensagem</button>
          <button class="btn btn-sm btn-outline-secondary" onclick="alert('Guardado nos favoritos.')"><i class="fa-regular fa-bookmark me-1"></i>Guardar</button>
        </div>
      </div>
    </div>
  `;
}

function filterDirectory(){
  const q = (document.getElementById('dirSearch')?.value || '').toLowerCase();
  const sp = (document.getElementById('dirSpecialty')?.value || '').toLowerCase();
  const md = (document.getElementById('dirMode')?.value || '').toLowerCase();
  document.querySelectorAll('#directoryList .prof-public-card').forEach(card=>{
    const okName = card.dataset.name.includes(q) || card.dataset.specialty.includes(q);
    const okSp = !sp || card.dataset.specialty.includes(sp);
    const okMd = !md || card.dataset.mode.includes(md);
    card.style.display = (okName && okSp && okMd) ? '' : 'none';
  });
}

function requestProfessionalService(id){
  const pro = publicProfessionalsSeed.find(p=>p.id === id);
  if(!pro) return;
  alert(`Solicitação enviada a ${pro.name}.\nServiço: ${pro.services[0]}\nModalidade: ${pro.tags.find(t=>t==='Online')?'Online':'Presencial'}\n\nO profissional irá analisar e responder.`);
}

/* ============================================================
   WIZARD PROFISSIONAL
   ============================================================ */
function openProfessionalWizard(step){
  profWizardStep = step || 0;
  profWizardDraft = JSON.parse(JSON.stringify(professionalProfile));
  document.getElementById('professionalWizard').classList.add('visible');
  renderWizard();
}

function closeProfessionalWizard(){
  document.getElementById('professionalWizard').classList.remove('visible');
}

function renderWizard(){
  const dots = document.getElementById('wizardDots');
  const label = document.getElementById('wizardStepLabel');
  const body = document.getElementById('wizardBody');
  const backBtn = document.getElementById('wizardBackBtn');
  const nextBtn = document.getElementById('wizardNextBtn');
  if(!dots || !body) return;

  dots.innerHTML = '';
  for(let i=0;i<profWizardTotal;i++){
    const d = document.createElement('div');
    d.className = 'step-dot' + (i < profWizardStep ? ' done' : (i === profWizardStep ? ' current' : ''));
    dots.appendChild(d);
  }
  label.textContent = `Etapa ${profWizardStep+1} de ${profWizardTotal}`;
  backBtn.style.visibility = profWizardStep === 0 ? 'hidden' : 'visible';
  nextBtn.textContent = profWizardStep === profWizardTotal-1 ? 'Concluir' : 'Seguinte';

  const p = profWizardDraft;

  if(profWizardStep === 0){
    body.innerHTML = `
      <h5>Vamos conhecer-te.</h5>
      <p class="wizard-sub">Dados de identificação profissional. A profissão declarada será distinguida da profissão verificada.</p>
      <div class="mb-2"><label class="form-label small fw-semibold">Nome completo *</label><input class="form-control form-control-sm" id="wzName" value="${escapeHTML(p.name||'')}"></div>
      <div class="mb-2"><label class="form-label small fw-semibold">Fotografia profissional (URL)</label><input class="form-control form-control-sm" id="wzPhoto" value="${escapeHTML(p.photo||'')}" placeholder="https://..."></div>
      <div class="mb-2"><label class="form-label small fw-semibold">Título profissional *</label><select class="form-select form-select-sm" id="wzTitle">
        <option value="">Selecionar...</option>
        ${['Psicólogo(a)','Médico(a)','Enfermeiro(a)','Nutricionista','Fisioterapeuta','Assistente Social','Advogado(a)','Educador(a)','Professor(a)'].map(t=>`<option ${p.title===t?'selected':''}>${t}</option>`).join('')}
      </select></div>
      <div class="mb-2"><label class="form-label small fw-semibold">Especialidade</label><input class="form-control form-control-sm" id="wzSpecialty" value="${escapeHTML(p.specialty||'')}"></div>
      <div class="mb-2"><label class="form-label small fw-semibold">Nº de cédula/registo profissional</label><input class="form-control form-control-sm" id="wzLicense" value="${escapeHTML(p.license||'')}"></div>
      <div class="row g-2">
        <div class="col-6"><label class="form-label small fw-semibold">País</label><input class="form-control form-control-sm" id="wzCountry" value="${escapeHTML(p.country||'Angola')}"></div>
        <div class="col-6"><label class="form-label small fw-semibold">Província</label><input class="form-control form-control-sm" id="wzProvince" value="${escapeHTML(p.province||'')}"></div>
        <div class="col-6"><label class="form-label small fw-semibold">Município</label><input class="form-control form-control-sm" id="wzMunicipality" value="${escapeHTML(p.municipality||'')}"></div>
        <div class="col-6"><label class="form-label small fw-semibold">Idiomas</label><input class="form-control form-control-sm" id="wzLanguages" value="${escapeHTML(p.languages||'Português')}"></div>
      </div>
      <div class="mb-2 mt-2"><label class="form-label small fw-semibold">Biografia profissional</label><textarea class="form-control form-control-sm" id="wzBio" rows="3" maxlength="500">${escapeHTML(p.bio||'')}</textarea></div>
    `;
  } else if(profWizardStep === 1){
    body.innerHTML = `
      <h5>Apresenta as tuas qualificações.</h5>
      <p class="wizard-sub">Adiciona formação e faz upload dos documentos comprovativos (máx. 2 MB por ficheiro). O carregamento não significa validação — o selo é atribuído após análise.</p>
      <div class="mb-2"><label class="form-label small fw-semibold">Instituição de formação</label><input class="form-control form-control-sm" id="wzInst" placeholder="Ex.: Universidade Agostinho Neto"></div>
      <div class="mb-2"><label class="form-label small fw-semibold">Curso / grau académico</label><input class="form-control form-control-sm" id="wzCourse" placeholder="Ex.: Licenciatura em Psicologia"></div>
      <div class="mb-2"><label class="form-label small fw-semibold">Ano de conclusão</label><input class="form-control form-control-sm" id="wzYear" placeholder="Ex.: 2020"></div>
      <div class="mb-2"><label class="form-label small fw-semibold">Documento comprovativo (upload — máx. 2 MB)</label>
        <input type="file" class="form-control form-control-sm" id="wzDocFile" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx">
        <div class="form-text">PDF, JPG ou PNG. Cada documento ≤ 2 MB.</div>
      </div>
      <button class="btn btn-sm btn-outline-success rounded-pill mt-2" onclick="wizardAddQualification()"><i class="fa-solid fa-plus me-1"></i>Adicionar qualificação + documento</button>
      <div class="mt-3">
        ${(p.qualifications && p.qualifications.length) ? p.qualifications.map((q,i)=>`
          <div class="prof-verif-row"><i class="fa-solid fa-certificate" style="color:var(--wa-green-light)"></i><div><b>${escapeHTML(q.course)}</b><div style="font-size:.72rem;color:var(--wa-text-secondary)">${escapeHTML(q.institution)} · ${q.year}${q.docName ? ' · 📎 ' + escapeHTML(q.docName) : ''}</div></div><button class="btn btn-sm btn-outline-danger rounded-pill" onclick="wizardRemoveQualification(${i})">Remover</button></div>
        `).join('') : '<div class="prof-empty" style="padding:8px"><i class="fa-solid fa-graduation-cap"></i>Ainda sem qualificações adicionadas.</div>'}
      </div>
    `;
  } else if(profWizardStep === 2){
    body.innerHTML = `
      <h5>Em que áreas podes ajudar?</h5>
      <p class="wizard-sub">As áreas devem corresponder à tua profissão e habilitação. A plataforma não permite prestar serviços regulamentados sem requisitos aplicáveis.</p>
      <div class="row g-2">
        ${['Apoio psicológico','Psicologia clínica','Psicologia educacional','Psicologia organizacional','Medicina','Enfermagem','Nutrição','Fisioterapia','Serviço social','Orientação social','Apoio a famílias vulneráveis','Explicações e apoio escolar','Orientação académica','Formação profissional','Advocacia','Orientação jurídica'].map(a=>`
          <div class="col-6"><div class="form-check"><input class="form-check-input wz-area" type="checkbox" value="${a}" id="wzArea_${a.replace(/\s/g,'_')}" ${(p.specialties||[]).includes(a)?'checked':''}><label class="form-check-label small" for="wzArea_${a.replace(/\s/g,'_')}">${a}</label></div></div>
        `).join('')}
      </div>
    `;
  } else if(profWizardStep === 3){
    body.innerHTML = `
      <h5>Como pretendes ajudar?</h5>
      <p class="wizard-sub">Define os serviços que ofereces. Cada serviço tem ficha própria. Podes publicar vários, desde que compatíveis com as qualificações.</p>
      <button class="btn btn-sm btn-success rounded-pill mb-3" onclick="wizardQuickAddService()"><i class="fa-solid fa-plus me-1"></i>Adicionar serviço de exemplo</button>
      <div>
        ${(p.services && p.services.length) ? p.services.map((s,i)=>`
          <div class="prof-service-card"><div class="svc-name">${escapeHTML(s.name)}</div><div class="svc-desc">${escapeHTML(s.description||'')}</div><div class="svc-meta"><span><i class="fa-solid fa-wifi"></i>${escapeHTML(s.mode||'—')}</span><span><i class="fa-regular fa-clock"></i>${escapeHTML(s.duration||'—')}</span><span><i class="fa-solid fa-money-bill"></i>${escapeHTML(s.price||'A combinar')}</span></div><button class="btn btn-sm btn-outline-danger" onclick="wizardRemoveService(${i})"><i class="fa-solid fa-trash me-1"></i>Remover</button></div>
        `).join('') : '<div class="prof-empty"><i class="fa-solid fa-briefcase"></i>Ainda sem serviços.</div>'}
      </div>
    `;
  } else if(profWizardStep === 4){
    body.innerHTML = `
      <h5>Define quando estás disponível.</h5>
      <p class="wizard-sub">Indica os dias e horários em que podes atender. Podes alterar depois na Agenda.</p>
      <div class="row g-2">
        ${['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'].map(d=>`
          <div class="col-6"><div class="form-check form-switch"><input class="form-check-input wz-day" type="checkbox" id="wzDay_${d}" ${d!=='Sábado'&&d!=='Domingo'?'checked':''}><label class="form-check-label small" for="wzDay_${d}">${d}</label></div></div>
        `).join('')}
      </div>
      <div class="row g-2 mt-2">
        <div class="col-6"><label class="form-label small fw-semibold">Hora início</label><input type="time" class="form-control form-control-sm" id="wzStart" value="09:00"></div>
        <div class="col-6"><label class="form-label small fw-semibold">Hora fim</label><input type="time" class="form-control form-control-sm" id="wzEnd" value="18:00"></div>
      </div>
      <div class="security-note mt-3" style="margin:12px 0 0"><i class="fa-solid fa-shield-halved"></i><span>Os dados de disponibilidade são públicos apenas para agendamento. A morada privada nunca é divulgada por defeito.</span></div>
    `;
  }
}

function wizardCapture(){
  const p = profWizardDraft;
  if(profWizardStep === 0){
    p.name = document.getElementById('wzName')?.value.trim() || '';
    p.photo = document.getElementById('wzPhoto')?.value.trim() || '';
    p.title = document.getElementById('wzTitle')?.value || '';
    p.specialty = document.getElementById('wzSpecialty')?.value.trim() || '';
    p.license = document.getElementById('wzLicense')?.value.trim() || '';
    p.country = document.getElementById('wzCountry')?.value.trim() || '';
    p.province = document.getElementById('wzProvince')?.value.trim() || '';
    p.municipality = document.getElementById('wzMunicipality')?.value.trim() || '';
    p.languages = document.getElementById('wzLanguages')?.value.trim() || '';
    p.bio = document.getElementById('wzBio')?.value.trim() || '';
  } else if(profWizardStep === 2){
    p.specialties = Array.from(document.querySelectorAll('.wz-area:checked')).map(cb=>cb.value);
  } else if(profWizardStep === 4){
    p.availability = Array.from(document.querySelectorAll('.wz-day:checked')).map(cb=>cb.id.replace('wzDay_',''));
    p.availableStart = document.getElementById('wzStart')?.value || '09:00';
    p.availableEnd = document.getElementById('wzEnd')?.value || '18:00';
  }
}

function wizardAddQualification(){
  const inst = document.getElementById('wzInst')?.value.trim();
  const course = document.getElementById('wzCourse')?.value.trim();
  const year = document.getElementById('wzYear')?.value.trim();
  const fileInput = document.getElementById('wzDocFile');
  const file = fileInput?.files?.[0];
  if(!inst || !course){ alert('Preencha instituição e curso.'); return; }
  if(file && file.size > 2 * 1024 * 1024){
    alert('O documento não pode ultrapassar 2 MB. Escolha um ficheiro mais pequeno.');
    return;
  }
  profWizardDraft.qualifications = profWizardDraft.qualifications || [];
  const q = {institution:inst, course, year:year||'—', docName: file ? file.name : null};
  profWizardDraft.qualifications.push(q);
  if(file){
    const reader = new FileReader();
    reader.onload = e => {
      profWizardDraft.documents = profWizardDraft.documents || [];
      profWizardDraft.documents.push({name:file.name, type:'Diploma', status:'Submetido', size:file.size, dataUrl: e.target.result.slice(0,100)+'...'});
      renderWizard();
    };
    reader.readAsDataURL(file);
  } else {
    renderWizard();
  }
}

function wizardRemoveQualification(i){
  profWizardDraft.qualifications.splice(i,1);
  renderWizard();
}

function wizardQuickAddService(){
  profWizardDraft.services = profWizardDraft.services || [];
  profWizardDraft.services.push({id:'svc_'+Date.now(),name:'Consulta de exemplo',description:'Atendimento profissional de exemplo. Edite depois.',audience:'Adultos',mode:'Online',duration:'45 min',price:'A combinar',location:'',requirements:'',languages:profWizardDraft.languages||'Português'});
  renderWizard();
}

function wizardRemoveService(i){
  profWizardDraft.services.splice(i,1);
  renderWizard();
}

function wizardPrev(){
  wizardCapture();
  if(profWizardStep > 0){ profWizardStep--; renderWizard(); }
}

function wizardNext(){
  wizardCapture();
  if(profWizardStep < profWizardTotal-1){
    profWizardStep++;
    renderWizard();
  } else {
    if(!profWizardDraft.name || !profWizardDraft.title){ alert('Preencha nome e título profissional.'); profWizardStep = 0; renderWizard(); return; }
    profWizardDraft.completed = true;
    professionalProfile = profWizardDraft;
    if(professionalProfile.verification === 'incomplete') professionalProfile.verification = 'pending';
    saveProfessionalProfile();
    closeProfessionalWizard();
    switchProfTab('overview');
    alert('Perfil profissional guardado! Submeta para verificação para obter o selo.');
  }
}

/* ============================================================
   AÇÕES PROFISSIONAIS
   ============================================================ */
function openServiceModal(){
  const name = prompt('Nome do serviço:');
  if(!name) return;
  const desc = prompt('Descrição do serviço:') || '';
  professionalProfile.services = professionalProfile.services || [];
  professionalProfile.services.push({id:'svc_'+Date.now(),name,description:desc,audience:'Adultos',mode:'Online',duration:'45 min',price:'A combinar',location:'',requirements:'',languages:professionalProfile.languages||'Português'});
  saveProfessionalProfile();
  renderProfTab('services');
}

function editService(id){
  const s = (professionalProfile.services||[]).find(x=>x.id === id);
  if(!s) return;
  const name = prompt('Nome do serviço:', s.name);
  if(name === null) return;
  s.name = name || s.name;
  const desc = prompt('Descrição:', s.description||'');
  if(desc !== null) s.description = desc;
  saveProfessionalProfile();
  renderProfTab('services');
}

function removeService(id){
  if(!confirm('Remover este serviço?')) return;
  professionalProfile.services = (professionalProfile.services||[]).filter(x=>x.id !== id);
  saveProfessionalProfile();
  renderProfTab('services');
}

function requestVerification(){
  if(!professionalProfile.name){ alert('Complete o perfil primeiro.'); openProfessionalWizard(); return; }
  professionalProfile.verification = 'pending';
  saveProfessionalProfile();
  alert('Pedido de verificação submetido. A documentação será analisada.');
  renderProfTab('verification');
  switchProfTab('overview');
}

function reportProfile(){
  if(!confirm('Denunciar perfil por suspeita de fraude ou exercício irregular?')) return;
  alert('Denúncia registada. A equipa de verificação irá analisar.');
}

function toggleAgendaDay(i){
  alert('Disponibilidade do dia ' + ['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'][i] + ' alternada.');
}

function openAboutModal(){
  new bootstrap.Modal(document.getElementById('aboutModal')).show();
}

function toggleCam(btn){
  const i = btn.querySelector('i');
  if(i.classList.contains('fa-video')){ i.classList.replace('fa-video','fa-video-slash'); }
  else { i.classList.replace('fa-video-slash','fa-video'); }
}

/* AI Voice - clean Portuguese */
function speakAI(text){
  if(!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'pt-PT';
  u.rate = 0.95;
  u.pitch = 1;
  const voices = speechSynthesis.getVoices();
  const pt = voices.find(v => v.lang.startsWith('pt') && (v.name.includes('Portuguese') || v.name.includes('Portugal') || v.name.includes('Brazil')));
  if(pt) u.voice = pt;
  speechSynthesis.speak(u);
}

/* Alerts panel stub for missing persons */
function renderAlertsPanel(){
  const el = document.getElementById('alertsPanel');
  if(!el) return;
  el.innerHTML = `<div class="panel-header"><button class="icon-btn" onclick="openPanel('chats')"><i class="fa-solid fa-arrow-left"></i></button><h3>Alerta Desaparecimento</h3></div>
  <div style="padding:20px;overflow-y:auto;flex:1">
    <div class="security-card"><h5><i class="fa-solid fa-person-circle-exclamation" style="color:#dc3545"></i> Sistema de Alerta Comunitário</h5>
    <p class="security-desc">Reporte e acompanhe casos de desaparecimento de pessoas. A plataforma permite partilha controlada com autoridades e comunidade, respeitando privacidade e procedimentos legais.</p>
    <button class="btn btn-danger rounded-pill btn-sm" onclick="alert('Formulário de reporte (simulado). Em produção ligaria a serviços oficiais.')"><i class="fa-solid fa-plus me-1"></i> Reportar desaparecimento</button>
    </div>
    <div class="security-card mt-3"><h5>Alertas recentes (demo)</h5>
    <div class="call-item"><div class="call-info"><div class="call-name">Caso #D-2026-014</div><div class="call-meta">Malange · Última atualização há 2h</div></div></div>
    <div class="call-item"><div class="call-info"><div class="call-name">Caso #D-2026-011</div><div class="call-meta">Luanda · Em investigação</div></div></div>
    </div>
  </div>`;
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', async ()=>{
  await initCrypto();
  renderChatList();
  await loadConversation('kimbara-ai');
  renderStatusGrid();
  renderCallsList();
  renderContactsList();
  renderGroupsList();
  initAIChat();
  applyThemeFromStorage();
  loadSavedBackground();
  renderProfile();
  const gd = LS.get('kimbaraGlobalDuration', '0');
  const gds = document.getElementById('globalDurationSelect');
  if(gds) gds.value = gd;

  if(LS.get('kimbaraBioLock', false)){
    // verifyBiometric would go here
  }
});
    
    
/* =================================== Start JS Partilha de Ecrã (CORRIGIDO) ======================================== */
let screenStream = null;
let screenSharing = false;

// Selecionar o botão existente
const shareButton = document.querySelector('.call-ctrl-btn[title="Partilhar ecrã"]');

// Configurar o evento de clique
if (shareButton) {
  shareButton.onclick = async function() {
    // Se já estiver a partilhar, terminar
    if (screenSharing) {
      stopScreenShare();
      return;
    }
    
    // Verificar suporte do navegador
    if (!navigator.mediaDevices?.getDisplayMedia) {
      alert("O navegador não suporta a partilha de ecrã ou a ligação não é segura (HTTPS necessário).");
      return;
    }
    
    try {
      // Solicitar autorização e selecionar ecrã
      screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false
      });
      
      screenSharing = true;
      
      // Disponibilizar o fluxo para integração WebRTC (se necessário)
      window.dispatchEvent(
        new CustomEvent("screenShareStarted", {
          detail: {
            stream: screenStream
          }
        })
      );
      
      // Atualizar botão
      shareButton.title = "Terminar partilha";
      shareButton.innerHTML = '<i class="fa-solid fa-desktop"></i>'; // ou outro ícone se quiser
      
      // Detectar quando o utilizador termina pelo navegador
      screenStream.getVideoTracks()[0].addEventListener("ended", stopScreenShare, { once: true });
      
      console.log("Partilha de ecrã iniciada com sucesso.");
      
    } catch (error) {
      console.error("Erro na partilha de ecrã:", error);
      
      if (error.name === "NotAllowedError") {
        console.log("Partilha cancelada pelo utilizador.");
      } else {
        alert("Não foi possível iniciar a partilha de ecrã.");
      }
      
      stopScreenShare();
    }
  };
}

// Função para terminar a partilha
function stopScreenShare() {
  if (screenStream) {
    screenStream.getTracks().forEach(track => {
      track.stop();
    });
    screenStream = null;
  }
  
  screenSharing = false;
  
  if (shareButton) {
    shareButton.title = "Partilhar ecrã";
  }
  
  // Notificar a aplicação
  window.dispatchEvent(new CustomEvent("screenShareStopped"));
  
  console.log("Partilha de ecrã terminada.");
}

// Disponibilizar controlo global
window.startScreenShare = () => {
  if (shareButton && !screenSharing) {
    shareButton.click();
  }
};

window.stopScreenShare = stopScreenShare;

/* =================================== End JS Partilha de Ecrã ======================================== */
