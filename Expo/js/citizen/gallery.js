const $=id=>document.getElementById(id);
const U=id=>`https://images.unsplash.com/photo-${id}?w=400`;

// nome, categoria, emoji, foto, gravidade, incidência por província (dados de demonstração)
const DATA=[
["Insegurança alimentar","Alimentação","","1593113598332-cd288d649433","Alta",{Luanda:85,Benguela:63,Huíla:48},"alimento comida fome"],
["Água e saneamento","Alimentação","","1541888946425-d81bb19240f5","Alta",{Huíla:42,Cunene:38,Namibe:29},"agua saneamento"],
["Assistência médica","Saúde","","1576091160399-112ba8d25d1d","Crítica",{Luanda:112,Huambo:67,Benguela:54},"saude medico doente hospital"],
["Medicamentos urgentes","Saúde","","1584308666744-24d5c474f2ae","Crítica",{Luanda:60,Bié:31},"medicamento remedio"],
["Habitação e abrigo","Habitação","","1469571486292-0ba58a3f068b","Alta",{Luanda:74,Huambo:40},"casa abrigo habitacao"],
["Educação e protecção","Educação","","1503676260728-1c00da094a0b","Média",{Malanje:36,Uíge:28},"escola educacao"],
["Idosos sem apoio","Vulneráveis","","1582213782179-e0d53f98f2ca","Alta",{Benguela:33,Huíla:22},"idoso deficiencia"],
["Crianças desacompanhadas","Vulneráveis","","1488521787991-ed7bbaae773c","Crítica",{Luanda:47,Cunene:19},"crianca violencia"]];

const ALT={Alimentação:"1593113598332-cd288d649433",Saúde:"1576091160550-2173dba999ef",Habitação:"1469571486292-0ba58a3f068b",Educação:"1503676260728-1c00da094a0b",Vulneráveis:"1488521787991-ed7bbaae773c"};
const INFO={Alimentação:"Distribuição de cabazes, água potável e programas de nutrição.",Saúde:"Encaminhamento para unidades de saúde, farmácias e transporte sanitário.",Habitação:"Abrigo temporário e apoio à reconstrução.",Educação:"Matrícula, material escolar e protecção infantil.",Vulneráveis:"Acompanhamento social e apoio psicossocial."};

/* ===== Imagens reais para os modais ===== */
const MODAL_IMG={
"Insegurança alimentar":"../../images/assets/problem/apoio_alimentar.jpg",
"Água e saneamento":"../../images/assets/problem/agua_saneamento.jpg",
"Assistência médica":"../../images/assets/problem/assistencia_urgente.jpg",
"Medicamentos urgentes":"../../images/assets/problem/medicamentos.jpg",
"Habitação e abrigo":"../../images/assets/problem/abrigo.jpg",
"Educação e protecção":"../../images/assets/problem/criancas-escola.jpg",
"Idosos sem apoio":"../../images/assets/problem/idosos.jpg",
"Crianças desacompanhadas":"../../images/assets/problem/acompanhamento_criancas.jpg"
};

/* ===== Galeria em espiral ===== */
const N=14,TURNS=4,TOTAL=N*TURNS,stage=$('stage'),world=$('world'),spiral=$('spiral');
let rot=0,y=0,vel=0,zoom=0,auto=!matchMedia('(prefers-reduced-motion:reduce)').matches,H=0,moved=0,hit=null,last;
const pts=new Map();
const tiles=Array.from({length:TOTAL},(_,i)=>{
const d=DATA[(i*3)%8],el=document.createElement('div');
el.className='tile';el.d=d;
el.style.background=`linear-gradient(${i*47}deg,hsl(${i*67%360} 60% 35%),hsl(${i*31%360} 55% 18%))`;
el.innerHTML=`<i class="bi bi-image"></i><img src="${U(i%16<8?d[3]:ALT[d[1]])}" alt="" onerror="this.remove()"><span>${d[0]}</span>`;
spiral.append(el);return el});
function layout(){
const R=Math.max(190,Math.min(stage.clientWidth*.52,330)),w=2*R*Math.tan(Math.PI/N),h=Math.min(w*1.15,stage.clientHeight/3.4);
H=h+22;
tiles.forEach((t,i)=>{
const top=(i/N-TURNS/2)*H;
t.style.cssText+=`;width:${w-3}px;height:${h}px;left:${-w/2}px;top:${top}px;transform:rotateY(${i*360/N}deg) translateZ(${R}px)`;
});
world.dataset.r=R;
}
function frame(){
if(!pts.size){rot+=vel+(auto?.12:0);vel*=.94}
y=Math.max(-H*1.6,Math.min(H*1.6,y));
world.style.transform=`translateZ(${zoom-+world.dataset.r}px) rotateX(-8deg)`;
spiral.style.transform=`translateY(${y}px) rotateY(${rot}deg)`;
requestAnimationFrame(frame);
}
const dist=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
stage.onpointerdown=e=>{
if(!pts.size){moved=0;hit=e.target.closest('.tile')}else moved=99;
pts.set(e.pointerId,{x:e.clientX,y:e.clientY});vel=0;
if(pts.size==2)last=dist();
};
addEventListener('pointermove',e=>{
const p=pts.get(e.pointerId);if(!p)return;
const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
moved+=Math.abs(dx)+Math.abs(dy);
if(pts.size==2){const d=dist();zoom=Math.max(-500,Math.min(250,zoom+(d-last)*2));last=d}
else{vel=dx*.25;rot+=vel;y+=dy}
});
function end(e){
if(!pts.delete(e.pointerId))return;
if(e.type=='pointerup'&&moved<10&&hit)detail(hit.d);
}
addEventListener('pointerup',end);addEventListener('pointercancel',end);
stage.addEventListener('wheel',e=>{e.preventDefault();y-=e.deltaY*.6;rot-=e.deltaX*.2},{passive:false});
addEventListener('resize',layout);
layout();frame();

/* ===== Filtros, tema, janelas ===== */
let cat='';
['Todas',...Object.keys(INFO)].forEach((c,i)=>{
const b=document.createElement('button');b.className='btn btn-sm btn-outline-secondary rounded-pill'+(i?'':' active');b.textContent=c;
b.onclick=()=>{[...$('filters').children].forEach(x=>x.classList.toggle('active',x==b));cat=i?c:'';apply()};
$('filters').append(b)});
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
function theme(t){document.documentElement.dataset.bsTheme=t;$('theme').innerHTML=`<i class="bi bi-${t=='dark'?'sun':'moon'}"></i>`;set('tema',t)}
theme(get('tema')||'dark');
$('theme').onclick=()=>theme(document.documentElement.dataset.bsTheme=='dark'?'light':'dark');
$('auto').innerHTML=`<i class="bi bi-${auto?'pause':'play'}-fill"></i>`;
$('auto').onclick=()=>{auto=!auto;$('auto').innerHTML=`<i class="bi bi-${auto?'pause':'play'}-fill"></i>`};
function modal(t,h){$('mt').textContent=t;$('mb').innerHTML=h;bootstrap.Modal.getOrCreateInstance($('modal')).show()}
function bars(o){const m=Math.max(...Object.values(o));return Object.entries(o).map(([k,v])=>`<div>${k}: ${v}<div class="progress mb-2"><div class="progress-bar" style="width:${v/m*100}%"></div></div></div>`).join('')}
const waLink=t=>'https://wa.me/244921151685?text='+encodeURIComponent(t);

// 21 províncias (Lei n.º 14/24) e respectivas capitais
const PROV={Bengo:'Caxito',Benguela:'Benguela',Bié:'Cuíto',Cabinda:'Cabinda',Cuando:'Mavinga',Cubango:'Menongue','Cuanza Norte':'Ndalatando','Cuanza Sul':'Sumbe',Cunene:'Ondjiva',Huambo:'Huambo',Huíla:'Lubango','Icolo e Bengo':'Catete',Luanda:'Luanda','Lunda Norte':'Dundo','Lunda Sul':'Saurimo',Malanje:'Malanje',Moxico:'Luena','Moxico Leste':'Cazombo',Namibe:'Moçâmedes',Uíge:'Uíge',Zaire:'Mbanza Kongo'};
let reports=[];try{reports=JSON.parse(get('relatos'))||[]}catch{}
const inc=d=>{const o={...d[5]};reports.filter(x=>x.n==d[0]).forEach(x=>o[x.p]=(o[x.p]||0)+1);return o};
let chart;

function detail(d){
modal(d[0],`<img class="hero" src="${MODAL_IMG[d[0]]||U(d[3])}" alt=""><p class="mt-2"><b>Categoria:</b> ${d[1]} · <b>Gravidade:</b> <span class="badge text-bg-${d[4]=='Crítica'?'danger':'warning'}">${d[4]}</span><br><b>Verificação:</b> ${d[4]=='Alta'?'Em análise':'Verificado'} (demonstração)</p><div class="d-flex flex-wrap gap-1 mb-2">${['Classificar','Relatar','Ver no mapa','Estatísticas','Histórico'].map(t=>`<button class="btn btn-sm btn-outline-primary">${t}</button>`).join('')}</div><div id="pane"></div>`);
const act=[()=>$('pane').innerHTML=`<p><b>Resposta recomendada:</b> ${INFO[d[1]]}</p><p><b>Instituição responsável:</b> serviços sociais e organizações parceiras.</p>`,()=>report(d),()=>map(d),()=>stats(d),()=>history(d)];
$('pane').previousElementSibling.querySelectorAll('button').forEach((b,i)=>b.onclick=act[i]);act[0]();
}
const opts=a=>a.map(x=>`<option>${x}</option>`).join('');
function report(d){
$('pane').innerHTML=`<select class="form-select mb-2" id="rp">${opts(Object.keys(PROV))}</select><textarea class="form-control mb-2" id="rt" placeholder="Descreva a ocorrência"></textarea><input type="file" class="form-control mb-2" id="rf" accept="image/*"><button class="btn btn-primary w-100" id="rs">Enviar relato</button>`;
$('rp').value=$('gp').value||'Luanda';$('rs').onclick=()=>{const t=$('rt').value.trim();if(!t)return $('rt').focus();
const f=$('rf').files[0],p=$('rp').value;reports.push({n:d[0],p,t,d:new Date().toLocaleDateString('pt')});set('relatos',JSON.stringify(reports));apply();
if(f){const url=URL.createObjectURL(f);tiles.filter(x=>x.d==d).forEach(x=>{let im=x.querySelector('img');if(!im){im=new Image();x.append(im)}im.src=url})}
say(`Relato: ${d[0]} em ${p}. ${t}`,1);$('pane').innerHTML='<div class="alert alert-success">Relato registado neste dispositivo.</div><a class="btn btn-success w-100" id="rw" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Enviar pelo WhatsApp</a>';$('rw').href=waLink(`Relato KIMBARA\n${d[0]}\nProvíncia: ${p}\n${t}`)};
}
function map(d){
const o=inc(d),p=$('gp').value;$('pane').innerHTML=`${bars(o)}<div class="input-group my-2"><select class="form-select" id="fp">${opts(Object.keys(PROV))}</select><input class="form-control" id="fm" placeholder="Município"><button class="btn btn-primary" id="fb">Ver</button></div><iframe id="gm" title="Mapa" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe><a class="btn btn-success w-100 mt-2" id="gl" target="_blank" rel="noopener">Abrir no Google Maps</a>`;
const go=()=>{const v=$('fp').value,q=encodeURIComponent(`${$('fm').value.trim()||PROV[v]}, ${v}, Angola`);$('gm').src=`https://www.google.com/maps?q=${q}&z=11&output=embed`;$('gl').href=`https://www.google.com/maps/search/?api=1&query=${q}`};
$('fp').value=p||Object.keys(o)[0]||'Luanda';$('fp').onchange=()=>{$('fm').value='';go()};$('fb').onclick=go;go();
}
function history(d){
const l=reports.filter(x=>x.n==d[0]);$('pane').innerHTML=l.length?'<ul id="hl"></ul>':'<p>Ainda não há relatos registados.</p>';
l.forEach(x=>{const li=document.createElement('li');li.textContent=`${x.d} · ${x.p}: ${x.t}`;$('hl').append(li)});
}
function stats(d,el='pane'){
const p=$('gp').value,list=(d?[d]:DATA).filter(x=>!p||inc(x)[p]),all={};
list.forEach(x=>Object.entries(inc(x)).forEach(([k,v])=>{if(p&&k!=p)return;const key=p?x[0]:k;all[key]=(all[key]||0)+v}));
const n=reports.filter(x=>(!d||x.n==d[0])&&(!p||x.p==p)).length,cards=[['Incidência',Object.values(all).reduce((a,b)=>a+b,0)],['Verificados',list.filter(x=>x[4]!='Alta').length],['Províncias',p?p:Object.keys(all).length+'/21'],['Relatos',n]];
$(el).innerHTML=`<div class="row g-2 text-center">${cards.map(c=>`<div class="col-3 border rounded"><h5>${c[1]}</h5><small>${c[0]}</small></div>`).join('')}</div><canvas id="radar"></canvas>`;
chart?.destroy();if(window.Chart)chart=new Chart($('radar'),{type:'radar',data:{labels:Object.keys(all),datasets:[{label:p?'Incidência em '+p:'Incidência por província',data:Object.values(all)}]},options:{scales:{r:{beginAtZero:true}}}});
}
$('statsBtn').onclick=()=>{modal('Estatísticas (dados de demonstração)',`<select class="form-select mb-2" id="sc"><option value="">Todas as necessidades</option>${opts(DATA.map(d=>d[0]))}</select><div id="sb"></div>`);const go=()=>stats(DATA.find(d=>d[0]==$('sc').value),'sb');$('sc').onchange=go;go()};
$('profileBtn').onclick=()=>{
modal('Perfil do agente',`<input class="form-control mb-2" id="pn" placeholder="Nome / organização"><input class="form-control mb-2" id="pl" placeholder="Província"><input class="form-control mb-2" id="pa" placeholder="Área de actuação"><input class="form-control mb-2" type="number" id="pc" placeholder="Capacidade de atendimento"><button class="btn btn-primary w-100" id="ps">Guardar</button>`);
$('pn').value=get('nome')||'';$('pl').value=get('local')||'';$('pa').value=get('area')||'';$('pc').value=get('cap')||'';
$('ps').onclick=()=>{set('nome',$('pn').value);set('local',$('pl').value);set('area',$('pa').value);set('cap',$('pc').value);$('ps').textContent='Guardado'}};
$('gp').innerHTML='<option value="">Todas as províncias (21)</option>'+opts(Object.keys(PROV));
function apply(){
const p=$('gp').value,m=d=>!cat||d[1]==cat,found=DATA.filter(d=>m(d)&&(!p||inc(d)[p]));
tiles.forEach(t=>t.classList.toggle('off',!m(t.d)||(found.length>0&&!found.includes(t.d))));
$('gi').textContent=!p?'':found.length?`${p}: ${found.length} necessidade(s) com registos`:`${p}: sem registos. Toque numa imagem e escolha Relatar.`;
}
$('gp').onchange=apply;

/* ===== Chat ===== */
let log=[];try{log=JSON.parse(get('chat'))||[]}catch{}
function add(t,me,img){
const m=document.createElement('div');m.className='msg'+(me?' me':'');m.textContent=t;
if(img){const i=new Image();i.src=img;m.append(i)}
$('msgs').append(m);$('msgs').scrollTop=1e9}
function say(t,me){log.push([t,me]);add(t,me)}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function send(t){
if(!t.trim())return;say(t,1);
const d=DATA.find(d=>d[6].split(' ').some(k=>norm(t).includes(k)));
say(d?`Classificação: ${d[0]}\nGravidade: ${d[4]}\n${INFO[d[1]]}`:'Não consegui classificar. Indique se é alimentação, saúde, habitação, educação ou pessoas vulneráveis.');
$('txt').value=''}
$('send').onclick=()=>send($('txt').value);
$('txt').onkeydown=e=>{if(e.key=='Enter')send($('txt').value)};
document.querySelectorAll('.q').forEach(b=>b.onclick=()=>send(b.textContent));
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;add('Anexo: '+f.name,1,f.type.startsWith('image/')?URL.createObjectURL(f):null);say('Ficheiro anexado. Descreva a necessidade para eu a classificar.');e.target.value=''};
$('wa').onclick=()=>$('wa').href=waLink(log.map(m=>m[0]).join('\n').slice(-1500)||'Olá, KIMBARA.');
$('save').onclick=()=>{set('chat',JSON.stringify(log));$('save').textContent='Guardado'};
$('clear').onclick=()=>{log=[];set('chat','[]');$('msgs').innerHTML=''};
const AV=['women/44','men/32','women/68','men/75','women/12'].map(x=>`https://randomuser.me/api/portraits/${x}.jpg`);
const pick=u=>{$('av').src=u;set('foto',u)};
AV.forEach(u=>{const i=new Image();i.src=u;i.className='av';i.alt='Avatar';i.onclick=()=>pick(u);$('avatars').append(i)});
const up=document.createElement('label');up.className='btn btn-outline-secondary rounded-circle';up.innerHTML='<i class="bi bi-camera"></i><input type="file" accept="image/*" hidden>';
up.querySelector('input').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>pick(fr.result);fr.readAsDataURL(f)};$('avatars').append(up);
$('av').src=get('foto')||AV[0];
log.length?log.forEach(m=>add(...m)):add('Bem-vindo à KIMBARA. Como posso ajudar?');
