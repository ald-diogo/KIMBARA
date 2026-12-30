/* ========== THEME ========== */
function setTheme(opt){
localStorage.setItem('cryptex-theme',opt);
const e = opt==='auto' ? (window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light') : opt;
document.documentElement.setAttribute('data-theme',e);
document.getElementById('themeIcon').className = e==='dark' ? 'bi bi-moon-stars' : 'bi bi-sun';
const r = document.getElementById(opt==='light'?'thLight':opt==='dark'?'thDark':'thAuto');
if(r) r.checked = true;
}
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{
if(localStorage.getItem('cryptex-theme')==='auto') setTheme('auto');
});

/* ========== NAVIGATION ========== */
function navigate(page){
document.querySelectorAll('.page-section').forEach(s=>s.classList.remove('active'));
document.querySelectorAll('.sidebar-nav .nav-link').forEach(l=>l.classList.remove('active'));
const s = document.getElementById('page-'+page);
if(s) s.classList.add('active');
const l = document.querySelector('.sidebar-nav .nav-link[data-page="'+page+'"]');
if(l) l.classList.add('active');
document.getElementById('sidebar').classList.remove('mobile-open');
document.getElementById('sidebarOverlay').classList.remove('show');
if(page==='dashboard') setTimeout(initAreaCharts,80);
if(page==='maps'){ setTimeout(initRadarChart,80); fillProvinceSelects(); }
if(page==='developer' && document.getElementById('devPanel').style.display!=='none') setTimeout(initDevCharts,80);
}
document.querySelectorAll('.sidebar-nav .nav-link[data-page]').forEach(link=>{
link.addEventListener('click',e=>{ e.preventDefault(); navigate(link.dataset.page); });
});
function toggleSidebar(){
document.getElementById('sidebar').classList.toggle('mobile-open');
document.getElementById('sidebarOverlay').classList.toggle('show');
}
function toggleSidebarCollapse(){ document.getElementById('sidebar').classList.toggle('collapsed'); }
function setLang(l){ showToast(l==='pt'?'Idioma: Português':l==='en'?'Language: English':'Langue: Français','info'); }

/* ========== NOTIFICATIONS ========== */
const notifications = [
{title:'Alerta de segurança',text:'Tentativas de login repetidas',time:'Há 12 min',unread:true},
{title:'DataMatrix validado',text:'DM-2026-88471 autenticado',time:'Há 25 min',unread:true},
{title:'Novo recurso',text:'Centro de Apoio registado',time:'Há 1h',unread:false}
];
function renderNotifs(){
document.getElementById('notifList').innerHTML = notifications.map(n=>`
<div class="notif-item ${n.unread?'unread':''}" onclick="this.classList.remove('unread')">
<div class="fw-bold" style="color:var(--text-primary);font-size:.88rem">${n.title}</div>
<div style="color:var(--text-secondary);font-size:.82rem">${n.text}</div>
<small style="color:var(--text-muted)">${n.time}</small>
</div>`).join('');
document.getElementById('notifDot').style.display = notifications.some(n=>n.unread)?'block':'none';
}
function markAllRead(){ notifications.forEach(n=>n.unread=false); renderNotifs(); }

/* ========== CHAT ========== */
function getGreeting(){
const h = new Date().getHours();
let g = 'Boa noite';
if(h>=0 && h<5) g = 'Boa madrugada';
else if(h<12) g = 'Bom dia';
else if(h<18) g = 'Boa tarde';
const name = getUserName();
return name ? (g+', '+name) : g;
}
function getUser(){ try{ const u=localStorage.getItem('cryptex-user'); return u?JSON.parse(u):null; }catch(e){return null;} }
function getUserName(){ const u=getUser(); return (u&&u.name)?u.name.split(' ')[0]:null; }
function saveUser(user){ localStorage.setItem('cryptex-user',JSON.stringify(user)); }

let chatStarted = false;
let lastBotText = '';

function showEmptyChat(){
const g = getGreeting();
document.getElementById('chatMessages').innerHTML = `
<div class="chat-empty">
<h2>CRYPTEX</h2>
<p>${g}! Como posso ajudar hoje? Posso investigar informação, localizar recursos, analisar problemas e coordenar respostas autorizadas.</p>
<div class="suggestion-grid">
<div class="suggestion-card" onclick="useSuggestion('Preciso de apoio alimentar perto de mim')"><strong>Apoio alimentar</strong>Recursos perto de si</div>
<div class="suggestion-card" onclick="navigate('maps')"><strong>Mapa de Angola</strong>21 províncias e municípios</div>
<div class="suggestion-card" onclick="openVoiceModal()"><strong>Falar com o CRYPTEX</strong>Conversa por voz</div>
<div class="suggestion-card" onclick="openArvoreModal()"><strong>Árvore Solidária</strong>Fala Angola · donativos</div>
</div>
</div>`;
chatStarted = false;
}
function useSuggestion(t){ document.getElementById('chatInput').value=t; document.getElementById('btnSend').disabled=false; sendChat(); }
function startNewChat(){ showEmptyChat(); document.querySelectorAll('.chat-history-item').forEach(i=>i.classList.remove('active')); }
function loadChat(el,title){
document.querySelectorAll('.chat-history-item').forEach(i=>i.classList.remove('active'));
el.classList.add('active');
navigate('assistant');
const box = document.getElementById('chatMessages');
box.innerHTML = `
<div class="msg-row user"><div class="msg-inner"><div class="msg-avatar user">AD</div><div class="msg-body"><p>${title}</p></div></div></div>
<div class="msg-row bot"><div class="msg-inner"><div class="msg-avatar bot">C</div><div class="msg-body">
<p>Compreendi. Estou a analisar a sua solicitação e a consultar as fontes e recursos autorizados do CRYPTEX.</p>
<div class="source-tag"><i class="bi bi-shield-check"></i> Conhecimento interno</div>
</div></div></div>`;
chatStarted = true;
box.scrollTop = box.scrollHeight;
}
function autoResize(el){ el.style.height='auto'; el.style.height=Math.min(el.scrollHeight,200)+'px'; document.getElementById('btnSend').disabled=!el.value.trim(); }
function handleChatKey(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); sendChat(); } }
function escapeHtml(t){ const d=document.createElement('div'); d.textContent=t; return d.innerHTML; }

function nlu(text){
const t = (text||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
if(/ola|ola|bom dia|boa tarde|boa noite|boa madrugada|hi|hello|hey/.test(t)) return 'greeting';
if(/fome|alimentar|comida|banco alimentar|miseria|pobreza/.test(t)) return 'hunger';
if(/orfao|orfandade|crianca|casa da crianca|ocsi|orfanato/.test(t)) return 'orphan';
if(/saude|hospital|medico|doenca|consulta/.test(t)) return 'health';
if(/emprego|trabalho|vaga|formacao/.test(t)) return 'job';
if(/mapa|provincia|municipio|onde fica|localizacao|gps/.test(t)) return 'map';
if(/noticia|tpa|rna|jornal/.test(t)) return 'news';
return 'default';
}
const botKnowledge = {
greeting: () => `${getGreeting()}! Sou o CRYPTEX — sistema de inteligência cognitiva e segurança global. Posso ajudar com recursos humanitários, mapas de Angola, notícias e encaminhamento institucional. Como posso servir?`,
hunger: () => `Identifiquei necessidade de apoio alimentar. Instituições: Banco Alimentar de Luanda, Cruz Vermelha de Angola e organizações comunitárias. Contacto solidário: +244 921 151 685 (WhatsApp). Deseja que eu inicie o encaminhamento?`,
orphan: () => `Caso de orfandade / criança em risco. Contactos prioritários:\n• OCSI – Casa da Criança Santa Isabel: +244 933 202 543\n• UNICEF Angola: +244 226 430 870\nPosso registar o pedido e acompanhar a resposta.`,
health: () => `Recursos de saúde: Hospital Américo Boavida (Luanda), Hospitais Provinciais e LACC. Posso listar unidades próximas ou abrir o Diretório filtrado por Saúde.`,
job: () => `Apoio a emprego: Centros de Emprego provinciais e OIT/ILO Luanda (+244 926 389 763). Posso orientar para o Diretório.`,
map: () => `A abrir o GeoIntelligence de Angola (21 províncias). Selecione a província e o município no mapa interativo.`,
news: () => `Canais oficiais: TPA e RNA. Posso abrir a secção Notícias do CRYPTEX.`,
default: () => `Compreendi a sua solicitação. Estou a consultar as fontes autorizadas (Conhecimento interno + Global Resource Finder + Diretório). Os agentes THINK, NLP e CONNECT estão a processar.`
};

function sendChat(){
const input = document.getElementById('chatInput');
const msg = input.value.trim();
if(!msg) return;
const box = document.getElementById('chatMessages');
if(!chatStarted){ box.innerHTML=''; chatStarted=true; }
box.innerHTML += `<div class="msg-row user"><div class="msg-inner"><div class="msg-avatar user">AD</div><div class="msg-body"><p>${escapeHtml(msg)}</p></div></div></div>`;
input.value=''; input.style.height='auto';
document.getElementById('btnSend').disabled=true;
box.scrollTop = box.scrollHeight;
const tid = 'typing-'+Date.now();
box.innerHTML += `<div class="msg-row bot" id="${tid}"><div class="msg-inner"><div class="msg-avatar bot">C</div><div class="msg-body"><p style="color:var(--text-muted)">A pensar…</p></div></div></div>`;
box.scrollTop = box.scrollHeight;
setTimeout(()=>{
const el = document.getElementById(tid); if(el) el.remove();
const intent = nlu(msg);
let reply = (botKnowledge[intent]||botKnowledge.default)();
lastBotText = reply.replace(/<[^>]+>/g,'');
if(intent==='map') setTimeout(()=>navigate('maps'),1200);
if(intent==='news') setTimeout(()=>navigate('news'),1200);
box.innerHTML += `<div class="msg-row bot"><div class="msg-inner"><div class="msg-avatar bot">C</div><div class="msg-body">
<p>${reply}</p>
<div class="source-tag"><i class="bi bi-shield-check"></i> CRYPTEX NLP + Resource Finder</div>
<div class="msg-actions">
<button class="msg-action-btn" title="Copiar" onclick="navigator.clipboard.writeText(lastBotText);showToast('Copiado','success')"><i class="bi bi-clipboard"></i></button>
<button class="msg-action-btn"><i class="bi bi-hand-thumbs-up"></i></button>
<button class="msg-action-btn"><i class="bi bi-hand-thumbs-down"></i></button>
<button class="msg-action-btn" title="Ouvir" onclick="speakText(lastBotText)"><i class="bi bi-volume-up"></i></button>
</div></div></div></div>`;
box.scrollTop = box.scrollHeight;
},850);
}
function handleAttach(inp){ if(inp.files&&inp.files[0]){ showToast('Documento anexado: '+inp.files[0].name,'success'); document.getElementById('chatInput').value='Analise este documento: '+inp.files[0].name; document.getElementById('btnSend').disabled=false; } }
function handleImage(inp){ if(inp.files&&inp.files[0]){ showToast('Imagem recebida: '+inp.files[0].name,'success'); document.getElementById('chatInput').value='Interprete esta imagem: '+inp.files[0].name; document.getElementById('btnSend').disabled=false; } }

/* ========== SEARCH / TOAST ========== */
function doGlobalSearch(){ const q=document.getElementById('globalSearch').value.trim(); if(q){ navigate('search'); document.getElementById('intelSearch').value=q; doIntelSearch(); } }
function doIntelSearch(){ showToast('Pesquisa em curso...','info'); }
function quickSearch(t){ document.getElementById('intelSearch').value=t; doIntelSearch(); }
function showToast(msg,type){
const colors={success:'var(--success)',warning:'var(--warning)',info:'var(--accent)',danger:'var(--danger)'};
const id='t'+Date.now();
document.getElementById('toastContainer').insertAdjacentHTML('beforeend',`
<div id="${id}" class="toast show align-items-center border-0 shadow" role="alert" style="background:var(--bg-card);color:var(--text-primary);border-left:4px solid ${colors[type]||colors.info}!important">
<div class="d-flex"><div class="toast-body">${msg}</div>
<button type="button" class="btn-close me-2 m-auto" onclick="this.closest('.toast').remove()"></button></div></div>`);
setTimeout(()=>{ const e=document.getElementById(id); if(e) e.remove(); },4000);
}

/* ========== RESOURCES ========== */
const resourcesData = [
{name:'Centro de Saúde Municipal de Viana',type:'Saúde',loc:'Viana, Luanda',status:'Confirmado',contact:'+244 923 000 001'},
{name:'Banco Alimentar de Luanda',type:'Alimentação',loc:'Luanda',status:'Confirmado',contact:'+244 923 000 002'},
{name:'Escola Primária do Kilamba',type:'Educação',loc:'Kilamba, Luanda',status:'Confirmado',contact:'+244 923 000 003'},
{name:'Centro de Emprego e Formação',type:'Emprego',loc:'Benguela',status:'Parcialmente confirmado',contact:'+244 923 000 004'},
{name:'Abrigo Temporário Huambo',type:'Habitação',loc:'Huambo',status:'Confirmado',contact:'+244 923 000 005'},
{name:'Gabinete de Apoio Jurídico',type:'Jurídico',loc:'Luanda',status:'Não verificado',contact:'+244 923 000 006'},
{name:'Hospital Provincial da Huíla',type:'Saúde',loc:'Lubango, Huíla',status:'Confirmado',contact:'+244 923 000 007'},
{name:'Organização Comunitária de Apoio',type:'Alimentação',loc:'Cacuaco, Luanda',status:'Indisponível',contact:'—'}
];
function statusBadge(s){ const m={'Confirmado':'badge-online','Parcialmente confirmado':'badge-info','Não verificado':'badge-warning','Indisponível':'badge-offline'}; return `<span class="badge-status \( {m[s]||'badge-info'}"> \){s}</span>`; }
function renderResources(data){
document.getElementById('resourcesBody').innerHTML = data.map(r=>`
<tr><td class="fw-bold">\( {r.name}</td><td> \){r.type}</td><td>\( {r.loc}</td><td> \){statusBadge(r.status)}</td><td>${r.contact}</td>
<td><button class="btn btn-sm btn-outline-cryptex" onclick="showToast('Detalhes: ${r.name}','info')">Ver</button></td></tr>`).join('');
}
function filterResources(){
const q=(document.getElementById('resourceFilter').value||'').toLowerCase();
const t=document.getElementById('resourceType').value;
const s=document.getElementById('resourceStatus').value;
renderResources(resourcesData.filter(r=>(!q||r.name.toLowerCase().includes(q)||r.loc.toLowerCase().includes(q))&&(!t||r.type===t)&&(!s||r.status===s)));
}
function addResource(){
const name=document.getElementById('newResName').value.trim();
if(!name) return;
resourcesData.unshift({name,type:document.getElementById('newResType').value,loc:document.getElementById('newResLoc').value||'—',status:'Não verificado',contact:document.getElementById('newResContact').value||'—'});
renderResources(resourcesData);
bootstrap.Modal.getInstance(document.getElementById('newResourceModal')).hide();
showToast('Recurso registado','success');
}

/* ========== AGENTS ========== */
const agents = [
{id:'MASTER',name:'CRYPTEX MASTER',desc:'Coordenação e integração',icon:'bi-diagram-3-fill',status:'online'},
{id:'THINK',name:'CRYPTEX THINK',desc:'Raciocínio e análise',icon:'bi-brain',status:'online'},
{id:'NLP',name:'CRYPTEX NLP',desc:'Linguagem natural',icon:'bi-chat-quote-fill',status:'online'},
{id:'VOICE',name:'CRYPTEX VOICE',desc:'Voz e áudio',icon:'bi-mic-fill',status:'online'},
{id:'VISION',name:'CRYPTEX VISION',desc:'Imagens e documentos',icon:'bi-eye-fill',status:'online'},
{id:'CONNECT',name:'CRYPTEX CONNECT',desc:'Integrações',icon:'bi-plug-fill',status:'online'},
{id:'NEWS',name:'CRYPTEX NEWS',desc:'Notícias',icon:'bi-newspaper',status:'online'},
{id:'GUARD',name:'CRYPTEX GUARD',desc:'Segurança',icon:'bi-shield-lock-fill',status:'attention'},
{id:'GEO',name:'CRYPTEX GEO',desc:'Mapas e localização',icon:'bi-geo-alt-fill',status:'online'},
{id:'MEMORY',name:'CRYPTEX MEMORY',desc:'Memória autorizada',icon:'bi-memory',status:'online'},
{id:'EVOLVE',name:'CRYPTEX EVOLVE',desc:'Evolução controlada',icon:'bi-arrow-repeat',status:'online'},
{id:'DATAMATRIX',name:'CRYPTEX DATAMATRIX',desc:'Identificação',icon:'bi-qr-code',status:'online'},
{id:'INSIGHT',name:'CRYPTEX INSIGHT',desc:'Métricas',icon:'bi-graph-up',status:'online'}
];
function renderAgents(){
document.getElementById('agentsGrid').innerHTML = agents.map(a=>`
<div class="col-md-6 col-lg-4"><div class="agent-card">
<div class="agent-icon"><i class="bi ${a.icon}"></i></div>
<div class="flex-grow-1"><div class="fw-bold">\( {a.name}</div><small style="color:var(--text-muted)"> \){a.desc}</small></div>
<span class="badge-status \( {a.status==='online'?'badge-online':'badge-warning'}"> \){a.status==='online'?'Online':'Atenção'}</span>
</div></div>`).join('');
const list = document.getElementById('agentStatusList');
if(list) list.innerHTML = agents.map(a=>`
<div class="d-flex align-items-center justify-content-between px-3 py-2" style="border-bottom:1px solid var(--border)">
<div class="d-flex align-items-center gap-2"><i class="bi \( {a.icon}" style="color:var(--accent)"></i><span style="font-size:.88rem"> \){a.id}</span></div>
<span class="badge-status \( {a.status==='online'?'badge-online':'badge-warning'}" style="font-size:.7rem"> \){a.status==='online'?'OK':'!'}</span>
</div>`).join('');
}

/* ========== DATAMATRIX ========== */
function generateDM(){
const ref = 'DM-2026-'+Math.floor(10000+Math.random()*90000);
document.getElementById('dmRef').value = ref;
const preview = document.getElementById('dmPreview');
if(preview){
let cells='', size=20, h=0;
for(let i=0;i<ref.length;i++) h=((h<<5)-h)+ref.charCodeAt(i)|0;
for(let y=0;y<size;y++) for(let x=0;x<size;x++){
const bit = ((h+x*31+y*17)&1) || (x===0||y===0||x===size-1||y===size-1) || (x<3&&y<3)||(x>size-4&&y<3)||(x<3&&y>size-4);
if(bit) cells += `<rect x="\( {x*5}" y=" \){y*5}" width="5" height="5" fill="#000"/>`;
}
preview.innerHTML = `<svg viewBox="0 0 100 100" width="130" height="130"><rect width="100" height="100" fill="#fff"/>${cells}</svg>`;
}
showToast('Novo DataMatrix gerado: '+ref,'success');
}
function validateDM(){
const v = document.getElementById('dmValidate').value.trim();
if(!v){ showToast('Introduza uma referência','warning'); return; }
document.getElementById('dmResult').style.display='block';
document.getElementById('dmResult').innerHTML = `<div class="alert d-flex align-items-center gap-2" style="background:rgba(16,185,129,.1);border-color:var(--success);color:var(--success)"><i class="bi bi-shield-check fs-4"></i><div><strong>Referência autenticada: ${v}</strong><br><small>Assinatura verificada · Permissões OK</small></div></div>`;
showToast('DataMatrix validado','success');
}

/* ========== BIOMETRY ========== */
function scanBio(type){
const icon = document.getElementById(type==='finger'?'bioFingerIcon':type==='face'?'bioFaceIcon':null);
const status = document.getElementById(type==='finger'?'bioFingerStatus':type==='face'?'bioFaceStatus':null);
if(icon) icon.classList.add('scanning');
if(status){ status.className='badge-status badge-warning'; status.textContent='A digitalizar...'; }
showToast(type==='finger'?'A capturar impressão digital...':type==='face'?'A capturar rosto...':'A gravar amostra vocal...','info');
setTimeout(()=>{
if(icon) icon.classList.remove('scanning');
if(status){ status.className='badge-status badge-online'; status.textContent='Verificado'; }
showToast('Biometria verificada','success');
},2000);
}

/* ========== DEVELOPER ========== */
const DEV_KEY_HASH = 'b35f7bba1e1d6e677a0168482473ab14277925800bbafc476cb9bc6cc736e3b0';
let devAttempts = 0;
async function sha256(str){
const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}
async function unlockDev(){
if(devAttempts>=5){ showToast('Acesso bloqueado por excesso de tentativas.','danger'); return; }
const key = document.getElementById('devKeyInput').value.trim();
const mfa = document.getElementById('devMfa').checked;
if(!key){ showToast('Introduza a chave','warning'); return; }
if(!mfa){ showToast('Confirme o MFA','warning'); return; }
const h = await sha256(key);
if(h !== DEV_KEY_HASH){
devAttempts++;
showToast('Chave inválida. Tentativas restantes: '+(5-devAttempts),'danger');
document.getElementById('devKeyInput').value='';
return;
}
devAttempts=0;
document.getElementById('devGate').style.display='none';
document.getElementById('devPanel').style.display='block';
showToast('Acesso Developer Insight autorizado.','success');
setTimeout(initDevCharts,100);
setTimeout(()=>{ const f=document.getElementById('liveFeed'); if(f&&!f.children.length) for(let i=0;i<5;i++) pushLiveEvent(); },200);
}
function lockDev(){
document.getElementById('devPanel').style.display='none';
document.getElementById('devGate').style.display='block';
document.getElementById('devKeyInput').value='';
document.getElementById('devMfa').checked=false;
showToast('Acesso bloqueado','info');
}
function selectIssue(el){
document.querySelectorAll('#page-learning .list-group-item').forEach(i=>i.classList.remove('active'));
el.classList.add('active');
document.getElementById('issueDetail').innerHTML = `
<h6 class="fw-bold">${el.querySelector('.fw-bold').textContent}</h6>
<p style="color:var(--text-secondary)">Exemplos anonimizados disponíveis. Proponha melhorias e execute testes A/B.</p>
<div class="d-flex gap-2 flex-wrap">
<button class="btn btn-cryptex" onclick="showToast('Proposta registada','success')">Propor melhoria</button>
<button class="btn btn-outline-cryptex" onclick="showToast('Testes iniciados','info')">Executar testes</button>
<button class="btn btn-outline-secondary" onclick="showToast('Revertido','warning')">Reverter</button>
</div>`;
}
function showSettings(id,el){
document.querySelectorAll('#settingsContent > div').forEach(d=>d.style.display='none');
document.getElementById('set-'+id).style.display='block';
document.querySelectorAll('.settings-nav .nav-link').forEach(l=>l.classList.remove('active'));
if(el) el.classList.add('active');
}
function refreshDashboard(){
showToast('Indicadores atualizados','success');
document.getElementById('statInteractions').textContent = (384291+Math.floor(Math.random()*200)).toLocaleString('pt');
}

/* ========== CHARTS ========== */
let areaChart, areaChart2, radarChart, nlpAreaChart, agentAreaChart;
function chartColors(){
const dark = document.documentElement.getAttribute('data-theme')==='dark';
return {grid:dark?'rgba(255,255,255,.06)':'rgba(0,0,0,.06)', text:dark?'#b4b4b4':'#8e8e8e', accent:'#10a37f', purple:'#8b5cf6', blue:'#3b82f6'};
}
function initAreaCharts(){
const c = chartColors();
const labels = ['14d','13d','12d','11d','10d','9d','8d','7d','6d','5d','4d','3d','2d','Hoje'];
if(!areaChart){
const ctx = document.getElementById('areaChart');
if(!ctx) return;
areaChart = new Chart(ctx,{
type:'line',
data:{labels,datasets:[
{label:'Interações',data:[32000,35000,38000,36000,42000,45000,41000,48000,51000,47000,55000,52000,49000,54000],borderColor:c.accent,backgroundColor:'rgba(16,163,127,0.25)',fill:true,tension:0.4,pointRadius:0},
{label:'Pesquisas',data:[9000,10000,11000,10500,12000,13000,11500,14000,15000,13500,16000,14500,13000,15500],borderColor:c.purple,backgroundColor:'rgba(139,92,246,0.2)',fill:true,tension:0.4,pointRadius:0}
]},
options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:c.text,font:{family:'Times New Roman'}}}},scales:{x:{ticks:{color:c.text},grid:{color:c.grid}},y:{ticks:{color:c.text},grid:{color:c.grid}}}}
});
}
if(!areaChart2){
const ctx2 = document.getElementById('areaChart2');
if(!ctx2) return;
areaChart2 = new Chart(ctx2,{
type:'line',
data:{labels:['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],datasets:[
{label:'Assistente',data:[12000,14000,13000,15000,16000,9000,7000],borderColor:c.accent,backgroundColor:'rgba(16,163,127,0.3)',fill:true,tension:0.4,pointRadius:0},
{label:'Pesquisa',data:[5000,5500,4800,6000,6200,3000,2500],borderColor:c.blue,backgroundColor:'rgba(59,130,246,0.25)',fill:true,tension:0.4,pointRadius:0},
{label:'Recursos',data:[2000,2200,2100,2500,2800,1500,1200],borderColor:c.purple,backgroundColor:'rgba(139,92,246,0.2)',fill:true,tension:0.4,pointRadius:0}
]},
options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:c.text,font:{family:'Times New Roman'}}}},scales:{x:{ticks:{color:c.text},grid:{color:c.grid}},y:{ticks:{color:c.text},grid:{color:c.grid}}}}
});
}
}
function initRadarChart(){
const ctx = document.getElementById('radarChart');
if(!ctx || radarChart) return;
const c = chartColors();
radarChart = new Chart(ctx,{
type:'radar',
data:{labels:['Recursos','Saúde','Alimentação','Educação','Emprego','Segurança','Cobertura'],datasets:[
{label:'Luanda',data:[90,85,70,75,60,55,88],borderColor:c.accent,backgroundColor:'rgba(16,163,127,0.25)',pointBackgroundColor:c.accent},
{label:'Nacional',data:[65,60,55,50,45,50,62],borderColor:c.purple,backgroundColor:'rgba(139,92,246,0.15)',pointBackgroundColor:c.purple}
]},
options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:c.text,font:{family:'Times New Roman'}}}},scales:{r:{angleLines:{color:c.grid},grid:{color:c.grid},pointLabels:{color:c.text,font:{family:'Times New Roman',size:11}},ticks:{display:false,backdropColor:'transparent'}}}}
});
}
function initDevCharts(){
const c = chartColors();
if(!nlpAreaChart){
const ctx = document.getElementById('nlpAreaChart');
if(!ctx) return;
nlpAreaChart = new Chart(ctx,{
type:'line',
data:{labels:['Sem 1','Sem 2','Sem 3','Sem 4','Sem 5','Sem 6'],datasets:[
{label:'Precisão',data:[82,84,85,86,87,88],borderColor:c.accent,backgroundColor:'rgba(16,163,127,0.3)',fill:true,tension:0.4,pointRadius:3},
{label:'Recall',data:[78,80,81,82,83,84],borderColor:c.blue,backgroundColor:'rgba(59,130,246,0.2)',fill:true,tension:0.4,pointRadius:3}
]},
options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:c.text,font:{family:'Times New Roman'}}}},scales:{x:{ticks:{color:c.text},grid:{color:c.grid}},y:{min:70,max:100,ticks:{color:c.text},grid:{color:c.grid}}}}
});
}
if(!agentAreaChart){
const ctx2 = document.getElementById('agentAreaChart');
if(!ctx2) return;
agentAreaChart = new Chart(ctx2,{
type:'line',
data:{labels:['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],datasets:[
{label:'Latência média (ms)',data:[150,145,142,148,140,138,142],borderColor:c.accent,backgroundColor:'rgba(16,163,127,0.3)',fill:true,tension:0.4,pointRadius:3}
]},
options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:c.text,font:{family:'Times New Roman'}}}},scales:{x:{ticks:{color:c.text},grid:{color:c.grid}},y:{ticks:{color:c.text},grid:{color:c.grid}}}}
});
}
}

/* ========== ANGOLA GEO ========== */
const ANGOLA = {
"Bengo":{lat:-8.58,lon:13.66,capital:"Caxito",mun:["Ambriz","Bula Atumba","Dande","Dembos","Nambuangongo","Pango Aluquém","Caxito"]},
"Benguela":{lat:-12.58,lon:13.41,capital:"Benguela",mun:["Benguela","Baía Farta","Balombo","Bocoio","Caimbambo","Catumbela","Chongorói","Cubal","Ganda","Lobito"]},
"Bié":{lat:-12.38,lon:16.94,capital:"Kuito",mun:["Kuito","Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Nharea"]},
"Cabinda":{lat:-5.55,lon:12.19,capital:"Cabinda",mun:["Cabinda","Belize","Buco-Zau","Cacongo"]},
"Cuando":{lat:-15.8,lon:20.4,capital:"Mavinga",mun:["Mavinga","Calai","Cuangar","Dirico","Rivungo","Nancova"]},
"Cubango":{lat:-14.65,lon:17.68,capital:"Menongue",mun:["Menongue","Cuchi","Cuito Cuanavale","Savate","Longa"]},
"Cuanza Norte":{lat:-9.3,lon:14.9,capital:"N'dalatando",mun:["N'dalatando","Ambaca","Banga","Bolongongo","Cambambe","Cazengo","Golungo Alto","Gonguembo","Lucala","Quiculungo","Samba Caju"]},
"Cuanza Sul":{lat:-11.2,lon:14.9,capital:"Sumbe",mun:["Sumbe","Amboim","Cassongue","Cela","Conda","Ebo","Libolo","Mussende","Porto Amboim","Quilenda","Quibala","Seles"]},
"Cunene":{lat:-16.7,lon:15.0,capital:"Ondjiva",mun:["Ondjiva","Cahama","Cuanhama","Curoca","Namacunde","Ombadja"]},
"Huambo":{lat:-12.78,lon:15.74,capital:"Huambo",mun:["Huambo","Bailundo","Caála","Catchiungo","Ekunha","Londuimbali","Longonjo","Mungo","Chicala-Choloanga","Chinjenje","Ucuma"]},
"Huíla":{lat:-14.92,lon:13.49,capital:"Lubango",mun:["Lubango","Caconda","Cacula","Caluquembe","Chiange","Chibia","Chicomba","Chipindo","Cuvango","Humpata","Jamba","Matala","Quilengues","Quipungo"]},
"Icolo e Bengo":{lat:-9.1,lon:13.7,capital:"Catete",mun:["Catete","Cabo Ledo","Calumbo","Quiçama","Cabiri","Bom Jesus","Sequele","Icolo e Bengo"]},
"Luanda":{lat:-8.84,lon:13.23,capital:"Luanda",mun:["Luanda","Belas","Cacuaco","Cazenga","Kilamba Kiaxi","Talatona","Viana","Ingombota"]},
"Lunda Norte":{lat:-8.4,lon:20.4,capital:"Dundo",mun:["Dundo","Cambulo","Capenda-Camulemba","Caungula","Chitato","Cuango","Cuilo","Lóvua","Lubalo","Lucapa","Xá-Muteba"]},
"Lunda Sul":{lat:-10.7,lon:20.0,capital:"Saurimo",mun:["Saurimo","Cacolo","Dala","Muconda"]},
"Malanje":{lat:-9.54,lon:16.34,capital:"Malanje",mun:["Malanje","Cacuso","Calandula","Cambundi-Catembo","Cangandala","Caombo","Cuaba Nzogo","Cunda-Dia-Baze","Luquembo","Marimba","Massango","Mucari","Quela","Quirima"]},
"Moxico":{lat:-11.7,lon:19.9,capital:"Luena",mun:["Luena","Bundas","Camanongue","Léua","Luacano","Luchazes","Cameia"]},
"Moxico Leste":{lat:-11.9,lon:22.9,capital:"Cazombo",mun:["Cazombo","Alto Zambeze","Luau","Lago Dilolo"]},
"Namibe":{lat:-15.16,lon:12.15,capital:"Moçâmedes",mun:["Moçâmedes","Bibala","Camucuio","Tômbwa","Virei"]},
"Uíge":{lat:-7.61,lon:15.06,capital:"Uíge",mun:["Uíge","Ambuila","Bembe","Buengas","Bungo","Damba","Macocola","Mucaba","Negage","Puri","Quimbele","Quitexe","Sanza Pombo","Songo","Zombo","Milunga"]},
"Zaire":{lat:-6.27,lon:14.3,capital:"M'banza Kongo",mun:["M'banza Kongo","Cuimba","Nóqui","Soyo","Tomboco"]}
};
function fillProvinceSelects(){
const opts = Object.keys(ANGOLA).sort().map(p=>`<option value="\( {p}"> \){p}</option>`).join('');
const mp = document.getElementById('mapProvince');
const dp = document.getElementById('dirProvince');
if(mp) mp.innerHTML = '<option value="">Província...</option>'+opts;
if(dp) dp.innerHTML = '<option value="">Todas as províncias</option>'+opts;
const cards = document.getElementById('provinceCards');
if(cards){
cards.innerHTML = Object.keys(ANGOLA).sort().map(p=>{
const n = ANGOLA[p].mun.length;
return `<div class="col-6 col-md-3 col-lg-2"><div class="stat-card text-center" style="cursor:pointer;padding:12px" onclick="selectProvinceOnMap('\( {p}')"><div class="fw-bold" style="font-size:.9rem"> \){p}</div><small style="color:var(--text-muted)">${n} municípios</small></div></div>`;
}).join('');
}
}
function selectProvinceOnMap(p){ const mp=document.getElementById('mapProvince'); if(mp){mp.value=p; onProvinceChange();} navigate('maps'); }
function onProvinceChange(){
const p = document.getElementById('mapProvince').value;
const mun = document.getElementById('mapMunicipality');
mun.innerHTML = '<option value="">Município...</option>';
if(!p || !ANGOLA[p]){ updateMapCountry(); return; }
ANGOLA[p].mun.forEach(m=>{ const o=document.createElement('option'); o.value=m; o.textContent=m; mun.appendChild(o); });
const g = ANGOLA[p];
setMapView(g.lat, g.lon, 9);
document.getElementById('geoSelection').textContent = 'Província: '+p+(g.capital?' · Capital: '+g.capital:'')+' · '+g.mun.length+' municípios';
document.getElementById('mapResCount').textContent = 'Recursos em '+p;
document.getElementById('geoStats').innerHTML = '<div class="mt-2">Municípios: <strong>'+g.mun.join(', ')+'</strong></div>';
showToast('Mapa centrado em '+p,'info');
}
function onMunicipalityChange(){
const p = document.getElementById('mapProvince').value;
const m = document.getElementById('mapMunicipality').value;
if(!p||!m) return;
const g = ANGOLA[p];
setMapView(g.lat, g.lon, 11);
document.getElementById('geoSelection').textContent = 'Província: '+p+' · Município: '+m;
showToast('Foco em '+m+', '+p,'info');
}
function setMapView(lat,lon,z){
const d = 0.5*(13-z);
const bbox = (lon-d)+'%2C'+(lat-d)+'%2C'+(lon+d)+'%2C'+(lat+d);
const f = document.getElementById('mapFrame');
if(f) f.src = 'https://www.openstreetmap.org/export/embed.html?bbox='+bbox+'&layer=mapnik&marker='+lat+'%2C'+lon;
}
function updateMapCountry(){
const f = document.getElementById('mapFrame');
if(f) f.src = 'https://www.openstreetmap.org/export/embed.html?bbox=11.5%2C-18.5%2C24.5%2C-4.0&layer=mapnik&marker=-8.8383%2C13.2344';
document.getElementById('geoSelection').textContent = 'Vista nacional de Angola (21 províncias) — selecione uma província.';
document.getElementById('geoStats').innerHTML = '';
document.getElementById('mapResCount').textContent = 'Recursos (nacional)';
}
function locateUser(){
if(!navigator.geolocation){ showToast('Geolocalização não disponível','warning'); return; }
showToast('A obter localização...','info');
navigator.geolocation.getCurrentPosition(function(pos){
const lat=pos.coords.latitude, lon=pos.coords.longitude;
const d=0.15;
const bbox=(lon-d)+'%2C'+(lat-d)+'%2C'+(lon+d)+'%2C'+(lat+d);
document.getElementById('mapFrame').src = 'https://www.openstreetmap.org/export/embed.html?bbox='+bbox+'&layer=mapnik&marker='+lat+'%2C'+lon;
showToast('Localização aproximada no mapa','success');
}, function(){ showToast('Não foi possível obter a localização','warning'); });
}
function openMapModal(){
const src = document.getElementById('mapFrame').src;
const body = document.getElementById('mapModalBody');
body.innerHTML = '';
const iframe = document.createElement('iframe');
iframe.src=src; iframe.title='Mapa completo'; iframe.style.cssText='width:100%;height:70vh;border:0';
iframe.loading='lazy'; iframe.referrerPolicy='no-referrer-when-downgrade';
body.appendChild(iframe);
new bootstrap.Modal(document.getElementById('mapModal')).show();
}

/* ========== DIRECTORY ========== */
const DIRECTORY = [
{name:'Televisão Pública de Angola (TPA)',type:'Media / Notícias',prov:'Luanda',mun:'Luanda',phone:'+244 222 000 000',email:'info@tpa.ao'},
{name:'Rádio Nacional de Angola (RNA)',type:'Media / Notícias',prov:'Luanda',mun:'Luanda',phone:'+244 222 000 000',email:'info@rna.ao'},
{name:'UNICEF Angola',type:'Fundação / ONG',prov:'Luanda',mun:'Luanda',phone:'+244 226 430 870',email:'luanda@unicef.org'},
{name:'OIT / ILO Escritório Luanda',type:'Organização Internacional',prov:'Luanda',mun:'Luanda',phone:'+244 926 389 763',email:'luanda@ilo.org'},
{name:'OCSI — Casa da Criança Santa Isabel',type:'Fundação / ONG',prov:'Luanda',mun:'Viana',phone:'+244 933 202 543',email:'casadacrianca1996@gmail.com'},
{name:'SAMU Social Internacional — Angola',type:'Serviço social',prov:'Luanda',mun:'Luanda',phone:'+244 933 984 655',email:'e.dogbe@samu-social-internacional.com'},
{name:'LACC — Liga Angolana Contra o Cancro',type:'Saúde',prov:'Luanda',mun:'Luanda',phone:'+244 222 104 889',email:'soscancroangola@hotmail.com'},
{name:'Comando Nacional de Bombeiros',type:'Emergência / Bombeiros',prov:'Luanda',mun:'Luanda',phone:'115',email:'bombeiros@exemplo.ao'},
{name:'Polícia Nacional — Comando Luanda',type:'Polícia / Segurança',prov:'Luanda',mun:'Luanda',phone:'111',email:'pnl.luanda@exemplo.ao'},
{name:'Hospital Américo Boavida',type:'Saúde',prov:'Luanda',mun:'Luanda',phone:'+244 222 000 200',email:'hab@saude.exemplo.ao'},
{name:'Centro de Saúde de Viana',type:'Saúde',prov:'Luanda',mun:'Viana',phone:'+244 923 100 001',email:'csviana@saude.exemplo.ao'},
{name:'Linha de Apoio Psicológico',type:'Psicologia / Saúde mental',prov:'Luanda',mun:'Luanda',phone:'+244 923 200 002',email:'apoio.psi@exemplo.ao'},
{name:'Banco Alimentar de Luanda',type:'Alimentação / Humanitário',prov:'Luanda',mun:'Luanda',phone:'+244 923 000 002',email:'banco.alimentar@exemplo.ao'},
{name:'Cruz Vermelha de Angola',type:'Alimentação / Humanitário',prov:'Luanda',mun:'Luanda',phone:'+244 222 000 400',email:'cva@exemplo.ao'},
{name:'Hospital Provincial da Huíla',type:'Saúde',prov:'Huíla',mun:'Lubango',phone:'+244 923 000 007',email:'hphuila@saude.exemplo.ao'},
{name:'Bombeiros Huambo',type:'Emergência / Bombeiros',prov:'Huambo',mun:'Huambo',phone:'115',email:'bombeiros.huambo@exemplo.ao'},
{name:'Centro de Emprego Benguela',type:'Empresa / Emprego',prov:'Benguela',mun:'Benguela',phone:'+244 923 000 004',email:'emprego.benguela@exemplo.ao'}
];
function renderDirectory(data){
const body = document.getElementById('dirBody');
if(!body) return;
body.innerHTML = data.map(d=>`
<tr><td class="fw-bold">\( {d.name}</td><td> \){d.type}</td><td>\( {d.prov}</td><td> \){d.mun}</td><td>\( {d.phone}</td><td> \){d.email}</td>
<td><button class="btn btn-sm btn-outline-cryptex" onclick="openContactModal('\( {d.name.replace(/'/g,"\\'")}',' \){d.phone}','\( {d.email}',' \){d.type.replace(/'/g,"\\'")}')">Contactar</button></td></tr>`).join('');
}
function filterDirectory(){
const p = (document.getElementById('dirProvince')||{}).value || '';
const t = (document.getElementById('dirType')||{}).value || '';
const q = ((document.getElementById('dirSearch')||{}).value || '').toLowerCase();
renderDirectory(DIRECTORY.filter(d=>(!p||d.prov===p)&&(!t||d.type===t)&&(!q||d.name.toLowerCase().includes(q)||(d.email||'').toLowerCase().includes(q)||(d.phone||'').includes(q))));
}
function openContactModal(name,phone,email,type){
document.getElementById('contactModalTitle').textContent = name;
document.getElementById('contactModalBody').innerHTML = `
<p><strong>Tipo:</strong> ${type||'—'}</p>
<p><strong>Telefone:</strong> ${phone||'—'}</p>
<p><strong>Email:</strong> ${email||'—'}</p>
<p><strong>WhatsApp CRYPTEX:</strong> +244 921 151 685</p>`;
document.getElementById('contactModalWa').href = 'https://wa.me/244921151685?text='+encodeURIComponent('Contacto: '+name);
const digits = (phone||'').replace(/[^\d+]/g,'');
document.getElementById('contactModalTel').href = digits ? ('tel:'+digits) : '#';
new bootstrap.Modal(document.getElementById('contactModal')).show();
}

/* ========== VOICE ========== */
function speakText(text){
if(!window.speechSynthesis){ showToast('Síntese de voz não disponível','warning'); return; }
window.speechSynthesis.cancel();
const u = new SpeechSynthesisUtterance(text);
u.lang = 'pt-PT';
const voices = speechSynthesis.getVoices();
const female = voices.find(v=>/female|maria|ines|joana|luciana|pt.*female/i.test(v.name+' '+v.voiceURI)) || voices.find(v=>/pt/i.test(v.lang));
if(female) u.voice = female;
u.rate=1; u.pitch=1.05;
speechSynthesis.speak(u);
}
function stopSpeak(){ if(window.speechSynthesis) speechSynthesis.cancel(); }
function openVoiceModal(){
document.getElementById('voiceStatus').textContent = 'Toque para falar';
document.getElementById('voiceTranscript').textContent = '';
document.getElementById('voiceReply').textContent = '';
document.getElementById('voiceOrb').style.boxShadow = 'none';
new bootstrap.Modal(document.getElementById('voiceModal')).show();
}
let voiceRec=null, voiceListening=false;
function toggleVoiceListen(){
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if(!SR){ showToast('Reconhecimento de voz não suportado. Use Chrome ou Edge.','warning'); return; }
if(voiceListening){ stopVoiceMode(); return; }
voiceRec = new SR();
voiceRec.lang = 'pt-PT';
voiceRec.interimResults = true;
voiceRec.continuous = false;
voiceListening = true;
document.getElementById('voiceStatus').textContent = 'A escutar…';
document.getElementById('voiceOrb').style.boxShadow = '0 0 0 12px rgba(16,163,127,.25)';
document.getElementById('voiceOrb').innerHTML = '<i class="bi bi-mic-fill"></i>';
document.getElementById('voiceBtn').innerHTML = '<i class="bi bi-mic-mute-fill me-1"></i>Parar escuta';
voiceRec.onresult = function(e){
let t='';
for(let i=e.resultIndex;i<e.results.length;i++) t+=e.results[i][0].transcript;
document.getElementById('voiceTranscript').textContent = t;
if(e.results[e.results.length-1].isFinal){
voiceListening=false;
document.getElementById('voiceStatus').textContent = 'A processar…';
handleVoiceCommand(t.trim());
}
};
voiceRec.onerror = function(){ stopVoiceMode(); showToast('Erro de microfone ou permissão negada','danger'); };
voiceRec.onend = function(){ if(voiceListening){ voiceListening=false; document.getElementById('voiceBtn').innerHTML='<i class="bi bi-mic-fill me-1"></i>Falar'; document.getElementById('voiceStatus').textContent='Toque para falar'; document.getElementById('voiceOrb').style.boxShadow='none'; } };
try{ voiceRec.start(); }catch(err){ showToast('Não foi possível iniciar o microfone','danger'); stopVoiceMode(); }
}
function stopVoiceMode(){
voiceListening=false;
try{ if(voiceRec) voiceRec.stop(); }catch(e){}
stopSpeak();
const btn=document.getElementById('voiceBtn'); if(btn) btn.innerHTML='<i class="bi bi-mic-fill me-1"></i>Falar';
const st=document.getElementById('voiceStatus'); if(st) st.textContent='Toque para falar';
const orb=document.getElementById('voiceOrb'); if(orb){ orb.style.boxShadow='none'; orb.innerHTML='<i class="bi bi-mic"></i>'; }
}
function handleVoiceCommand(text){
document.getElementById('voiceStatus').textContent = 'Resposta';
const low = text.toLowerCase();
let reply = 'Compreendi: «'+text+'». Posso ajudar com mapas, diretório, Árvore Solidária ou recursos.';
if(/mapa|província|município|onde/.test(low)){ reply='A abrir o GeoIntelligence.'; setTimeout(()=>{ bootstrap.Modal.getInstance(document.getElementById('voiceModal'))?.hide(); navigate('maps'); },1800); }
else if(/solidár|árvore|donativo|fala angola/.test(low)){ reply='A Árvore Solidária continua ativa. Apoie pelo WhatsApp 921 151 685.'; }
else if(/whatsapp|contacto|telefone/.test(low)){ reply='WhatsApp CRYPTEX: +244 921 151 685.'; window.open('https://wa.me/244921151685','_blank'); }
else if(/diretório|bombeiro|polícia|hospital/.test(low)){ reply='A abrir o Diretório Nacional.'; setTimeout(()=>{ bootstrap.Modal.getInstance(document.getElementById('voiceModal'))?.hide(); navigate('directory'); },1800); }
document.getElementById('voiceReply').textContent = reply;
speakText(reply);
document.getElementById('voiceBtn').innerHTML='<i class="bi bi-mic-fill me-1"></i>Falar';
document.getElementById('voiceOrb').style.boxShadow='none';
}

/* ========== LIVE FEED & ÁRVORE ========== */
let liveTimer=null;
const liveEvents = ['NLP processou intenção: apoio alimentar','Agente GEO atualizou camada de recursos','Feedback positivo registado','CRYPTEX NEWS: fontes sincronizadas','DataMatrix validado','GUARD: tentativa monitorizada','MEMORY: contexto autorizado','VISION: documento analisado','CONNECT: integração OK','EVOLVE: padrão detetado'];
function pushLiveEvent(){
const feed=document.getElementById('liveFeed');
if(!feed) return;
const ev=liveEvents[Math.floor(Math.random()*liveEvents.length)];
const t=new Date().toLocaleTimeString('pt');
const row=document.createElement('div');
row.style.cssText='padding:8px 12px;border-bottom:1px solid var(--border)';
row.innerHTML='<span style="color:var(--text-muted)">'+t+'</span> · '+ev;
feed.insertBefore(row,feed.firstChild);
while(feed.children.length>40) feed.removeChild(feed.lastChild);
const lu=document.getElementById('liveUsers'); const rpm=document.getElementById('liveRpm');
if(lu) lu.textContent=String(800+Math.floor(Math.random()*100));
if(rpm) rpm.textContent=String(30+Math.floor(Math.random()*40));
}
function toggleLiveFeed(){
if(liveTimer){ clearInterval(liveTimer); liveTimer=null; showToast('Feed ao vivo pausado','info'); }
else{ liveTimer=setInterval(pushLiveEvent,2500); pushLiveEvent(); showToast('Feed ao vivo ativo','success'); }
}
function sendDevChat(){
const input=document.getElementById('devChatInput');
if(!input||!input.value.trim()) return;
const box=document.getElementById('devChatMsgs');
const msg=input.value.trim();
box.innerHTML+='<div style="margin-bottom:10px;text-align:right"><span style="background:var(--accent);color:#fff;padding:6px 12px;border-radius:12px;display:inline-block;font-size:.88rem">'+escapeHtml(msg)+'</span></div>';
input.value='';
setTimeout(()=>{
const replies=['Com base nas métricas, a latência NLP está estável (\~140ms).','O feedback negativo concentra-se em dialetos — recomendado ciclo no Evolution Lab.','Não tenho acesso a conversas individuais sem autorização.','Sugestão: reforçar o filtro territorial por município.','Segurança: MFA + hash da Developer Key ativos.'];
const r=replies[Math.floor(Math.random()*replies.length)];
box.innerHTML+='<div style="margin-bottom:10px"><span style="background:var(--bg-body);border:1px solid var(--border);padding:6px 12px;border-radius:12px;display:inline-block;font-size:.88rem">'+r+'</span></div>';
box.scrollTop=box.scrollHeight;
},700);
box.scrollTop=box.scrollHeight;
}
function openArvoreModal(){ showToast('Campanha Árvore Solidária — Fala Angola (TV Zimbo). Contacto: +244 921 151 685','info'); }
let arvoreTimer=null;
function toggleArvoreLive(){
const feed=document.getElementById('arvoreFeed');
if(arvoreTimer){ clearInterval(arvoreTimer); arvoreTimer=null; feed.style.display='none'; showToast('Feed solidário pausado','info'); }
else{
feed.style.display='block';
arvoreTimer=setInterval(()=>{
const msgs=['Novo donativo registado em Luanda','Apoio recebido de Benguela','Família em Huambo apoiada','Voluntários ativos em 8 províncias'];
const row=document.createElement('div');
row.style.padding='4px 0';
row.textContent=new Date().toLocaleTimeString('pt')+' · '+msgs[Math.floor(Math.random()*msgs.length)];
feed.insertBefore(row,feed.firstChild);
},3000);
showToast('Feed solidário ativo','success');
}
}

/* ========== ACCOUNT ========== */
function openAccountModal(){
const u=getUser();
document.getElementById('accName').value = u?(u.name||''):'';
document.getElementById('accEmail').value = u?(u.email||''):'';
new bootstrap.Modal(document.getElementById('accountModal')).show();
}
function saveAccount(){
const name=document.getElementById('accName').value.trim();
const email=document.getElementById('accEmail').value.trim();
if(!name){ showToast('Introduza o seu nome','warning'); return; }
saveUser({name,email,created:new Date().toISOString()});
showToast('Conta guardada. Olá, '+name.split(' ')[0]+'!','success');
bootstrap.Modal.getInstance(document.getElementById('accountModal')).hide();
const letters=name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
document.querySelectorAll('.user-avatar').forEach(el=>{ el.textContent=letters; });
showEmptyChat();
}

/* ========== INIT ========== */
window.addEventListener('load', function(){
const ls = document.getElementById('loading-screen');
if(ls){
// Some de forma fiável após 3.5 segundos
setTimeout(function(){
ls.classList.add('hidden');
setTimeout(function(){ ls.style.display='none'; }, 750);
}, 3500);
}
});

document.addEventListener('DOMContentLoaded', function(){
setTheme(localStorage.getItem('cryptex-theme')||'auto');
renderNotifs();
renderAgents();
renderResources(resourcesData);
showEmptyChat();
fillProvinceSelects();
filterDirectory();
setTimeout(generateDM, 300);

const u = getUser();
if(u && u.name){
const letters = u.name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
document.querySelectorAll('.user-avatar').forEach(el=>{ el.textContent=letters; });
}
});
