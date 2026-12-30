/* =========================================================
       DADOS EM MEMÓRIA — 18 Províncias de Angola (nova jurisdição)
       Coordenadas aproximadas dos centros + municípios principais
       + indicadores sintéticos para o radar (0-100)
       ========================================================= */
    const PROVINCIAS = {
      "Bengo": {
        coords: [-8.78, 14.12], zoom: 9,
        municipios: ["Ambriz", "Bula Atumba", "Dande", "Dembos", "Nambuangongo", "Pango Aluquém"],
        radar: { recursos: 42, saude: 48, alimentacao: 55, educacao: 50, emprego: 38, seguranca: 60, cobertura: 45 }
      },
      "Benguela": {
        coords: [-12.58, 13.40], zoom: 9,
        municipios: ["Benguela", "Baía Farta", "Balombo", "Bocoio", "Caimbambo", "Catumbela", "Chongoroi", "Cubal", "Ganda", "Lobito"],
        radar: { recursos: 68, saude: 62, alimentacao: 70, educacao: 65, emprego: 58, seguranca: 55, cobertura: 72 }
      },
      "Bié": {
        coords: [-12.38, 17.00], zoom: 8,
        municipios: ["Andulo", "Camacupa", "Catabola", "Chinguar", "Chitembo", "Cuemba", "Cunhinga", "Kuito", "Nharea"],
        radar: { recursos: 55, saude: 45, alimentacao: 60, educacao: 48, emprego: 40, seguranca: 50, cobertura: 42 }
      },
      "Cabinda": {
        coords: [-5.55, 12.20], zoom: 10,
        municipios: ["Belize", "Buco-Zau", "Cabinda", "Cacongo"],
        radar: { recursos: 75, saude: 58, alimentacao: 52, educacao: 60, emprego: 65, seguranca: 48, cobertura: 55 }
      },
      "Cuando Cubango": {
        coords: [-16.00, 17.50], zoom: 7,
        municipios: ["Calai", "Cuangar", "Cuchi", "Cuito Cuanavale", "Dirico", "Mavinga", "Menongue", "Nancova", "Rivungo"],
        radar: { recursos: 48, saude: 35, alimentacao: 45, educacao: 38, emprego: 30, seguranca: 55, cobertura: 28 }
      },
      "Cuanza Norte": {
        coords: [-9.00, 14.90], zoom: 9,
        municipios: ["Ambaca", "Banga", "Bolongongo", "Cambambe", "Cazengo", "Golungo Alto", "Gonguembo", "Lucala", "Quiculungo", "Samba Caju"],
        radar: { recursos: 50, saude: 52, alimentacao: 58, educacao: 55, emprego: 45, seguranca: 62, cobertura: 50 }
      },
      "Cuanza Sul": {
        coords: [-11.00, 15.00], zoom: 8,
        municipios: ["Amboim", "Cassongue", "Cela", "Conda", "Ebo", "Libolo", "Mussende", "Porto Amboim", "Quibala", "Quilenda", "Seles", "Sumbe"],
        radar: { recursos: 58, saude: 50, alimentacao: 62, educacao: 52, emprego: 48, seguranca: 58, cobertura: 48 }
      },
      "Cunene": {
        coords: [-16.90, 15.50], zoom: 8,
        municipios: ["Cahama", "Cuanhama", "Curoca", "Cuvelai", "Namacunde", "Ombadja"],
        radar: { recursos: 40, saude: 38, alimentacao: 42, educacao: 40, emprego: 32, seguranca: 50, cobertura: 35 }
      },
      "Huambo": {
        coords: [-12.77, 15.74], zoom: 9,
        municipios: ["Bailundo", "Caála", "Ekunha", "Huambo", "Londuimbali", "Longonjo", "Mungo", "Chicala-Cholohanga", "Chinjenje", "Ucuma", "Catchiungo"],
        radar: { recursos: 65, saude: 60, alimentacao: 68, educacao: 70, emprego: 55, seguranca: 58, cobertura: 65 }
      },
      "Huíla": {
        coords: [-15.00, 15.50], zoom: 8,
        municipios: ["Caconda", "Cacula", "Caluquembe", "Chiange", "Chibia", "Chicomba", "Chipindo", "Cuvango", "Humpata", "Jamba", "Lubango", "Matala", "Quilengues", "Quipungo"],
        radar: { recursos: 70, saude: 58, alimentacao: 72, educacao: 62, emprego: 50, seguranca: 55, cobertura: 60 }
      },
      "Luanda": {
        coords: [-8.84, 13.23], zoom: 11,
        municipios: ["Belas", "Cacuaco", "Cazenga", "Ícolo e Bengo", "Luanda", "Kilamba Kiaxi", "Quiçama", "Talatona", "Viana"],
        radar: { recursos: 85, saude: 75, alimentacao: 70, educacao: 78, emprego: 72, seguranca: 45, cobertura: 88 }
      },
      "Lunda Norte": {
        coords: [-8.50, 20.00], zoom: 8,
        municipios: ["Cambulo", "Capenda-Camulemba", "Caungula", "Chitato", "Cuango", "Cuílo", "Lóvua", "Lubalo", "Lucapa", "Xá-Muteba"],
        radar: { recursos: 78, saude: 42, alimentacao: 48, educacao: 45, emprego: 55, seguranca: 50, cobertura: 40 }
      },
      "Lunda Sul": {
        coords: [-10.50, 20.50], zoom: 8,
        municipios: ["Cacolo", "Dala", "Muconda", "Saurimo"],
        radar: { recursos: 72, saude: 40, alimentacao: 45, educacao: 42, emprego: 50, seguranca: 52, cobertura: 38 }
      },
      "Malanje": {
        coords: [-9.54, 16.34], zoom: 9,
        municipios: ["Cacuso", "Calandula", "Cambundi-Catembo", "Cangandala", "Caombo", "Cuaba Nzogo", "Cunda-Dia-Baze", "Luquembo", "Malanje", "Marimba", "Massango", "Mucari", "Quela", "Quirima"],
        radar: { recursos: 55, saude: 52, alimentacao: 58, educacao: 55, emprego: 45, seguranca: 60, cobertura: 50 }
      },
      "Moxico": {
        coords: [-11.80, 19.90], zoom: 7,
        municipios: ["Alto Zambeze", "Bundas", "Camanongue", "Léua", "Luau", "Luacano", "Luchazes", "Cameia", "Moxico"],
        radar: { recursos: 52, saude: 38, alimentacao: 48, educacao: 40, emprego: 35, seguranca: 55, cobertura: 32 }
      },
      "Namibe": {
        coords: [-15.20, 12.15], zoom: 8,
        municipios: ["Bibala", "Camucuio", "Namibe", "Tômbwa", "Virei"],
        radar: { recursos: 48, saude: 50, alimentacao: 45, educacao: 55, emprego: 48, seguranca: 65, cobertura: 50 }
      },
      "Uíge": {
        coords: [-7.60, 15.00], zoom: 8,
        municipios: ["Alto Cauale", "Ambuila", "Bembe", "Buengas", "Bungo", "Damba", "Macocola", "Mucaba", "Negage", "Puri", "Quimbele", "Quitexe", "Sanza Pombo", "Songo", "Uíge", "Zombo"],
        radar: { recursos: 50, saude: 48, alimentacao: 55, educacao: 50, emprego: 42, seguranca: 58, cobertura: 45 }
      },
      "Zaire": {
        coords: [-6.30, 13.50], zoom: 9,
        municipios: ["Cuimba", "Mabanza Congo", "Nóqui", "Nezeto", "Soyo", "Tomboco"],
        radar: { recursos: 60, saude: 45, alimentacao: 50, educacao: 48, emprego: 55, seguranca: 52, cobertura: 48 }
      }
    };

    // Média nacional (para comparação no radar)
    const NACIONAL = {
      recursos: 58, saude: 50, alimentacao: 55, educacao: 53,
      emprego: 48, seguranca: 55, cobertura: 50
    };

    const LABELS = ['Recursos', 'Saúde', 'Alimentação', 'Educação', 'Emprego', 'Segurança', 'Cobertura'];

    /* =========================================================
       ESTADO GLOBAL
       ========================================================= */
    let map, marker, radarChart;
    let currentProv = 'Malanje';
    let currentMun = '';

    /* =========================================================
       INICIALIZAÇÃO
       ========================================================= */
    document.addEventListener('DOMContentLoaded', () => {
      initSelects();
      initMap();
      initRadar();
      applyProvince('Malanje'); // inicia com Malanje

      // Tema
      document.getElementById('themeToggle').addEventListener('click', toggleTheme);

      // Selects
      document.getElementById('provinciaSelect').addEventListener('change', onProvinciaChange);
      document.getElementById('municipioSelect').addEventListener('change', onMunicipioChange);
    });

    function initSelects() {
      const sel = document.getElementById('provinciaSelect');
      const names = Object.keys(PROVINCIAS).sort((a, b) => a.localeCompare(b, 'pt'));
      names.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p;
        opt.textContent = p;
        if (p === 'Malanje') opt.selected = true;
        sel.appendChild(opt);
      });
    }

    function initMap() {
      map = L.map('map', {
        center: PROVINCIAS['Malanje'].coords,
        zoom: PROVINCIAS['Malanje'].zoom,
        zoomControl: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18
      }).addTo(map);

      marker = L.marker(PROVINCIAS['Malanje'].coords, {
        title: 'Malanje'
      }).addTo(map).bindPopup('<b>Malanje</b><br>Província de Malanje');

      map.on('moveend', () => {
        const c = map.getCenter();
        document.getElementById('statusCoords').textContent =
          `${c.lat.toFixed(4)}, ${c.lng.toFixed(4)}`;
      });
    }

    function initRadar() {
      const ctx = document.getElementById('radarChart').getContext('2d');
      radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: LABELS,
          datasets: [
            {
              label: 'Província',
              data: Object.values(PROVINCIAS['Malanje'].radar),
              backgroundColor: 'rgba(13, 148, 136, 0.25)',
              borderColor: '#0d9488',
              borderWidth: 2.5,
              pointBackgroundColor: '#0d9488',
              pointBorderColor: '#fff',
              pointHoverBackgroundColor: '#fff',
              pointHoverBorderColor: '#0d9488',
              pointRadius: 4
            },
            {
              label: 'Nacional',
              data: Object.values(NACIONAL),
              backgroundColor: 'rgba(139, 92, 246, 0.15)',
              borderColor: '#8b5cf6',
              borderWidth: 2,
              pointBackgroundColor: '#8b5cf6',
              pointBorderColor: '#fff',
              pointRadius: 3,
              borderDash: [4, 4]
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          scales: {
            r: {
              min: 0,
              max: 100,
              ticks: { stepSize: 20, display: false },
              pointLabels: {
                font: { size: 12, weight: '600' },
                color: () => getComputedStyle(document.body).getPropertyValue('--text').trim() || '#1e293b'
              },
              grid: { color: 'rgba(100,116,139,0.25)' },
              angleLines: { color: 'rgba(100,116,139,0.2)' }
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: ctx => `${ctx.dataset.label}: ${ctx.raw}`
              }
            }
          }
        }
      });
    }

    /* =========================================================
       SINCRONIZAÇÃO PROVÍNCIA ↔ MAPA ↔ RADAR
       ========================================================= */
    function onProvinciaChange() {
      const prov = document.getElementById('provinciaSelect').value;
      applyProvince(prov);
    }

    function onMunicipioChange() {
      const mun = document.getElementById('municipioSelect').value;
      currentMun = mun;
      document.getElementById('statusMun').textContent = mun || '—';

      if (mun) {
        // Aproxima o mapa (mantém a província como referência)
        const data = PROVINCIAS[currentProv];
        map.setView(data.coords, data.zoom + 1);
        marker.setPopupContent(`<b>${mun}</b><br>Município de ${currentProv}`);
        marker.openPopup();
        showToast(`Município: ${mun}`);
      } else {
        applyProvince(currentProv, false);
      }
    }

    function applyProvince(name, updateSelect = true) {
      if (!PROVINCIAS[name]) return;
      currentProv = name;
      const data = PROVINCIAS[name];

      // Select município
      const munSel = document.getElementById('municipioSelect');
      munSel.innerHTML = '<option value="">— Todos os municípios —</option>';
      data.municipios.forEach(m => {
        const opt = document.createElement('option');
        opt.value = m;
        opt.textContent = m;
        munSel.appendChild(opt);
      });
      currentMun = '';

      // Mapa
      map.setView(data.coords, data.zoom);
      marker.setLatLng(data.coords);
      marker.setPopupContent(`<b>${name}</b><br>Província de ${name}`);
      marker.openPopup();

      // Radar
      radarChart.data.datasets[0].data = Object.values(data.radar);
      radarChart.data.datasets[0].label = name;
      radarChart.update();
      document.getElementById('radarBadge').textContent = name;
      document.getElementById('radarProvName').textContent = name;

      // Status
      document.getElementById('statusProv').textContent = name;
      document.getElementById('statusMun').textContent = '—';
      document.getElementById('statusCoords').textContent =
        `${data.coords[0].toFixed(4)}, ${data.coords[1].toFixed(4)}`;

      if (updateSelect) {
        document.getElementById('provinciaSelect').value = name;
      }
    }

    /* =========================================================
       FUNÇÕES DE APOIO
       ========================================================= */
    function locateUser() {
      if (!navigator.geolocation) {
        showToast('Geolocalização não suportada neste browser');
        return;
      }
      showToast('A obter localização GPS…');
      navigator.geolocation.getCurrentPosition(
        pos => {
          const { latitude, longitude } = pos.coords;
          map.setView([latitude, longitude], 13);
          L.circleMarker([latitude, longitude], {
            radius: 10,
            color: '#0d9488',
            fillColor: '#2dd4bf',
            fillOpacity: 0.7
          }).addTo(map).bindPopup('A sua localização').openPopup();
          document.getElementById('statusCoords').textContent =
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          showToast('Localização GPS obtida');
        },
        err => showToast('Não foi possível obter a localização: ' + err.message)
      );
    }

    function centerOnProvince() {
      applyProvince(currentProv);
      showToast('Mapa centrado em ' + currentProv);
    }

    function resetRadar() {
      applyProvince(currentProv);
      showToast('Radar reposto');
    }

    function exportData() {
      const data = {
        provincia: currentProv,
        municipio: currentMun || null,
        radar: PROVINCIAS[currentProv].radar,
        nacional: NACIONAL,
        timestamp: new Date().toISOString()
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `geointelligence-${currentProv.toLowerCase()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Dados exportados');
    }

    function toggleFullscreenMap() {
      const el = document.getElementById('map');
      if (!document.fullscreenElement) {
        el.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    }

    function toggleTheme() {
      const body = document.body;
      const isDark = body.getAttribute('data-theme') === 'dark';
      body.setAttribute('data-theme', isDark ? 'light' : 'dark');
      document.getElementById('themeIcon').className = isDark ? 'bi bi-moon-stars' : 'bi bi-sun-fill';
      // Actualiza cores do radar
      radarChart.options.scales.r.pointLabels.color =
        getComputedStyle(body).getPropertyValue('--text').trim();
      radarChart.update();
    }

    function changeAvatar(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        document.getElementById('userAvatar').src = ev.target.result;
        showToast('Avatar actualizado');
      };
      reader.readAsDataURL(file);
    }

    function showToast(msg) {
      const toastEl = document.getElementById('liveToast');
      document.getElementById('toastMsg').textContent = msg;
      toastEl.classList.add('text-bg-dark');
      const t = new bootstrap.Toast(toastEl, { delay: 2800 });
      t.show();
    }
 