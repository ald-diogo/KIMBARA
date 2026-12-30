/* ===== Banco de dados em memória ===== */
const H=864e5, now=Date.now();
const DB={
 users:[{id:'u1',name:'Maria Fernandes',email:'maria@kimbara.ao',pass:'1234',org:'KIMBARA Luanda'},
        {id:'u2',name:'João Baptista',email:'joao@exemplo.ao',pass:'1234'},
        {id:'u3',name:'Carlos Mateus',email:'carlos@exemplo.ao',pass:'1234'}],
 invites:[
  {id:'KMB-8X29F',sender:'u1',type:'individual',to:'Ana Costa',perms:['ver','clientes','relatorios'],msg:'Gostava de a ter na nossa rede.',created:now-H,expires:now+6*H,status:'pending',views:2},
  {id:'KMB-3PQ7T',sender:'u1',type:'institucional',org:'Cooperativa Girassol',perms:['ver','clientes'],created:now-9*H,expires:now+21*H,status:'accepted',decided:now-8*H,by:'u3',views:5},
  {id:'KMB-9RM2D',sender:'u1',type:'individual',to:'Paulo Dias',perms:['ver'],created:now-12*H,expires:now+18*H,status:'declined',decided:now-11*H,views:1},
  {id:'KMB-4HV6B',sender:'u1',type:'individual',perms:['ver','relatorios'],created:now-20*H,expires:now-6*H,status:'pending',views:0}],
 reps:[{user:'u3',invite:'KMB-3PQ7T',sender:'u1',type:'institucional',org:'Cooperativa Girassol',perms:['ver','clientes'],since:now-8*H,active:true}],
 notes:[]
};
let session=DB.users[0], sel=null, flt='todos';

/* ===== Utilitários ===== */
const $=(s,e=document)=>e.querySelector(s), go=h=>{location.hash=h};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const token=()=>'KMB-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%32]).join('');
const fmt=t=>new Date(t).toLocaleString('pt-AO',{dateStyle:'medium',timeStyle:'short'});
const BASE=location.href.split('#')[0], linkOf=i=>`${BASE}#/aceitar/${i.id}`;
const PERMS={ver:'Aceder ao painel de representante',clientes:'Registar e acompanhar contactos',relatorios:'Consultar relatórios da rede'};
const STAT={pending:['Pendente','warning text-dark'],accepted:['Aceite','success'],declined:['Recusado','danger'],expired:['Expirado','dark'],cancelled:['Cancelado','secondary']};
const inv=id=>DB.invites.find(i=>i.id===id), user=id=>DB.users.find(u=>u.id===id);
const st=i=>i.status==='pending'&&Date.now()>i.expires?'expired':i.status;
const badge=i=>{const [t,c]=STAT[st(i)];return `<span class="badge text-bg-${c}">${t}</span>`};
const isRep=()=>!!session&&DB.reps.some(r=>r.user===session.id&&r.active);
const myRep=()=>DB.reps.find(r=>r.user===session?.id&&r.active);
const note=(to,text)=>DB.notes.unshift({to,text,at:Date.now(),read:false});
const typeLbl=t=>t==='institucional'?'Representante institucional':'Representante individual';
function toast(m,t='dark'){const e=document.createElement('div');e.className=`toast align-items-center text-bg-${t} border-0`;e.setAttribute('role','alert');
 e.innerHTML=`<div class="d-flex"><div class="toast-body">${m}</div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fechar"></button></div>`;
 $('#toasts').append(e);e.addEventListener('hidden.bs.toast',()=>e.remove());new bootstrap.Toast(e,{delay:3800}).show()}
async function copy(txt){try{await navigator.clipboard.writeText(txt)}catch{const t=document.createElement('textarea');t.value=txt;document.body.append(t);t.select();document.execCommand('copy');t.remove()}toast('Link copiado.','success')}
const logo=`<span class="logo" aria-hidden="true">K</span><span class="brand fs-4 text-white">KIMBARA</span>`;

/* ===== Navegação ===== */
function nav(){
 const ns=DB.notes.filter(n=>n.to===session?.id), un=ns.filter(n=>!n.read).length;
 $('#nav').innerHTML=`<div class="container"><a class="navbar-brand d-flex align-items-center gap-2" href="#/inicio">${logo}</a>
 <div class="ms-auto d-flex align-items-center gap-3">${session?`
  <a class="text-white text-decoration-none small" href="#/convites">Convites</a>
  ${isRep()?'<a class="text-white text-decoration-none small" href="#/dashboard">Painel</a>':''}
  <div class="dropdown"><button class="btn btn-sm text-white position-relative" id="bell" data-bs-toggle="dropdown" aria-label="Notificações"><i class="bi bi-bell fs-5"></i>${un?`<span class="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle">${un}</span>`:''}</button>
   <ul class="dropdown-menu dropdown-menu-end p-2" style="width:310px">${ns.length?ns.slice(0,6).map(n=>`<li class="small p-2 ${n.read?'':'fw-semibold'}">${esc(n.text)}<div class="text-muted fw-normal">${fmt(n.at)}</div></li>`).join(''):'<li class="small p-2 text-muted">Sem notificações. Será avisado quando um convite for aceite ou recusado.</li>'}</ul></div>
  <button class="btn btn-sm btn-outline-light" data-act="logout">Terminar sessão</button>`:'<a class="btn btn-sm btn-outline-light" href="#/login">Entrar</a>'}</div></div>`;
 $('#bell')?.addEventListener('hidden.bs.dropdown',()=>{if(un){ns.forEach(n=>n.read=true);nav()}});
}
function route(){
 const [p,q]=location.hash.slice(1).split('?'), seg=(p||'/inicio').split('/'), next=new URLSearchParams(q||'').get('next');
 nav();
 ({convites:vInvites,aceitar:()=>vAccept(seg[2]),login:()=>vAuth(false,next),registo:()=>vAuth(true,next),dashboard:vDash}[seg[1]]||vHome)();
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);

/* ===== Tela 1: gerar, partilhar e gerir convites ===== */
function shareBtns(i){
 const l=encodeURIComponent(linkOf(i)), t=encodeURIComponent(`${session.name} convida-o a representar o KIMBARA. Aceite o convite aqui:`);
 const b=(h,ic,tx)=>`<a class="sh" target="_blank" rel="noopener" href="${h}"><i class="bi bi-${ic}"></i>${tx}</a>`;
 return b(`https://wa.me/?text=${t}%20${l}`,'whatsapp','WhatsApp')+b(`https://www.facebook.com/sharer/sharer.php?u=${l}`,'facebook','Facebook')+
  b(`https://t.me/share/url?url=${l}&text=${t}`,'telegram','Telegram')+b(`mailto:?subject=${encodeURIComponent('Convite para representar o KIMBARA')}&body=${t}%20${l}`,'envelope','E-mail')+
  b(`https://twitter.com/intent/tweet?text=${t}&url=${l}`,'twitter-x','X')+b(`https://www.linkedin.com/sharing/share-offsite/?url=${l}`,'linkedin','LinkedIn')+
  (navigator.share?`<button class="sh" data-act="native" data-id="${i.id}"><i class="bi bi-three-dots"></i>Mais</button>`:'');
}
function vInvites(){
 if(!session)return go('#/login?next='+encodeURIComponent('#/convites'));
 const mine=DB.invites.filter(i=>i.sender===session.id).sort((a,b)=>b.created-a.created);
 const cur=mine.find(i=>i.id===sel)||mine.find(i=>st(i)==='pending')||mine[0];
 const list=mine.filter(i=>flt==='todos'||st(i)===flt);
 const ticket=cur?`<div class="ticket h-100">
  <div class="d-flex justify-content-between align-items-start gap-2"><div><div class="small opacity-75">Convite ${esc(cur.id)}</div><h3 class="h5 m-0">${typeLbl(cur.type)}${cur.org?' · '+esc(cur.org):''}</h3>${cur.to?`<div class="small opacity-75">Para ${esc(cur.to)}</div>`:''}</div>${badge(cur)}</div>
  <div class="cut"></div>
  <label class="small opacity-75 mb-1" for="lk">Link de convite</label>
  <div class="input-group mb-3"><input id="lk" class="form-control" readonly value="${esc(linkOf(cur))}"><button class="btn btn-gold" data-act="copy" data-id="${cur.id}"><i class="bi bi-clipboard"></i> Copiar link</button></div>
  ${st(cur)==='pending'?`<div class="d-flex flex-wrap gap-2 mb-3">${shareBtns(cur)}</div><div class="small opacity-75">Válido até ${fmt(cur.expires)}. O link só é consumido quando o destinatário aceita ou recusa, não quando uma rede social pré-visualiza a ligação.</div>`
   :`<div class="small opacity-75">Este convite está ${STAT[st(cur)][0].toLowerCase()} e já não pode ser partilhado. Gere um novo convite para continuar.</div>`}
 </div>`:`<div class="panel p-4 h-100 d-flex flex-column justify-content-center text-center"><h3 class="h5">Ainda não tem convites</h3><p class="text-muted m-0">Preencha o formulário e gere o primeiro link de convite.</p></div>`;
 $('#app').innerHTML=`
 <div class="mb-4"><h1 class="h2 mb-1">Convide alguém para representar o KIMBARA</h1>
 <p class="text-muted mb-1">Gere um link único e partilhe-o nas redes sociais. A pessoa convidada decide se aceita ou recusa, e depois da decisão o link deixa de funcionar.</p>
 <div class="small"><i class="bi bi-person-badge"></i> Convites enviados por <strong>${esc(session.name)}</strong>${session.org?' · '+esc(session.org):''}</div></div>
 <div class="row g-4 mb-4">
  <div class="col-lg-5"><form id="fNew" class="panel p-3 h-100">
   <h2 class="h5">Novo convite</h2>
   <div class="mb-3"><div class="form-check"><input class="form-check-input" type="radio" name="type" id="t1" value="individual" checked><label class="form-check-label" for="t1">Representante individual</label></div>
   <div class="form-check"><input class="form-check-input" type="radio" name="type" id="t2" value="institucional"><label class="form-check-label" for="t2">Representante institucional</label></div></div>
   <div class="mb-3 d-none" id="orgBox"><label class="form-label" for="org">Organização ou entidade parceira</label><input class="form-control" id="org" name="org" maxlength="60"></div>
   <div class="mb-3"><label class="form-label" for="to">Nome do destinatário <span class="text-muted">(opcional)</span></label><input class="form-control" id="to" name="to" maxlength="60"></div>
   <div class="mb-3"><label class="form-label" for="days">Validade do convite</label><select class="form-select" id="days" name="days"><option value="1">1 dia</option><option value="7" selected>7 dias</option><option value="30">30 dias</option></select></div>
   <fieldset class="mb-3"><legend class="form-label fs-6">Permissões do representante</legend>
    ${Object.entries(PERMS).map(([k,v])=>`<div class="form-check"><input class="form-check-input" type="checkbox" name="perm" value="${k}" id="p${k}" ${k==='ver'?'checked disabled':'checked'}><label class="form-check-label" for="p${k}">${v}</label></div>`).join('')}</fieldset>
   <div class="mb-3"><label class="form-label" for="msg">Mensagem pessoal <span class="text-muted">(opcional)</span></label><textarea class="form-control" id="msg" name="msg" rows="2" maxlength="200"></textarea></div>
   <button class="btn btn-k w-100"><i class="bi bi-link-45deg"></i> Gerar link de convite</button></form></div>
  <div class="col-lg-7">${ticket}</div></div>
 <section class="panel p-3"><div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"><h2 class="h5 m-0">Histórico de convites</h2>
  <div class="d-flex flex-wrap gap-2">${['todos','pending','accepted','declined','expired','cancelled'].map(f=>`<button class="chip ${flt===f?'on':''}" data-act="flt" data-id="${f}">${f==='todos'?'Todos':STAT[f][0]}</button>`).join('')}</div></div>
  <div class="table-responsive"><table class="table align-middle mb-0"><thead><tr><th>Código</th><th>Tipo</th><th>Criado</th><th>Validade</th><th>Aberturas</th><th>Estado</th><th class="text-end">Ações</th></tr></thead><tbody>
  ${list.length?list.map(i=>{const p=st(i)==='pending';return `<tr><td class="font-monospace small">${i.id}</td><td>${typeLbl(i.type)}<div class="small text-muted">${esc(i.org||i.to||'Sem destinatário definido')}</div></td><td class="small">${fmt(i.created)}</td><td class="small">${fmt(i.expires)}</td><td>${i.views}</td><td>${badge(i)}${i.decided?`<div class="small text-muted">${fmt(i.decided)}${i.by?' · '+esc(user(i.by)?.name||''):''}</div>`:''}</td>
  <td class="text-end text-nowrap"><button class="btn btn-sm btn-outline-secondary" data-act="sel" data-id="${i.id}" title="Ver e partilhar"><i class="bi bi-share"></i></button>
  ${p?`<button class="btn btn-sm btn-outline-secondary" data-act="peek" data-id="${i.id}" title="Simular pré-visualização do WhatsApp"><i class="bi bi-eye"></i></button><a class="btn btn-sm btn-outline-secondary" href="#/aceitar/${i.id}" title="Abrir como destinatário"><i class="bi bi-box-arrow-up-right"></i></a><button class="btn btn-sm btn-outline-danger" data-act="cancel" data-id="${i.id}" title="Cancelar convite"><i class="bi bi-x-circle"></i></button>`:''}</td></tr>`}).join(''):'<tr><td colspan="7" class="text-center text-muted py-4">Nenhum convite neste estado.</td></tr>'}
  </tbody></table></div></section>`;
 const f=$('#fNew');
 f.addEventListener('change',()=>$('#orgBox').classList.toggle('d-none',f.type.value!=='institucional'));
 f.addEventListener('submit',e=>{e.preventDefault();
  const d=new FormData(f), type=d.get('type'), org=(d.get('org')||'').trim();
  if(type==='institucional'&&!org){toast('Indique a organização que o representante vai integrar.','danger');return $('#org').focus()}
  const i={id:token(),sender:session.id,type,org:type==='institucional'?org:undefined,to:(d.get('to')||'').trim()||undefined,msg:(d.get('msg')||'').trim()||undefined,
   perms:['ver',...d.getAll('perm')],created:Date.now(),expires:Date.now()+(+d.get('days'))*H,status:'pending',views:0};
  DB.invites.push(i);sel=i.id;flt='todos';vInvites();toast('Link gerado. Já pode copiar e partilhar.','success')});
}

/* ===== Tela 2: página de receção do convite ===== */
function vAccept(id){
 const i=inv(id), A=$('#app');
 if(!i){A.innerHTML=box('x-octagon','Convite não encontrado','O link está incorreto ou o convite foi removido. Peça um novo link a quem o convidou.');return}
 const s=st(i), sender=user(i.sender);
 if(s!=='pending'){const msg={accepted:'Este convite já foi aceite e não pode ser usado outra vez.',declined:'Este convite foi recusado e já não está disponível.',expired:'Este convite expirou. Peça um novo link a quem o convidou.',cancelled:'Quem o enviou cancelou este convite.'}[s];
  A.innerHTML=box('slash-circle','Convite indisponível',msg,isRep()?'<a class="btn btn-k" href="#/dashboard">Ir para o painel</a>':'<a class="btn btn-k" href="#/inicio">Ir para a página inicial</a>');return}
 if(!i.seen){i.views++;i.seen=true;setTimeout(()=>i.seen=false,1500)}
 A.innerHTML=`<div class="row justify-content-center"><div class="col-lg-7"><div class="panel p-4">
  <div class="text-center mb-3"><span class="logo mx-auto mb-2" style="width:52px;height:52px;font-size:1.8rem">K</span><h1 class="h3">Foi convidado para a rede KIMBARA</h1>
  <p class="mb-0"><strong>${esc(sender.name)}</strong>${sender.org?' · '+esc(sender.org):''} convida-o a integrar a rede como <strong>${typeLbl(i.type).toLowerCase()}</strong>${i.org?` da <strong>${esc(i.org)}</strong>`:''}.</p></div>
  ${i.msg?`<blockquote class="border-start border-4 ps-3 my-3 text-muted">${esc(i.msg)}</blockquote>`:''}
  <h2 class="h6 mt-4">O que faz um representante</h2>
  <ul class="small"><li>Representa o KIMBARA junto de pessoas e entidades da sua rede.</li><li>Acompanha contactos e relatórios, conforme as permissões atribuídas.</li><li>Cumpre as regras de utilização e protege os dados pessoais a que aceder.</li></ul>
  <h2 class="h6">Permissões concedidas</h2><div class="mb-3">${i.perms.map(p=>`<span class="badge text-bg-light border me-1 mb-1">${PERMS[p]}</span>`).join('')}</div>
  <p class="small text-muted">Privacidade: o link não contém dados pessoais nem dá acesso à sua conta. A adesão só é concluída quando confirmar, com a sua conta. Pode terminá-la mais tarde.</p>
  <div class="form-check mb-3"><input class="form-check-input" type="checkbox" id="terms"><label class="form-check-label small" for="terms">Li e aceito as condições de utilização e a política de privacidade.</label></div>
  ${session&&session.id===i.sender?`<div class="alert alert-warning small">Está com a sessão de quem enviou o convite, por isso não o pode aceitar. <button class="btn btn-link btn-sm p-0" data-act="logout" data-keep="1">Terminar sessão e continuar como destinatário</button></div>`:''}
  ${session&&!(session.id===i.sender)?`<div class="small text-muted mb-2">A aceitar como <strong>${esc(session.name)}</strong>.</div>`:''}
  <div class="d-grid gap-2 d-sm-flex"><button class="btn btn-gold flex-fill" id="bAcc" data-act="accept" data-id="${i.id}" disabled><i class="bi bi-check-lg"></i> Aceitar convite</button>
  <button class="btn btn-outline-secondary flex-fill" data-act="decline" data-id="${i.id}"><i class="bi bi-x-lg"></i> Recusar convite</button></div>
  ${session?'':'<div class="small text-muted mt-2">Para aceitar terá de entrar ou criar uma conta. O convite não será consumido até confirmar.</div>'}
 </div></div></div>`;
 $('#terms').addEventListener('change',e=>$('#bAcc').disabled=!e.target.checked);
}
const box=(ic,t,m,x='')=>`<div class="row justify-content-center"><div class="col-lg-6"><div class="panel p-5 text-center"><i class="bi bi-${ic} display-4 text-secondary"></i><h1 class="h4 mt-2">${t}</h1><p class="text-muted">${m}</p>${x}</div></div></div>`;
function accept(id){
 const i=inv(id);
 if(!i||st(i)!=='pending'){toast('Este convite já não está disponível.','danger');return vAccept(id)}
 if(!$('#terms').checked)return toast('Aceite as condições para continuar.','warning');
 if(!session){toast('Entre ou crie uma conta para concluir a adesão.','warning');return go('#/login?next='+encodeURIComponent('#/aceitar/'+id))}
 if(session.id===i.sender)return toast('Não pode aceitar o seu próprio convite.','danger');
 if(isRep())return toast('A sua conta já é representante da rede.','danger');
 Object.assign(i,{status:'accepted',decided:Date.now(),by:session.id});
 DB.reps.push({user:session.id,invite:i.id,sender:i.sender,type:i.type,org:i.org,perms:i.perms,since:Date.now(),active:true});
 note(i.sender,`${session.name} aceitou o convite ${i.id}.`);
 toast('Adesão confirmada. Bem-vindo à rede KIMBARA.','success');go('../../institutional-rep/dashboard-representante.html');
}
function decline(id){
 const i=inv(id);
 if(!i||st(i)!=='pending'){toast('Este convite já não está disponível.','danger');return vAccept(id)}
 Object.assign(i,{status:'declined',decided:Date.now(),by:session?.id});
 note(i.sender,`${session?session.name:'O destinatário'} recusou o convite ${i.id}.`);
 toast('Recusa registada. O convite foi invalidado.','secondary');go('#/inicio');
}

/* ===== Autenticação ===== */
function vAuth(reg,next){
 const nx=next?'?next='+encodeURIComponent(next):'';
 $('#app').innerHTML=`<div class="row justify-content-center"><div class="col-md-6 col-lg-4"><form id="fa" class="panel p-4">
  <h1 class="h4 mb-3">${reg?'Criar conta':'Entrar'}</h1><div id="err"></div>
  ${reg?'<div class="mb-3"><label class="form-label" for="nm">Nome completo</label><input class="form-control" id="nm" required maxlength="60"></div>':''}
  <div class="mb-3"><label class="form-label" for="em">E-mail</label><input class="form-control" id="em" type="email" required></div>
  <div class="mb-3"><label class="form-label" for="pw">Palavra-passe</label><input class="form-control" id="pw" type="password" required minlength="4"></div>
  <button class="btn btn-k w-100 mb-3">${reg?'Criar conta':'Entrar'}</button>
  <div class="small">${reg?`Já tem conta? <a href="#/login${nx}">Entrar</a>`:`Ainda não tem conta? <a href="#/registo${nx}">Criar conta</a>`}</div>
  ${reg?'':'<div class="small text-muted mt-3 border-top pt-2">Contas de demonstração (palavra-passe 1234):<br>maria@kimbara.ao (remetente)<br>joao@exemplo.ao (destinatário)</div>'}</form></div></div>`;
 $('#fa').addEventListener('submit',e=>{e.preventDefault();
  const em=$('#em').value.trim().toLowerCase(), pw=$('#pw').value, er=m=>$('#err').innerHTML=`<div class="alert alert-danger small">${m}</div>`;
  if(reg){if(DB.users.some(u=>u.email===em))return er('Já existe uma conta com este e-mail. Entre com ela.');
   const u={id:'u'+(DB.users.length+1)+Date.now(),name:$('#nm').value.trim(),email:em,pass:pw};DB.users.push(u);session=u}
  else{const u=DB.users.find(u=>u.email===em&&u.pass===pw);if(!u)return er('E-mail ou palavra-passe incorretos.');session=u}
  toast(`Sessão iniciada como ${esc(session.name)}.`,'success');
  go(next||(isRep()?'#/dashboard':'#/convites'));if((next||'')===location.hash)route();
 });
}

/* ===== Dashboard do representante ===== */
function vDash(){
 if(!session)return go('#/login?next='+encodeURIComponent('#/dashboard'));
 const r=myRep();
 if(!r){$('#app').innerHTML=box('person-x','Ainda não é representante','O painel fica disponível depois de aceitar um convite.','<a class="btn btn-k" href="#/convites">Ver os meus convites</a>');return}
 const team=DB.reps.filter(x=>x.active&&x.sender===r.sender||x.user===r.sender);
 $('#app').innerHTML=`<div class="mb-4"><h1 class="h2 mb-1">Olá, ${esc(session.name)}</h1><p class="text-muted m-0">O seu painel de representante do KIMBARA. Daqui em diante entra diretamente por aqui, sem passar pelo convite.</p></div>
 <div class="row g-4"><div class="col-lg-5"><div class="panel p-3 h-100"><h2 class="h5">A sua adesão</h2><dl class="row small mb-0">
  <dt class="col-5">Função</dt><dd class="col-7">${typeLbl(r.type)}</dd>
  ${r.org?`<dt class="col-5">Organização</dt><dd class="col-7">${esc(r.org)}</dd>`:''}
  <dt class="col-5">Convidado por</dt><dd class="col-7">${esc(user(r.sender).name)}</dd>
  <dt class="col-5">Membro desde</dt><dd class="col-7">${fmt(r.since)}</dd>
  <dt class="col-5">Convite</dt><dd class="col-7 font-monospace">${r.invite} <span class="badge text-bg-success">Aceite</span></dd>
  <dt class="col-5">Permissões</dt><dd class="col-7">${r.perms.map(p=>`<div><i class="bi bi-check2 text-success"></i> ${PERMS[p]}</div>`).join('')}</dd></dl></div></div>
 <div class="col-lg-7"><div class="panel p-3 h-100"><h2 class="h5">Rede de representantes</h2>
  <div class="table-responsive"><table class="table table-sm align-middle m-0"><thead><tr><th>Nome</th><th>Função</th><th>Desde</th></tr></thead><tbody>
  ${team.map(x=>`<tr><td>${esc(user(x.user).name)}${x.user===session.id?' <span class="badge text-bg-light border">Você</span>':''}</td><td>${typeLbl(x.type)}</td><td class="small">${fmt(x.since)}</td></tr>`).join('')}
  <tr class="text-muted"><td>${esc(user(r.sender).name)}</td><td>Quem convidou</td><td class="small">—</td></tr></tbody></table></div></div></div></div>`;
}

/* ===== Página inicial neutra ===== */
function vHome(){
 $('#app').innerHTML=`<div class="row justify-content-center"><div class="col-lg-7"><div class="panel p-5 text-center"><span class="logo mx-auto mb-3" style="width:60px;height:60px;font-size:2rem">K</span>
 <h1 class="h2">Bem-vindo ao KIMBARA</h1><p class="text-muted">${session?`Sessão iniciada como ${esc(session.name)}.`:'Entre na sua conta ou crie uma para participar na rede.'}</p>
 <div class="d-flex gap-2 justify-content-center flex-wrap">${session?`<a class="btn btn-k" href="#/convites">Gerir convites</a>${isRep()?'<a class="btn btn-gold" href="#/dashboard">Abrir painel</a>':''}`:'<a class="btn btn-k" href="#/login">Entrar</a><a class="btn btn-outline-secondary" href="#/registo">Criar conta</a>'}</div></div></div></div>`;
}

/* ===== Ações ===== */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const id=b.dataset.id, i=id&&inv(id);
 ({
  copy:()=>copy(linkOf(i)),
  sel:()=>{sel=id;vInvites();window.scrollTo({top:0,behavior:'smooth'})},
  flt:()=>{flt=id;vInvites()},
  cancel:()=>{if(confirm('Cancelar este convite? O link deixará de funcionar.')){i.status='cancelled';i.decided=Date.now();vInvites();toast('Convite cancelado.','secondary')}},
  peek:()=>{i.views++;vInvites();toast('A pré-visualização abriu o link, mas o convite continua pendente.','info')},
  native:()=>navigator.share({title:'Convite KIMBARA',text:'Convite para representar o KIMBARA',url:linkOf(i)}).catch(()=>{}),
  accept:()=>accept(id),
  decline:()=>decline(id),
  logout:()=>{const keep=location.hash.startsWith('#/aceitar');session=null;toast('Sessão terminada.','secondary');(keep||location.hash==='#/inicio')?route():go('#/inicio')}
 })[b.dataset.act]?.();
});
route();
