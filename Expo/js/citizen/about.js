 const state = {
      salas: [
        { nome: 'Combate à Fome e Miséria', membros: 245, conteudos: 32 },
        { nome: 'Pessoas Desaparecidas', membros: 189, conteudos: 48 },
        { nome: 'Protecção dos Vulneráveis', membros: 312, conteudos: 56 },
        { nome: 'Infraestruturas e Iluminação', membros: 97, conteudos: 21 },
        { nome: 'Acesso a Serviços Essenciais', membros: 134, conteudos: 28 },
        { nome: 'Saúde Comunitária', membros: 156, conteudos: 19 },
        { nome: 'Educação e Formação', membros: 178, conteudos: 24 },
        { nome: 'Prevenção e Segurança', membros: 203, conteudos: 35 },
        { nome: 'Solidariedade e Voluntariado', membros: 88, conteudos: 15 },
        { nome: 'Investigação e Dados', membros: 67, conteudos: 12 }
      ],
      videoCall: { active: false, participants: [], micOn: true, camOn: true, screenSharing: false, roomName: '' },
      notificacoes: 3
    };

    function openModal(id) { document.getElementById(id).classList.add('show'); }
    function closeModal(id) { document.getElementById(id).classList.remove('show'); }

    document.querySelectorAll('.modal-overlay').forEach(function(m) {
      m.addEventListener('click', function(e) {
        if (e.target === m) m.classList.remove('show');
      });
    });

    function navigateTo(destino) {
      showToast(`A navegar para: ${destino}`);
      document.querySelectorAll('.sidebar-menu li a').forEach(a => a.classList.remove('active'));
      const menuMap = {
        'destaques': 0, 'artigos': 1, 'materiais': 2, 'multimedia': 3,
        'cursos': 4, 'comunidade': 5, 'biblioteca': 6, 'eventos': 7,
        'estagios': 8, 'kimbaedu': 9, 'certificados': 10
      };
      if (menuMap[destino] !== undefined) {
        const items = document.querySelectorAll('.sidebar-menu li a');
        if (items[menuMap[destino]]) items[menuMap[destino]].classList.add('active');
      }
      if (destino === 'perguntar') {
        document.querySelector('.card-box:nth-child(3)')?.scrollIntoView({ behavior: 'smooth' });
      }
    }

    function entrarSala(nome) {
      document.getElementById('modalSalaTitulo').innerHTML = '<i class="bi bi-door-open me-2"></i>' + nome;
      const sala = state.salas.find(s => s.nome === nome);
      if (sala) document.getElementById('modalSalaMembros').textContent = sala.membros;
      openModal('modalSala');
    }

    function criarSala() {
      const nome = document.getElementById('salaNome').value.trim();
      if (!nome) { showToast('Indique o nome da sala.', 'error'); return; }
      state.salas.push({ nome: nome, membros: 1, conteudos: 0 });
      const salasGrid = document.getElementById('salasGrid');
      const newSala = document.createElement('div');
      newSala.className = 'sala-card';
      newSala.setAttribute('onclick', `entrarSala('${nome}')`);
      newSala.innerHTML = `
        <span class="sala-count">1</span>
        <div class="sala-icon"><i class="bi bi-door-open"></i></div>
        <h6>${nome}</h6>
        <div class="sala-meta">0 conteúdos</div>
      `;
      const criarBtn = salasGrid.querySelector('.create-sala');
      salasGrid.insertBefore(newSala, criarBtn);
      closeModal('modalCriarSala');
      document.getElementById('salaNome').value = '';
      document.getElementById('salaDesc').value = '';
      showToast(`✅ Sala "${nome}" criada com sucesso!`);
    }

    async function startVideoCall(salaNome) {
      state.videoCall.roomName = salaNome;
      state.videoCall.active = true;
      document.getElementById('videoCallTitle').textContent = salaNome;
      document.getElementById('videoCallContainer').classList.add('show');
      document.getElementById('videoCallParticipants').textContent = 'A conectar...';
      const videoGrid = document.getElementById('videoGrid');
      videoGrid.innerHTML = '';
      const localParticipant = document.createElement('div');
      localParticipant.className = 'video-participant';
      localParticipant.id = 'localVideo';
      localParticipant.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;">
          <i class="bi bi-person-fill" style="font-size:3rem;"></i>
          <div class="participant-label">Você</div>
        </div>
      `;
      videoGrid.appendChild(localParticipant);
      setTimeout(() => {
        document.getElementById('videoCallParticipants').textContent = '1 participante · Você';
        addSimulatedParticipant('Coord. Ana Costa');
        addSimulatedParticipant('Voluntária Maria Costa');
        showToast('Videochamada iniciada com sucesso!');
      }, 1500);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        const video = document.createElement('video');
        video.srcObject = stream;
        video.autoplay = true;
        video.muted = true;
        document.getElementById('localVideo').innerHTML = '';
        document.getElementById('localVideo').appendChild(video);
        const label = document.createElement('div');
        label.className = 'participant-label';
        label.textContent = 'Você';
        document.getElementById('localVideo').appendChild(label);
      } catch (err) {
        console.log('Câmara não disponível:', err);
      }
    }

    function addSimulatedParticipant(nome) {
      const videoGrid = document.getElementById('videoGrid');
      const participant = document.createElement('div');
      participant.className = 'video-participant';
      participant.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;">
          <i class="bi bi-person-fill" style="font-size:3rem;"></i>
          <div class="participant-label">${nome}</div>
        </div>
      `;
      videoGrid.appendChild(participant);
      const count = videoGrid.children.length;
      document.getElementById('videoCallParticipants').textContent = `${count} participantes`;
    }

    function endVideoCall() {
      state.videoCall.active = false;
      document.getElementById('videoCallContainer').classList.remove('show');
      document.getElementById('videoGrid').innerHTML = '';
      showToast('Videochamada terminada.');
    }

    function toggleMic() {
      state.videoCall.micOn = !state.videoCall.micOn;
      const btn = document.getElementById('micBtn');
      btn.innerHTML = state.videoCall.micOn ? '<i class="bi bi-mic"></i>' : '<i class="bi bi-mic-mute"></i>';
      showToast(state.videoCall.micOn ? 'Microfone ativado' : 'Microfone desativado');
    }

    function toggleCamera() {
      state.videoCall.camOn = !state.videoCall.camOn;
      const btn = document.getElementById('camBtn');
      btn.innerHTML = state.videoCall.camOn ? '<i class="bi bi-camera-video"></i>' : '<i class="bi bi-camera-video-off"></i>';
      showToast(state.videoCall.camOn ? 'Câmara ativada' : 'Câmara desativada');
    }

    function toggleScreenShare() {
      state.videoCall.screenSharing = !state.videoCall.screenSharing;
      showToast(state.videoCall.screenSharing ? 'Partilha de ecrã ativada' : 'Partilha de ecrã desativada');
    }

    function toggleChat() { openModal('modalChat'); }

    function openChatForSala() {
      closeModal('modalSala');
      openModal('modalChat');
    }

    function sendChatMessage() {
      const input = document.getElementById('chatInput');
      const msg = input.value.trim();
      if (!msg) return;
      const chatMessages = document.getElementById('chatMessages');
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      bubble.style.background = '#FFF8E1';
      bubble.innerHTML = `<div class="chat-user">Você</div>${msg}`;
      chatMessages.appendChild(bubble);
      input.value = '';
      chatMessages.scrollTop = chatMessages.scrollHeight;
      setTimeout(() => {
        const respBubble = document.createElement('div');
        respBubble.className = 'chat-bubble';
        respBubble.innerHTML = `<div class="chat-user">KIMBA EDU</div>Recebi a sua mensagem. Como posso ajudar?`;
        chatMessages.appendChild(respBubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);
    }

    function likePost(element) {
      const text = element.textContent.trim();
      const match = text.match(/\((\d+)\)/);
      if (match) {
        const newCount = parseInt(match[1]) + 1;
        element.innerHTML = element.innerHTML.replace(/\(\d+\)/, `(${newCount})`);
      }
      showToast('Publicação marcada como útil!');
    }

    function commentPost(element) {
      const feedItem = element.closest('.feed-item');
      const commentInput = document.createElement('div');
      commentInput.className = 'mt-2';
      commentInput.innerHTML = `
        <div class="d-flex gap-2">
          <input type="text" class="form-control form-control-sm" placeholder="Escrever comentário...">
          <button class="btn-primary-vita" style="font-size:0.7rem; padding:4px 12px;" onclick="addComment(this)">Enviar</button>
        </div>
      `;
      feedItem.appendChild(commentInput);
    }

    function addComment(btn) {
      const input = btn.previousElementSibling;
      const comment = input.value.trim();
      if (!comment) return;
      const feedItem = btn.closest('.feed-item');
      const commentDiv = document.createElement('div');
      commentDiv.className = 'mt-2';
      commentDiv.style.fontSize = '0.75rem';
      commentDiv.style.color = '#5a5a5a';
      commentDiv.textContent = `💬 Você: ${comment}`;
      feedItem.appendChild(commentDiv);
      input.parentElement.remove();
      showToast('Comentário adicionado!');
    }

    function savePost(element) {
      element.innerHTML = '<i class="bi bi-bookmark-check-fill"></i> Guardado';
      showToast('Publicação guardada!');
    }

    function publicarNaSala() {
      const textarea = document.getElementById('salaNovaPublicacao');
      const texto = textarea.value.trim();
      if (!texto) return;
      const tabContent = document.getElementById('salaTabContent');
      const feedItem = document.createElement('div');
      feedItem.className = 'feed-item';
      feedItem.innerHTML = `
        <div class="feed-avatar">EU</div>
        <div class="feed-content">
          <div class="feed-author">Você</div>
          <div class="feed-text">${texto}</div>
          <div class="feed-actions">
            <span onclick="likePost(this)"><i class="bi bi-hand-thumbs-up"></i> Útil (0)</span>
            <span onclick="commentPost(this)"><i class="bi bi-chat"></i> Comentar (0)</span>
            <span onclick="savePost(this)"><i class="bi bi-bookmark"></i> Guardar</span>
          </div>
        </div>
      `;
      tabContent.appendChild(feedItem);
      textarea.value = '';
      showToast('Publicação criada com sucesso!');
    }

    function enviarPergunta() {
      const txt = document.getElementById('perguntaTexto').value.trim();
      if (!txt) { showToast('Escreva a sua necessidade ou dúvida.', 'error'); return; }
      const categoria = document.getElementById('perguntaCategoria').value;
      showLoading();
      setTimeout(() => {
        hideLoading();
        showToast(`✅ Pedido enviado!\n\nCategoria: ${categoria}`);
        document.getElementById('perguntaTexto').value = '';
      }, 1000);
    }

    function openCreateModal(tipo) {
      const modalTitle = document.getElementById('modalCriarConteudoTitulo');
      const titulos = {
        'artigo': 'Criar Artigo',
        'material': 'Criar Material de Apoio',
        'video': 'Criar Vídeo',
        'audio': 'Criar Áudio / Podcast',
        'curso': 'Criar Formação',
        'live': 'Criar Evento Ao Vivo',
        'actividade': 'Criar Acção / Pedido'
      };
      modalTitle.textContent = titulos[tipo] || 'Criar Conteúdo';
      closeModal('modalCriar');
      openModal('modalCriarConteudo');
    }

    function publicarConteudo() {
      const titulo = document.getElementById('conteudoTitulo').value.trim();
      const texto = document.getElementById('conteudoTexto').value.trim();
      if (!titulo) { showToast('Indique o título.', 'error'); return; }
      const feed = document.getElementById('feedComunidade');
      const feedItem = document.createElement('div');
      feedItem.className = 'feed-item';
      feedItem.innerHTML = `
        <div class="feed-avatar">EU</div>
        <div class="feed-content">
          <div>
            <span class="feed-author">Você</span>
            <span class="feed-time">· Agora</span>
          </div>
          <div class="feed-text"><strong>${titulo}</strong><br>${texto}</div>
          <div class="feed-actions">
            <span onclick="likePost(this)"><i class="bi bi-hand-thumbs-up"></i> Útil (0)</span>
            <span onclick="commentPost(this)"><i class="bi bi-chat"></i> Comentar (0)</span>
            <span onclick="savePost(this)"><i class="bi bi-bookmark"></i> Guardar</span>
          </div>
        </div>
      `;
      feed.insertBefore(feedItem, feed.firstChild);
      closeModal('modalCriarConteudo');
      document.getElementById('conteudoTitulo').value = '';
      document.getElementById('conteudoTexto').value = '';
      showToast('✅ Conteúdo publicado com sucesso!');
    }

    function askVita() {
      const pergunta = prompt('Pergunte à KIMBA EDU:\n\nEx: "Como posso ajudar uma família em situação de fome?"');
      if (!pergunta) return;
      showLoading();
      setTimeout(() => {
        hideLoading();
        showToast('🤖 KIMBA EDU: Posso ajudar a conectar esta necessidade a soluções e voluntários disponíveis!');
      }, 1500);
    }

    function showNotifications() {
      document.getElementById('notifCount').style.display = 'none';
      state.notificacoes = 0;
      showToast('📬 3 novas notificações');
    }

    function showUserProfile() {
      showToast('👤 Perfil de utilizador em desenvolvimento');
    }

    function showToast(message, type = 'success') {
      const toast = document.getElementById('toastNotification');
      const toastText = document.getElementById('toastText');
      toastText.textContent = message;
      const icon = toast.querySelector('.toast-icon');
      if (type === 'error') {
        icon.style.background = '#CE1126';
        icon.innerHTML = '<i class="bi bi-x-lg"></i>';
      } else {
        icon.style.background = '#CE1126';
        icon.innerHTML = '<i class="bi bi-check-lg"></i>';
      }
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    }

    function showLoading() { document.getElementById('loadingOverlay').classList.add('show'); }
    function hideLoading() { document.getElementById('loadingOverlay').classList.remove('show'); }

    function downloadFile(filename) {
      showToast(`📥 A descarregar: ${filename}`);
    }

    function sendPhoneMessage() {
      const input = document.getElementById('phoneMessageInput');
      const msg = input.value.trim();
      if (!msg) return;
      const phoneChat = document.getElementById('phoneChat');
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      bubble.style.background = '#FFF8E1';
      bubble.innerHTML = `<div class="chat-user">Você</div>${msg}`;
      phoneChat.appendChild(bubble);
      input.value = '';
      phoneChat.scrollTop = phoneChat.scrollHeight;
      setTimeout(() => {
        const respBubble = document.createElement('div');
        respBubble.className = 'chat-bubble';
        respBubble.innerHTML = `<div class="chat-user">KIMBA EDU</div>Obrigado pela sua mensagem!`;
        phoneChat.appendChild(respBubble);
        phoneChat.scrollTop = phoneChat.scrollHeight;
      }, 800);
    }

    function switchSalaTab(tab, element) {
      document.querySelectorAll('#modalSala .nav-link').forEach(link => link.classList.remove('active'));
      element.classList.add('active');
      const tabContent = document.getElementById('salaTabContent');
      if (tab === 'conteudos') {
        tabContent.innerHTML = `
          <div class="feed-item">
            <div class="feed-avatar">JS</div>
            <div class="feed-content">
              <div class="feed-author">Voluntário João Santos</div>
              <div class="feed-text">Novo material de apoio disponível...</div>
              <div class="feed-attach" onclick="downloadFile('Documento.pdf')"><i class="bi bi-file-earmark-pdf"></i> Documento.pdf</div>
            </div>
          </div>
        `;
      } else if (tab === 'discussoes') {
        tabContent.innerHTML = `
          <div class="feed-item">
            <div class="feed-avatar">AP</div>
            <div class="feed-content">
              <div class="feed-author">Cidadão António Pedro</div>
              <div class="feed-text">Discussão sobre articulações de apoio comunitário...</div>
            </div>
          </div>
        `;
      } else if (tab === 'materiais') {
        tabContent.innerHTML = `
          <div class="feed-item">
            <div class="feed-avatar">MC</div>
            <div class="feed-content">
              <div class="feed-author">Voluntária Maria Costa</div>
              <div class="feed-attach" onclick="downloadFile('Guia Prático.pdf')"><i class="bi bi-file-earmark-pdf"></i> Guia Prático.pdf</div>
            </div>
          </div>
        `;
      } else {
        tabContent.innerHTML = `
          <div class="feed-item">
            <div class="feed-avatar">AG</div>
            <div class="feed-content">
              <div class="feed-author">Agenda</div>
              <div class="feed-text">Próximo evento: Encontro de Solidariedade Comunitária</div>
            </div>
          </div>
        `;
      }
    }

    document.addEventListener('DOMContentLoaded', function() {
      console.log('KIMBARA inicializado com sucesso!');
      setTimeout(() => {
        showToast('🌍 Bem-vindo ao KIMBARA — A força da união. A inteligência da proteção.');
      }, 1000);
    });
  