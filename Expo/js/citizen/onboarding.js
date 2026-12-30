(function() {
    'use strict';

    var video = document.getElementById('splashVideo');
    var soundBtn = document.getElementById('soundToggle');
    var rewindBtn = document.getElementById('rewindBtn');
    var skipBtn = document.getElementById('skipBtn');
    var tapOverlay = document.getElementById('tapOverlay');
    var loadingIndicator = document.getElementById('loadingIndicator');

    var hasRedirected = false;
    var hasStarted = false;
    var fallbackTimer = null;
    var redirectTimer = null;
    var videoDuration = 0;

    // ---------- REDIRECIONAMENTO ----------
    function redirectToLogin() {
        if (hasRedirected) return;
        hasRedirected = true;
        if (fallbackTimer) clearTimeout(fallbackTimer);
        if (redirectTimer) clearTimeout(redirectTimer);
        window.location.href = 'home.html';
    }

    // ---------- CONTROLE DE SOM ----------
    function updateSoundButton() {
        if (video.muted) {
            soundBtn.innerHTML = '🔇';
            soundBtn.title = 'Ativar som';
        } else {
            soundBtn.innerHTML = '🔊';
            soundBtn.title = 'Desativar som';
        }
    }

    function toggleSound(e) {
        e.stopPropagation();
        e.preventDefault();
        video.muted = !video.muted;
        updateSoundButton();
    }

    soundBtn.addEventListener('click', toggleSound);
    soundBtn.addEventListener('touchstart', function(e) {
        e.stopPropagation();
        e.preventDefault();
        video.muted = !video.muted;
        updateSoundButton();
    }, { passive: false });

    // ---------- RETROCEDER 5 SEGUNDOS ----------
    function rewindVideo(e) {
        e.stopPropagation();
        e.preventDefault();
        if (hasRedirected || !hasStarted || video.ended) return;
        var newTime = Math.max(0, video.currentTime - 5);
        video.currentTime = newTime;
        // Se o vídeo estava pausado, retoma (opcional, mas mantém a fluidez)
        if (video.paused) {
            video.play().catch(function(err) {
                console.warn('Falha ao retomar após retroceder:', err);
            });
        }
    }

    rewindBtn.addEventListener('click', rewindVideo);
    rewindBtn.addEventListener('touchstart', function(e) {
        e.stopPropagation();
        e.preventDefault();
        rewindVideo(e);
    }, { passive: false });

    // ---------- SALTAR VÍDEO (redireciona imediatamente) ----------
    function skipVideo(e) {
        e.stopPropagation();
        e.preventDefault();
        if (hasRedirected) return;
        // Redireciona imediatamente, independentemente do estado do vídeo
        redirectToLogin();
    }

    skipBtn.addEventListener('click', skipVideo);
    skipBtn.addEventListener('touchstart', function(e) {
        e.stopPropagation();
        e.preventDefault();
        skipVideo(e);
    }, { passive: false });

    // ---------- FALLBACK DE REDIRECIONAMENTO ----------
    function scheduleFallbackRedirect() {
        // Usa a duração conhecida ou tenta obter novamente
        var dur = videoDuration || video.duration;
        if (dur && isFinite(dur) && dur > 0) {
            var safetyTime = (dur * 1000) + 3000;
            if (fallbackTimer) clearTimeout(fallbackTimer);
            fallbackTimer = setTimeout(function() {
                if (!hasRedirected) {
                    console.warn('Fallback: redirecionando após duração do vídeo');
                    redirectToLogin();
                }
            }, safetyTime);
        } else {
            // Se não temos duração, agenda um fallback genérico de 35s
            if (fallbackTimer) clearTimeout(fallbackTimer);
            fallbackTimer = setTimeout(function() {
                if (!hasRedirected) {
                    console.warn('Fallback genérico: redirecionando');
                    redirectToLogin();
                }
            }, 35000);
        }
    }

    // ---------- INICIAR VÍDEO COM SOM ----------
    function startVideo() {
        if (hasStarted || hasRedirected) return;
        hasStarted = true;

        // Esconde overlay e loading
        tapOverlay.classList.add('hidden');
        loadingIndicator.style.display = 'none';

        // Tenta iniciar COM SOM (o gesto do usuário já ocorreu)
        video.muted = false;
        video.volume = 1.0;
        updateSoundButton();

        var playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.then(function() {
                // Sucesso: vídeo a tocar com som
                console.log('Vídeo iniciado com som');
                soundBtn.classList.add('visible');
                rewindBtn.classList.add('visible');
                skipBtn.classList.add('visible');
                scheduleFallbackRedirect();
            }).catch(function(error) {
                console.warn('Autoplay com som bloqueado:', error);
                // Fallback: tenta com muted (autoplay silencioso)
                video.muted = true;
                updateSoundButton();
                video.play().then(function() {
                    console.log('Vídeo iniciado mudo (autoplay bloqueou som)');
                    soundBtn.classList.add('visible');
                    rewindBtn.classList.add('visible');
                    skipBtn.classList.add('visible');
                    scheduleFallbackRedirect();
                }).catch(function(err2) {
                    console.error('Falha total ao reproduzir:', err2);
                    // Mostra overlay novamente para o utilizador tocar
                    tapOverlay.classList.remove('hidden');
                    hasStarted = false;
                });
            });
        } else {
            // Navegadores antigos que não retornam Promise
            soundBtn.classList.add('visible');
            rewindBtn.classList.add('visible');
            skipBtn.classList.add('visible');
            scheduleFallbackRedirect();
        }
    }

    // ---------- OVERLAY DE TOQUE ----------
    var overlayHandled = false;
    function onTapOverlay(e) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        // Evita duplo disparo (touch + click)
        if (overlayHandled) return;
        overlayHandled = true;
        setTimeout(function() { overlayHandled = false; }, 500);
        startVideo();
    }

    tapOverlay.addEventListener('click', onTapOverlay);
    tapOverlay.addEventListener('touchstart', onTapOverlay, { passive: false });

    // ---------- EVENTOS DO VÍDEO ----------
    video.addEventListener('ended', function() {
        redirectToLogin();
    });

    video.addEventListener('error', function(e) {
        console.error('Erro no vídeo:', e);
        setTimeout(redirectToLogin, 500);
    });

    video.addEventListener('loadedmetadata', function() {
        videoDuration = video.duration;
        console.log('Vídeo carregado. Duração:', videoDuration);
        loadingIndicator.style.display = 'none';
        // Se o vídeo já foi iniciado, agenda o fallback com a duração correta
        if (hasStarted) {
            scheduleFallbackRedirect();
        }
    });

    video.addEventListener('canplaythrough', function() {
        console.log('Vídeo pronto para reprodução');
        loadingIndicator.style.display = 'none';
    });

    // ---------- TRATAMENTO DE CONGELAMENTO ----------
    function tryResume() {
        if (hasRedirected || video.ended) return;
        if (video.paused && hasStarted) {
            video.play().catch(function(err) {
                console.warn('Falha ao retomar:', err);
            });
        }
    }

    video.addEventListener('stalled', function() {
        console.warn('Vídeo estagnado. Tentando retomar...');
        setTimeout(tryResume, 1000);
    });

    video.addEventListener('waiting', function() {
        console.warn('Vídeo à espera de dados. Retomando...');
        setTimeout(tryResume, 500);
    });

    // ---------- FALLBACK DE SEGURANÇA ----------
    // Se após 5 segundos o vídeo ainda não começou e o overlay está visível,
    // garante que o loading indicator não bloqueie a visão
    setTimeout(function() {
        if (!hasStarted && !hasRedirected) {
            loadingIndicator.style.display = 'none';
            tapOverlay.classList.remove('hidden');
        }
    }, 5000);

    // Fallback final: se nada funcionar em 60 segundos, redireciona
    redirectTimer = setTimeout(function() {
        if (!hasRedirected) {
            console.warn('Timeout geral: redirecionando para login');
            redirectToLogin();
        }
    }, 60000);

    // ---------- VISIBILIDADE DA PÁGINA ----------
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden && video.paused && !video.ended && hasStarted && !hasRedirected) {
            video.play().catch(function() {});
        }
    });

    // ---------- ESTADO INICIAL ----------
    updateSoundButton();
    // NÃO inicia automaticamente. O overlay está visível e aguarda o toque.
    // Isso é obrigatório em navegadores modernos para autoplay com som.

})();
