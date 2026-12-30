// Dados exclusivamente fictícios
    const occurrences = [
      {id:"KM-2026-0128",category:"Pedido de assistência",location:"Luanda",date:"20/11/2026",status:"Pendente",lat:-8.8383,lng:13.2344,phone:"",photo:null,description:""},
      {id:"KM-2026-0127",category:"Pessoa desaparecida",location:"Malanje",date:"20/11/2026",status:"Em análise",lat:-9.5402,lng:16.3410,phone:"",photo:null,description:""},
      {id:"KM-2026-0126",category:"Emergência comunitária",location:"Benguela",date:"19/11/2026",status:"Em análise",lat:-12.5763,lng:13.4055,phone:"",photo:null,description:""},
      {id:"KM-2026-0125",category:"Pedido de assistência",location:"Huambo",date:"19/11/2026",status:"Resolvida",lat:-12.7761,lng:15.7392,phone:"",photo:null,description:""},
      {id:"KM-2026-0124",category:"Informação para validação",location:"Saurimo",date:"18/11/2026",status:"Pendente",lat:-9.6608,lng:20.3916,phone:"",photo:null,description:""}
    ];

    const missingPeople = [
      {id:"KP-001",name:"Marta João",age:14,sex:"Feminino",lastSeen:"Luanda, Maianga",date:"18/11/2026",lat:-8.8275,lng:13.2364,description:"Vista pela última vez nas proximidades da zona central da Maianga.",photo:"https://randomuser.me/api/portraits/women/44.jpg"},
      {id:"KP-002",name:"Lucas Manuel",age:12,sex:"Masculino",lastSeen:"Malanje, Centro",date:"17/11/2026",lat:-9.5402,lng:16.3410,description:"Última referência comunicada na área central de Malanje.",photo:"https://randomuser.me/api/portraits/men/32.jpg"},
      {id:"KP-003",name:"Daniela Sebastião",age:16,sex:"Feminino",lastSeen:"Benguela, zona urbana",date:"16/11/2026",lat:-12.5763,lng:13.4055,description:"Registo demonstrativo associado à zona urbana de Benguela.",photo:"https://randomuser.me/api/portraits/women/68.jpg"},
      {id:"KP-004",name:"Mateus Pedro",age:9,sex:"Masculino",lastSeen:"Huambo, centro",date:"15/11/2026",lat:-12.7761,lng:15.7392,description:"Última referência fictícia indicada na região central do Huambo.",photo:"https://randomuser.me/api/portraits/men/11.jpg"},
      {id:"KP-005",name:"Joana Miguel",age:13,sex:"Feminino",lastSeen:"Saurimo, zona central",date:"14/11/2026",lat:-9.6608,lng:20.3916,description:"Perfil ilustrativo associado à zona central de Saurimo.",photo:"https://randomuser.me/api/portraits/women/21.jpg"}
    ];

    // Províncias e Municípios de Angola (dados simplificados e funcionais)
    const angolaData = {
      "Bengo": ["Ambriz","Bula Atumba","Dande","Dembos","Nambuangongo","Pango Aluquém"],
      "Benguela": ["Balombo","Baía Farta","Benguela","Bocoio","Caimbambo","Catumbela","Chongorói","Cubal","Ganda","Lobito"],
      "Bié": ["Andulo","Camacupa","Catabola","Chinguar","Chitembo","Cuemba","Cunhinga","Cuíto","N'harea"],
      "Cabinda": ["Belize","Buco-Zau","Cabinda","Cacongo"],
      "Cuando": ["Cuito Cuanavale","Dirico","Mavinga","Rivungo","Luengue","Luiana"],
      "Cubango": ["Calai","Cuangar","Cuchi","Menongue","Nancova"],
      "Cuanza Norte": ["Ambaca","Banga","Bolongongo","Cambambe","Cazengo","Golungo Alto","Lucala","Quiculungo","Samba Cajú"],
      "Cuanza Sul": ["Amboim","Cassongue","Cela","Conda","Ebo","Libolo","Mussende","Porto Amboim","Quibala","Quilenda","Seles","Sumbe"],
      "Cunene": ["Cahama","Cuanhama","Curoca","Cuvelai","Namacunde","Ombadja"],
      "Huambo": ["Bailundo","Caála","Catchiungo","Ekunha","Huambo","Londuimbale","Longonjo","Mungo","Tchicala-Tcholoanga","Ucuma"],
      "Huíla": ["Caconda","Caluquembe","Chiange","Chibia","Chicomba","Chipindo","Humpata","Jamba","Lubango","Matala","Quilengues","Quipungo"],
      "Icolo e Bengo": ["Catete","Quiçama"],
      "Luanda": ["Belas","Cacuaco","Cazenga","Ícolo e Bengo","Kilamba Kiaxi","Maianga","Quissama","Talatona","Viana"],
      "Lunda Norte": ["Cambulo","Capenda-Camulemba","Caungula","Chitato","Cuango","Cuílo","Lucapa","Xá-Muteba"],
      "Lunda Sul": ["Cacolo","Dala","Muconda","Saurimo"],
      "Malanje": ["Cacuso","Calandula","Cambundi-Catembo","Cangandala","Caombo","Cuaba Nzoji","Cunda-Dia-Baze","Luquembo","Malanje","Marimba","Massango","Mucari","Quela","Quirima"],
      "Moxico": ["Alto Zambeze","Bundas","Camanongue","Léua","Luau","Luacano","Luchazes","Cameia","Moxico"],
      "Moxico Leste": ["Cazombo"],
      "Namibe": ["Bibala","Camucuio","Moçâmedes","Tômbua","Virei"],
      "Uíge": ["Alto Cauale","Ambuíla","Bembe","Buengas","Bungo","Damba","Mucaba","Negage","Puri","Quimbele","Quitexe","Sanza Pombo","Songo","Uíge","Zombo"],
      "Zaire": ["Cuimba","M'banza-Kongo","Nóqui","N'zeto","Soyo","Tomboco"]
    };

    const alerts = [
      {id:"AL-026",category:"Orientação de segurança",area:"Luanda",status:"Ativo"},
      {id:"AL-025",category:"Alerta comunitário",area:"Malanje",status:"Em validação"},
      {id:"AL-024",category:"Pedido de informação",area:"Benguela",status:"Em validação"}
    ];

    const titles = {command:["COMMAND CENTER","Central de operações"],people:["PEOPLE","Pessoas e ocorrências"],geo:["GEO","Geolocalização e cartografia"],intelligence:["INTELLIGENCE","Inteligência assistida"],alert:["ALERT","Gestão de alertas"],connect:["CONNECT","Comunicação multicanal"],response:["RESPONSE","Equipas e missões"],analytics:["ANALYTICS","Estatísticas e relatórios"],security:["SECURITY","Segurança e auditoria"],settings:["SETTINGS","Configurações"]};
    const $ = s => document.querySelector(s);
    function toast(msg){$("#toastText").textContent=msg;bootstrap.Toast.getOrCreateInstance($("#appToast")).show()}
    function badge(status){const cls=status==="Resolvida"||status==="Ativo"?"b-green":status==="Pendente"||status==="Em validação"?"b-amber":"b-blue";return `<span class="badge-soft ${cls}">${status}</span>`}
    function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39"}[c]))}

    // Preencher select de províncias
    function initProvinces(){
      const sel = $("#occProvince");
      Object.keys(angolaData).sort().forEach(p=>{
        const opt = document.createElement("option");
        opt.value = p; opt.textContent = p;
        sel.appendChild(opt);
      });
    }

    $("#occProvince").addEventListener("change", function(){
      const munSel = $("#occMunicipality");
      munSel.innerHTML = '<option value="">Selecione o município...</option>';
      munSel.disabled = !this.value;
      if(this.value && angolaData[this.value]){
        angolaData[this.value].forEach(m=>{
          const opt = document.createElement("option");
          opt.value = m; opt.textContent = m;
          munSel.appendChild(opt);
        });
      }
    });

    // Pré-visualização da foto
    $("#occPhoto").addEventListener("change", function(e){
      const file = e.target.files[0];
      const preview = $("#photoPreview");
      if(file){
        const reader = new FileReader();
        reader.onload = ev => {
          preview.src = ev.target.result;
          preview.style.display = "block";
        };
        reader.readAsDataURL(file);
      } else {
        preview.style.display = "none";
      }
    });

    // Geocodificação real com Nominatim
    $("#btnGeocode").addEventListener("click", async function(){
      const province = $("#occProvince").value;
      const municipality = $("#occMunicipality").value;
      const street = document.querySelector('[name="street"]').value.trim();
      const status = $("#geocodeStatus");

      if(!province || !municipality){
        status.innerHTML = '<span class="text-warning">Selecione província e município primeiro.</span>';
        return;
      }

      const query = [street, municipality, province, "Angola"].filter(Boolean).join(", ");
      status.innerHTML = '<span class="text-info">A obter coordenadas...</span>';
      this.disabled = true;

      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=ao&limit=1&addressdetails=1`;
        const res = await fetch(url, {
          headers: { "Accept-Language": "pt", "User-Agent": "KIMBARA-Demo/1.0 (prototipo-educacional)" }
        });
        const data = await res.json();

        if(data && data.length > 0){
          const lat = parseFloat(data[0].lat);
          const lng = parseFloat(data[0].lon);
          $("#occLat").value = lat.toFixed(6);
          $("#occLng").value = lng.toFixed(6);
          status.innerHTML = `<span class="text-success">Coordenadas obtidas: ${lat.toFixed(5)}, ${lng.toFixed(5)}</span>`;
        } else {
          status.innerHTML = '<span class="text-warning">Não foi possível localizar. Tente um endereço mais específico ou introduza manualmente.</span>';
        }
      } catch(err){
        status.innerHTML = '<span class="text-danger">Erro na geocodificação. Verifique a ligação ou introduza manualmente.</span>';
        console.error(err);
      } finally {
        this.disabled = false;
      }
    });

    function renderTables(){
      $("#recentTable").innerHTML=occurrences.slice(0,4).map(o=>`<tr><td class="fw-bold">${o.id}</td><td>${o.category}</td><td>${o.location}</td><td>${badge(o.status)}</td></tr>`).join("");
      const q=($("#occSearch")?.value||"").toLowerCase(),f=$("#occFilter")?.value||"";
      $("#peopleTable").innerHTML=occurrences.filter(o=>(!f||o.status===f)&&(`${o.id} ${o.category} ${o.location}`.toLowerCase().includes(q))).map(o=>`<tr><td class="fw-bold">${o.id}</td><td>${o.category}</td><td>${o.location}</td><td>${o.date}</td><td>${badge(o.status)}</td><td><button class="btn-outline-k btn-sm" onclick="reviewOccurrence('${o.id}')">Rever</button></td></tr>`).join("")||'<tr><td colspan="6" class="muted text-center">Nenhum registo encontrado.</td></tr>';
      $("#metricTotal").textContent=128+Math.max(0,occurrences.length-5);
      $("#metricPending").textContent=12+occurrences.filter(o=>o.status==="Pendente"&&Number(o.id.slice(-3))>128).length;
      $("#metricAlerts").textContent=4+alerts.filter(a=>a.status==="Ativo"&&a.id==="AL-NEW").length;
      $("#alertTable").innerHTML=alerts.map(a=>`<tr><td class="fw-bold">${a.id}</td><td>${a.category}</td><td>${a.area}</td><td>${badge(a.status)}</td><td>${a.status==="Em validação"?`<button class="btn-outline-k btn-sm" onclick="approveAlert('${a.id}')">Aprovar</button>`:'—'}</td></tr>`).join("");
    }
    window.reviewOccurrence=id=>{const o=occurrences.find(x=>x.id===id);if(!o)return;if(o.status==="Pendente")o.status="Em análise";else if(o.status==="Em análise")o.status="Resolvida";renderTables();toast(`Estado de ${id} atualizado para ${o.status}.`)};
    window.approveAlert=id=>{const a=alerts.find(x=>x.id===id);if(a){a.status="Ativo";renderTables();toast("Alerta aprovado no ambiente demonstrativo. Não foi publicado em canais externos.")}};

    function switchView(view){
      if(!titles[view])return;
      document.querySelectorAll(".section-view").forEach(s=>s.classList.remove("active"));
      $("#view-"+view).classList.add("active");
      document.querySelectorAll(".side-link[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
      $("#crumb").textContent=titles[view][0];$("#pageTitle").textContent=titles[view][1];
      $("#sidebar").classList.remove("show");$("#mobileOverlay").classList.remove("show");
      if(view==="geo")setTimeout(()=>geoMap&&geoMap.invalidateSize(),120);
      if(view==="command")setTimeout(()=>opsMap&&opsMap.invalidateSize(),120);
      if(view==="analytics")setTimeout(initCharts,80);
    }
    document.querySelectorAll(".side-link[data-view]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));
    document.querySelectorAll("[data-view-link]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.viewLink)));
    $("#menuToggle").addEventListener("click",()=>{$("#sidebar").classList.toggle("show");$("#mobileOverlay").classList.toggle("show")});
    $("#mobileOverlay").addEventListener("click",()=>{$("#sidebar").classList.remove("show");$("#mobileOverlay").classList.remove("show")});
    $("#occSearch").addEventListener("input",renderTables);$("#occFilter").addEventListener("change",renderTables);

    // Mapas
    let opsMap, geoMap;
    const personMarkers = new Map();
    let escapeLayer = null;

    function markerIcon(color){return L.divIcon({className:"",html:`<div style="width:15px;height:15px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 1px 9px #0008"></div>`,iconSize:[15,15],iconAnchor:[7,7]})}
    function personPinIcon(){return L.divIcon({className:"",html:'<div class="missing-map-pin"><i class="bi bi-person-fill"></i></div>',iconSize:[34,42],iconAnchor:[17,40],popupAnchor:[0,-37]})}

    function addMarkers(map){
      occurrences.forEach(o=>{
        const color=o.status==="Resolvida"?"#35c58a":o.status==="Pendente"?"#f5bd55":"#ff6474";
        L.marker([o.lat,o.lng],{icon:markerIcon(color)}).addTo(map)
          .bindPopup(`<b>${escapeHtml(o.id)}</b><br>${escapeHtml(o.category)}<br>${escapeHtml(o.location)}<br>${escapeHtml(o.status)}<br><small>Marcador de demonstração</small>`);
      });
    }

    function personPopup(p){
      return `<div class="person-popup">
        <img src="${escapeHtml(p.photo)}" alt="Retrato ilustrativo de ${escapeHtml(p.name)}" loading="lazy" onerror="this.style.display='none'">
        <h3>${escapeHtml(p.name)}</h3>
        <div class="person-meta"><b>Referência:</b> ${escapeHtml(p.id)}</div>
        <div class="person-meta"><b>Idade:</b> ${p.age} anos · ${escapeHtml(p.sex)}</div>
        <div class="person-meta"><b>Última referência:</b> ${escapeHtml(p.lastSeen)}</div>
        <div class="person-meta"><b>Data:</b> ${escapeHtml(p.date)}</div>
        <div class="person-meta">${escapeHtml(p.description)}</div>
        <span class="person-status">ALERTA DEMONSTRATIVO</span>
      </div>`;
    }

    function renderMissingPeople(filter=""){
      const q=filter.trim().toLocaleLowerCase("pt");
      const filtered=missingPeople.filter(p=>(`${p.name} ${p.lastSeen} ${p.id}`.toLocaleLowerCase("pt").includes(q)));
      $("#peopleAlertCount").textContent=`${String(filtered.length).padStart(2,"0")} PERFIL(IS)`;
      $("#missingPeopleGrid").innerHTML=filtered.map(p=>`
        <div class="col-12 col-sm-6 col-xl-4">
          <article class="card-k missing-card">
            <img src="${escapeHtml(p.photo)}" alt="Retrato ilustrativo de ${escapeHtml(p.name)}" loading="lazy" onerror="this.style.display='none'">
            <div class="card-content">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <div class="person-name">${escapeHtml(p.name)}</div><span class="badge-soft b-amber">Em alerta</span>
              </div>
              <div class="person-detail">${p.age} anos · ${escapeHtml(p.sex)}</div>
              <div class="person-detail"><i class="bi bi-geo-alt me-1"></i>${escapeHtml(p.lastSeen)}</div>
              <div class="person-detail"><i class="bi bi-calendar3 me-1"></i>Última referência: ${escapeHtml(p.date)}</div>
              <button class="btn-outline-k btn-sm person-action" type="button" data-person-focus="${escapeHtml(p.id)}"><i class="bi bi-geo-alt me-1"></i> Ver no mapa</button>
            </div>
          </article>
        </div>`).join("") || '<div class="col-12"><div class="card-k p-3 muted small">Não foram encontrados perfis para esta pesquisa.</div></div>';
      document.querySelectorAll("[data-person-focus]").forEach(btn=>btn.addEventListener("click",()=>{
        const p=missingPeople.find(x=>x.id===btn.dataset.personFocus);
        if(p&&geoMap){switchView("geo");setTimeout(()=>{geoMap.setView([p.lat,p.lng],9);const marker=personMarkers.get(p.id);if(marker)marker.openPopup();},180);}
      }));
    }

    function addPersonMarkers(map){
      missingPeople.forEach(p=>{
        const marker=L.marker([p.lat,p.lng],{icon:personPinIcon(),title:`Perfil demonstrativo: ${p.name}`}).addTo(map);
        marker.bindPopup(personPopup(p),{maxWidth:260,minWidth:210});
        if(map===geoMap)personMarkers.set(p.id,marker);
      });
    }

    function initMaps(){
      if(!window.L)return;
      const center=[-11.5,17.5];
      opsMap=L.map("opsMap",{scrollWheelZoom:false}).setView(center,5);
      geoMap=L.map("geoMap").setView(center,5);
      const tiles="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
      [opsMap,geoMap].forEach(m=>L.tileLayer(tiles,{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(m));
      addMarkers(opsMap);addMarkers(geoMap);
      addPersonMarkers(opsMap);addPersonMarkers(geoMap);
    }

    // Algoritmo demonstrativo de rotas de fuga / possíveis paradeiros
    $("#calcEscapeRoutes").addEventListener("click", function(){
      if(!geoMap) return;
      if(escapeLayer){
        geoMap.removeLayer(escapeLayer);
        escapeLayer = null;
        toast("Camada de rotas removida.");
        return;
      }

      const center = geoMap.getCenter();
      const baseLat = center.lat;
      const baseLng = center.lng;

      const facilities = [
        {name:"Esquadra da Polícia", type:"police", icon:"bi-shield", color:"#39a7ff"},
        {name:"Hospital / Centro de Saúde", type:"hospital", icon:"bi-hospital", color:"#35c58a"},
        {name:"Orfanato / Lar", type:"orphanage", icon:"bi-house-heart", color:"#f5bd55"},
        {name:"Posto de Combustível", type:"fuel", icon:"bi-fuel-pump", color:"#ff6474"},
        {name:"Terminal Rodoviário", type:"bus", icon:"bi-bus-front", color:"#57d6df"},
        {name:"Igreja / Local de culto", type:"church", icon:"bi-church", color:"#9b7bff"}
      ];

      escapeLayer = L.layerGroup().addTo(geoMap);

      facilities.forEach((f, i) => {
        const offsetLat = (Math.random() - 0.5) * 0.06;
        const offsetLng = (Math.random() - 0.5) * 0.06;
        const lat = baseLat + offsetLat;
        const lng = baseLng + offsetLng;

        const icon = L.divIcon({
          className: "",
          html: `<div style="background:${f.color};width:28px;height:28px;border-radius:50%;display:grid;place-items:center;border:2px solid white;box-shadow:0 2px 8px #0007"><i class="bi ${f.icon}" style="color:white;font-size:14px"></i></div>`,
          iconSize: [28,28],
          iconAnchor: [14,14]
        });

        L.marker([lat, lng], {icon}).addTo(escapeLayer)
          .bindPopup(`<b>${f.name}</b><br><small>Ponto de interesse demonstrativo<br>Distância aproximada: ${(Math.random()*3+0.5).toFixed(1)} km</small>`);

        L.polyline([[baseLat, baseLng], [lat, lng]], {
          color: f.color,
          weight: 2,
          opacity: 0.7,
          dashArray: "6, 8"
        }).addTo(escapeLayer);
      });

      L.circle([baseLat, baseLng], {
        radius: 3500,
        color: "#39a7ff",
        fillColor: "#39a7ff",
        fillOpacity: 0.08,
        weight: 1
      }).addTo(escapeLayer);

      toast("Possíveis rotas de fuga e paradeiros calculados (simulação demonstrativa). Clique novamente para remover.");
    });

    $("#resetMap").addEventListener("click",()=>geoMap&&geoMap.setView([-11.5,17.5],5));
    $("#personMapSearch").addEventListener("input",e=>renderMissingPeople(e.target.value));

    // Registo de ocorrência (atualizado com os novos campos)
    $("#occurrenceForm").addEventListener("submit", async e=>{
      e.preventDefault();
      const d = new FormData(e.target);
      const n = occurrences.length + 1;
      const id = "KM-2026-" + String(128 + n - 5).padStart(4,"0");

      let lat = parseFloat(d.get("lat"));
      let lng = parseFloat(d.get("lng"));
      if(isNaN(lat) || isNaN(lng)){
        toast("Por favor obtenha ou introduza as coordenadas.");
        return;
      }

      let photoData = null;
      const fileInput = $("#occPhoto");
      if(fileInput.files[0]){
        photoData = await new Promise(resolve=>{
          const reader = new FileReader();
          reader.onload = ev => resolve(ev.target.result);
          reader.readAsDataURL(fileInput.files[0]);
        });
      }

      const locationStr = `${d.get("municipality")}, ${d.get("province")}`;
      const personName = (d.get("personName") || "").trim();
      const age = parseInt(d.get("age"), 10) || 0;
      const sex = d.get("sex") || "";
      const description = d.get("description") || "";
      const street = d.get("street") || "";

      const newOcc = {
        id,
        category: d.get("category"),
        location: locationStr,
        date: new Date().toLocaleDateString("pt-PT"),
        status: "Pendente",
        lat, lng,
        phone: d.get("phone"),
        photo: photoData,
        description,
        street,
        personName,
        age,
        sex
      };

      occurrences.unshift(newOcc);

      // Se for "Pessoa desaparecida", cria também o perfil no módulo GEO
      if(d.get("category") === "Pessoa desaparecida"){
        const nextKpNum = missingPeople.length + 1;
        const kpId = "KP-" + String(nextKpNum).padStart(3,"0");
        const lastSeen = street ? `${street}, ${locationStr}` : locationStr;

        const newPerson = {
          id: kpId,
          name: personName || "Nome não indicado",
          age: age,
          sex: sex || "Não indicado",
          lastSeen: lastSeen,
          date: new Date().toLocaleDateString("pt-PT"),
          lat, lng,
          description: description || "Última referência comunicada.",
          photo: photoData || "https://randomuser.me/api/portraits/lego/1.jpg"
        };

        missingPeople.unshift(newPerson);

        // Adiciona o pin de pessoa nos mapas
        [opsMap, geoMap].forEach(map=>{
          if(map){
            const marker = L.marker([lat, lng], {icon: personPinIcon(), title:`Perfil demonstrativo: ${newPerson.name}`}).addTo(map);
            marker.bindPopup(personPopup(newPerson), {maxWidth:260, minWidth:210});
            if(map === geoMap) personMarkers.set(kpId, marker);
          }
        });

        renderMissingPeople();
      }

      // Adicionar pin de ocorrência nos mapas
      const color = "#f5bd55";
      [opsMap, geoMap].forEach(map=>{
        if(map){
          L.marker([lat, lng], {icon: markerIcon(color)}).addTo(map)
            .bindPopup(`<b>${id}</b><br>${escapeHtml(newOcc.category)}<br>${escapeHtml(locationStr)}<br><small>Nova ocorrência registada</small>`);
        }
      });

      renderTables();
      e.target.reset();
      $("#photoPreview").style.display = "none";
      $("#occMunicipality").disabled = true;
      $("#occMunicipality").innerHTML = '<option value="">Selecione primeiro a província</option>';
      $("#geocodeStatus").innerHTML = "";
      bootstrap.Modal.getInstance($("#newOccurrenceModal")).hide();
      toast("Ocorrência registada com sucesso. Pin criado no mapa.");
      $("#activityList").insertAdjacentHTML("afterbegin",'<div class="timeline-item"><div class="small fw-bold">Nova ocorrência registada</div><div class="muted small">Ambiente local · agora</div></div>');
    });

    $("#alertForm").addEventListener("submit",e=>{
      e.preventDefault();const d=new FormData(e.target);alerts.unshift({id:"AL-NEW",category:d.get("category"),area:d.get("area"),status:"Em validação",message:d.get("message")});
      renderTables();e.target.reset();bootstrap.Modal.getInstance($("#newAlertModal")).hide();toast("Alerta guardado como rascunho para validação humana.");
    });

    // Connect
    const channels=[["Facebook","bi-facebook"],["Instagram","bi-instagram"],["WhatsApp Business","bi-whatsapp"],["Telegram","bi-telegram"],["X","bi-twitter-x"],["SMS","bi-chat-dots"],["E-mail","bi-envelope"],["Notificação Push","bi-phone"]];
    $("#channelGrid").innerHTML=channels.map(c=>`<div class="col-6 col-md-4"><div class="card-k p-3 d-flex align-items-center gap-2"><i class="bi ${c[1]} fs-4 text-info"></i><span class="small">${c[0]}</span><span class="badge-soft b-amber ms-auto">Previsto</span></div></div>`).join("");
    $("#previewMessage").addEventListener("click",()=>{const msg=$("#connectMessage").value.trim();$("#connectPreview").innerHTML=msg?`<div class="card-k p-3"><div class="eyebrow mb-2">Pré-visualização · não publicado</div>${escapeHtml(msg)}</div>`:'<span class="text-warning small">Introduza uma mensagem para pré-visualizar.</span>'});

    // AI demo
    $("#runAnalysis").addEventListener("click",()=>{$("#analysisResult").innerHTML='<div class="card-k p-3"><b class="text-info">Resultado ilustrativo</b><p class="mb-1 mt-2">Foram identificados registos pendentes que podem beneficiar de revisão prioritária.</p><small class="muted">Esta análise é simulada e não utiliza um modelo de IA nem recomenda ações operacionais reais.</small></div>'});
    $("#chatFab").addEventListener("click",()=>$("#chatPanel").classList.toggle("open"));$("#closeChat").addEventListener("click",()=>$("#chatPanel").classList.remove("open"));
    function sendChat(){const input=$("#chatInput"),q=input.value.trim();if(!q)return;const body=$("#chatBody");body.insertAdjacentHTML("beforeend",`<div class="bubble user">${escapeHtml(q)}</div>`);input.value="";
      let answer="Posso apresentar apenas informações demonstrativas deste protótipo. Para decisões reais, consulte profissionais e autoridades competentes.";
      if(/ocorr|regist/i.test(q))answer=`Existem ${occurrences.length} registos fictícios nesta sessão. Consulte PEOPLE para ver a lista.`;
      else if(/alert/i.test(q))answer=`Existem ${alerts.length} alertas de demonstração no painel. Os que estão em validação precisam de aprovação humana.`;
      else if(/módul|modul/i.test(q))answer="Os módulos são COMMAND, PEOPLE, GEO, INTELLIGENCE, ALERT, CONNECT, RESPONSE e ANALYTICS.";
      else if(/malanje/i.test(q))answer="Há um registo ilustrativo associado a Malanje. O marcador representa a cidade, não uma pessoa.";
      body.insertAdjacentHTML("beforeend",`<div class="bubble">${escapeHtml(answer)}</div>`);body.scrollTop=body.scrollHeight;}
    $("#sendChat").addEventListener("click",sendChat);$("#chatInput").addEventListener("keydown",e=>{if(e.key==="Enter")sendChat()});

    // Gráficos
    let trendChart,stateChart;
    function initCharts(){if(!window.Chart)return;Chart.defaults.color="#9eb1c7";Chart.defaults.font.family='"Times New Roman"';
      if(!trendChart)trendChart=new Chart($("#trendChart"),{type:"line",data:{labels:["Jun","Jul","Ago","Set","Out","Nov"],datasets:[{label:"Ocorrências",data:[34,42,38,57,51,68],borderColor:"#39a7ff",backgroundColor:"rgba(57,167,255,.12)",fill:true,tension:.35}]},options:{responsive:true,plugins:{legend:{display:false}}}});
      if(!stateChart)stateChart=new Chart($("#stateChart"),{type:"doughnut",data:{labels:["Pendente","Em análise","Resolvida"],datasets:[{data:[12,9,24],backgroundColor:["#f5bd55","#39a7ff","#35c58a"],borderWidth:0}]},options:{plugins:{legend:{position:"bottom"}}}});
    }
    $("#exportCsv").addEventListener("click",()=>{const rows=[["Referência","Categoria","Local","Data","Estado"],...occurrences.map(o=>[o.id,o.category,o.location,o.date,o.status])];const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(";")).join("\n");const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="kimbara-ocorrencias-demo.csv";a.click();URL.revokeObjectURL(a.href);toast("Ficheiro CSV exportado.")});

    $("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light-mode");$("#themeToggle i").className=document.body.classList.contains("light-mode")?"bi bi-moon":"bi bi-sun"});
    $("#notifyBtn").addEventListener("click",()=>toast("Não existem notificações novas neste protótipo."));
    $("#helpBtn").addEventListener("click",()=>toast("Utilize o menu lateral para navegar entre os módulos KIMBARA."));
    $("#logoutBtn").addEventListener("click",()=>{if(confirm("Pretende sair do ambiente demonstrativo?"))toast("Sessão demonstrativa terminada. Não existe autenticação real neste protótipo.")});
    $("#saveSettings").addEventListener("click",()=>{$("#settingsFeedback").textContent="Preferências guardadas nesta sessão.";toast("Preferências atualizadas.")});
    function updateClock(){const d=new Date();$("#clock").textContent=d.toLocaleString("pt-PT",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit"})}
    
    // Inicialização
    initProvinces();
    updateClock();setInterval(updateClock,1000);
    renderTables();renderMissingPeople();initMaps();
  