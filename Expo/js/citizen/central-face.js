(function() {
            // ========== REDIRECIONAMENTO PARA onboarding.html ==========
            const DESTINATION = 'central-whats.html';
            const REDIRECT_DELAY_MS = 10000;      // 10 segundos
            
            let redirectTimer = null;
            let isRedirecting = false;

            const splashElement = document.getElementById('splashScreen');
            const progressFillEl = document.getElementById('progressFill');
            const clickZone = document.getElementById('logoClickZone');
            
            // Função de redirecionamento segura com fade out
            function performRedirect() {
                if (isRedirecting) return;
                isRedirecting = true;
                
                if (redirectTimer) {
                    clearTimeout(redirectTimer);
                    redirectTimer = null;
                }
                
                if (splashElement) {
                    splashElement.style.opacity = '0';
                    setTimeout(() => {
                        window.location.href = DESTINATION;
                    }, 200);
                } else {
                    window.location.href = DESTINATION;
                }
            }
            
            // Iniciar animação da barra de progresso (0% → 100% no tempo definido)
            function startProgressAnimation() {
                if (!progressFillEl) return;
                void progressFillEl.offsetWidth; // reflow forçado
                progressFillEl.style.transition = `width ${REDIRECT_DELAY_MS}ms linear`;
                progressFillEl.style.width = '100%';
            }
            
            // Clique manual: redirecionamento imediato
            function manualRedirectHandler(event) {
                if (isRedirecting) return;
                
                if (redirectTimer) {
                    clearTimeout(redirectTimer);
                    redirectTimer = null;
                }
                
                // Pequeno feedback visual no logótipo
                const logoSvg = document.querySelector('.logo-svg');
                if (logoSvg) {
                    logoSvg.style.transform = 'scale(0.96)';
                    setTimeout(() => {
                        if (logoSvg) logoSvg.style.transform = '';
                    }, 120);
                }
                
                performRedirect();
            }
            
            // Inicializar o splash
            function initSplash() {
                startProgressAnimation();
                
                // Timer automático
                redirectTimer = setTimeout(() => {
                    performRedirect();
                }, REDIRECT_DELAY_MS);
                
                // Clique na área do logótipo (container inteiro)
                if (clickZone) {
                    clickZone.addEventListener('click', manualRedirectHandler);
                    clickZone.style.cursor = 'pointer';
                }
                
                // Fallback: se a transição da barra terminar antes do timer, garante redirecionamento
                if (progressFillEl) {
                    progressFillEl.addEventListener('transitionend', function onTransitionEnd(e) {
                        if (e.propertyName === 'width' && progressFillEl.style.width === '100%') {
                            if (!isRedirecting && redirectTimer) {
                                clearTimeout(redirectTimer);
                                redirectTimer = null;
                                performRedirect();
                            }
                        }
                    });
                }
                
                // Acessibilidade: tornar o container clicável via teclado
                if (clickZone) {
                    clickZone.setAttribute('aria-label', 'Clique para redirecionar para ia.html agora');
                    clickZone.setAttribute('role', 'button');
                    clickZone.setAttribute('tabindex', '0');
                    clickZone.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            manualRedirectHandler(e);
                        }
                    });
                }
            }
            
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initSplash);
            } else {
                initSplash();
            }
        })();
    