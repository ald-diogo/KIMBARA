/* Opcional: coloque aqui a sua chave para usar o Google Maps. Vazio = mapa gratuito (Leaflet/Esri). */
const GOOGLE_KEY = "";

/* Lei n.º 14/24: 21 províncias e 326 municípios. Formato: província: [lat, lng da sede, municípios] */
const P = {
"Bengo":[-8.58,13.66,"Ambriz,Barra do Dande,Bula Atumba,Dande,Muxaluando,Nambuangongo,Pango Aluquém,Panguíla,Piri,Quibaxe,Quicunzo,Úcua"],
"Benguela":[-12.58,13.41,"Babaera,Baía Farta,Balombo,Benguela,Biópio,Bocoio,Bolonguera,Caimbambo,Canhamela,Capupa,Catengue,Catumbela,Chicuma,Chila,Chindumbo,Chongorói,Cubal,Dombe Grande,Egito Praia,Ganda,Iambala,Lobito,Navegantes"],
"Bié":[-12.38,16.93,"Andulo,Belo Horizonte,Calucinga,Camacupa,Cambândua,Catabola,Chicala,Chinguar,Chipeta,Chitembo,Cuemba,Cuito,Cunhinga,Luando,Lúbia,Mumbué,Nharêa,Ringoma,Umpulo"],
"Cabinda":[-5.55,12.20,"Belize,Buco Zau,Cabinda,Cacongo,Liambo,Massabi,Miconje,Necuto,Ngoio,Tando Zinze"],
"Cuando":[-15.79,20.36,"Cuito Cuanavale,Dima,Dirico,Luengue,Luiana,Mavinga,Mucusso,Rivungo,Xipundo"],
"Cuanza Norte":[-9.30,14.91,"Aldeia Nova,Ambaca,Banga,Bolongongo,Caculo Cabaça,Cambambe,Cazengo,Cêrca,Golungo Alto,Lucala,Luinga,Massangano,Ngonguembo,Quiculungo,Samba Caju,Tango,Terreiro"],
"Cuanza Sul":[-11.21,13.84,"Amboiva,Boa Entrada,Calulo,Cassongue,Conda,Condé,Ebo,Gabela,Gangula,Gungo,Lonhe,Munenga,Mussende,Pambangala,Porto Amboim,Quenha,Quibala,Quilenda,Quirimbo,Quissongo,Sanga,Seles,Sumbe,Waku Kungo"],
"Cubango":[-14.66,17.69,"Caiundo,Calai,Chinguanja,Cuangar,Cuchi,Cutato,Longa,Mavengue,Menongue,Nancova,Savate"],
"Cunene":[-17.07,15.73,"Cafima,Cahama,Chiéde,Chissuata,Chitado,Cuanhama,Curoca,Cuvelai,Humbe,Mupa,Namacunde,Naulila,Nehone,Ombadja"],
"Huambo":[-12.78,15.74,"Alto Hama,Bailundo,Bimbe,Caála,Cachiungo,Chicala Choloanga,Chilata,Chinjenje,Cuima,Ecunha,Galanga,Huambo,Londuimbali,Longonjo,Mungo,Sambo,Ucuma"],
"Huíla":[-14.92,13.49,"Caconda,Cacula,Caluquembe,Capelongo,Capunda Cavilongo,Chibia,Chicomba,Chicungo,Chipindo,Chituto,Cuvango,Dongo,Galangue,Gambos,Hoque,Humpata,Jamba Mineira,Lubango,Matala,Palanca,Quilengues,Quipungo,Viti Vivali"],
"Icolo e Bengo":[-9.11,13.70,"Bom Jesus,Cabiri,Cabo Ledo,Calumbo,Catete,Quiçama,Sequele"],
"Luanda":[-8.84,13.23,"Belas,Cacuaco,Camama,Cazenga,Hoji ya Henda,Ingombota,Kilamba,Kilamba Kiaxi,Maianga,Mulenvos,Mussulo,Rangel,Samba,Sambizanga,Talatona,Viana"],
"Lunda Norte":[-7.38,20.83,"Cafunfo,Camaxilo,Cambulo,Canzar,Capenda Camulemba,Cassanje Calucala,Caungula,Chitato,Cuango,Cuilo,Dundo,Lóvua,Luangue,Lubalo,Lucapa,Luremo,Mussungue,Xá Cassau,Xá Muteba"],
"Lunda Sul":[-9.66,20.39,"Alto Chicapa,Cacolo,Cassai-Sul,Cassengo,Cazage,Chiluage,Dala,Luma Cassai,Muangueji,Muconda,Muriege,Saurimo,Sombo,Xassengue"],
"Malanje":[-9.54,16.34,"Caculama,Cacuso,Cahombo,Calandula,Cambo Suinginge,Cambundi Catembo,Cangandala,Capunda,Cateco Cangola,Cuale,Kiwaba Nzoji,Kunda dya Baze,Luquembo,Malanje,Marimba,Massango,Mbanji ya Ngola,Milando,Muquixe,Ngola Luiji,Pungu a Ndongo,Quela,Quêssua,Quihuhu,Quirima,Quitapa,Xandel"],
"Moxico":[-11.78,19.92,"Alto Cuito,Camanongue,Cangamba,Cangumbe,Chiúme,Léua,Luena,Lucusse,Lumbala Nguimbo,Lutembo,Lutuai,Ninda"],
"Moxico Leste":[-11.89,22.90,"Caianda,Cameia,Cazombo,Lago Dilolo,Lóvua do Zambeze,Luacano,Luau,Macondo,Nana Candundo"],
"Namibe":[-15.20,12.15,"Bibala,Cacimbas,Camucuio,Iona,Lucira,Moçâmedes,Sacomar,Tômbwa,Virei"],
"Uíge":[-7.61,15.06,"Alto Zaza,Ambuíla,Bembe,Bungo,Cangola,Damba,Dange Quitexe,Lucunga,Maquela do Zombo,Massau,Milunga,Mucaba,Negage,Nova Esperança,Nsosso,Puri,Quimbele,Quipedro,Sacandica,Sanza Pombo,Songo,Uíge,Vista Alegre"],
"Zaire":[-6.27,14.24,"Cuimba,Lufico,Luvo,Mbanza Kongo,Nóqui,Nzeto,Quêlo,Quindeje,Serra de Canda,Soyo,Tomboco"]};
const munis = p => P[p] ? P[p][2].split(",") : [];
const CAT = {"Saúde":"#ef5350","Educação":"#ffca28","Agricultura":"#66bb6a","Infraestrutura":"#ab47bc","Segurança":"#42a5f5","Tecnologia":"#26c6da","Assistência":"#ff8a50"};
const EQ = ["Água e Saneamento","Saúde Comunitária","Educação","Agricultura","Infraestrutura","Segurança","Tecnologia"].map(x=>"Equipa "+x);
const TIPOS = ["Visita","Avaliação","Assistência","Fiscalização"], ESTADOS = ["Pendente","Em execução","Concluída","Suspensa"];
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#"+c.charCodeAt(0)+";");
const iso = (n=0) => { const d = new Date(Date.now()+n*864e5); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); };
const coord = () => isCoord() ? "" : "";
const toast = (m,c="info") => { const t=document.createElement("div"); t.className=`toast text-bg-${c} border-0`; t.innerHTML=`<div class="toast-body">${esc(m)}</div>`; $("toasts").append(t); new bootstrap.Toast(t,{delay:3500}).show(); t.addEventListener("hidden.bs.toast",()=>t.remove()); };
const isCoord = () => true;

/* ---------- dados ---------- */
const ex = (id,nome,provincia,municipio,comunidade,tipo,equipa,categoria,estado,lat,lng,situacao,validacao) =>
  ({id,nome,provincia,municipio,comunidade,tipo,equipa:EQ[equipa],categoria,estado,lat,lng,situacao,validacao,data:iso(-3),finalidade:"Registo de exemplo.",necessidades:"",recomendacoes:"",files:[],hist:[]});
let D = {act:[
 ex("KIM-001","Avaliação de acesso à água","Malanje","Cacuso","Aldeia Cacuso","Avaliação",0,"Saúde","Concluída",-9.42,15.75,"Poço antigo sem tratamento.","submetido"),
 ex("KIM-002","Visita à escola comunitária","Luanda","Viana","Km 30","Visita",2,"Educação","Concluída",-8.91,13.37,"Duas salas sem cobertura.","validado"),
 ex("KIM-003","Assistência humanitária","Cunene","Cuanhama","Ondjiva","Assistência",1,"Assistência","Em execução",-17.07,15.73,"Seca prolongada afecta famílias.","submetido")],
 tar:[{id:"TAR-001",titulo:"Avaliar água em Cacuso",equipa:EQ[0],provincia:"Malanje",municipio:"Cacuso",prazo:iso(2),prioridade:"Alta",objectivos:"Avaliar o acesso à água.",estado:"Em execução"}],
 msg:[], eq:{}};
try { const s = localStorage.getItem("kimbara21"); if (s) D = JSON.parse(s); } catch(e) {}
const save = () => { try { localStorage.setItem("kimbara21", JSON.stringify(D)); } catch(e) { toast("Não foi possível guardar neste navegador.","warning"); } };

/* ficheiros em IndexedDB */
const dbP = new Promise(ok => { try { const r = indexedDB.open("kimbara",1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); } catch(e) { ok(null); } });
const idb = async (mode,fn) => { const db = await dbP; if (!db) return null; return new Promise(ok => { const t = db.transaction("f",mode), r = fn(t.objectStore("f")); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => ok(null); }); };

/* ---------- mapas (Google ou Leaflet) ---------- */
let M1, M2, marking = false, editId = null;
function makeMap(el) {
  if (window.google?.maps) {
    const g = new google.maps.Map($(el),{center:{lat:-12.3,lng:17.5},zoom:5}); let ms = []; const info = new google.maps.InfoWindow();
    return { clear(){ ms.forEach(m=>m.setMap(null)); ms=[]; },
      add(a,html){ const m = new google.maps.Marker({map:g,position:{lat:a.lat,lng:a.lng},title:a.nome,icon:{path:google.maps.SymbolPath.CIRCLE,scale:9,fillColor:CAT[a.categoria],fillOpacity:1,strokeColor:"#fff",strokeWeight:2}}); m.addListener("click",()=>{info.setContent(html);info.open(g,m);}); ms.push(m); },
      view(la,ln,z){ g.setCenter({lat:la,lng:ln}); g.setZoom(z); }, onClick(f){ g.addListener("click",e=>f(e.latLng.lat(),e.latLng.lng())); }, resize(){} };
  }
  if (!window.L) { $(el).innerHTML = '<p class="p-3">Sem ligação à Internet: o mapa não pôde ser carregado.</p>'; return {clear(){},add(){},view(){},onClick(){},resize(){}}; }
  const m = L.map(el).setView([-12.3,17.5],5);
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",{maxZoom:18,attribution:"Tiles © Esri"}).addTo(m);
  const g = L.layerGroup().addTo(m);
  return { clear(){ g.clearLayers(); },
    add(a,html){ L.circleMarker([a.lat,a.lng],{radius:9,color:"#fff",weight:2,fillColor:CAT[a.categoria],fillOpacity:1}).bindPopup(html).addTo(g); },
    view(la,ln,z){ m.setView([la,ln],z); }, onClick(f){ m.on("click",e=>f(e.latlng.lat,e.latlng.lng)); }, resize(){ m.invalidateSize(); } };
}
const popup = a => `<div style="color:#111;min-width:190px"><b>${esc(a.nome)}</b><br>${esc(a.municipio)}, ${esc(a.provincia)}<br>${esc(a.tipo)} — ${esc(a.estado)}<br>${esc(a.equipa)}<br>Relatório: ${esc(a.validacao)}<br><button class="btn btn-sm btn-primary mt-1" data-a="ver" data-id="${esc(a.id)}">Ver detalhes</button></div>`;
const filtradas = () => D.act.filter(a => (!$("fProv").value||a.provincia===$("fProv").value) && (!$("fMun").value||a.municipio===$("fMun").value) && (!$("fEq").value||a.equipa===$("fEq").value) && (!$("fTipo").value||a.tipo===$("fTipo").value) && (!$("fEst").value||a.estado===$("fEst").value) && (!$("fDe").value||a.data>=$("fDe").value) && (!$("fAte").value||a.data<=$("fAte").value));
function marcadores() {
  if (!M2) return; const f = filtradas();
  M1.clear(); M2.clear(); D.act.forEach(a=>M1.add(a,popup(a))); f.forEach(a=>M2.add(a,popup(a))); $("cont").textContent = f.length+" marcadores";
}
const geoCache = {};
async function centrar() {
  const p = $("fProv").value, m = $("fMun").value;
  $("local").textContent = m ? `${m}, ${p}, Angola` : p ? `${p}, Angola` : "Angola — território nacional";
  if (!p) return M2.view(-12.3,17.5,5);
  M2.view(P[p][0],P[p][1],8); if (!m) return;
  const k = m+", "+p+", Angola";
  try {
    if (!geoCache[k]) { const r = await (await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ao&q="+encodeURIComponent(k))).json(); if (r[0]) geoCache[k]=[+r[0].lat,+r[0].lon]; }
  } catch(e) {}
  if ($("fProv").value!==p || $("fMun").value!==m) return;
  if (geoCache[k]) M2.view(...geoCache[k],11); else toast("Município não localizado no mapa; a mostrar a província.","warning");
}

/* ---------- apresentação ---------- */
const opts = (l,first) => `<option value="">${first}</option>` + l.map(x=>`<option>${esc(x)}</option>`).join("");
const fillMun = (sel,p,first="Seleccione o município") => { sel.innerHTML = opts(munis(p), p?first:"Seleccione a província"); sel.disabled = !p; };
const badge = s => `<span class="badge text-bg-${({"Pendente":"warning","Em execução":"info","Concluída":"success","Suspensa":"danger",submetido:"warning",validado:"success",devolvido:"danger"})[s]||"secondary"}">${esc(s)}</span>`;
const btn = (a,id,txt,c="outline-info") => `<button class="btn btn-sm btn-${c} me-1" data-a="${a}" data-id="${esc(id)}">${txt}</button>`;
const card = (h) => `<div class="col-md-6 col-xl-4"><div class="panel">${h}</div></div>`;
const table = (head,rows) => `<thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")||`<tr><td colspan="${head.length}" class="text-center">Sem registos.</td></tr>`}</tbody>`;
const coordn = () => $("perfil").value==="Coordenador";

function render() {
  const A = D.act, n = (k,v) => A.filter(a=>a[k]===v).length;
  $("stats").innerHTML = [["signpost-split","Visitas realizadas",n("tipo","Visita")],["play-circle","Missões em execução",D.tar.filter(t=>t.estado==="Em execução").length],["clipboard2-pulse","Avaliações comunitárias",n("tipo","Avaliação")],["hourglass-split","Tarefas pendentes",D.tar.filter(t=>t.estado==="Pendente").length],["file-earmark-text","Relatórios por validar",n("validacao","submetido")],["map","Províncias abrangidas",new Set(A.map(a=>a.provincia)).size+" / 21"]]
    .map(([i,l,v])=>`<div class="col-6 col-xl-2"><div class="panel stat"><i class="bi bi-${i}"></i><b>${v}</b><span>${l}</span></div></div>`).join("");
  const late = D.tar.filter(t=>t.prazo<iso() && t.estado!=="Concluída");
  $("alertas").innerHTML = late.map(t=>`<div class="alert alert-danger py-2">Missão atrasada: ${esc(t.titulo)} (${esc(t.prazo)})</div>`).join("") + `<div class="mu">${n("validacao","submetido")} relatório(s) à espera de validação.</div>`;
  const q = $("busca").value.toLowerCase();
  $("tVis").innerHTML = table(["Código","Actividade","Local","Equipa","Data","Estado","Validação","Acções"], A.filter(a=>[a.id,a.nome,a.provincia,a.municipio,a.comunidade,a.equipa].join(" ").toLowerCase().includes(q)).map(a=>`<tr><td>${esc(a.id)}</td><td>${esc(a.nome)}</td><td>${esc(a.comunidade)}, ${esc(a.municipio)}, ${esc(a.provincia)}</td><td>${esc(a.equipa)}</td><td>${esc(a.data)}</td><td>${badge(a.estado)}</td><td>${badge(a.validacao)}</td><td class="text-nowrap">${btn("ver",a.id,"Ver")}${btn("editar",a.id,"Editar")}${coordn()?btn("apagar",a.id,"Apagar","outline-danger"):""}</td></tr>`));
  $("gAval").innerHTML = A.filter(a=>a.tipo==="Avaliação").map(a=>card(`<h2>${esc(a.nome)}</h2><p class="mu">${esc(a.municipio)}, ${esc(a.provincia)}</p><p>${esc(a.situacao)}</p>${badge(a.validacao)} ${btn("ver",a.id,"Ver")}`)).join("") || "<p>Ainda não há avaliações.</p>";
  $("gEq").innerHTML = EQ.map(e=>{const x=D.eq[e]||{}; return card(`<h2>${e}</h2><p>Actividades: ${n("equipa",e)} · Missões: ${D.tar.filter(t=>t.equipa===e).length}</p><p class="mu">Responsável: ${esc(x.resp||"por definir")}<br>Membros: ${esc(x.membros||"por definir")}</p>${coordn()?btn("equipa",e,"Editar membros"):""}`)}).join("");
  $("tTar").innerHTML = table(["Missão","Equipa","Local","Prazo","Prioridade","Estado",""], D.tar.map(t=>`<tr><td><b>${esc(t.titulo)}</b><div class="mu">${esc(t.objectivos)}</div></td><td>${esc(t.equipa)}</td><td>${esc(t.municipio)}, ${esc(t.provincia)}</td><td>${esc(t.prazo)}</td><td>${esc(t.prioridade)}</td><td><select class="form-select form-select-sm estado" data-id="${esc(t.id)}" style="min-width:130px">${ESTADOS.map(s=>`<option ${s===t.estado?"selected":""}>${s}</option>`).join("")}</select></td><td>${coordn()?btn("apagarT",t.id,"Apagar","outline-danger"):""}</td></tr>`));
  $("gEv").innerHTML = A.filter(a=>a.files.length).map(a=>card(`<h2>${esc(a.nome)}</h2>${a.files.map(f=>`<div class="mb-1">${btn("file",f.key,'<i class="bi bi-download"></i>')} ${esc(f.name)}</div>`).join("")}`)).join("") || "<p>Anexe fotografias ou documentos ao registar uma actividade.</p>";
  $("resumo").textContent = `Submetidos: ${n("validacao","submetido")} | Validados: ${n("validacao","validado")} | Devolvidos: ${n("validacao","devolvido")}`;
  $("tRel").innerHTML = table(["Código","Actividade","Equipa","Data","Validação",""], A.map(a=>`<tr><td>${esc(a.id)}</td><td>${esc(a.nome)}</td><td>${esc(a.equipa)}</td><td>${esc(a.data)}</td><td>${badge(a.validacao)}</td><td class="noprint">${btn("ver",a.id,"Abrir")}</td></tr>`));
  $("fila").innerHTML = A.filter(a=>a.validacao==="submetido").map(a=>`<div class="border-bottom py-2"><b>${esc(a.nome)}</b><div class="mu">${esc(a.equipa)} — ${esc(a.municipio)}</div>${btn("ver",a.id,"Analisar")}</div>`).join("") || "<p>Nada por validar.</p>";
  $("msgs").innerHTML = D.msg.map(m=>`<div class="border-bottom py-2">${esc(m.t)}<div class="mu">${esc(m.d)}</div></div>`).reverse().join("");
  marcadores();
}

/* ---------- navegação e formulários ---------- */
const NAV = [["dash","speedometer2","Dashboard"],["mapa","geo-alt","Mapa de Operações"],["reg","plus-circle","Registar Actividade"],["visitas","signpost-split","Visitas ao Terreno"],["aval","clipboard2-pulse","Avaliações Comunitárias"],["equipas","people","Gestão de Equipas"],["tarefas","list-check","Atribuição de Tarefas"],["evid","images","Evidências"],["rel","file-earmark-bar-graph","Relatórios"],["com","broadcast","Comunicação"]];
function go(v) {
  document.querySelectorAll(".view").forEach(s=>s.classList.toggle("on",s.id==="v-"+v));
  document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("active",b.dataset.id===v));
  $("side").classList.remove("open"); setTimeout(()=>{M1?.resize();M2?.resize();},50);
}
function novo() {
  editId = null; const f = $("fAct"); f.reset(); f.data.value = iso(); fillMun(f.municipio,""); $("formTit").textContent = "Registar actividade";
}
const nextId = (list,pre) => pre + String(Math.max(0,...list.map(x=>+x.id.split("-")[1]||0))+1).padStart(3,"0");

$("fAct").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target, o = Object.fromEntries(new FormData(f));
  const c = o.coords.trim() ? o.coords.split(",").map(Number) : [P[o.provincia][0],P[o.provincia][1]]; delete o.coords;
  if (Math.abs(c[0])>90 || Math.abs(c[1])>180) return toast("Coordenadas inválidas.","danger");
  const old = D.act.find(a=>a.id===editId), id = old ? old.id : nextId(D.act,"KIM-"), files = old ? [...old.files] : [];
  const sb = f.querySelector("button:not([type])"); sb.disabled = true;
  for (const file of $("files").files) {
    const key = id+"|"+Date.now()+"|"+files.length;
    if (await idb("readwrite",s=>s.put(file,key)) !== null) files.push({key,name:file.name});
    else toast("Não foi possível guardar "+file.name,"warning");
  }
  const rec = {...o,id,lat:c[0],lng:c[1],files,validacao:"submetido",hist:[...(old?.hist||[]),(old?"Actualizado":"Criado")+" em "+new Date().toLocaleString("pt-PT")]};
  if (old) Object.assign(old,rec); else D.act.push(rec);
  sb.disabled = false; save(); novo(); render(); go("visitas"); toast("Relatório "+id+" submetido ao Centro de Operações.","success");
});
$("fTar").addEventListener("submit", e => {
  e.preventDefault(); if (!coordn()) return toast("Só o Coordenador cria missões.","warning");
  D.tar.push({...Object.fromEntries(new FormData(e.target)),id:nextId(D.tar,"TAR-"),estado:"Pendente"});
  e.target.reset(); fillMun(e.target.municipio,""); save(); render(); toast("Missão criada e atribuída.","success");
});

function ver(id) {
  const a = D.act.find(x=>x.id===id); if (!a) return;
  $("mTit").textContent = a.id+" — "+a.nome;
  const F = [["Local",`${a.comunidade}, ${a.municipio}, ${a.provincia}`],["Tipo / categoria",`${a.tipo} / ${a.categoria}`],["Equipa",a.equipa],["Data",a.data],["Estado",a.estado],["Validação",a.validacao],["Coordenadas",`${a.lat}, ${a.lng}`],["Finalidade",a.finalidade],["Situação encontrada",a.situacao],["Necessidades",a.necessidades||"—"],["Recomendações",a.recomendacoes||"—"],["Histórico",(a.hist||[]).join("; ")||"—"]];
  $("mBody").innerHTML = F.map(([k,v])=>`<p><b>${k}:</b> ${esc(v)}</p>`).join("") + a.files.map(f=>btn("file",f.key,esc(f.name))).join("");
  $("mFoot").innerHTML = `<a class="btn btn-outline-info" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${+a.lat},${+a.lng}">Traçar rota</a>` + (coordn()&&a.validacao==="submetido" ? btn("val",a.id,"Validar","success")+btn("dev",a.id,"Devolver","danger") : "");
  bootstrap.Modal.getOrCreateInstance($("modal")).show();
}
function download(blob,name) { const u = URL.createObjectURL(blob), l = document.createElement("a"); l.href=u; l.download=name; l.click(); setTimeout(()=>URL.revokeObjectURL(u),1000); }

/* ---------- acções ---------- */
const ACT = {
  nav: id => go(id), menu: () => $("side").classList.toggle("open"),
  novo: () => { novo(); go("reg"); }, ver,
  editar: id => { const a = D.act.find(x=>x.id===id); novo(); editId=id; const f=$("fAct"); fillMun(f.municipio,a.provincia);
    for (const k of ["nome","equipa","tipo","provincia","municipio","comunidade","data","categoria","estado","finalidade","situacao","necessidades","recomendacoes"]) f[k].value=a[k];
    f.coords.value=a.lat+", "+a.lng; $("formTit").textContent="Editar "+id; go("reg"); },
  apagar: id => { if (!confirm("Apagar "+id+"?")) return; D.act.find(a=>a.id===id).files.forEach(f=>idb("readwrite",s=>s.delete(f.key))); D.act=D.act.filter(a=>a.id!==id); if(editId===id) novo(); save(); render(); },
  apagarT: id => { if (!confirm("Apagar a missão?")) return; D.tar=D.tar.filter(t=>t.id!==id); save(); render(); },
  val: id => decidir(id,"validado"), dev: id => decidir(id,"devolvido"),
  equipa: e => { const x=D.eq[e]||{}, r=prompt("Responsável da "+e,x.resp||""); if(r===null) return; const m=prompt("Membros (separados por vírgula)",x.membros||""); if(m===null) return; D.eq[e]={resp:r,membros:m}; save(); render(); },
  file: async key => { const b = await idb("readonly",s=>s.get(key)); if (!b) return toast("Ficheiro não encontrado neste dispositivo.","warning"); download(b,D.act.flatMap(a=>a.files).find(f=>f.key===key).name); },
  limpar: () => { ["fProv","fEq","fTipo","fEst","fDe","fAte"].forEach(i=>$(i).value=""); fillMun($("fMun"),""); marcadores(); centrar(); },
  marcar: () => { marking = true; go("mapa"); toast("Clique no mapa para colocar o marcador."); },
  gps: () => { if (!navigator.geolocation) return toast("GPS não disponível.","warning"); toast("A obter localização…");
    navigator.geolocation.getCurrentPosition(p=>{$("fAct").coords.value=p.coords.latitude.toFixed(6)+", "+p.coords.longitude.toFixed(6); toast("Localização obtida.","success");},()=>toast("Não foi possível obter o GPS. Autorize a localização ou use o mapa.","warning"),{enableHighAccuracy:true,timeout:10000}); },
  msg: () => { const t=$("msg").value.trim(); if(!t) return toast("Escreva uma mensagem.","warning"); D.msg.push({t,d:new Date().toLocaleString("pt-PT")}); $("msg").value=""; save(); render(); toast("Mensagem registada.","success"); },
  json: () => download(new Blob([JSON.stringify(D.act,null,2)],{type:"application/json"}),"visitas_"+iso()+".json"),
  csv: () => { const k=["id","nome","provincia","municipio","comunidade","tipo","equipa","data","estado","validacao","lat","lng"]; const q=v=>{let s=String(v??""); if(/^[=+@\t\r]/.test(s)||/^-\D/.test(s)) s="'"+s; return '"'+s.replace(/"/g,'""')+'"';};
    download(new Blob(["\ufeff"+[k,...D.act.map(a=>k.map(x=>a[x]))].map(r=>r.map(q).join(";")).join("\r\n")],{type:"text/csv"}),"visitas_"+iso()+".csv"); },
  print: () => window.print()
};
function decidir(id,v) { const a=D.act.find(x=>x.id===id); a.validacao=v; a.hist=[...(a.hist||[]),v+" em "+new Date().toLocaleString("pt-PT")]; save(); render(); bootstrap.Modal.getInstance($("modal"))?.hide(); toast(id+" "+v+".",v==="validado"?"success":"warning"); }

document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b) ACT[b.dataset.a](b.dataset.id); });
document.addEventListener("change", e => {
  const t = e.target;
  if (t.matches(".sProv")) fillMun(t.form.municipio,t.value);
  if (t.matches(".estado")) { D.tar.find(x=>x.id===t.dataset.id).estado=t.value; save(); render(); }
  if (t.id==="fProv") fillMun($("fMun"),t.value,"Todos os municípios");
  if (/^f(Prov|Mun|Eq|Tipo|Est|De|Ate)$/.test(t.id)) { marcadores(); if (t.id==="fProv"||t.id==="fMun") centrar(); }
  if (t.id==="perfil") render();
});
$("busca").addEventListener("input", render);

/* ---------- imagem de fundo (desenhada no próprio ficheiro) ---------- */
(() => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs><radialGradient id="g" cx="65%" cy="55%" r="75%"><stop offset="0" stop-color="#12456b"/><stop offset="1" stop-color="#030813"/></radialGradient></defs><rect width="1600" height="900" fill="url(#g)"/><g fill="none" stroke="#3fb7e8" stroke-opacity=".22">';
  s += '<circle cx="1100" cy="520" r="430"/>';
  for (let i=1;i<6;i++) s += `<ellipse cx="1100" cy="520" rx="${i*78}" ry="430"/><ellipse cx="1100" cy="520" rx="430" ry="${i*78}"/>`;
  const pts = [[870,330],[1010,450],[950,640],[1140,380],[1230,570],[1080,720],[1340,420]];
  s += '</g><g fill="none" stroke="#ffc457" stroke-opacity=".5">' + pts.slice(1).map(p=>`<path d="M1010 450Q${(1010+p[0])/2} ${(450+p[1])/2-90} ${p[0]} ${p[1]}"/>`).join("") + '</g><g fill="#ffc457">' + pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6"/>`).join("") + '</g></svg>';
  $("bg").style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
})();

/* ---------- arranque ---------- */
$("nav").innerHTML = NAV.map(([v,i,l])=>`<button class="nav-link" data-a="nav" data-id="${v}"><i class="bi bi-${i} me-2"></i>${l}</button>`).join("");
document.querySelectorAll(".sProv").forEach(s=>s.innerHTML=opts(Object.keys(P),"Seleccione a província"));
$("fProv").innerHTML = opts(Object.keys(P),"Todas as províncias (21)"); $("fMun").innerHTML = opts([],"Seleccione a província");
[[".sEq",EQ],[".sTipo",TIPOS]].forEach(([c,l])=>document.querySelectorAll(c).forEach(s=>s.innerHTML=opts(l,"Seleccione")));
document.querySelector(".sCat").innerHTML = Object.keys(CAT).map(x=>`<option>${x}</option>`).join("");
document.querySelector(".sEst").innerHTML = ESTADOS.map(x=>`<option>${x}</option>`).join("");
$("fEq").innerHTML = opts(EQ,"Todas as equipas"); $("fTipo").innerHTML = opts(TIPOS,"Todos os tipos"); $("fEst").innerHTML = opts(ESTADOS,"Todos os estados");
$("legenda").innerHTML = Object.entries(CAT).map(([n,c])=>`<div class="mu"><span class="dot" style="background:${c}"></span>${n}</div>`).join("");
const net = () => $("net").textContent = navigator.onLine ? "● Ligado. Dados guardados neste dispositivo." : "○ Sem Internet. Os registos continuam a ser guardados.";
addEventListener("online",net); addEventListener("offline",net); net(); novo(); render(); go("dash");

let started = false;
function initMaps() {
  if (started) return; started = true; M1 = makeMap("map1"); M2 = makeMap("map2");
  M2.onClick((la,ln) => { if (!marking) return; marking=false; $("fAct").coords.value=la.toFixed(6)+", "+ln.toFixed(6); go("reg"); toast("Coordenadas capturadas.","success"); });
  marcadores();
}
if (GOOGLE_KEY) { const s=document.createElement("script"); s.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_KEY)}&callback=initMaps`; s.onerror=initMaps; document.head.append(s); }
else initMaps();
