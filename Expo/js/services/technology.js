// ============ CARROSSEL ============
let currentSlide = 0;
const track = document.getElementById('carouselTrack');
const slides = track.querySelectorAll('.carousel-slide');
const dotsContainer = document.getElementById('carouselDots');
let autoPlayInterval;

function createDots() {
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  if (index >= slides.length) index = 0;
  if (index < 0) index = slides.length - 1;
  currentSlide = index;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
  resetAutoPlay();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoPlay() {
  autoPlayInterval = setInterval(nextSlide, 4500);
}

function resetAutoPlay() {
  clearInterval(autoPlayInterval);
  startAutoPlay();
}

createDots();
startAutoPlay();

// Pause on hover
document.getElementById('carousel').addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
document.getElementById('carousel').addEventListener('mouseleave', startAutoPlay);

// ============ RADAR CHART ============
const ctx = document.getElementById('radarChart').getContext('2d');

const radarData = {
  labels: [
    'Infraestrutura\n& Conectividade',
    'Startups &\nEmpreendedorismo',
    'Eventos &\nEcossistema',
    'Inclusão\nDigital',
    'Formação &\nTalento',
    'Investimento &\nFinanciamento'
  ],
  datasets: [
    {
      label: 'Angola 2026',
      data: [65, 72, 85, 48, 58, 42],
      backgroundColor: 'rgba(0, 212, 255, 0.15)',
      borderColor: '#00d4ff',
      borderWidth: 2.5,
      pointBackgroundColor: '#00d4ff',
      pointBorderColor: '#fff',
      pointBorderWidth: 1.5,
      pointRadius: 5,
      pointHoverRadius: 8
    },
    {
      label: 'Média Africana',
      data: [55, 60, 65, 50, 55, 58],
      backgroundColor: 'rgba(255, 107, 107, 0.1)',
      borderColor: '#ff6b6b',
      borderWidth: 2,
      borderDash: [6, 4],
      pointBackgroundColor: '#ff6b6b',
      pointBorderColor: '#fff',
      pointBorderWidth: 1.5,
      pointRadius: 4,
      pointHoverRadius: 7
    }
  ]
};

new Chart(ctx, {
  type: 'radar',
  data: radarData,
  options: {
    responsive: true,
    maintainAspectRatio: true,
    animation: {
      duration: 1200,
      easing: 'easeOutQuart'
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          color: '#5a6f88',
          backdropColor: 'transparent',
          font: { family: 'Times New Roman', size: 10 }
        },
        grid: {
          color: 'rgba(0, 212, 255, 0.1)'
        },
        angleLines: {
          color: 'rgba(0, 212, 255, 0.1)'
        },
        pointLabels: {
          color: '#a0b4cc',
          font: { family: 'Times New Roman', size: 11, weight: '500' }
        }
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#111827',
        titleColor: '#00d4ff',
        bodyColor: '#e8edf5',
        borderColor: 'rgba(0, 212, 255, 0.3)',
        borderWidth: 1,
        titleFont: { family: 'Times New Roman', size: 13 },
        bodyFont: { family: 'Times New Roman', size: 12 },
        callbacks: {
          label: function(context) {
            return context.dataset.label + ': ' + context.parsed.r + '/100';
          }
        }
      }
    }
  }
});

// ============ FILTRO DE EVENTOS ============
function filterEvents(category, btn) {
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');

  const cards = document.querySelectorAll('#eventsGrid .card');
  cards.forEach(card => {
    if (category === 'all' || card.dataset.category.includes(category)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// ============ MODAIS ============
const modalData = {
  angotic: {
    title: 'ANGOTIC 2026 — Angola ICT Forum',
    body: `<p><strong>Data:</strong> 11 a 13 de Junho de 2026</p>
           <p><strong>Local:</strong> Centro de Convenções de Talatona, Luanda</p>
           <p><strong>Escala:</strong> +100 expositores · 117 empresas · +180 startups · +20.000 participantes · +100 palestrantes · 10 mesas redondas · 10 sessões técnicas · 3 bolsas de inovação [citation:16]</p>
           <div class="highlight-box">
             <strong>Lema:</strong> "Na Rota da Transformação Digital" — foco em digitalização, modernização, inovação sustentável, inclusão e cooperação [citation:28].
           </div>
           <p><strong>Inovações destacadas:</strong> Sistema inteligente de gestão de resíduos com sensores ultrassónicos e energia solar (SmartBIT) [citation:5]; plataforma "Avisa Kueto" para localização de cidadãos desaparecidos [citation:11]; Kwanza X com IA para gestão empresarial [citation:5].</p>
           <p><strong>Hackathon Espacial:</strong> 5 startups vencedoras (Inauditos, TECMICRO, VundaX, AGRI IA, DRONESIG) ganharam imersão de uma semana em Toulouse, França [citation:24].</p>`
  },
  gitex: {
    title: 'GITEX Africa 2026 — Marrakech',
    body: `<p><strong>Data:</strong> 7 a 9 de Abril de 2026</p>
           <p><strong>Local:</strong> Marrakech, Marrocos</p>
           <p><strong>Tema:</strong> "Accelerating Africa's Future: AI for Inclusive Transformation" [citation:19]</p>
           <div class="highlight-box">
             O maior evento de tecnologia e startups de África, reunindo líderes globais, investidores e inovadores.
           </div>
           <p><strong>Participação:</strong> ICESCO participa pela 4ª edição consecutiva [citation:25]. Tunísia confirmou participação através do Centro de Promoção de Exportações [citation:19].</p>`
  },
  africatech: {
    title: 'Africa Tech Summit London 2026',
    body: `<p><strong>Data:</strong> 29 de Maio de 2026</p>
           <p><strong>Local:</strong> London Stock Exchange, Londres</p>
           <p><strong>Edição:</strong> 10ª edição — celebrando uma década [citation:4]</p>
           <p><strong>Escala:</strong> 350+ investidores, fundadores e líderes · 13 ventures seleccionadas para Investment Showcase [citation:10]</p>
           <div class="highlight-box">
             <strong>Dados de investimento:</strong> Startups africanas levantaram $4.1 mil milhões em 2025 (+25% YoY), o ano mais forte desde 2022. Financiamento por dívida: $1.6 mil milhões (+63% YoY) [citation:4].
           </div>
           <p><strong>Ventures seleccionadas incluem:</strong> Aktivate (Nigéria), Bunce (Nigéria), Koolboks (França), Orbit Electric (Nigéria), UltraPay (Nigéria), Zynta (África) [citation:10].</p>`
  },
  fititel: {
    title: 'FITITEL 2026 — Feira de Inovação Tecnológica',
    body: `<p><strong>Data:</strong> 3 a 5 de Setembro de 2026</p>
           <p><strong>Local:</strong> Instituto de Telecomunicações (ITEL), Luanda</p>
           <p><strong>Edição:</strong> 17ª edição</p>
           <div class="highlight-box">
             <strong>Lema:</strong> "Cibersegurança e Confiança Digital na Era da Inteligência Artificial" [citation:6].
           </div>
           <p><strong>Objectivo:</strong> Debater cibersegurança, protecção de dados, privacidade, confiança digital, inovação e empreendedorismo tecnológico. Reúne jovens inovadores, empresas, instituições e especialistas [citation:6].</p>`
  },
  smartbit: {
    title: 'Instituto Politécnico SmartBIT',
    body: `<p><strong>Localização:</strong> Talatona, Luanda</p>
           <p><strong>Área:</strong> Ensino tecnológico e inovação aplicada</p>
           <div class="highlight-box">
             <strong>Inovação destacada no ANGOTIC 2026:</strong> Sistema inteligente de gestão de contentores de resíduos sólidos com sensores ultrassónicos, plataforma digital de monitorização em tempo real e integração de energia solar [citation:5].
           </div>
           <p>O sistema emite alertas automáticos quando os contentores atingem capacidade máxima, ajudando a evitar transbordamentos e melhorar a eficiência da recolha de lixo em zonas urbanas [citation:5].</p>`
  },
  kwanza: {
    title: 'Kwanza X',
    body: `<p><strong>Fundador:</strong> Serafim Júnior (CEO)</p>
           <p><strong>Área:</strong> Software personalizado e IA aplicada à gestão empresarial</p>
           <div class="highlight-box">
             <strong>Inovação no ANGOTIC 2026:</strong> Agentes proactivos capazes de gerar relatórios automáticos, sistemas de processamento salarial e gestão de assiduidade [citation:5].
           </div>
           <p>Startup angolana que desenvolve soluções de inteligência artificial para automatizar processos empresariais.</p>`
  },
  inauditos: {
    title: 'Inauditos',
    body: `<p><strong>Fundação:</strong> 2024 · Província da Huíla</p>
           <p><strong>Área:</strong> IA e tecnologias geoespaciais</p>
           <div class="highlight-box">
             <strong>Projecto Okulavulula:</strong> Plataforma de inteligência territorial baseada em dados de satélite para previsão de cheias, gestão de emergências e apoio à decisão em agricultura, ambiente e ordenamento do território [citation:24].
           </div>
           <p><strong>Prémio:</strong> Seleccionada para o Hackathon Espacial ANGOTIC 2026 — imersão de uma semana em Toulouse, França [citation:24].</p>`
  },
  tecmicro: {
    title: 'TECMICRO',
    body: `<p><strong>Sede:</strong> Luanda · 11 anos de existência</p>
           <p><strong>Área:</strong> Tecnologia espacial e indústria</p>
           <div class="highlight-box">
             <strong>Inovação:</strong> Programa de desenvolvimento de pequenos satélites CubeSat em Angola e soluções de hardware STEM para capacitação técnica [citation:24].
           </div>
           <p><strong>Prémio:</strong> Vencedora do Hackathon Espacial ANGOTIC 2026 [citation:24].</p>`
  },
  vundax: {
    title: 'VundaX',
    body: `<p><strong>Fundação:</strong> Julho de 2025</p>
           <p><strong>Área:</strong> Tecnologias e infraestruturas de redes</p>
           <div class="highlight-box">
             <strong>Projecto WISP by ANGOSAT-2 no Namibe:</strong> "Mais Conectividade" — expansão do acesso à internet através de soluções suportadas por infraestrutura espacial [citation:24].
           </div>
           <p><strong>Prémio:</strong> Vencedora do Hackathon Espacial ANGOTIC 2026 [citation:24].</p>`
  },
  agriia: {
    title: 'AGRI IA',
    body: `<p><strong>Fundação:</strong> Outubro de 2025</p>
           <p><strong>Área:</strong> AgriTech com inteligência artificial</p>
           <div class="highlight-box">
             <strong>Solução:</strong> Dados de observação da Terra para apoiar agricultores na tomada de decisões, reduzindo perdas e aumentando a produtividade através de informação sobre clima, solo e gestão agrícola [citation:24].
           </div>
           <p><strong>Prémio:</strong> Vencedora do Hackathon Espacial ANGOTIC 2026 [citation:24].</p>`
  },
  avisa: {
    title: 'Avisa Kueto',
    body: `<p><strong>Origem:</strong> Província do Cuando · Estudantes bolseiros</p>
           <p><strong>Área:</strong> Impacto social e georreferenciação</p>
           <div class="highlight-box">
             Plataforma digital de georreferenciação e alerta para localização de cidadãos desaparecidos ou em situação de risco e vulnerabilidade [citation:11].
           </div>
           <p><strong>Destaque:</strong> Simplicidade de utilização, baixo consumo de dados e aplicabilidade imediata em contextos urbanos e rurais. Alinhada com ODS 3, 11 e 16 [citation:11].</p>
           <p><strong>Recepção:</strong> Despertou forte interesse de expositores, investigadores, estudantes e visitantes no ANGOTIC 2026 [citation:11].</p>`
  },
  tecnagro: {
    title: 'Tecnagro',
    body: `<p><strong>Origem:</strong> Huíla</p>
           <p><strong>Área:</strong> Agricultura de precisão com drones e satélites</p>
           <div class="highlight-box">
             <strong>Reconhecimento internacional:</strong> Recebeu o label IMPACT no Web Summit de Lisboa — distinção para iniciativas com forte impacto social e ambiental [citation:29].
           </div>
           <p><strong>Tecnologia:</strong> Drones, imagens de satélite e análise de dados para ajudar agricultores a tomar decisões mais eficazes sobre irrigação, fertilização, zonas de stress hídrico, redução de custos e aumento de produtividade [citation:29].</p>`
  },
  ka: {
    title: 'KA Solutions',
    body: `<p><strong>Área:</strong> AgriTech</p>
           <div class="highlight-box">
             <strong>Prémio:</strong> Melhor startup do Centro de Investimento by Unitel no ANGOTIC 2025 — prémio de 1 milhão de kwanzas [citation:23].
           </div>
           <p><strong>Solução:</strong> Tecnologia para apoiar agricultores no combate ao desperdício de produtos agrícolas nos campos a nível nacional [citation:23].</p>`
  },
  teramed: {
    title: 'Teramed',
    body: `<p><strong>Área:</strong> HealthTech</p>
           <div class="highlight-box">
             <strong>Sistema "Baika+Saúde":</strong> Marcação de consultas médicas à distância [citation:23].
           </div>
           <p><strong>Impacto:</strong> Já abrangeu mais de 70 mil pessoas e contribuiu para a diminuição de cerca de 50% das enchentes nas filas dos hospitais com os quais tem convénio [citation:23].</p>
           <p><strong>Prémio:</strong> 2º lugar no Centro de Investimento by Unitel no ANGOTIC 2025 — 700 mil kwanzas [citation:23].</p>`
  },
  dronesig: {
    title: 'DRONESIG',
    body: `<p><strong>Sede:</strong> Luanda · 8 anos de experiência</p>
           <p><strong>Área:</strong> Drones, dados geoespaciais, SIG, topografia, fotogrametria e monitorização territorial</p>
           <div class="highlight-box">
             <strong>Inovação no Hackathon Espacial:</strong> Solução que integra drones, imagens de satélite e dados geoespaciais para recolha, análise e monitorização de informações territoriais [citation:24].
           </div>
           <p><strong>Aplicações:</strong> Agricultura, mineração, ambiente, infraestruturas, ordenamento do território, segurança, gestão de riscos e acompanhamento de projectos [citation:24].</p>`
  },
  smartbit_waste: {
    title: 'Sistema Inteligente de Gestão de Resíduos',
    body: `<p><strong>Desenvolvido por:</strong> Estudantes do Instituto Politécnico Privado SmartBIT</p>
           <p><strong>Local:</strong> Talatona, Luanda</p>
           <div class="highlight-box">
             <strong>Tecnologia:</strong> Sensores ultrassónicos para medir o nível de enchimento dos contentores, com envio de dados para plataforma digital e monitorização em tempo real [citation:5].
           </div>
           <p><strong>Inovação:</strong> Integração de energia solar para maior autonomia em contextos de instabilidade energética. Alertas automáticos quando contentores atingem capacidade máxima [citation:5].</p>
           <p><strong>Apresentado no:</strong> ANGOTIC 2026 [citation:5].</p>`
  }
};

function openModal(id) {
  const data = modalData[id];
  if (!data) return;
  document.getElementById('modalBody').innerHTML = `<h2>${data.title}</h2>${data.body}`;
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) {
    closeModal();
  }
}

// ESC to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ============ SCROLL ============
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Smooth scroll offset for fixed header
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', function(e) {
    // handled by onclick
  });
});
