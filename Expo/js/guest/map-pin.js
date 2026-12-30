// ============================================================
    // 1. DADOS DE DEMONSTRAÇÃO (MEMBROS)
    // ============================================================
    const CATEGORIAS = [
      { id: 'lider', nome: 'Líder Comunitário', cor: '#3b82f6' },
      { id: 'tecnico', nome: 'Técnico de Campo', cor: '#06b6d4' },
      { id: 'saude', nome: 'Profissional de Saúde', cor: '#22c55e' },
      { id: 'educador', nome: 'Educador', cor: '#f59e0b' },
      { id: 'gestor', nome: 'Gestor de Projecto', cor: '#8b5cf6' },
      { id: 'voluntario', nome: 'Voluntário', cor: '#ef4444' }
    ];

    const PROVINCIAS = [
      { id: 'luanda', nome: 'Luanda', municipios: ['Luanda', 'Cazenga', 'Viana', 'Talatona'] },
      { id: 'huambo', nome: 'Huambo', municipios: ['Huambo', 'Caála', 'Longonjo'] },
      { id: 'benguela', nome: 'Benguela', municipios: ['Benguela', 'Lobito', 'Catumbela'] },
      { id: 'huila', nome: 'Huíla', municipios: ['Lubango', 'Matala', 'Humpata'] },
      { id: 'cuanza_sul', nome: 'Cuanza Sul', municipios: ['Sumbe', 'Porto Amboim', 'Gabela'] }
    ];

    let membros = [
      {
        id: 1, nome: 'Ana Silva', iniciais: 'AS', categoria: 'lider',
        provincia: 'luanda', municipio: 'Luanda', estado: 'activo',
        org: 'Rede Comunitária', esp: 'Mediação de Conflitos',
        nat: 'Luanda', nacio: 'Angolana',
        lat: -8.8383, lng: 13.2344,
        foto: 'https://i.pravatar.cc/150?img=1'
      },
      {
        id: 2, nome: 'Carlos Mendes', iniciais: 'CM', categoria: 'tecnico',
        provincia: 'huambo', municipio: 'Huambo', estado: 'activo',
        org: 'AgroTech', esp: 'Irrigação',
        nat: 'Huambo', nacio: 'Angolana',
        lat: -12.7761, lng: 15.7392,
        foto: 'https://i.pravatar.cc/150?img=2'
      },
      {
        id: 3, nome: 'Marta Pereira', iniciais: 'MP', categoria: 'saude',
        provincia: 'benguela', municipio: 'Lobito', estado: 'pendente',
        org: 'Clínica Sagrada', esp: 'Enfermagem',
        nat: 'Benguela', nacio: 'Angolana',
        lat: -12.3486, lng: 13.5456,
        foto: 'https://i.pravatar.cc/150?img=3'
      },
      {
        id: 4, nome: 'João Kiala', iniciais: 'JK', categoria: 'educador',
        provincia: 'huila', municipio: 'Lubango', estado: 'activo',
        org: 'Escola do Saber', esp: 'Matemática',
        nat: 'Lubango', nacio: 'Angolana',
        lat: -14.9177, lng: 13.4925,
        foto: 'https://i.pravatar.cc/150?img=4'
      },
      {
        id: 5, nome: 'Rita Santos', iniciais: 'RS', categoria: 'gestor',
        provincia: 'cuanza_sul', municipio: 'Sumbe', estado: 'activo',
        org: 'ONG Desenvolver', esp: 'Gestão de Projectos',
        nat: 'Sumbe', nacio: 'Angolana',
        lat: -11.2027, lng: 13.8437,
        foto: 'https://i.pravatar.cc/150?img=5'
      },
      {
        id: 6, nome: 'Pedro Neto', iniciais: 'PN', categoria: 'voluntario',
        provincia: 'luanda', municipio: 'Viana', estado: 'inactivo',
        org: 'Voluntariado Jovem', esp: 'Apoio Comunitário',
        nat: 'Luanda', nacio: 'Angolana',
        lat: -8.9038, lng: 13.3746,
        foto: 'https://i.pravatar.cc/150?img=6'
      },
      {
        id: 7, nome: 'Sofia Almeida', iniciais: 'SA', categoria: 'tecnico',
        provincia: 'benguela', municipio: 'Benguela', estado: 'activo',
        org: 'Porto Digital', esp: 'Redes',
        nat: 'Benguela', nacio: 'Angolana',
        lat: -12.5763, lng: 13.4055,
        foto: 'https://i.pravatar.cc/150?img=7'
      },
      {
        id: 8, nome: 'Miguel Costa', iniciais: 'MC', categoria: 'lider',
        provincia: 'huambo', municipio: 'Caála', estado: 'activo',
        org: 'Associação Local', esp: 'Liderança',
        nat: 'Caála', nacio: 'Angolana',
        lat: -12.8525, lng: 15.5603,
        foto: 'https://i.pravatar.cc/150?img=8'
      }
    ];

    // ============================================================
    // 2. MAPA E CLUSTER
    // ============================================================
    const map = L.map('map').setView([-11.2027, 17.8739], 6); // Centro de Angola
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap & CartoDB',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    const markerCluster = L.markerClusterGroup({
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true
    });
    map.addLayer(markerCluster);

    let markersLayer = {}; // id -> marker

    // ============================================================
    // 3. FUNÇÕES AUXILIARES
    // ============================================================
    function getCategoriaById(id) {
      return CATEGORIAS.find(c => c.id === id) || { nome: 'Outro', cor: '#64748b' };
    }

    function getProvinciaById(id) {
      return PROVINCIAS.find(p => p.id === id) || { nome: 'Desconhecida' };
    }

    function getMunicipioNome(provId, munId) {
      const p = PROVINCIAS.find(p => p.id === provId);
      if (!p) return munId;
      return munId; // já é o nome
    }

    // ============================================================
    // 4. CRIAR PIN COM BORDA COLORIDA POR FUNÇÃO
    // ============================================================
    function criarPin(membro) {
      const cat = getCategoriaById(membro.categoria);
      const corBorda = cat.cor;

      // Avatar: se tiver foto, usa; senão, iniciais
      let avatarHtml = '';
      if (membro.foto) {
        avatarHtml = `<img src="${membro.foto}" alt="${membro.iniciais}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`;
      } else {
        avatarHtml = `<span>${membro.iniciais}</span>`;
      }

      // Status dot
      const statusClass = membro.estado === 'activo' ? 'status-activo' :
                         membro.estado === 'inactivo' ? 'status-inactivo' : 'status-pendente';

      const iconHtml = `
        <div class="pin-marker cat-border" style="border-color: ${corBorda}; background: #1e293b;">
          ${avatarHtml}
          <span class="pin-status ${statusClass}"></span>
        </div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'custom-pin-icon',
        iconSize: [42, 42],
        iconAnchor: [21, 42],
        popupAnchor: [0, -42]
      });

      const marker = L.marker([membro.lat, membro.lng], { icon });
      marker.membroId = membro.id;

      // EVENTO: CLIQUE NO PIN -> ABRIR MODAL DE DETALHE
      marker.on('click', function(e) {
        abrirModalDetalhe(membro);
        // Opcional: preencher right-panel também
        preencherRightPanel(membro);
      });

      return marker;
    }

    // ============================================================
    // 5. MODAL DE DETALHE DO MEMBRO
    // ============================================================
    function abrirModalDetalhe(membro) {
      const cat = getCategoriaById(membro.categoria);
      const prov = getProvinciaById(membro.provincia);
      const mun = membro.municipio;

      // Avatar
      let avatarHtml = '';
      if (membro.foto) {
        avatarHtml = `<img src="${membro.foto}" alt="${membro.iniciais}" style="width:100%;height:100%;object-fit:cover;border-radius:20px;" />`;
      } else {
        avatarHtml = `<span>${membro.iniciais}</span>`;
      }

      const badgeClass = membro.estado === 'activo' ? 'activo' :
                         membro.estado === 'inactivo' ? 'inactivo' : 'pendente';
      const badgeLabel = membro.estado === 'activo' ? 'Activo' :
                         membro.estado === 'inactivo' ? 'Inactivo' : 'Pendente';

      const bodyHtml = `
        <div class="pin-detail-header">
          <div class="pin-detail-avatar" style="border-color: ${cat.cor};">
            ${avatarHtml}
          </div>
          <div class="pin-detail-meta">
            <h4>${membro.nome}</h4>
            <div class="pin-role">${cat.nome}</div>
            <div class="pin-org">${membro.org || '—'}</div>
            <span class="pin-badge ${badgeClass} mt-1 d-inline-block">${badgeLabel}</span>
          </div>
        </div>
        <div class="pin-detail-info">
          <div class="info-item">
            <label>Província</label>
            <span>${prov.nome}</span>
          </div>
          <div class="info-item">
            <label>Município</label>
            <span>${mun}</span>
          </div>
          <div class="info-item">
            <label>Especialidade</label>
            <span>${membro.esp || '—'}</span>
          </div>
          <div class="info-item">
            <label>Naturalidade</label>
            <span>${membro.nat || '—'}</span>
          </div>
          <div class="info-item">
            <label>Nacionalidade</label>
            <span>${membro.nacio || 'Angolana'}</span>
          </div>
          <div class="info-item">
            <label>Organização</label>
            <span>${membro.org || '—'}</span>
          </div>
        </div>
      `;

      document.getElementById('pinDetailBody').innerHTML = bodyHtml;
      const modal = new bootstrap.Modal(document.getElementById('pinDetailModal'));
      modal.show();
    }

    // Preencher right-panel (opcional, mantém funcionalidade original)
    function preencherRightPanel(membro) {
      const cat = getCategoriaById(membro.categoria);
      const prov = getProvinciaById(membro.provincia);
      const badgeClass = membro.estado === 'activo' ? 'badge-activo' :
                         membro.estado === 'inactivo' ? 'badge-inactivo' : 'badge-pendente';
      const badgeLabel = membro.estado === 'activo' ? 'Activo' :
                         membro.estado === 'inactivo' ? 'Inactivo' : 'Pendente';

      let avatarHtml = '';
      if (membro.foto) {
        avatarHtml = `<img src="${membro.foto}" alt="${membro.iniciais}" style="width:100%;height:100%;object-fit:cover;border-radius:16px;" />`;
      } else {
        avatarHtml = `<span>${membro.iniciais}</span>`;
      }

      document.getElementById('memberDetail').innerHTML = `
        <div class="member-card-header">
          <div class="member-avatar" style="border-color: ${cat.cor};">${avatarHtml}</div>
          <div class="member-meta">
            <h3>${membro.nome}</h3>
            <div class="role">${cat.nome}</div>
            <div class="org">${membro.org || '—'}</div>
            <span class="badge-status ${badgeClass} mt-1 d-inline-block">${badgeLabel}</span>
          </div>
        </div>
        <div class="info-grid">
          <div class="info-item"><label>Província</label><span>${prov.nome}</span></div>
          <div class="info-item"><label>Município</label><span>${membro.municipio}</span></div>
          <div class="info-item"><label>Especialidade</label><span>${membro.esp || '—'}</span></div>
          <div class="info-item"><label>Naturalidade</label><span>${membro.nat || '—'}</span></div>
          <div class="info-item"><label>Nacionalidade</label><span>${membro.nacio || 'Angolana'}</span></div>
          <div class="info-item"><label>Organização</label><span>${membro.org || '—'}</span></div>
        </div>
      `;
    }

    // ============================================================
    // 6. RENDERIZAR MARCADORES
    // ============================================================
    function renderMarkers() {
      // Limpar cluster
      markerCluster.clearLayers();
      markersLayer = {};

      // Filtros
      const provFiltro = document.getElementById('filterProvincia').value;
      const munFiltro = document.getElementById('filterMunicipio').value;
      const catFiltro = document.getElementById('filterCategoria').value;

      const catAtivas = [];
      document.querySelectorAll('#catToggles input[type="checkbox"]').forEach(cb => {
        if (cb.checked) catAtivas.push(cb.value);
      });

      let visiveis = 0;
      let activos = 0;

      membros.forEach(m => {
        // Filtro província
        if (provFiltro && m.provincia !== provFiltro) return;
        // Filtro município
        if (munFiltro && m.municipio !== munFiltro) return;
        // Filtro categoria (select)
        if (catFiltro && m.categoria !== catFiltro) return;
        // Filtro categorias activas (checkboxes)
        if (catAtivas.length > 0 && !catAtivas.includes(m.categoria)) return;

        const marker = criarPin(m);
        markerCluster.addLayer(marker);
        markersLayer[m.id] = marker;
        visiveis++;
        if (m.estado === 'activo') activos++;
      });

      // Actualizar estatísticas
      document.getElementById('statVisible').textContent = visiveis;
      document.getElementById('statActivos').textContent = activos;

      // Estatísticas globais
      document.getElementById('statTotal').textContent = membros.length;
      const orgs = new Set(membros.map(m => m.org).filter(Boolean));
      document.getElementById('statOrg').textContent = orgs.size;
      const provs = new Set(membros.map(m => m.provincia));
      document.getElementById('statProv').textContent = provs.size;

      // Última actualização
      document.getElementById('lastUpdate').textContent = new Date().toLocaleString('pt-PT');
    }

    // ============================================================
    // 7. POPULAR SELECTS E CHECKBOXES
    // ============================================================
    function popularFiltros() {
      // Províncias (select filtro)
      const selProv = document.getElementById('filterProvincia');
      selProv.innerHTML = '<option value="">Todas as províncias</option>';
      PROVINCIAS.forEach(p => {
        selProv.innerHTML += `<option value="${p.id}">${p.nome}</option>`;
      });

      // Categorias (select filtro)
      const selCat = document.getElementById('filterCategoria');
      selCat.innerHTML = '<option value="">Todas as categorias</option>';
      CATEGORIAS.forEach(c => {
        selCat.innerHTML += `<option value="${c.id}">${c.nome}</option>`;
      });

      // Checkboxes de categorias activas
      const catToggles = document.getElementById('catToggles');
      catToggles.innerHTML = '';
      CATEGORIAS.forEach(c => {
        catToggles.innerHTML += `
          <label class="cat-toggle d-flex align-items-center">
            <input type="checkbox" value="${c.id}" checked />
            <span class="cat-dot" style="background:${c.cor};"></span>
            <span>${c.nome}</span>
          </label>
        `;
      });

      // Legenda
      const legenda = document.getElementById('legendList');
      legenda.innerHTML = '';
      CATEGORIAS.forEach(c => {
        legenda.innerHTML += `
          <div class="legend-item">
            <span class="legend-swatch" style="background:${c.cor};"></span>
            <span>${c.nome}</span>
          </div>
        `;
      });
    }

    // Preencher selects do modal Owner
    function popularSelectsOwner() {
      const selProv = document.getElementById('mProvincia');
      selProv.innerHTML = '<option value="">Seleccione</option>';
      PROVINCIAS.forEach(p => {
        selProv.innerHTML += `<option value="${p.id}">${p.nome}</option>`;
      });

      const selCat = document.getElementById('mCategoria');
      selCat.innerHTML = '<option value="">Seleccione</option>';
      CATEGORIAS.forEach(c => {
        selCat.innerHTML += `<option value="${c.id}">${c.nome}</option>`;
      });

      // Município dependente
      selProv.addEventListener('change', function() {
        const provId = this.value;
        const selMun = document.getElementById('mMunicipio');
        selMun.innerHTML = '<option value="">Seleccione município</option>';
        if (provId) {
          const prov = PROVINCIAS.find(p => p.id === provId);
          if (prov) {
            prov.municipios.forEach(m => {
              selMun.innerHTML += `<option value="${m}">${m}</option>`;
            });
            selMun.disabled = false;
          }
        } else {
          selMun.disabled = true;
        }
      });
    }

    // ============================================================
    // 8. EVENTOS
    // ============================================================
    // Filtro província -> município
    document.getElementById('filterProvincia').addEventListener('change', function() {
      const provId = this.value;
      const selMun = document.getElementById('filterMunicipio');
      selMun.innerHTML = '<option value="">Seleccione município</option>';
      if (provId) {
        const prov = PROVINCIAS.find(p => p.id === provId);
        if (prov) {
          prov.municipios.forEach(m => {
            selMun.innerHTML += `<option value="${m}">${m}</option>`;
          });
          selMun.disabled = false;
        } else {
          selMun.disabled = true;
        }
      } else {
        selMun.disabled = true;
      }
      renderMarkers();
    });

    document.getElementById('filterMunicipio').addEventListener('change', renderMarkers);
    document.getElementById('filterCategoria').addEventListener('change', renderMarkers);

    // Checkboxes
    document.getElementById('catToggles').addEventListener('change', renderMarkers);

    // Reset filtros
    document.getElementById('btnResetFilters').addEventListener('click', function() {
      document.getElementById('filterProvincia').value = '';
      document.getElementById('filterMunicipio').innerHTML = '<option value="">Seleccione província</option>';
      document.getElementById('filterMunicipio').disabled = true;
      document.getElementById('filterCategoria').value = '';
      document.querySelectorAll('#catToggles input[type="checkbox"]').forEach(cb => cb.checked = true);
      renderMarkers();
    });

    // Owner Access (demo)
    document.getElementById('btnOwnerAccess').addEventListener('click', function() {
      const modal = new bootstrap.Modal(document.getElementById('accessModal'));
      modal.show();
    });

    document.getElementById('btnVerifyAccess').addEventListener('click', function() {
      const key = document.getElementById('accessKeyInput').value;
      if (key === 'kimbara2024') {
        document.getElementById('accessError').classList.add('d-none');
        const accessModal = bootstrap.Modal.getInstance(document.getElementById('accessModal'));
        accessModal.hide();
        const ownerModal = new bootstrap.Modal(document.getElementById('ownerModal'));
        ownerModal.show();
        // Popular lista de membros
        const listaDiv = document.getElementById('listaMembros');
        listaDiv.innerHTML = membros.map(m => {
          const cat = getCategoriaById(m.categoria);
          return `<div class="d-flex justify-content-between border-bottom py-1">
            <span>${m.nome} <span class="text-muted">(${cat.nome})</span></span>
            <span class="text-success">${m.estado}</span>
          </div>`;
        }).join('');
      } else {
        document.getElementById('accessError').classList.remove('d-none');
      }
    });

    // Registar novo membro
    document.getElementById('formMember').addEventListener('submit', function(e) {
      e.preventDefault();
      const novo = {
        id: Date.now(),
        nome: document.getElementById('mNome').value,
        iniciais: document.getElementById('mIniciais').value.toUpperCase(),
        categoria: document.getElementById('mCategoria').value,
        provincia: document.getElementById('mProvincia').value,
        municipio: document.getElementById('mMunicipio').value,
        estado: document.getElementById('mEstado').value,
        org: document.getElementById('mOrg').value,
        esp: document.getElementById('mEsp').value,
        nat: document.getElementById('mNat').value,
        nacio: document.getElementById('mNacio').value,
        foto: document.getElementById('mFoto').value || '',
        lat: -8.8383 + (Math.random() - 0.5) * 0.5,
        lng: 13.2344 + (Math.random() - 0.5) * 0.5
      };
      membros.push(novo);
      renderMarkers();
      // Reset form
      this.reset();
      // Fechar modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('ownerModal'));
      modal.hide();
      alert('Membro registado com sucesso!');
    });

    // ============================================================
    // 9. INICIALIZAÇÃO
    // ============================================================
    popularFiltros();
    popularSelectsOwner();
    renderMarkers();

    // Sidebar toggle mobile
    document.getElementById('btnSidebar').addEventListener('click', function() {
      document.getElementById('sidebar').classList.toggle('open');
    });

    // Fechar right-panel mobile
    map.on('click', function() {
      document.getElementById('sidebar').classList.remove('open');
    });

