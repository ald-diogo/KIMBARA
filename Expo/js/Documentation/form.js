const LS={get(k,f){try{const v=localStorage.getItem('fc_'+k);return v?JSON.parse(v):f}catch{return f}},set(k,v){try{localStorage.setItem('fc_'+k,JSON.stringify(v))}catch{}}};
let isOffline=LS.get('isOffline',false),isEmergency=false,map=null,mapInitialized=false,currentFilter='all';
let currentChatContact=null,replyToMsgId=null,editingMsgId=null,forwardMsgId=null,builderFields=[],builderFieldId=0,currentFormTemplate=null,msgIdCounter=1000;
let profile=LS.get('profile',{name:'João Mendes',initials:'JM',role:'Técnico de Campo',team:'Equipa Alpha',id:'KC-FC-2024-0147',supervisor:'Carlos Nascimento',phone:'+244 923 000 147',email:'joao.mendes@kimbara.ao',area:'Malanje',municipio:'Cangandala',notes:''});
let tasks=LS.get('tasks',[{id:1,title:'Avaliação sanitária — Cambondo',priority:'high',status:'pending',location:'Cambondo',deadline:'27/12/2026',team:'Equipa Alpha'},{id:2,title:'Levantamento infraestruturas — Quessua',priority:'medium',status:'in-progress',location:'Quessua',deadline:'28/12/2026',team:'Equipa Alpha'},{id:3,title:'Avaliação comunitária — Cangandala',priority:'medium',status:'completed',location:'Cangandala',deadline:'26/12/2026',team:'Equipa Alpha'},{id:4,title:'Necessidades — Calandula',priority:'low',status:'pending',location:'Calandula',deadline:'30/12/2026',team:'Equipa Alpha'},{id:5,title:'Ocorrência — Fonte seca',priority:'high',status:'in-progress',location:'Cangandala',deadline:'26/12/2026',team:'Equipa Alpha'},{id:6,title:'Centro de Saúde Quessua',priority:'medium',status:'in-progress',location:'Quessua',deadline:'27/12/2026',team:'Maria Santos'},{id:7,title:'Mapeamento pontos de água',priority:'low',status:'pending',location:'Malanje',deadline:'02/01/2027',team:'Equipa Alpha'},{id:8,title:'Estrada bloqueada',priority:'high',status:'blocked',location:'Quessua',deadline:'26/12/2026',team:'Equipa Alpha'}]);
let savedReports=LS.get('savedReports',[]),customForms=LS.get('customForms',[]),syncQueue=LS.get('syncQueue',[]),chatHistory=LS.get('chatHistory',{});
const formTemplates=[
{id:'sitrep',name:'Relatório de Situação (SitRep)',icon:'bi-clipboard2-pulse',color:'linear-gradient(135deg,#06b6d4,#0891b2)',fields:[{type:'text',label:'Comunidade',id:'community',required:true},{type:'date',label:'Data',id:'date',required:true},{type:'select',label:'Tipo',id:'sitType',options:['Avaliação Geral','Emergência','Monitorização']},{type:'select',label:'Prioridade',id:'priority',options:['Baixa','Média','Alta','Crítica']},{type:'textarea',label:'Descrição',id:'description',required:true},{type:'number',label:'Famílias',id:'families'},{type:'checkbox',label:'Necessidades',id:'needs',options:['Água','Saúde','Educação','Infraestrutura','Alimentação']},{type:'gps',label:'GPS',id:'coords'},{type:'photo',label:'Fotos',id:'photos'}]},
{id:'avaliacao',name:'Avaliação Comunitária',icon:'bi-people',color:'linear-gradient(135deg,#3b82f6,#1d4ed8)',fields:[{type:'text',label:'Comunidade',id:'community',required:true},{type:'date',label:'Data',id:'date',required:true},{type:'number',label:'Famílias',id:'families'},{type:'textarea',label:'Observações',id:'notes'},{type:'checkbox',label:'Necessidades',id:'needs',options:['Água','Saúde','Educação']},{type:'gps',label:'GPS',id:'coords'}]},
{id:'ocorrencia',name:'Registo de Ocorrência',icon:'bi-exclamation-triangle',color:'linear-gradient(135deg,#ef4444,#dc2626)',fields:[{type:'text',label:'Local',id:'location',required:true},{type:'date',label:'Data',id:'date',required:true},{type:'select',label:'Gravidade',id:'severity',options:['Baixa','Média','Alta','Crítica']},{type:'textarea',label:'Descrição',id:'description',required:true},{type:'gps',label:'GPS',id:'coords'},{type:'photo',label:'Evidências',id:'photos'}]},
{id:'infra',name:'Levantamento Infraestruturas',icon:'bi-building',color:'linear-gradient(135deg,#a855f7,#7c3aed)',fields:[{type:'text',label:'Tipo',id:'infraType',required:true},{type:'text',label:'Localização',id:'location',required:true},{type:'select',label:'Estado',id:'condition',options:['Bom','Razoável','Mau','Inutilizável']},{type:'textarea',label:'Observações',id:'notes'},{type:'gps',label:'GPS',id:'coords'}]},
{id:'saude',name:'Avaliação Saúde',icon:'bi-heart-pulse',color:'linear-gradient(135deg,#22c55e,#16a34a)',fields:[{type:'text',label:'Unidade',id:'facility',required:true},{type:'date',label:'Data',id:'date'},{type:'textarea',label:'Situação',id:'situation'},{type:'checkbox',label:'Problemas',id:'problems',options:['Falta medicamentos','Falta pessoal','Sem água']},{type:'gps',label:'GPS',id:'coords'}]},
{id:'necessidades',name:'Identificação Necessidades',icon:'bi-clipboard-check',color:'linear-gradient(135deg,#f97316,#ea580c)',fields:[{type:'text',label:'Comunidade',id:'community',required:true},{type:'checkbox',label:'Categorias',id:'categories',options:['Água','Saneamento','Saúde','Educação','Alimentação']},{type:'textarea',label:'Descrição',id:'description',required:true},{type:'select',label:'Urgência',id:'urgency',options:['Baixa','Média','Alta','Imediata']},{type:'gps',label:'GPS',id:'coords'}]}
];
const statusLabels={pending:'Pendente','in-progress':'Em Execução',completed:'Concluída',blocked:'Bloqueada'};
const defaultChats={
'Centro de Operações':[{id:1,from:'them',text:'Bom dia. Nova tarefa: Avaliação sanitária em Cambondo. Prioridade alta.',time:'08:15'},{id:2,from:'me',text:'Recebido. Vamos esta tarde.',time:'08:22'},{id:3,from:'them',text:'Confirmado. Usem Modo Emergência se necessário.',time:'08:25'}],
'Maria Santos':[{id:10,from:'them',text:'Contactei o líder comunitário de Cangandala.',time:'09:10'},{id:11,from:'them',text:'Reunião amanhã às 09h.',time:'09:11'},{id:12,from:'me',text:'Excelente. Estarei presente.',time:'09:30'}],
'Equipa Alpha':[{id:20,from:'them',text:'Estrada Quessua parcialmente bloqueada.',time:'10:00'},{id:21,from:'them',text:'Usar rota via Calandula.',time:'10:01'},{id:22,from:'me',text:'Recebido. Mapa actualizado.',time:'10:15'}],
'Pedro Lopes':[{id:30,from:'them',text:'Relatório de infraestruturas no Evidence Hub.',time:'Ontem 16:00'},{id:31,from:'me',text:'Obrigado Pedro.',time:'Ontem 16:30'}],
'Carlos Nascimento':[{id:40,from:'them',text:'Bom trabalho esta semana.',time:'2 dias'},{id:41,from:'me',text:'Obrigado supervisor.',time:'2 dias'}]
};

const chatContacts=[
{name:'Centro de Operações',initials:'CO',color:'',preview:'Nova tarefa...'},
{name:'Maria Santos',initials:'MS',color:'linear-gradient(135deg,#a855f7,#7c3aed)',preview:'Reunião...'},
{name:'Equipa Alpha',initials:'EA',color:'linear-gradient(135deg,#f97316,#ea580c)',preview:'Estrada bloqueada...'},
{name:'Pedro Lopes',initials:'PL',color:'linear-gradient(135deg,#22c55e,#16a34a)',preview:'Relatório...'},
{name:'Carlos Nascimento',initials:'CN',color:'linear-gradient(135deg,#eab308,#ca8a04)',preview:'Bom trabalho.'}
];
const REACTIONS=['👍','❤️','😂','😮','😢','🙏','🔥','✅'];


document.addEventListener('DOMContentLoaded',()=>{
applyProfile();updateClock();setInterval(updateClock,30000);renderTasks();renderHomeTasks();renderFormTemplates();renderSavedReports();renderCustomFormsList();renderChatContactList();setupNavigation();setupFilters();loadProfileForm();
if(isOffline){isOffline=false;toggleOffline()}
document.getElementById('btnMenu').addEventListener('click',()=>{document.getElementById('sidebar').classList.toggle('open');document.getElementById('sidebarOverlay').classList.toggle('show')});
document.getElementById('sidebarOverlay').addEventListener('click',closeSidebar);
document.getElementById('btnToggleOffline').addEventListener('click',toggleOffline);
document.getElementById('btnEmergency').addEventListener('click',toggleEmergency);
document.getElementById('btnExitEmergency').addEventListener('click',toggleEmergency);
});

function updateClock(){const n=new Date();document.getElementById('headerTime').textContent=`${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}`}
function applyProfile(){const r=`${profile.role} · ${profile.team}`;['sidebarAvatar','profileAvatarLg'].forEach(id=>document.getElementById(id).textContent=profile.initials);document.getElementById('sidebarName').textContent=profile.name;document.getElementById('sidebarRole').textContent=r;document.getElementById('profileDisplayName').textContent=profile.name;document.getElementById('profileDisplayRole').textContent=r;document.getElementById('profileDisplayArea').textContent=profile.area+', Angola';document.getElementById('headerAreaText').textContent=profile.area;document.getElementById('homeWelcome').textContent=`Bem-vindo, ${profile.name.split(' ')[0]} · ${profile.team} · ${profile.area}`}
function loadProfileForm(){document.getElementById('pfName').value=profile.name;document.getElementById('pfInitials').value=profile.initials;document.getElementById('pfRole').value=profile.role;document.getElementById('pfTeam').value=profile.team;document.getElementById('pfId').value=profile.id;document.getElementById('pfSupervisor').value=profile.supervisor;document.getElementById('pfPhone').value=profile.phone;document.getElementById('pfEmail').value=profile.email;document.getElementById('pfArea').value=profile.area;document.getElementById('pfMunicipio').value=profile.municipio;document.getElementById('pfNotes').value=profile.notes||''}
function saveProfile(){profile.name=document.getElementById('pfName').value.trim()||profile.name;profile.initials=(document.getElementById('pfInitials').value.trim()||profile.initials).toUpperCase().slice(0,3);profile.role=document.getElementById('pfRole').value.trim()||profile.role;profile.team=document.getElementById('pfTeam').value.trim()||profile.team;profile.id=document.getElementById('pfId').value.trim()||profile.id;profile.supervisor=document.getElementById('pfSupervisor').value.trim()||profile.supervisor;profile.phone=document.getElementById('pfPhone').value.trim()||profile.phone;profile.email=document.getElementById('pfEmail').value.trim()||profile.email;profile.area=document.getElementById('pfArea').value.trim()||profile.area;profile.municipio=document.getElementById('pfMunicipio').value.trim()||profile.municipio;profile.notes=document.getElementById('pfNotes').value.trim();LS.set('profile',profile);applyProfile();showToast('Perfil guardado')}
function setupNavigation(){document.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',()=>{const p=el.getAttribute('data-page');if(p)navigateTo(p)}))}
function navigateTo(page){document.querySelectorAll('.page-section').forEach(s=>s.classList.remove('active'));const t=document.getElementById('page-'+page);if(t)t.classList.add('active');document.querySelectorAll('.sidebar-link').forEach(l=>l.classList.toggle('active',l.getAttribute('data-page')===page));document.querySelectorAll('.bottom-nav-item').forEach(l=>l.classList.toggle('active',l.getAttribute('data-page')===page));closeSidebar();if(page!=='chat')closeChat();if(page==='map'&&!mapInitialized)setTimeout(initMap,100);if(page==='profile')loadProfileForm();if(page==='chat'){renderChatContactList();document.getElementById('chatListView').style.display='block';document.getElementById('chatWindow').classList.remove('active')}if(page==='forms')renderFormTemplates();if(page==='formbuilder')renderCustomFormsList();window.scrollTo(0,0)}
function closeSidebar(){document.getElementById('sidebar').classList.remove('open');document.getElementById('sidebarOverlay').classList.remove('show')}
function renderTasks(){const list=document.getElementById('taskList');const f=currentFilter==='all'?tasks:tasks.filter(t=>t.status===currentFilter);if(!f.length){list.innerHTML='<div class="text-center py-5" style="color:var(--text-muted)">Nenhuma tarefa.</div>';return}list.innerHTML=f.map(t=>`<div class="task-item" onclick="showToast('Tarefa: ${esc(t.title)}','info')"><div class="task-priority ${t.priority}"></div><div class="task-body"><div class="task-title">${esc(t.title)}</div><div class="task-meta"><span><i class="bi bi-geo-alt"></i> ${esc(t.location)}</span><span><i class="bi bi-calendar"></i> ${esc(t.deadline)}</span></div></div><span class="task-status ${t.status}">${statusLabels[t.status]}</span></div>`).join('');updateTaskBadges()}
function renderHomeTasks(){document.getElementById('homeTasks').innerHTML=tasks.slice(0,4).map(t=>`<div class="task-item" onclick="navigateTo('tasks')"><div class="task-priority ${t.priority}"></div><div class="task-body"><div class="task-title">${esc(t.title)}</div><div class="task-meta"><span><i class="bi bi-geo-alt"></i> ${esc(t.location)}</span></div></div><span class="task-status ${t.status}">${statusLabels[t.status]}</span></div>`).join('')}
function updateTaskBadges(){const n=String(tasks.length).padStart(2,'0');['statTasks','homeStatTasks'].forEach(id=>document.getElementById(id).textContent=n);['badgeTasks','modBadgeTasks','navBadgeTasks'].forEach(id=>document.getElementById(id).textContent=tasks.length)}
function setupFilters(){document.querySelectorAll('#taskFilters .filter-tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('#taskFilters .filter-tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');currentFilter=tab.getAttribute('data-filter');renderTasks()}))}
function createTask(){const title=document.getElementById('ntTitle').value.trim();if(!title){showToast('Preencha o título','error');return}tasks.unshift({id:Date.now(),title,priority:document.getElementById('ntPriority').value,status:'pending',location:document.getElementById('ntLocation').value||profile.area,deadline:'—',team:profile.team});LS.set('tasks',tasks);renderTasks();renderHomeTasks();bootstrap.Modal.getInstance(document.getElementById('modalNewTask')).hide();document.getElementById('ntTitle').value='';showToast('Tarefa criada')}
function renderFormTemplates(){const grid=document.getElementById('formTemplatesGrid');let html=formTemplates.map(t=>`<div class="col-6 col-md-4 col-lg-3"><div class="module-card" onclick="openSituationForm('${t.id}')"><div class="mod-icon" style="background:${t.color};width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;font-size:24px;color:#fff"><i class="bi ${t.icon}"></i></div><div class="mod-name">${esc(t.name)}</div></div></div>`).join('');customForms.forEach(cf=>{html+=`<div class="col-6 col-md-4 col-lg-3"><div class="module-card" onclick="openCustomFormFill('${cf.id}')"><div class="mod-icon builder" style="width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;font-size:24px;color:#fff"><i class="bi bi-ui-checks-grid"></i></div><div class="mod-name">${esc(cf.name)}</div><div class="mod-desc">Personalizado</div></div></div>`});grid.innerHTML=html}
function openSituationForm(id){const tpl=formTemplates.find(t=>t.id===id);if(!tpl)return;currentFormTemplate=tpl;document.getElementById('formTitle').innerHTML=`<i class="bi bi-file-earmark-text"></i> ${esc(tpl.name)}`;renderDynamicFields(tpl.fields);document.getElementById('formContainer').style.display='block';document.getElementById('formContainer').scrollIntoView({behavior:'smooth'})}
function openCustomFormFill(id){const cf=customForms.find(f=>f.id===id);if(!cf)return;currentFormTemplate={id:cf.id,name:cf.name,fields:cf.fields};document.getElementById('formTitle').innerHTML=`<i class="bi bi-ui-checks-grid"></i> ${esc(cf.name)}`;renderDynamicFields(cf.fields);document.getElementById('formContainer').style.display='block';document.getElementById('formContainer').scrollIntoView({behavior:'smooth'})}
function renderDynamicFields(fields){const c=document.getElementById('dynamicFormFields');let html='<div class="row g-3">';fields.forEach(f=>{const req=f.required?' required':'';const fid='df_'+f.id;if(f.type==='text'||f.type==='number')html+=`<div class="col-md-6"><label class="form-label">${esc(f.label)}${f.required?' *':''}</label><input type="${f.type}" class="form-control" id="${fid}"${req}/></div>`;else if(f.type==='textarea')html+=`<div class="col-12"><label class="form-label">${esc(f.label)}${f.required?' *':''}</label><textarea class="form-control" id="${fid}" rows="3"${req}></textarea></div>`;else if(f.type==='date')html+=`<div class="col-md-6"><label class="form-label">${esc(f.label)}${f.required?' *':''}</label><input type="date" class="form-control" id="${fid}"${req}/></div>`;else if(f.type==='select'){const opts=(f.options||[]).map(o=>`<option>${esc(o)}</option>`).join('');html+=`<div class="col-md-6"><label class="form-label">${esc(f.label)}</label><select class="form-select" id="${fid}">${opts}</select></div>`}else if(f.type==='checkbox'){const checks=(f.options||[]).map((o,i)=>`<div class="form-check"><input class="form-check-input" type="checkbox" id="${fid}_${i}" value="${esc(o)}"/><label class="form-check-label" for="${fid}_${i}" style="font-size:13px">${esc(o)}</label></div>`).join('');html+=`<div class="col-12"><label class="form-label">${esc(f.label)}</label><div class="d-flex flex-wrap gap-3 mt-1">${checks}</div></div>`}else if(f.type==='gps')html+=`<div class="col-md-6"><label class="form-label">${esc(f.label)}</label><div class="input-group"><input type="text" class="form-control" id="${fid}" placeholder="Lat, Long" readonly/><button type="button" class="btn btn-fc-outline" onclick="getGPSField('${fid}')"><i class="bi bi-geo-alt"></i></button></div></div>`;else if(f.type==='photo')html+=`<div class="col-12"><label class="form-label">${esc(f.label)}</label><button type="button" class="btn btn-fc-outline btn-fc-sm" onclick="showToast('Foto capturada')"><i class="bi bi-camera"></i> Capturar</button></div>`});html+='</div>';c.innerHTML=html;fields.filter(f=>f.type==='date').forEach(f=>{const el=document.getElementById('df_'+f.id);if(el)el.valueAsDate=new Date()})}
function closeForm(){document.getElementById('formContainer').style.display='none';currentFormTemplate=null}
function collectFormData(){if(!currentFormTemplate)return null;const data={formId:currentFormTemplate.id,formName:currentFormTemplate.name,values:{},timestamp:new Date().toISOString()};currentFormTemplate.fields.forEach(f=>{const fid='df_'+f.id;if(f.type==='checkbox'){const checked=[];(f.options||[]).forEach((o,i)=>{const el=document.getElementById(fid+'_'+i);if(el&&el.checked)checked.push(o)});data.values[f.id]=checked}else{const el=document.getElementById(fid);data.values[f.id]=el?el.value:''}});return data}
function submitSituationReport(){const data=collectFormData();if(!data)return;for(const f of(currentFormTemplate.fields||[]).filter(x=>x.required)){const v=data.values[f.id];if(!v||(typeof v==='string'&&!v.trim())){showToast('Campo obrigatório: '+f.label,'error');return}}data.status=isOffline?'pending':'synced';data.id=Date.now();savedReports.unshift(data);LS.set('savedReports',savedReports);if(isOffline){updatePendingCount(1);showToast('Guardado offline')}else{const r=parseInt(document.getElementById('statReports').textContent)+1;document.getElementById('statReports').textContent=String(r).padStart(2,'0');document.getElementById('homeStatReports').textContent=String(r).padStart(2,'0');showToast('Sincronizado')}renderSavedReports();closeForm()}
function saveDraftReport(){const data=collectFormData();if(!data)return;data.status='draft';data.id=Date.now();savedReports.unshift(data);LS.set('savedReports',savedReports);renderSavedReports();showToast('Rascunho guardado');closeForm()}
function renderSavedReports(){const list=document.getElementById('savedFormsList');if(!savedReports.length){list.innerHTML='<div class="text-center py-4" style="color:var(--text-muted);font-size:13px"><i class="bi bi-inbox" style="font-size:32px;display:block;margin-bottom:8px"></i>Nenhum relatório.</div>';return}list.innerHTML=savedReports.map(r=>{const st=r.status==='synced'?'completed':'pending';const lb=r.status==='synced'?'Sincronizado':r.status==='draft'?'Rascunho':'Pendente';const ic=r.status==='synced'?'synced':'pending';const loc=r.values.community||r.values.location||r.values.facility||'—';const time=new Date(r.timestamp).toLocaleString('pt-PT',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});return`<div class="sync-item"><div class="sync-icon ${ic}"><i class="bi bi-file-earmark-text"></i></div><div style="flex:1"><div style="font-size:13px;font-weight:600">${esc(r.formName)} — ${esc(loc)}</div><div style="font-size:11px;color:var(--text-muted)">${time}</div></div><span class="task-status ${st}">${lb}</span></div>`}).join('')}
function addBuilderField(type){builderFieldId++;const labels={text:'Campo de Texto',textarea:'Texto Longo',number:'Número',date:'Data',select:'Selecção',checkbox:'Checkbox',gps:'GPS',photo:'Fotografia'};builderFields.push({id:'bf_'+builderFieldId,type,label:labels[type]||type,options:(type==='select'||type==='checkbox')?['Opção 1','Opção 2']:undefined,required:false});renderBuilderFields()}
function renderBuilderFields(){const list=document.getElementById('fbFieldsList');if(!builderFields.length){list.innerHTML='<p style="font-size:13px;color:var(--text-muted)">Adicione campos abaixo.</p>';return}list.innerHTML=builderFields.map((f,idx)=>`<div class="field-builder-item"><div style="color:var(--text-muted);padding-top:8px"><i class="bi bi-grip-vertical"></i></div><div style="flex:1"><div class="d-flex align-items-center gap-2 mb-2 flex-wrap"><span class="field-type-badge">${f.type}</span><input type="text" class="form-control form-control-sm" style="flex:1;min-width:120px" value="${esc(f.label)}" onchange="builderFields[${idx}].label=this.value"/><div class="form-check mb-0"><input class="form-check-input" type="checkbox" ${f.required?'checked':''} onchange="builderFields[${idx}].required=this.checked" id="req_${idx}"/><label class="form-check-label" for="req_${idx}" style="font-size:11px">Obrig.</label></div><button class="btn btn-fc-outline btn-fc-sm" style="padding:4px 8px;color:var(--red);border-color:rgba(239,68,68,.3)" onclick="removeBuilderField(${idx})"><i class="bi bi-trash"></i></button></div>${(f.type==='select'||f.type==='checkbox')?`<input type="text" class="form-control form-control-sm" value="${(f.options||[]).join(', ')}" onchange="builderFields[${idx}].options=this.value.split(',').map(s=>s.trim()).filter(Boolean)" placeholder="Opções separadas por vírgula"/>`:''}</div></div>`).join('')}
function removeBuilderField(idx){builderFields.splice(idx,1);renderBuilderFields()}
function saveCustomForm(){const name=document.getElementById('fbName').value.trim();if(!name){showToast('Indique o nome','error');return}if(!builderFields.length){showToast('Adicione campos','error');return}customForms.unshift({id:'custom_'+Date.now(),name,desc:document.getElementById('fbDesc').value.trim(),fields:JSON.parse(JSON.stringify(builderFields)),created:new Date().toISOString()});LS.set('customForms',customForms);renderCustomFormsList();renderFormTemplates();showToast('Formulário guardado offline');resetBuilder()}
function previewCustomForm(){if(!builderFields.length){showToast('Adicione campos','error');return}const name=document.getElementById('fbName').value.trim()||'Pré-visualização';currentFormTemplate={id:'preview',name,fields:builderFields};document.getElementById('formTitle').innerHTML=`<i class="bi bi-eye"></i> ${esc(name)}`;renderDynamicFields(builderFields);document.getElementById('formContainer').style.display='block';navigateTo('forms');setTimeout(()=>document.getElementById('formContainer').scrollIntoView({behavior:'smooth'}),200)}
function resetBuilder(){builderFields=[];builderFieldId=0;document.getElementById('fbName').value='';document.getElementById('fbDesc').value='';renderBuilderFields()}
function renderCustomFormsList(){const list=document.getElementById('customFormsList');if(!customForms.length){list.innerHTML='<div class="text-center py-4" style="color:var(--text-muted);font-size:13px"><i class="bi bi-ui-checks-grid" style="font-size:32px;display:block;margin-bottom:8px"></i>Ainda não criou formulários.</div>';return}list.innerHTML=customForms.map(cf=>`<div class="sync-item"><div class="sync-icon synced"><i class="bi bi-ui-checks-grid"></i></div><div style="flex:1"><div style="font-size:13px;font-weight:600">${esc(cf.name)}</div><div style="font-size:11px;color:var(--text-muted)">${cf.fields.length} campos</div></div><button class="btn btn-fc-outline btn-fc-sm" onclick="openCustomFormFill('${cf.id}');navigateTo('forms')">Preencher</button><button class="btn btn-fc-outline btn-fc-sm" style="color:var(--red);border-color:rgba(239,68,68,.3)" onclick="deleteCustomForm('${cf.id}')"><i class="bi bi-trash"></i></button></div>`).join('')}
function deleteCustomForm(id){if(!confirm('Eliminar?'))return;customForms=customForms.filter(f=>f.id!==id);LS.set('customForms',customForms);renderCustomFormsList();renderFormTemplates();showToast('Eliminado')}

/* CHAT INTERACTIVO COMPLETO — responder, reagir, editar, eliminar, reencaminhar */
function renderChatContactList(){
  const list=document.getElementById('chatContactList');
  if(!list)return;
  list.innerHTML=chatContacts.map(c=>{
    const msgs=chatHistory[c.name]||[];
    const last=msgs.filter(m=>!m.deleted).slice(-1)[0];
    const preview=last?(last.forwarded?'↪ ':'')+(last.text||'[mensagem]').substring(0,40):c.preview;
    const time=last?last.time:'';
    const style=c.color?`style="background:${c.color}"`:'';
    return `<div class="msg-item" onclick="openChat('${c.name}','${c.initials}')">
      <div class="msg-avatar" ${style}>${c.initials}</div>
      <div class="msg-body"><div class="msg-header"><span class="msg-name">${esc(c.name)}</span><span class="msg-time">${esc(time)}</span></div>
      <div class="msg-preview">${esc(preview)}</div></div></div>`;
  }).join('');
}

function openChat(name,initials){
  currentChatContact=name;replyToMsgId=null;editingMsgId=null;forwardMsgId=null;
  navigateTo('chat');
  document.getElementById('chatListView').style.display='none';
  document.getElementById('chatWindow').classList.add('active');
  document.getElementById('chatName').textContent=name;
  document.getElementById('chatAvatar').textContent=initials;
  const c=chatContacts.find(x=>x.name===name);
  if(c&&c.color)document.getElementById('chatAvatar').style.background=c.color;
  else document.getElementById('chatAvatar').style.background='';
  document.getElementById('chatStatus').textContent=isOffline?'Offline · mensagens guardadas localmente':'Online';
  cancelReply();
  if(!chatHistory[name]||!chatHistory[name].length){
    chatHistory[name]=defaultChats[name]?JSON.parse(JSON.stringify(defaultChats[name])):[];
    LS.set('chatHistory',chatHistory);
  }
  renderChatMessages();
  setTimeout(()=>{const inp=document.getElementById('chatInput');if(inp)inp.focus()},100);
}

function closeChat(){
  document.getElementById('chatWindow').classList.remove('active');
  document.getElementById('chatListView').style.display='block';
  currentChatContact=null;replyToMsgId=null;editingMsgId=null;
  cancelReply();closeReactPickers();
  renderChatContactList();
}

function closeReactPickers(){
  document.querySelectorAll('.react-picker.open').forEach(el=>el.classList.remove('open'));
}

function renderChatMessages(){
  const box=document.getElementById('chatMessages');
  if(!box||!currentChatContact)return;
  const msgs=chatHistory[currentChatContact]||[];
  box.innerHTML=msgs.map(m=>{
    if(m.deleted){
      return `<div class="chat-bubble ${m.from==='me'?'mine':'theirs'} deleted">
        <div class="bubble-text">Mensagem eliminada</div>
        <div class="bubble-meta"><span>${esc(m.time||'')}</span></div></div>`;
    }
    const isMine=m.from==='me';
    const isEditing=editingMsgId===m.id;
    let body='';
    if(isEditing){
      body=`<textarea class="edit-input" id="editInput_${m.id}" rows="2">${esc(m.text)}</textarea>
        <div class="edit-actions">
          <button class="btn btn-fc-primary btn-fc-sm" onclick="confirmEdit(${m.id})"><i class="bi bi-check-lg"></i> Guardar</button>
          <button class="btn btn-fc-outline btn-fc-sm" onclick="cancelEdit()">Cancelar</button>
        </div>`;
    } else {
      if(m.forwarded) body+=`<div class="fwd-label"><i class="bi bi-forward"></i> Reencaminhada${m.forwardedFrom?' de '+esc(m.forwardedFrom):''}</div>`;
      if(m.replyTo){
        const orig=(msgs.find(x=>x.id===m.replyTo)||{});
        const qt=orig.deleted?'Mensagem eliminada':(orig.text||'');
        body+=`<div class="reply-quote">${esc(qt.substring(0,100))}${qt.length>100?'…':''}</div>`;
      }
      body+=`<div class="bubble-text">${esc(m.text)}</div>`;
      // reactions
      if(m.reactions&&Object.keys(m.reactions).length){
        body+=`<div class="reactions-row">`+Object.entries(m.reactions).map(([emoji,users])=>{
          const mine=users.includes('me')?' mine-react':'';
          return `<span class="reaction-chip${mine}" onclick="toggleReaction(${m.id},'${emoji}')" title="${users.length} reacção(ões)">${emoji}<span class="r-count">${users.length}</span></span>`;
        }).join('')+`</div>`;
      }
    }
    const meta=`<div class="bubble-meta">
      ${m.edited?'<span>editada</span>':''}
      ${m.pending?'<span style="color:var(--yellow)">⏳</span>':''}
      <span>${esc(m.time||'')}</span>
    </div>`;
    // actions
    let actions='';
    if(!isEditing){
      actions=`<div class="bubble-actions">
        <button class="act-btn" onclick="startReply(${m.id})" title="Responder"><i class="bi bi-reply"></i> Responder</button>
        <button class="act-btn" onclick="toggleReactPicker(${m.id},event)" title="Reagir"><i class="bi bi-emoji-smile"></i> Reagir</button>
        <button class="act-btn" onclick="startForward(${m.id})" title="Reencaminhar"><i class="bi bi-forward"></i> Reencaminhar</button>
        ${isMine?`<button class="act-btn" onclick="startEdit(${m.id})" title="Editar"><i class="bi bi-pencil"></i> Editar</button>
        <button class="act-btn danger" onclick="deleteMsg(${m.id})" title="Eliminar"><i class="bi bi-trash"></i> Eliminar</button>`:''}
      </div>
      <div class="react-picker" id="reactPicker_${m.id}">
        ${REACTIONS.map(e=>`<button type="button" onclick="toggleReaction(${m.id},'${e}')">${e}</button>`).join('')}
      </div>`;
    }
    return `<div class="chat-bubble ${isMine?'mine':'theirs'}${isEditing?' editing':''}" data-id="${m.id}">
      ${body}${meta}${actions}</div>`;
  }).join('');
  box.scrollTop=box.scrollHeight;
}

function handleChatKey(e){
  if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChatMsg()}
}
function autoResizeChat(el){
  el.style.height='auto';el.style.height=Math.min(el.scrollHeight,120)+'px';
}

function sendChatMsg(){
  const input=document.getElementById('chatInput');
  const text=(input.value||'').trim();
  if(!text||!currentChatContact)return;
  msgIdCounter++;
  const now=new Date();
  const time=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  const msg={id:msgIdCounter,from:'me',text,time,pending:!!isOffline,reactions:{}};
  if(replyToMsgId){msg.replyTo=replyToMsgId}
  if(!chatHistory[currentChatContact])chatHistory[currentChatContact]=[];
  chatHistory[currentChatContact].push(msg);
  LS.set('chatHistory',chatHistory);
  input.value='';input.style.height='auto';
  cancelReply();
  renderChatMessages();
  renderChatContactList();
  if(isOffline){showToast('Mensagem guardada offline','info')}
  else{
    // simulated reply
    setTimeout(()=>{
      if(!currentChatContact)return;
      const replies=['Recebido.','Confirmado.','Vamos analisar.','Anotado.','OK, obrigado.','Entendido.','Combinado.','Já verifiquei.'];
      msgIdCounter++;
      chatHistory[currentChatContact].push({
        id:msgIdCounter,from:'them',
        text:replies[Math.floor(Math.random()*replies.length)],
        time:`${String(new Date().getHours()).padStart(2,'0')}:${String(new Date().getMinutes()).padStart(2,'0')}`,
        reactions:{}
      });
      LS.set('chatHistory',chatHistory);
      renderChatMessages();
      renderChatContactList();
    },900+Math.random()*1600);
  }
}

function startReply(msgId){
  const m=(chatHistory[currentChatContact]||[]).find(x=>x.id===msgId);
  if(!m||m.deleted)return;
  replyToMsgId=msgId;
  document.getElementById('replyPreviewText').textContent='↩ '+(m.text||'').substring(0,90)+((m.text||'').length>90?'…':'');
  document.getElementById('chatReplyBar').classList.add('active');
  document.getElementById('chatInput').focus();
  closeReactPickers();
}
function cancelReply(){
  replyToMsgId=null;
  const bar=document.getElementById('chatReplyBar');
  if(bar)bar.classList.remove('active');
}

function startEdit(msgId){
  const m=(chatHistory[currentChatContact]||[]).find(x=>x.id===msgId);
  if(!m||m.from!=='me'||m.deleted)return;
  editingMsgId=msgId;closeReactPickers();
  renderChatMessages();
  setTimeout(()=>{
    const input=document.getElementById('editInput_'+msgId);
    if(input){input.focus();input.setSelectionRange(input.value.length,input.value.length)}
  },40);
}
function confirmEdit(msgId){
  const input=document.getElementById('editInput_'+msgId);
  if(!input)return;
  const newText=input.value.trim();
  if(!newText){showToast('Mensagem vazia','error');return}
  const m=(chatHistory[currentChatContact]||[]).find(x=>x.id===msgId);
  if(m){m.text=newText;m.edited=true;LS.set('chatHistory',chatHistory)}
  editingMsgId=null;renderChatMessages();renderChatContactList();
  showToast('Mensagem editada');
}
function cancelEdit(){editingMsgId=null;renderChatMessages()}

function deleteMsg(msgId){
  if(!confirm('Eliminar esta mensagem?'))return;
  const m=(chatHistory[currentChatContact]||[]).find(x=>x.id===msgId);
  if(m){m.deleted=true;m.text='';m.reactions={};LS.set('chatHistory',chatHistory)}
  renderChatMessages();renderChatContactList();
  showToast('Mensagem eliminada');
}

function toggleReactPicker(msgId,ev){
  if(ev)ev.stopPropagation();
  const picker=document.getElementById('reactPicker_'+msgId);
  const wasOpen=picker&&picker.classList.contains('open');
  closeReactPickers();
  if(picker&&!wasOpen)picker.classList.add('open');
}

function toggleReaction(msgId,emoji){
  const m=(chatHistory[currentChatContact]||[]).find(x=>x.id===msgId);
  if(!m||m.deleted)return;
  if(!m.reactions)m.reactions={};
  if(!m.reactions[emoji])m.reactions[emoji]=[];
  const idx=m.reactions[emoji].indexOf('me');
  if(idx>=0){
    m.reactions[emoji].splice(idx,1);
    if(!m.reactions[emoji].length)delete m.reactions[emoji];
  } else {
    m.reactions[emoji].push('me');
  }
  LS.set('chatHistory',chatHistory);
  closeReactPickers();
  renderChatMessages();
}

function startForward(msgId){
  const m=(chatHistory[currentChatContact]||[]).find(x=>x.id===msgId);
  if(!m||m.deleted)return;
  forwardMsgId=msgId;
  const list=document.getElementById('fwdContactList');
  list.innerHTML=chatContacts.filter(c=>c.name!==currentChatContact).map(c=>{
    const style=c.color?`style="background:${c.color}"`:'';
    return `<div class="fwd-contact" onclick="confirmForward('${c.name.replace(/'/g,"\\'")}')">
      <div class="msg-avatar" ${style}>${c.initials}</div>
      <div><strong style="color:var(--text-primary)">${esc(c.name)}</strong></div></div>`;
  }).join('');
  document.getElementById('fwdModal').classList.add('open');
  closeReactPickers();
}
function closeForward(){
  forwardMsgId=null;
  document.getElementById('fwdModal').classList.remove('open');
}
function confirmForward(toName){
  if(!forwardMsgId||!currentChatContact)return;
  const src=(chatHistory[currentChatContact]||[]).find(x=>x.id===forwardMsgId);
  if(!src)return;
  msgIdCounter++;
  const now=new Date();
  const time=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  if(!chatHistory[toName])chatHistory[toName]=defaultChats[toName]?JSON.parse(JSON.stringify(defaultChats[toName])):[];
  chatHistory[toName].push({
    id:msgIdCounter,from:'me',text:src.text,time,
    forwarded:true,forwardedFrom:currentChatContact,reactions:{},pending:!!isOffline
  });
  LS.set('chatHistory',chatHistory);
  closeForward();
  showToast('Mensagem reencaminhada para '+toName);
  renderChatContactList();
}

document.addEventListener('click',function(e){
  if(!e.target.closest('.react-picker')&&!e.target.closest('[onclick*="toggleReactPicker"]')){
    closeReactPickers();
  }
});

function initMap(){if(mapInitialized)return;map=L.map('mapContainer').setView([-9.54015,16.34096],11);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OSM',maxZoom:18}).addTo(map);[{lat:-9.540,lng:16.341,c:'#00d4ff',t:'Base'},{lat:-9.545,lng:16.335,c:'#ef4444',t:'Centro Saúde'},{lat:-9.520,lng:16.380,c:'#eab308',t:'Escola'},{lat:-9.555,lng:16.310,c:'#22c55e',t:'Fonte Água'}].forEach(m=>{const icon=L.divIcon({className:'',html:`<div style="width:14px;height:14px;background:${m.c};border:2px solid #fff;border-radius:50%"></div>`,iconSize:[14,14],iconAnchor:[7,7]});L.marker([m.lat,m.lng],{icon}).addTo(map).bindPopup(m.t)});map.on('click',e=>{const icon=L.divIcon({className:'',html:'<div style="width:14px;height:14px;background:#3b82f6;border:2px solid #fff;border-radius:50%"></div>',iconSize:[14,14],iconAnchor:[7,7]});L.marker([e.latlng.lat,e.latlng.lng],{icon}).addTo(map).bindPopup('Marcador').openPopup();showToast('Marcador adicionado')});mapInitialized=true;setTimeout(()=>map.invalidateSize(),200)}
function centerMap(){if(map){map.setView([-9.54015,16.34096],13);showToast('Centrado')}}
function addActivity(){const title=document.getElementById('naTitle').value.trim();if(!title){showToast('Preencha o título','error');return}const desc=document.getElementById('naDesc').value;const now=new Date();const ts=`Hoje ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;document.getElementById('activityTimeline').insertAdjacentHTML('afterbegin',`<div class="timeline-item"><div class="timeline-dot cyan"></div><div class="timeline-content"><div class="tl-title">${esc(title)}</div><div class="tl-desc">${esc(desc||'')}</div><div class="tl-time">${ts} · ${esc(profile.name)}</div></div></div>`);bootstrap.Modal.getInstance(document.getElementById('modalNewActivity')).hide();document.getElementById('naTitle').value='';document.getElementById('naDesc').value='';showToast('Entrada adicionada')}
function sendMessage(){const body=document.getElementById('nmBody').value.trim();if(!body){showToast('Escreva mensagem','error');return}const to=document.getElementById('nmTo').value;document.getElementById('msgList').insertAdjacentHTML('afterbegin',`<div class="msg-item"><div class="msg-avatar">${esc(profile.initials)}</div><div class="msg-body"><div class="msg-header"><span class="msg-name">Eu → ${esc(to)}</span><span class="msg-time">Agora</span></div><div class="msg-preview">${esc(body)}</div></div></div>`);bootstrap.Modal.getInstance(document.getElementById('modalNewMsg')).hide();document.getElementById('nmBody').value='';showToast(isOffline?'Offline':'Enviada')}
function updatePendingCount(d){let p=parseInt(document.getElementById('statPending').textContent)+d;if(p<0)p=0;const s=String(p).padStart(2,'0');['statPending','homeStatPending','syncPendingCount'].forEach(id=>document.getElementById(id).textContent=s);['badgeSync','modBadgeSync'].forEach(id=>document.getElementById(id).textContent=p)}
function forceSync(){if(isOffline){showToast('Sem Internet','error');return}showToast('A sincronizar...','info');const btn=document.getElementById('btnForceSync');btn.disabled=true;setTimeout(()=>{savedReports.forEach(r=>{if(r.status==='pending')r.status='synced'});LS.set('savedReports',savedReports);Object.keys(chatHistory).forEach(k=>{chatHistory[k].forEach(m=>{if(m.pending)m.pending=false})});LS.set('chatHistory',chatHistory);['statPending','homeStatPending','syncPendingCount'].forEach(id=>document.getElementById(id).textContent='00');['badgeSync','modBadgeSync'].forEach(id=>document.getElementById(id).textContent='0');renderSavedReports();btn.disabled=false;btn.innerHTML='<i class="bi bi-arrow-repeat"></i> Sincronizar';showToast('Sincronizado')},2000)}
function toggleOffline(){isOffline=!isOffline;LS.set('isOffline',isOffline);const status=document.getElementById('connStatus'),label=document.getElementById('connLabel'),banner=document.getElementById('offlineBanner'),btn=document.getElementById('btnToggleOffline');if(isOffline){status.className='status-pill status-offline';label.textContent='Offline';banner.classList.add('show');btn.innerHTML='<i class="bi bi-wifi"></i> Simular Online';if(currentChatContact)document.getElementById('chatStatus').textContent='Offline';showToast('Offline','info')}else{status.className='status-pill status-online';label.textContent='Online';banner.classList.remove('show');btn.innerHTML='<i class="bi bi-wifi-off"></i> Simular Offline';if(currentChatContact)document.getElementById('chatStatus').textContent='Online';showToast('Online');setTimeout(()=>{if(parseInt(document.getElementById('statPending').textContent)>0)forceSync()},1500)}}
function toggleEmergency(){isEmergency=!isEmergency;document.getElementById('emergencyBanner').classList.toggle('active',isEmergency);showToast(isEmergency?'EMERGÊNCIA ACTIVA':'Emergência desactivada',isEmergency?'error':'success')}
function getGPSField(fieldId){showToast('A obter GPS...','info');if(navigator.geolocation){navigator.geolocation.getCurrentPosition(pos=>{document.getElementById(fieldId).value=`${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;showToast('GPS OK')},()=>{document.getElementById(fieldId).value='-9.54015, 16.34096';showToast('GPS demo')},{timeout:5000})}else{document.getElementById(fieldId).value='-9.54015, 16.34096';showToast('GPS demo')}}
function showToast(msg,type='success'){const toast=document.getElementById('toast'),icon=toast.querySelector('i');document.getElementById('toastMsg').textContent=msg;if(type==='error'){icon.className='bi bi-exclamation-circle-fill';icon.style.color='var(--red)'}else if(type==='info'){icon.className='bi bi-info-circle-fill';icon.style.color='var(--cyan)'}else{icon.className='bi bi-check-circle-fill';icon.style.color='var(--green)'}toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3200)}
function esc(str){if(!str)return'';const d=document.createElement('div');d.textContent=str;return d.innerHTML}
