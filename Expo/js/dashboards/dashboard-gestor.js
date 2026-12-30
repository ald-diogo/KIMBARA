// =====================================================================
        // 1. TRADUÇÕES
        // =====================================================================
        const translations = {
            pt: {
                app_name: "KIMBARA", app_slogan: "Gestão institucional orientada por dados",
                profile_complete: "Perfil Completo",
                nav_dashboard: "Painel Institucional", nav_occurrences: "Ocorrências Recebidas", nav_received: "Ocorrências Recebidas", nav_validation: "Em Validação", nav_assignment: "Atribuição", nav_teams: "Equipas", nav_services: "Serviços Institucionais", nav_history: "Histórico", footer_privacy: "Privacidade e Proteção de Dados", footer_terms: "Termos de Utilização", footer_contact: "Fale Connosco",
                nav_departments: "Departamentos e Equipas", nav_interventions: "Intervenções",
                nav_map: "Mapa Operacional", nav_reports: "Relatórios",
                nav_decision: "KIMBARA Decision Intelligence", nav_campaigns: "Campanhas e Projetos",
                nav_config: "Configurações",
                hero_subtitle: "Bem-vindo ao Painel de Gestão Institucional do KIMBARA. Acompanhe as ocorrências, coordene as equipas e identifique as prioridades de intervenção.",
                stat_total: "Ocorrências", stat_received: "Comunicações recebidas", stat_pending: "Pendentes de análise", stat_treatment: "Em tratamento", stat_forwarded: "Encaminhadas às equipas", stat_critical: "Críticas", stat_intervention: "Em intervenção", stat_awaiting: "Aguardam informação",
                stat_resolved: "Resolvidas", stat_avg_time: "Tempo médio",
                decision_panel: "Painel de Decisão Inteligente",
                decision_desc: "O sistema identifica situações que exigem atenção, explica os motivos e recomenda ações concretas para o gestor avaliar.",
                edit_profile: "Editar Perfil", change_password: "Alterar Senha", logout: "Terminar Sessão"
            },
            en: {
                app_name: "KIMBARA", app_slogan: "Data-driven institutional management",
                profile_complete: "Full Profile",
                nav_dashboard: "Institutional Panel", nav_occurrences: "Received Occurrences", nav_received: "Received Occurrences", nav_validation: "Under Validation", nav_assignment: "Assignment", nav_teams: "Teams", nav_services: "Institutional Services", nav_history: "History", footer_privacy: "Privacy and Data Protection", footer_terms: "Terms of Use", footer_contact: "Contact Us",
                nav_departments: "Departments and Teams", nav_interventions: "Interventions",
                nav_map: "Operational Map", nav_reports: "Reports",
                nav_decision: "KIMBARA Decision Intelligence", nav_campaigns: "Campaigns and Projects",
                nav_config: "Settings",
                hero_subtitle: "Welcome to the KIMBARA Institutional Management Panel. Track occurrences, coordinate teams and identify intervention priorities.",
                stat_total: "Occurrences", stat_critical: "Critical", stat_intervention: "In intervention",
                stat_resolved: "Resolved", stat_avg_time: "Average time",
                decision_panel: "Intelligent Decision Panel",
                decision_desc: "The system identifies situations that require attention, explains the reasons and recommends concrete actions for the manager to evaluate.",
                edit_profile: "Edit Profile", change_password: "Change Password", logout: "Log Out"
            },
            fr: {
                app_name: "KIMBARA", app_slogan: "Gestion institutionnelle axée sur les données",
                profile_complete: "Profil Complet",
                nav_dashboard: "Tableau de Bord Institutionnel", nav_occurrences: "Occurrences Reçues", nav_received: "Occurrences Reçues", nav_validation: "En Validation", nav_assignment: "Attribution", nav_teams: "Équipes", nav_services: "Services Institutionnels", nav_history: "Historique", footer_privacy: "Confidentialité et Protection des Données", footer_terms: "Conditions d'Utilisation", footer_contact: "Contactez-nous",
                nav_departments: "Départements et Équipes", nav_interventions: "Interventions",
                nav_map: "Carte Opérationnelle", nav_reports: "Rapports",
                nav_decision: "KIMBARA Decision Intelligence", nav_campaigns: "Campagnes et Projets",
                nav_config: "Paramètres",
                hero_subtitle: "Bienvenue sur le panneau de gestion institutionnelle KIMBARA. Suivez les occurrences, coordonnez les équipes et identifiez les priorités d'intervention.",
                stat_total: "Occurrences", stat_critical: "Critiques", stat_intervention: "En intervention",
                stat_resolved: "Résolues", stat_avg_time: "Temps moyen",
                decision_panel: "Panneau de Décision Intelligent",
                decision_desc: "Le système identifie les situations qui nécessitent une attention, explique les raisons et recommande des actions concrètes pour le gestionnaire.",
                edit_profile: "Modifier le Profil", change_password: "Changer le Mot de Passe", logout: "Se Déconnecter"
            },
            es: {
                app_name: "KIMBARA", app_slogan: "Gestión institucional orientada por datos",
                profile_complete: "Perfil Completo",
                nav_dashboard: "Panel Institucional", nav_occurrences: "Ocurrencias Recibidas", nav_received: "Ocurrencias Recibidas", nav_validation: "En Validación", nav_assignment: "Asignación", nav_teams: "Equipos", nav_services: "Servicios Institucionales", nav_history: "Historial", footer_privacy: "Privacidad y Protección de Datos", footer_terms: "Términos de Uso", footer_contact: "Contáctenos",
                nav_departments: "Departamentos y Equipos", nav_interventions: "Intervenciones",
                nav_map: "Mapa Operacional", nav_reports: "Informes",
                nav_decision: "KIMBARA Decision Intelligence", nav_campaigns: "Campañas y Proyectos",
                nav_config: "Configuración",
                hero_subtitle: "Bienvenido al Panel de Gestión Institucional de KIMBARA. Siga las ocurrencias, coordine los equipos e identifique las prioridades de intervención.",
                stat_total: "Ocurrencias", stat_critical: "Críticas", stat_intervention: "En intervención",
                stat_resolved: "Resueltas", stat_avg_time: "Tiempo medio",
                decision_panel: "Panel de Decisión Inteligente",
                decision_desc: "El sistema identifica situaciones que requieren atención, explica los motivos y recomienda acciones concretas para que el gestor evalúe.",
                edit_profile: "Editar Perfil", change_password: "Cambiar Contraseña", logout: "Cerrar Sesión"
            }
        };

        let currentLang = localStorage.getItem('lang') || 'pt';

        function applyLanguage(lang) {
            currentLang = lang;
            localStorage.setItem('lang', lang);
            const dict = translations[lang] || translations.pt;
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key] !== undefined) {
                    const icons = el.querySelectorAll('i');
                    if (icons.length > 0 && el.children.length > 0) {
                        let textSet = false;
                        el.childNodes.forEach(node => {
                            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '') {
                                if (!textSet) { node.textContent = ' ' + dict[key] + ' '; textSet = true; }
                                else { node.textContent = ''; }
                            }
                        });
                    } else {
                        el.textContent = dict[key];
                    }
                }
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (dict[key]) el.setAttribute('placeholder', dict[key]);
            });
            const labels = { pt: 'PT', en: 'EN', fr: 'FR', es: 'ES' };
            document.getElementById('currentLangLabel').textContent = labels[lang] || 'PT';
            document.querySelectorAll('.lang-item').forEach(it => {
                it.classList.toggle('active', it.dataset.lang === lang);
            });
            document.documentElement.setAttribute('lang', lang);
        }

        // Language dropdown
        const langBtn = document.getElementById('langBtn');
        const langMenu = document.getElementById('langMenu');
        langBtn.addEventListener('click', (e) => { e.stopPropagation(); langMenu.classList.toggle('show'); });
        document.addEventListener('click', (e) => { if (!e.target.closest('.lang-dropdown')) langMenu.classList.remove('show'); });
        document.querySelectorAll('.lang-item').forEach(item => {
            item.addEventListener('click', () => { applyLanguage(item.dataset.lang); langMenu.classList.remove('show'); });
        });
        applyLanguage(currentLang);

        // =====================================================================
        // 2. TEMA
        // =====================================================================
        const themeToggleBtn = document.getElementById('themeToggle');
        const htmlElement = document.documentElement;
        const darkModeSwitch = document.getElementById('darkModeSwitch');
        const currentTheme = localStorage.getItem('theme') || 'light';
        htmlElement.setAttribute('data-theme', currentTheme);
        if (darkModeSwitch) darkModeSwitch.checked = currentTheme === 'dark';

        function setTheme(theme) {
            htmlElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            if (darkModeSwitch) darkModeSwitch.checked = theme === 'dark';
        }
        themeToggleBtn.addEventListener('click', () => { setTheme(htmlElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light'); });
        if (darkModeSwitch) darkModeSwitch.addEventListener('change', () => setTheme(darkModeSwitch.checked ? 'dark' : 'light'));

        // =====================================================================
        // 3. TABS + SIDEBAR
        // =====================================================================
        const sidebarEl = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebarOverlay');
        const hamburgerBtn = document.getElementById('hamburgerBtn');

        function openMobileSidebar() {
            sidebarEl.classList.add('mobile-open');
            sidebarOverlay.classList.add('visible');
            document.body.style.overflow = 'hidden';
        }
        function closeMobileSidebar() {
            sidebarEl.classList.remove('mobile-open');
            sidebarOverlay.classList.remove('visible');
            document.body.style.overflow = '';
        }
        hamburgerBtn.addEventListener('click', openMobileSidebar);
        sidebarOverlay.addEventListener('click', closeMobileSidebar);

        function activateTab(tabName) {
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            const target = document.getElementById('tab-' + tabName);
            if (target) target.classList.add('active');
            document.querySelectorAll('.sidebar .nav-link').forEach(link => {
                link.classList.toggle('active', link.dataset.tab === tabName);
            });
            if (tabName === 'mapa' && window._leafletMap) {
                setTimeout(() => window._leafletMap.invalidateSize(), 200);
            }
            if (tabName === 'dashboard' && window._leafletMap) {
                setTimeout(() => window._leafletMap.invalidateSize(), 200);
            }
            if (window.innerWidth <= 991) closeMobileSidebar();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        document.querySelectorAll('.sidebar .nav-link').forEach(link => {
            link.addEventListener('click', (e) => { e.preventDefault(); activateTab(link.dataset.tab); });
        });

        // =====================================================================
        // 4. SIDEBAR COLLAPSE
        // =====================================================================
        const mainContent = document.getElementById('mainContent');
        const collapseBtn = document.getElementById('collapseSidebarBtn');
        let sidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';

        function setSidebarCollapsed(collapsed) {
            sidebarCollapsed = collapsed;
            if (window.innerWidth <= 991) return;
            if (collapsed) { sidebarEl.classList.add('collapsed'); mainContent.classList.add('expanded'); }
            else { sidebarEl.classList.remove('collapsed'); mainContent.classList.remove('expanded'); }
            localStorage.setItem('sidebarCollapsed', collapsed);
        }
        if (sidebarCollapsed && window.innerWidth > 991) setSidebarCollapsed(true);
        collapseBtn.addEventListener('click', () => { setSidebarCollapsed(!sidebarCollapsed); });
        window.addEventListener('resize', () => { if (window.innerWidth > 991) { closeMobileSidebar(); document.body.style.overflow = ''; } });

        // =====================================================================
        // 5. SUBMENU DO PERFIL
        // =====================================================================
        const profileDropdownTrigger = document.getElementById('profileDropdownTrigger');
        const profileSubmenu = document.getElementById('profileSubmenu');
        profileDropdownTrigger.addEventListener('click', (e) => { e.stopPropagation(); profileSubmenu.classList.toggle('show'); });
        document.addEventListener('click', (e) => { if (!e.target.closest('#userProfileArea')) profileSubmenu.classList.remove('show'); });

        document.getElementById('submenuEditProfile').addEventListener('click', () => { profileSubmenu.classList.remove('show'); openEditProfileModal(); });
        document.getElementById('submenuChangePassword').addEventListener('click', () => { profileSubmenu.classList.remove('show'); new bootstrap.Modal(document.getElementById('changePasswordModal')).show(); });
        document.getElementById('submenuLogout').addEventListener('click', () => {
            profileSubmenu.classList.remove('show');
            if (confirm('Tem certeza que deseja terminar sessão?')) { alert('Sessão terminada. Redirecionando para o login...'); }
        });

        // =====================================================================
        // 6. SAUDAÇÃO DINÂMICA + DATA/HORA
        // =====================================================================
        function updateGreetingAndDateTime() {
            const now = new Date();
            const hour = now.getHours();
            let greetingText = '';
            if (hour >= 0 && hour < 6) greetingText = 'Boa madrugada';
            else if (hour >= 6 && hour < 12) greetingText = 'Bom dia';
            else if (hour >= 12 && hour < 18) greetingText = 'Boa tarde';
            else greetingText = 'Boa noite';

            const displayName = localStorage.getItem('displayName') || 'Gestor';
            document.getElementById('dynamicGreeting').textContent = `${greetingText}, ${displayName}. Bem-vindo ao KIMBARA.`;

            const dateStr = now.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' });
            const timeStr = now.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
            document.getElementById('currentDate').textContent = dateStr;
            document.getElementById('currentTime').textContent = timeStr;
        }
        updateGreetingAndDateTime();
        setInterval(updateGreetingAndDateTime, 60000);

        // =====================================================================
        // 7. EDIÇÃO DE PERFIL + REDES SOCIAIS
        // =====================================================================
        let editProfileModalInstance = null;
        let tempProfilePhotoDataUrl = null;

        function openEditProfileModal() {
            document.getElementById('editDisplayName').value = localStorage.getItem('displayName') || 'Carlos M. Ferreira';
            document.getElementById('editFullName').value = localStorage.getItem('fullName') || 'Carlos Manuel Ferreira';
            document.getElementById('editRole').value = localStorage.getItem('role') || 'Gestor Institucional';
            document.getElementById('editInstitution').value = localStorage.getItem('institution') || 'Administração Municipal de Malanje';
            document.getElementById('editEmail').value = localStorage.getItem('email') || 'carlos.ferreira@malanje.gov.ao';
            document.getElementById('editPhone').value = localStorage.getItem('phone') || '+244 923 456 789';
            document.getElementById('editLanguage').value = localStorage.getItem('lang') || 'pt';

            document.getElementById('editSocialWa').value = localStorage.getItem('socialWa') || 'https://wa.me/244923456789';
            document.getElementById('editSocialTg').value = localStorage.getItem('socialTg') || 'https://t.me/carlosferreira';
            document.getElementById('editSocialIg').value = localStorage.getItem('socialIg') || 'https://instagram.com/carlosferreira';
            document.getElementById('editSocialFb').value = localStorage.getItem('socialFb') || 'https://facebook.com/carlosferreira';
            document.getElementById('editSocialYt').value = localStorage.getItem('socialYt') || 'https://youtube.com/@carlosferreira';

            const currentPhoto = localStorage.getItem('profilePhoto') || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop';
            document.getElementById('editProfilePhotoPreview').src = currentPhoto;

            // Preencher províncias
            const editProvinceSelect = document.getElementById('editProvince');
            editProvinceSelect.innerHTML = '';
            Object.keys(angolaData).sort().forEach(prov => {
                const opt = document.createElement('option');
                opt.value = prov; opt.textContent = prov;
                editProvinceSelect.appendChild(opt);
            });
            editProvinceSelect.value = localStorage.getItem('province') || 'Malanje';

            // Preencher municípios
            const editMunicipalitySelect = document.getElementById('editMunicipality');
            editMunicipalitySelect.innerHTML = '';
            const prov = editProvinceSelect.value;
            if (angolaData[prov]) {
                angolaData[prov].sort().forEach(mun => {
                    const opt = document.createElement('option');
                    opt.value = mun; opt.textContent = mun;
                    editMunicipalitySelect.appendChild(opt);
                });
            }
            editMunicipalitySelect.value = localStorage.getItem('municipality') || 'Malanje';

            if (!editProfileModalInstance) editProfileModalInstance = new bootstrap.Modal(document.getElementById('editProfileModal'));
            editProfileModalInstance.show();
        }

        document.getElementById('editProfilePhotoInput').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                document.getElementById('editProfilePhotoPreview').src = ev.target.result;
                tempProfilePhotoDataUrl = ev.target.result;
            };
            reader.readAsDataURL(file);
        });

        function removeProfilePhoto() {
            document.getElementById('editProfilePhotoPreview').src = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop';
            tempProfilePhotoDataUrl = null;
        }

        function saveProfileChanges() {
            const displayName = document.getElementById('editDisplayName').value.trim();
            if (!displayName) { alert('O nome de apresentação não pode estar vazio.'); return; }

            localStorage.setItem('displayName', displayName);
            localStorage.setItem('fullName', document.getElementById('editFullName').value.trim());
            localStorage.setItem('role', document.getElementById('editRole').value.trim());
            localStorage.setItem('institution', document.getElementById('editInstitution').value.trim());
            localStorage.setItem('email', document.getElementById('editEmail').value.trim());
            localStorage.setItem('phone', document.getElementById('editPhone').value.trim());
            localStorage.setItem('province', document.getElementById('editProvince').value);
            localStorage.setItem('municipality', document.getElementById('editMunicipality').value);
            localStorage.setItem('lang', document.getElementById('editLanguage').value);

            localStorage.setItem('socialWa', document.getElementById('editSocialWa').value.trim());
            localStorage.setItem('socialTg', document.getElementById('editSocialTg').value.trim());
            localStorage.setItem('socialIg', document.getElementById('editSocialIg').value.trim());
            localStorage.setItem('socialFb', document.getElementById('editSocialFb').value.trim());
            localStorage.setItem('socialYt', document.getElementById('editSocialYt').value.trim());

            if (tempProfilePhotoDataUrl) localStorage.setItem('profilePhoto', tempProfilePhotoDataUrl);
            else localStorage.removeItem('profilePhoto');

            const newPhoto = tempProfilePhotoDataUrl || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop';
            document.getElementById('sidebarAvatar').src = newPhoto;
            document.getElementById('topAvatar').src = newPhoto;
            document.getElementById('avatarModalImg').src = newPhoto;
            document.getElementById('sidebarDisplayName').textContent = displayName;
            document.getElementById('avatarModalName').textContent = displayName;
            document.getElementById('avatarModalPhone').textContent = localStorage.getItem('phone');

            updateSocialLinks();
            updateGreetingAndDateTime();
            applyLanguage(document.getElementById('editLanguage').value);

            if (editProfileModalInstance) editProfileModalInstance.hide();
            tempProfilePhotoDataUrl = null;
            alert('Perfil atualizado com sucesso!');
        }

        function normalizeSocialUrl(url, network) {
            if (!url) return '';
            let u = url.trim();
            if (!u) return '';
            if (/^https?:\/\//i.test(u)) return u;
            switch (network) {
                case 'wa': return 'https://wa.me/' + u.replace(/\D/g, '');
                case 'tg': return 'https://t.me/' + u.replace(/^@/, '');
                case 'ig': return 'https://instagram.com/' + u.replace(/^@/, '');
                case 'fb': return 'https://facebook.com/' + u.replace(/^@/, '');
                case 'yt': return u.startsWith('@') ? 'https://youtube.com/' + u : 'https://youtube.com/@' + u.replace(/^@/, '');
                default: return u;
            }
        }

        function updateSocialLinks() {
            const map = {
                socialWa: normalizeSocialUrl(localStorage.getItem('socialWa') || 'https://wa.me/244923456789', 'wa'),
                socialTg: normalizeSocialUrl(localStorage.getItem('socialTg') || 'https://t.me/carlosferreira', 'tg'),
                socialIg: normalizeSocialUrl(localStorage.getItem('socialIg') || 'https://instagram.com/carlosferreira', 'ig'),
                socialFb: normalizeSocialUrl(localStorage.getItem('socialFb') || 'https://facebook.com/carlosferreira', 'fb'),
                socialYt: normalizeSocialUrl(localStorage.getItem('socialYt') || 'https://youtube.com/@carlosferreira', 'yt')
            };
            Object.entries(map).forEach(([id, url]) => {
                const el = document.getElementById(id);
                if (!el) return;
                if (url) {
                    el.href = url;
                    el.style.opacity = '1';
                    el.style.pointerEvents = 'auto';
                    el.setAttribute('target', '_blank');
                    el.setAttribute('rel', 'noopener');
                } else {
                    el.href = '#';
                    el.style.opacity = '0.3';
                    el.style.pointerEvents = 'none';
                    el.removeAttribute('target');
                }
            });
        }

        (function initProfileFromStorage() {
            const savedPhoto = localStorage.getItem('profilePhoto');
            if (savedPhoto) {
                document.getElementById('sidebarAvatar').src = savedPhoto;
                document.getElementById('topAvatar').src = savedPhoto;
                document.getElementById('avatarModalImg').src = savedPhoto;
            }
            const savedDisplayName = localStorage.getItem('displayName');
            if (savedDisplayName) {
                document.getElementById('sidebarDisplayName').textContent = savedDisplayName;
                document.getElementById('avatarModalName').textContent = savedDisplayName;
            }
            const savedPhone = localStorage.getItem('phone');
            if (savedPhone) document.getElementById('avatarModalPhone').textContent = savedPhone;
            updateSocialLinks();
        })();

        function changePassword() {
            const current = document.getElementById('currentPassword').value;
            const newPass = document.getElementById('newPassword').value;
            const confirm = document.getElementById('confirmNewPassword').value;
            if (!current || !newPass || !confirm) { alert('Preencha todos os campos.'); return; }
            if (newPass !== confirm) { alert('A nova senha e a confirmação não coincidem.'); return; }
            if (newPass.length < 6) { alert('A nova senha deve ter pelo menos 6 caracteres.'); return; }
            alert('Senha alterada com sucesso!');
            const modal = bootstrap.Modal.getInstance(document.getElementById('changePasswordModal'));
            if (modal) modal.hide();
            document.getElementById('currentPassword').value = '';
            document.getElementById('newPassword').value = '';
            document.getElementById('confirmNewPassword').value = '';
        }

        // =====================================================================
        // 8. DADOS DE ANGOLA
        // =====================================================================
        const angolaData = {
            "Bengo": ["Ambriz", "Bula Atumba", "Dande", "Dembos", "Nambuangongo", "Pango Aluquém"],
            "Benguela": ["Balombo", "Baía Farta", "Benguela", "Bocoio", "Caimbambo", "Catumbela", "Chongorói", "Cubal", "Ganda", "Lobito"],
            "Bié": ["Andulo", "Camacupa", "Catabola", "Chinguar", "Chitembo", "Cuemba", "Cunhinga", "Kuito", "Nharea"],
            "Cabinda": ["Belize", "Buco-Zau", "Cabinda", "Cacongo"],
            "Cuando Cubango": ["Calai", "Cuangar", "Cuchi", "Cuito Cuanavale", "Dirico", "Longa", "Mavinga", "Menongue", "Nancova", "Rivungo"],
            "Cuanza Norte": ["Ambaca", "Banga", "Bolongongo", "Cambambe", "Cazengo", "Golungo Alto", "Gonguembo", "Lucala", "Quiculungo", "Samba Caju"],
            "Cuanza Sul": ["Amboim", "Cassongue", "Cela", "Conda", "Cuanza", "Cubal", "Ebo", "Libolo", "Mussende", "Porto Amboim", "Quibala", "Quilenda", "Seles", "Sumbe"],
            "Cunene": ["Cahama", "Cuanhama", "Curoca", "Cuvelai", "Namacunde", "Ombadja"],
            "Huambo": ["Bailundo", "Caála", "Catchiungo", "Chicala-Cholohanga", "Chinjenje", "Ecunha", "Huambo", "Londuimbali", "Longonjo", "Mungo", "Tchicala-Tcholoanga", "Tchindjenje", "Ucuma"],
            "Huíla": ["Caconda", "Cacula", "Caluquembe", "Chibia", "Chicomba", "Chipindo", "Cuvango", "Gambos", "Humpata", "Jamba", "Lubango", "Matala", "Quilengues", "Quipungo"],
            "Luanda": ["Belas", "Cacuaco", "Cazenga", "Ícolo e Bengo", "Luanda", "Quissama", "Talatona", "Viana"],
            "Lunda Norte": ["Cambulo", "Capenda-Camulemba", "Caungula", "Chitato", "Cuango", "Cuílo", "Lóvua", "Lubalo", "Lucapa", "Xá-Muteba"],
            "Lunda Sul": ["Cacolo", "Dala", "Muconda", "Saurimo"],
            "Malanje": ["Cacuso", "Calandula", "Cambundi-Catembo", "Cangandala", "Caombo", "Cuaba Nzogo", "Cunda-Dia-Baze", "Luquembo", "Malanje", "Marimba", "Massango", "Mucari", "Quela", "Quirima"],
            "Moxico": ["Alto Zambeze", "Bundas", "Cameia", "Camanongue", "Léua", "Luau", "Luena", "Luchazes", "Moxico"],
            "Namibe": ["Bibala", "Camucuio", "Namibe", "Tômbwa", "Virei"],
            "Uíge": ["Alto Cauale", "Ambuíla", "Bembe", "Buengas", "Bungo", "Damba", "Milunga", "Mucaba", "Negage", "Puri", "Quimbele", "Quitexe", "Sanza Pombo", "Songo", "Uíge"],
            "Zaire": ["Cuimba", "Mbanza Kongo", "Nóqui", "Nzeto", "Soyo", "Tomboco"]
        };

        // Preencher filtro de municípios na topbar
        const municipioFilter = document.getElementById('municipioFilter');
        Object.keys(angolaData).sort().forEach(prov => {
            angolaData[prov].sort().forEach(mun => {
                const opt = document.createElement('option');
                opt.value = mun;
                opt.textContent = mun;
                municipioFilter.appendChild(opt);
            });
        });

        // =====================================================================
        // 9. REGISTAR DECISÃO
        // =====================================================================
        function registerDecision(decisionText, needsJustification = false) {
            if (needsJustification) {
                const justification = prompt('Justificação para adiar a decisão (obrigatória):');
                if (!justification || justification.trim().length < 10) {
                    alert('Justificação inválida. A decisão não foi registada.');
                    return;
                }
                alert(`Decisão adiada com justificação registada:\n"${justification}"\n\nA ação foi registada no histórico de auditoria.`);
            } else {
                alert(`Decisão registada com sucesso!\n\n"${decisionText}"\n\nA ação foi registada no histórico de auditoria.`);
            }
        }

        function showCriticalCases() {
            activateTab('ocorrencias');
            setTimeout(() => {
                const table = document.querySelector('#tab-ocorrencias .table');
                if (table) table.scrollIntoView({ behavior: 'smooth' });
            }, 200);
        }

        function showAverageTimeDetails() {
            alert('Tempo médio de resolução: 3,4 dias.\n\nMetodologia: média do tempo entre o registo da ocorrência e a data de resolução registada, considerando apenas ocorrências resolvidas no período selecionado (últimos 30 dias).\n\nNota: o tempo médio de primeira resposta é um indicador diferente e deve ser apresentado separadamente.');
        }

        // =====================================================================
        // 10. MAPA (Leaflet)
        // =====================================================================
        let map;
        let userMarker;

        document.addEventListener('DOMContentLoaded', () => {
            map = L.map('map').setView([-11.2027, 17.8739], 6);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors', maxZoom: 19
            }).addTo(map);
            window._leafletMap = map;

            userMarker = L.marker([-11.2027, 17.8739]).addTo(map).bindPopup('Angola — Localização central');

            document.getElementById('btnMyLocation').addEventListener('click', () => {
                if (!navigator.geolocation) { alert('O seu dispositivo não suporta GPS.'); return; }
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        const lat = pos.coords.latitude, lng = pos.coords.longitude;
                        map.setView([lat, lng], 13);
                        if (userMarker) map.removeLayer(userMarker);
                        userMarker = L.marker([lat, lng]).addTo(map).bindPopup('A sua localização').openPopup();
                    },
                    (err) => {
                        let msg = 'Não foi possível obter a localização.';
                        if (err.code === 1) msg = 'Permissão de localização recusada.';
                        else if (err.code === 2) msg = 'Posição indisponível.';
                        else if (err.code === 3) msg = 'Tempo de espera esgotado.';
                        alert(msg);
                    },
                    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
                );
            });

            document.getElementById('btnCenterAngola').addEventListener('click', () => {
                map.setView([-11.2027, 17.8739], 6);
            });

            initHeatmap();
            setTimeout(() => { map.invalidateSize(); }, 400);
        });

        // =====================================================================
        // 11. MAPA DE CALOR COM PINS LEGENDADOS
        // =====================================================================
        let heatmapMap = null;

        function initHeatmap() {
            const heatContainer = document.getElementById('heatmap');
            if (!heatContainer || typeof L === 'undefined') return;

            heatmapMap = L.map('heatmap').setView([-11.2027, 17.8739], 5);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors', maxZoom: 19
            }).addTo(heatmapMap);
            window._heatmapMap = heatmapMap;

            const heatData = [
                [-8.8383, 13.2344, 1.0], [-8.9, 13.3, 0.95], [-8.8, 13.1, 0.9],
                [-8.95, 13.25, 0.88], [-9.0, 13.4, 0.85], [-8.75, 13.35, 0.8],
                [-12.5833, 13.4167, 0.85], [-12.35, 13.55, 0.8], [-12.7, 13.3, 0.75],
                [-12.5, 15.5, 0.7], [-12.6, 15.4, 0.68], [-12.4, 15.6, 0.65],
                [-14.5, 14.5, 0.75], [-14.9, 13.5, 0.7], [-14.7, 14.6, 0.65],
                [-9.5, 16.5, 0.6], [-9.6, 16.4, 0.55], [-9.4, 16.6, 0.5],
                [-5.0, 12.2, 0.55], [-5.1, 12.3, 0.5], [-4.9, 12.1, 0.48],
                [-7.5, 15.5, 0.5], [-7.6, 15.4, 0.45], [-7.4, 15.6, 0.42],
                [-15.5, 12.5, 0.42], [-15.6, 12.6, 0.4], [-15.4, 12.4, 0.38],
                [-15.0, 19.0, 0.35], [-15.2, 19.2, 0.32], [-14.8, 18.8, 0.3],
                [-16.5, 16.0, 0.4], [-16.6, 16.1, 0.38], [-16.4, 15.9, 0.35],
                [-8.5, 19.5, 0.38], [-8.6, 19.6, 0.35], [-8.4, 19.4, 0.32],
                [-10.5, 20.5, 0.35], [-10.6, 20.6, 0.32], [-10.4, 20.4, 0.3],
                [-13.0, 21.0, 0.3], [-13.1, 21.1, 0.28], [-12.9, 20.9, 0.26],
                [-12.5, 17.0, 0.4], [-12.6, 17.1, 0.38], [-12.4, 16.9, 0.35],
                [-9.3, 14.9, 0.42], [-9.4, 15.0, 0.4], [-9.2, 14.8, 0.38],
                [-10.8, 14.5, 0.45], [-10.9, 14.6, 0.42], [-10.7, 14.4, 0.4],
                [-8.5833, 13.6667, 0.48], [-8.7, 13.7, 0.45], [-8.5, 13.6, 0.42],
                [-6.5, 13.0, 0.4], [-6.6, 13.1, 0.38], [-6.4, 12.9, 0.35]
            ];

            L.heatLayer(heatData, {
                radius: 28, blur: 22, maxZoom: 8, max: 1.0,
                gradient: { 0.0: '#22c55e', 0.4: '#eab308', 0.65: '#f97316', 0.9: '#dc2626', 1.0: '#991b1b' }
            }).addTo(heatmapMap);

            const provinciaHeatInfo = [
                { name: 'Luanda', coord: [-8.8383, 13.2344], nivel: 'Muito Alto', cat: 'Iluminação Pública', count: 320, color: '#dc2626' },
                { name: 'Benguela', coord: [-12.5833, 13.4167], nivel: 'Alto', cat: 'Resíduos e Limpeza', count: 214, color: '#f97316' },
                { name: 'Huíla', coord: [-14.5, 14.5], nivel: 'Alto', cat: 'Água e Saneamento', count: 187, color: '#f97316' },
                { name: 'Huambo', coord: [-12.5, 15.5], nivel: 'Médio-Alto', cat: 'Estradas e Vias', count: 142, color: '#eab308' },
                { name: 'Malanje', coord: [-9.5, 16.5], nivel: 'Médio', cat: 'Iluminação Pública', count: 98, color: '#eab308' },
                { name: 'Cabinda', coord: [-5.0, 12.2], nivel: 'Médio', cat: 'Água e Saneamento', count: 76, color: '#eab308' },
                { name: 'Uíge', coord: [-7.5, 15.5], nivel: 'Médio', cat: 'Resíduos e Limpeza', count: 68, color: '#eab308' },
                { name: 'Namibe', coord: [-15.5, 12.5], nivel: 'Baixo-Médio', cat: 'Estradas e Vias', count: 45, color: '#22c55e' },
                { name: 'Cuando Cubango', coord: [-15.0, 19.0], nivel: 'Baixo', cat: 'Assistência Social', count: 22, color: '#22c55e' },
                { name: 'Cunene', coord: [-16.5, 16.0], nivel: 'Baixo-Médio', cat: 'Água e Saneamento', count: 38, color: '#22c55e' },
                { name: 'Lunda Norte', coord: [-8.5, 19.5], nivel: 'Baixo', cat: 'Resíduos e Limpeza', count: 19, color: '#22c55e' },
                { name: 'Lunda Sul', coord: [-10.5, 20.5], nivel: 'Baixo', cat: 'Estradas e Vias', count: 15, color: '#22c55e' },
                { name: 'Moxico', coord: [-13.0, 21.0], nivel: 'Baixo', cat: 'Assistência Social', count: 12, color: '#22c55e' },
                { name: 'Bié', coord: [-12.5, 17.0], nivel: 'Baixo-Médio', cat: 'Iluminação Pública', count: 34, color: '#22c55e' },
                { name: 'Cuanza Norte', coord: [-9.3, 14.9], nivel: 'Baixo-Médio', cat: 'Água e Saneamento', count: 41, color: '#22c55e' },
                { name: 'Cuanza Sul', coord: [-10.8, 14.5], nivel: 'Médio', cat: 'Resíduos e Limpeza', count: 57, color: '#eab308' },
                { name: 'Bengo', coord: [-8.5833, 13.6667], nivel: 'Baixo-Médio', cat: 'Estradas e Vias', count: 29, color: '#22c55e' },
                { name: 'Zaire', coord: [-6.5, 13.0], nivel: 'Baixo', cat: 'Iluminação Pública', count: 21, color: '#22c55e' }
            ];

            provinciaHeatInfo.forEach(p => {
                const nivelClass = p.nivel.toLowerCase().replace('-', '').replace(' ', '-');
                const pinHtml = `
                    <div class="heatmap-pin-label">
                        <strong>${p.name}</strong><br>
                        <span class="nivel ${nivelClass}">${p.nivel}</span> · ${p.count} ocorrências<br>
                        <span style="opacity:0.85;">Categoria: ${p.cat}</span>
                    </div>
                `;
                const marker = L.circleMarker(p.coord, {
                    radius: 8, color: '#1e293b', weight: 2,
                    fillColor: p.color, fillOpacity: 0.95
                }).addTo(heatmapMap);

                marker.bindTooltip(pinHtml, {
                    direction: 'top', className: 'heatmap-pin-tooltip',
                    offset: [0, -10], opacity: 1
                });

                if (['Luanda', 'Benguela', 'Huíla', 'Huambo', 'Malanje', 'Cabinda'].includes(p.name)) {
                    marker.bindPopup(`
                        <div style="font-family:'Times New Roman',serif; font-size:0.85rem; line-height:1.5;">
                            <strong style="font-size:1rem;">${p.name}</strong><br>
                            <span style="color:${p.color}; font-weight:bold;">Incidência: ${p.nivel}</span><br>
                            Ocorrências: <strong>${p.count}</strong><br>
                            Categoria dominante: <em>${p.cat}</em><br>
                            <small style="color:#64748b;">Dados fictícios para demonstração</small>
                        </div>
                    `);
                }
            });

            setTimeout(() => heatmapMap.invalidateSize(), 300);
        }

        // =====================================================================
        // 12. TERMINAL EDITÁVEL
        // =====================================================================
        const terminalOutput = document.getElementById('terminalOutput');
        const terminalInput = document.getElementById('terminalInput');
        const terminalSendBtn = document.getElementById('terminalSendBtn');

        const terminalCommands = {
            help: () => {
                return `Comandos disponíveis:
  help          — mostrar esta ajuda
  stats         — resumo institucional
  criticas      — ocorrências críticas
  equipas       — carga de trabalho por equipa
  departamentos — estrutura departamental
  tendencia     — análise de tendência
  prazos        — intervenções em risco
  relatorio     — gerar relatório resumido
  limpar        — limpar terminal
Digite um comando e pressione Enter.`;
            },
            stats: () => {
                return `📊 Resumo institucional (últimos 30 dias):
  Total de ocorrências: 820
  Críticas: 27
  Em intervenção: 143
  Resolvidas: 510
  Tempo médio de resolução: 3,4 dias
  Reabertas: 12
  Ocorrências sem equipa: 20 (12 críticas)`;
            },
            criticas: () => {
                return `🔴 Ocorrências críticas (27 no total):
  • Iluminação Pública (Zona X): 8 ocorrências, 3-7 dias sem equipa
  • Água e Saneamento (Cacuso): 5 ocorrências, 4-6 dias sem equipa
  • Estradas e Vias (Zona W): 4 ocorrências, 5 dias sem equipa
  • Outras categorias: 10 ocorrências
  
  ⚠️ Recomendação: rever distribuição e atribuir equipas com competência e disponibilidade.`;
            },
            equipas: () => {
                return `👥 Carga de trabalho por equipa:
  • Manutenção Elétrica: 24 ocorrências em aberto
  • Saneamento Urbano: 8 ocorrências em aberto
  • Águas e Infraestruturas: 15 ocorrências em aberto
  • Apoio Social: 5 ocorrências em aberto
  
  ⚠️ Possível desequilíbrio: Manutenção Elétrica tem 3x mais ocorrências que Saneamento Urbano. Verifique competências e localização antes de redistribuir.`;
            },
            departamentos: () => {
                return `🏛️ Estrutura departamental (exemplo):
  • Infraestruturas: Manutenção Elétrica, Estradas
  • Saneamento e Ambiente: Saneamento Urbano, Resíduos
  • Água e Serviços Públicos: Águas e Infraestruturas
  • Ação Social: Apoio Social
  • Fiscalização (quando aplicável)`;
            },
            tendencia: () => {
                return `📈 Análise de tendência (últimos 30 dias vs 30 anteriores):
  • Iluminação Pública: +34% (Zona X)
  • Resíduos e Limpeza: +12%
  • Água e Saneamento: +8%
  • Estradas e Vias: -5%
  • Assistência Social: +22%
  
  ⚠️ Nota: as variações podem refletir aumento de registos, maior utilização da plataforma ou alterações na recolha de dados.`;
            },
            prazos: () => {
                return `⏳ Intervenções em risco:
  • Reparação de iluminação KB-2026-001125 — prazo 29/10/2026, aguarda material
  • Recolha de resíduos KB-2026-001098 — concluída no prazo
  • Outras 4 intervenções aproximam-se do prazo
  
  ⚠️ O alerta não declara que a equipa falhou. Apresenta o estado registado e permite investigação.`;
            },
            relatorio: () => {
                return `📄 Relatório resumido gerado:
  Período: últimos 30 dias
  Filtros: todos os municípios
  Total de ocorrências: 820
  Resolvidas: 510 (62%)
  Em intervenção: 143 (17%)
  Críticas: 27 (3%)
  Tempo médio: 3,4 dias
  Categoria dominante: Iluminação Pública (204)
  
  Para exportação em PDF/Excel/CSV, aceda ao módulo "Relatórios".`;
            },
            limpar: () => { terminalOutput.innerHTML = ''; return null; }
        };

        function appendTerminalLine(prompt, cmd, response, isError = false) {
            const line = document.createElement('div');
            line.className = 'terminal-line';
            line.innerHTML = `<span class="prompt">${prompt}</span><span class="cmd">${cmd}</span>`;
            if (response !== null) {
                const resp = document.createElement('span');
                resp.className = isError ? 'error' : 'response';
                resp.textContent = response;
                line.appendChild(resp);
            }
            terminalOutput.appendChild(line);
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }

        function executeTerminalCommand(input) {
            const raw = input.trim();
            if (!raw) return;
            const cmd = raw.split(/\s+/)[0].toLowerCase();

            if (terminalCommands[cmd]) {
                const response = terminalCommands[cmd]();
                if (response !== null) appendTerminalLine('kimbara@gestor:~$', raw, response);
            } else {
                appendTerminalLine('kimbara@gestor:~$', raw,
                    `Comando não reconhecido: "${cmd}". Digite "help" para ver os comandos disponíveis.`, true);
            }
        }

        terminalSendBtn.addEventListener('click', () => {
            const val = terminalInput.value;
            terminalInput.value = '';
            executeTerminalCommand(val);
        });
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const val = terminalInput.value;
                terminalInput.value = '';
                executeTerminalCommand(val);
            }
        });

        // =====================================================================
        // 13. CHAT NEXA AI
        // =====================================================================
        let chatModalInstance = null;
        const chatBody = document.getElementById('chatBody');
        const chatInput = document.getElementById('chatInput');
        const micBtn = document.getElementById('micBtn');
        const sendBtn = document.getElementById('sendBtn');
        const voiceOutputToggle = document.getElementById('voiceOutputToggle');
        const chatFabStack = document.getElementById('chatFabStack');
        const chatHistoryPanel = document.getElementById('chatHistoryPanel');
        const chatHistoryList = document.getElementById('chatHistoryList');
        const botAvatar = "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop";
        const userAvatar = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop";

        let chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');

        function saveChatHistory() {
            const messages = [];
            chatBody.querySelectorAll('.msg').forEach(msg => {
                const isBot = msg.classList.contains('bot');
                const bubble = msg.querySelector('.bubble');
                if (bubble) messages.push({ sender: isBot ? 'bot' : 'user', text: bubble.textContent });
            });
            if (messages.length > 2) {
                const exists = chatHistory.some(h => JSON.stringify(h.messages) === JSON.stringify(messages));
                if (!exists) {
                    chatHistory.unshift({ id: Date.now(), date: new Date().toLocaleString('pt-PT'), messages });
                    if (chatHistory.length > 20) chatHistory = chatHistory.slice(0, 20);
                    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
                }
            }
        }

        function renderChatHistory() {
            chatHistoryList.innerHTML = '';
            if (chatHistory.length === 0) {
                chatHistoryList.innerHTML = '<li class="empty-history"><i class="fa-regular fa-comments fa-2x mb-2 d-block"></i>Nenhuma conversa guardada ainda.</li>';
                return;
            }
            chatHistory.forEach(conv => {
                const li = document.createElement('li');
                li.className = 'chat-history-item';
                const firstMsg = conv.messages.find(m => m.sender === 'user');
                const preview = firstMsg ? firstMsg.text.substring(0, 40) + (firstMsg.text.length > 40 ? '...' : '') : 'Conversa';
                li.innerHTML = `
                    <div style="min-width:0;">
                        <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><i class="fa-regular fa-comment me-2"></i>${preview}</div>
                        <div class="date">${conv.date}</div>
                    </div>
                    <button class="delete-btn" data-id="${conv.id}" title="Eliminar conversa"><i class="fa-solid fa-trash-can"></i></button>
                `;
                li.addEventListener('click', (e) => {
                    if (e.target.closest('.delete-btn')) return;
                    chatBody.innerHTML = '';
                    conv.messages.forEach(m => addMessage(m.sender, m.text));
                    chatHistoryPanel.classList.remove('visible');
                });
                li.querySelector('.delete-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    chatHistory = chatHistory.filter(h => h.id !== conv.id);
                    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
                    renderChatHistory();
                });
                chatHistoryList.appendChild(li);
            });
        }

        function openChat() {
            if (!chatModalInstance) chatModalInstance = new bootstrap.Modal(document.getElementById('chatModal'));
            chatModalInstance.show();
            if (!chatBody.dataset.greeted) {
                addMessage('bot', 'Olá. Sou a NEXA, assistente virtual do KIMBARA. Posso resumir a fila de trabalho, localizar ocorrências pendentes, explicar estados, consultar departamentos, preparar resumos de actividade e sugerir atribuições com base na competência e disponibilidade. A decisão final permanece sempre com o responsável autorizado. Em que posso ajudar?');
                chatBody.dataset.greeted = 'true';
            }
        }

        document.getElementById('chatModal').addEventListener('shown.bs.modal', () => { chatFabStack.classList.add('visible'); });
        document.getElementById('chatModal').addEventListener('hidden.bs.modal', () => {
            chatFabStack.classList.remove('visible');
            chatHistoryPanel.classList.remove('visible');
            saveChatHistory();
        });

        document.getElementById('fabHistory').addEventListener('click', () => { renderChatHistory(); chatHistoryPanel.classList.add('visible'); });
        document.getElementById('closeHistoryBtn').addEventListener('click', () => { chatHistoryPanel.classList.remove('visible'); });
        document.getElementById('fabClearHistory').addEventListener('click', () => {
            if (confirm('Tem certeza que deseja limpar todo o histórico de conversas?')) {
                chatHistory = [];
                localStorage.removeItem('chatHistory');
                renderChatHistory();
                chatHistoryPanel.classList.remove('visible');
            }
        });
        document.getElementById('fabVoiceToggleModal').addEventListener('click', () => {
            voiceOutputToggle.checked = !voiceOutputToggle.checked;
            const icon = document.querySelector('#fabVoiceToggleModal i');
            icon.className = voiceOutputToggle.checked ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
            if (!voiceOutputToggle.checked) window.speechSynthesis.cancel();
        });

        function addMessage(sender, text, isAudio = false) {
            const wrapper = document.createElement('div');
            wrapper.className = 'msg ' + sender;
            const avatarSrc = sender === 'bot' ? botAvatar : userAvatar;

            if (isAudio && sender === 'bot') {
                const audioContainer = document.createElement('div');
                audioContainer.className = 'audio-msg';
                const playBtn = document.createElement('button');
                playBtn.className = 'play-btn';
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                const waveform = document.createElement('div');
                waveform.className = 'waveform';
                for (let i = 0; i < 8; i++) {
                    const bar = document.createElement('div');
                    bar.className = 'bar';
                    bar.style.height = (6 + Math.random() * 16) + 'px';
                    waveform.appendChild(bar);
                }
                const duration = document.createElement('span');
                duration.className = 'duration';
                duration.textContent = '0:04';
                audioContainer.appendChild(playBtn);
                audioContainer.appendChild(waveform);
                audioContainer.appendChild(duration);
                const avatarImg = document.createElement('img');
                avatarImg.src = avatarSrc;
                avatarImg.className = 'mini-avatar';
                avatarImg.alt = 'avatar';
                wrapper.appendChild(avatarImg);
                wrapper.appendChild(audioContainer);
                playBtn.addEventListener('click', () => {
                    const playing = waveform.classList.toggle('playing');
                    if (playing) {
                        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                        setTimeout(() => { waveform.classList.remove('playing'); playBtn.innerHTML = '<i class="fa-solid fa-play"></i>'; }, 4000);
                        speak(text);
                    } else {
                        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                        window.speechSynthesis.cancel();
                    }
                });
                chatBody.appendChild(wrapper);
            } else {
                if (sender === 'user') wrapper.innerHTML = `<div class="bubble">${text}</div><img src="${avatarSrc}" class="mini-avatar" alt="avatar">`;
                else wrapper.innerHTML = `<img src="${avatarSrc}" class="mini-avatar" alt="avatar"><div class="bubble">${text}</div>`;
                chatBody.appendChild(wrapper);
            }
            chatBody.scrollTop = chatBody.scrollHeight;
        }

        function speak(text) {
            if (!voiceOutputToggle || !voiceOutputToggle.checked) return;
            if (!('speechSynthesis' in window)) return;
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.lang = currentLang === 'pt' ? 'pt-PT' : (currentLang === 'en' ? 'en-US' : (currentLang === 'fr' ? 'fr-FR' : 'es-ES'));
            const voices = window.speechSynthesis.getVoices();
            const langPrefix = utter.lang.split('-')[0];
            const female = voices.find(v => v.lang.startsWith(langPrefix) && /female|mulher|maria|helena|ines|ana|joana|zira|francisca|luciana|fernanda|samantha|karen|victoria|amelie|paulina/i.test(v.name));
            const any = voices.find(v => v.lang.startsWith(langPrefix));
            if (female) utter.voice = female;
            else if (any) utter.voice = any;
            utter.pitch = 1.1;
            const rateEl = document.getElementById('voiceRate');
            const volEl = document.getElementById('voiceVolume');
            utter.rate = rateEl ? parseFloat(rateEl.value) : 1.0;
            utter.volume = volEl ? parseFloat(volEl.value) : 1.0;
            window.speechSynthesis.speak(utter);
        }
        if ('speechSynthesis' in window) {
            window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.getVoices(); };
            window.speechSynthesis.getVoices();
        }

        function getBotReply(msg) {
            const m = msg.toLowerCase();
            if (/perigo|emergência|socorro|urgente/.test(m))
                return 'ATENÇÃO — Em perigo imediato, contacte diretamente os serviços de emergência: Polícia Nacional, SPCB (+244 115) ou INAC (15015 / 116). O KIMBARA não substitui estes serviços.';
            if (/cr[íi]tic|prioridade|sem equipa/.test(m))
                return 'Existem 27 ocorrências críticas, das quais 12 sem equipa atribuída. A recomendação é rever a distribuição das ocorrências prioritárias e atribuir uma equipa com competência e disponibilidade para cada caso. O sistema respeita a disponibilidade, as competências e a área de atuação das equipas. Não atribui automaticamente um caso apenas porque uma equipa aparece como disponível.';
            if (/equipa|carga|distribui|redistribu/.test(m))
                return 'A Equipa de Manutenção Elétrica tem 24 ocorrências em aberto, enquanto a Equipa de Saneamento Urbano tem 8. O sistema identifica um possível desequilíbrio na distribuição de trabalho. Antes de redistribuir, verifique as competências, a localização, os prazos e a disponibilidade. O gestor decide se a redistribuição é apropriada.';
            if (/relat[óo]rio|exportar|pdf|excel|csv/.test(m))
                return 'O módulo de Relatórios disponibiliza: Relatório de Ocorrências (total, distribuição por categoria e território, estado e prioridade), Relatório de Desempenho (tempo de primeira resposta, tempo de resolução, casos reabertos, carga por equipa), Relatório de Intervenções (iniciadas, concluídas, atrasadas, recursos e resultados) e Relatório de Tendências (categorias em crescimento, zonas com recorrência, recomendações). A exportação em PDF, Excel ou CSV depende das permissões do utilizador.';
            if (/decis[ãa]o|recomenda|inteligência|ia/.test(m))
                return 'O KIMBARA DECISION INTELLIGENCE funciona em 6 passos: 1) Monitorização — acompanha indicadores e estados; 2) Deteção — identifica situações como casos críticos sem atribuição, crescimento atípico ou intervenções em risco; 3) Interpretação — explica os sinais e apresenta os dados utilizados; 4) Recomendação — sugere ações que o gestor pode avaliar; 5) Decisão — o gestor aprova, rejeita, adia ou encaminha; 6) Acompanhamento — a plataforma regista a decisão e verifica os resultados. A IA recomenda; o gestor decide.';
            if (/tend[êe]ncia|padr[ãa]o|recorr[êe]ncia/.test(m))
                return 'A análise de tendência dos últimos 30 dias mostra: Iluminação Pública +34% (Zona X), Resíduos e Limpeza +12%, Água e Saneamento +8%, Estradas e Vias -5%, Assistência Social +22%. As variações podem refletir aumento de registos, maior utilização da plataforma ou alterações na recolha de dados. Antes de concluir, verifique duplicados, comparabilidade dos períodos e completude dos dados.';
            if (/mapa|calor|territ[óo]rio|zona/.test(m))
                return 'O mapa de calor apresenta a distribuição territorial das ocorrências. Cada pin mostra a província, o nível de incidência, o número de ocorrências e a categoria dominante. Pode filtrar por categoria, estado, período e equipa. A localização de equipas só deve ser recolhida quando necessária, autorizada e compatível com as regras institucionais de privacidade.';
            if (/campanha|projecto|projeto/.test(m))
                return 'O módulo de Campanhas e Projetos permite organizar iniciativas de maior dimensão. Cada campanha contém: nome, descrição, instituição responsável, público-alvo, área geográfica, objetivos, datas, materiais de comunicação, estado de aprovação e indicadores. Cada projeto pode reunir várias ocorrências relacionadas, tarefas, equipas, prazos, recursos e indicadores. A publicação respeita as permissões e os processos de aprovação da instituição.';
            if (/departamento|estrutura|equipa/.test(m))
                return 'A instituição pode configurar a sua estrutura departamental de acordo com a realidade administrativa. Exemplos: Infraestruturas, Saneamento e Ambiente, Água e Serviços Públicos, Ação Social, Fiscalização (quando aplicável). O gestor pode criar e editar departamentos conforme as permissões, registar equipas e competências, definir áreas geográficas de atuação, consultar carga de trabalho e acompanhar desempenho.';
            if (/permiss[ãa]o|acesso|auditoria/.test(m))
                return 'As permissões determinam quem pode consultar ocorrências, validar problemas, atribuir equipas, alterar prioridades, gerir departamentos, criar campanhas, aprovar projetos, consultar relatórios, exportar dados, consultar informações pessoais e autorizar ações de maior impacto. As ações importantes ficam registadas num histórico de auditoria. É recomendável separar a elaboração de uma proposta, a sua aprovação e a execução quando o procedimento institucional exigir mais do que um responsável.';
            if (/ol[áa]|bom dia|boa tarde|boa noite|obrigad/.test(m))
                return 'De nada, Gestor. Estou aqui para apoiar a gestão institucional. Se precisar de analisar ocorrências, distribuir equipas, interpretar relatórios ou avaliar recomendações do Decision Intelligence, é só perguntar.';
            return 'Compreendo. Posso ajudar a analisar ocorrências críticas, distribuição de equipas, relatórios, tendências, decisões institucionais ou o funcionamento do mapa operacional. O que gostaria de saber?';
        }

        function sendMessage() {
            const text = chatInput.value.trim();
            if (!text) return;
            addMessage('user', text);
            chatInput.value = '';
            setTimeout(() => {
                const reply = getBotReply(text);
                addMessage('bot', reply, true);
                speak(reply);
            }, 500);
        }
        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendMessage(); } });

        let recognition = null;
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognition = new SpeechRecognition();
            recognition.lang = 'pt-PT';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;
            recognition.onresult = (event) => {
                chatInput.value = event.results[0][0].transcript;
                sendMessage();
                micBtn.classList.remove('listening');
            };
            recognition.onerror = () => { micBtn.classList.remove('listening'); alert('Não foi possível reconhecer a voz. Tente novamente.'); };
            recognition.onend = () => { micBtn.classList.remove('listening'); };
            micBtn.addEventListener('click', () => {
                if (micBtn.classList.contains('listening')) { recognition.stop(); micBtn.classList.remove('listening'); }
                else { recognition.start(); micBtn.classList.add('listening'); }
            });
        } else {
            micBtn.addEventListener('click', () => alert('O seu navegador não suporta reconhecimento de voz. Por favor, escreva a sua mensagem.'));
        }

        // =====================================================================
        // 14. AVATAR MODAL
        // =====================================================================
        document.getElementById('topAvatar').addEventListener('click', () => {
            new bootstrap.Modal(document.getElementById('avatarModal')).show();
        });

        // =====================================================================
        // 15. INICIALIZAÇÃO FINAL
        // =====================================================================
        
// =====================================================================
// RADAR CHARTS (Relatórios)
// =====================================================================
function initRadarCharts() {
    if (typeof Chart === 'undefined') return;
    const ctx1 = document.getElementById('radarChart');
    if (ctx1 && !ctx1._chart) {
        ctx1._chart = new Chart(ctx1, {
            type: 'radar',
            data: {
                labels: ['Iluminação', 'Resíduos', 'Água', 'Estradas', 'Social'],
                datasets: [{
                    label: 'Ocorrências (normalizado)',
                    data: [85, 62, 70, 45, 38],
                    backgroundColor: 'rgba(59,130,246,0.2)',
                    borderColor: '#3b82f6',
                    pointBackgroundColor: '#3b82f6'
                }, {
                    label: 'Resolvidas %',
                    data: [72, 80, 65, 78, 90],
                    backgroundColor: 'rgba(16,185,129,0.2)',
                    borderColor: '#10b981',
                    pointBackgroundColor: '#10b981'
                }]
            },
            options: {
                responsive: true,
                scales: { r: { beginAtZero: true, max: 100, ticks: { display: false } } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
    const ctx2 = document.getElementById('radarTeamsChart');
    if (ctx2 && !ctx2._chart) {
        ctx2._chart = new Chart(ctx2, {
            type: 'radar',
            data: {
                labels: ['Manut. Elétrica', 'Saneamento', 'Águas', 'Apoio Social'],
                datasets: [{
                    label: 'Carga actual',
                    data: [24, 8, 15, 5],
                    backgroundColor: 'rgba(245,158,11,0.25)',
                    borderColor: '#f59e0b',
                    pointBackgroundColor: '#f59e0b'
                }, {
                    label: 'Capacidade nominal',
                    data: [20, 15, 18, 12],
                    backgroundColor: 'rgba(100,116,139,0.2)',
                    borderColor: '#64748b',
                    pointBackgroundColor: '#64748b'
                }]
            },
            options: {
                responsive: true,
                scales: { r: { beginAtZero: true, ticks: { display: false } } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

// Call when reports tab is activated
const originalActivateTab = typeof activateTab === 'function' ? activateTab : null;


function selectUserAvatar(src) {
    localStorage.setItem('profilePhoto', src);
    document.getElementById('sidebarAvatar').src = src;
    document.getElementById('topAvatar').src = src;
    document.getElementById('avatarModalImg').src = src;
    const editPrev = document.getElementById('editProfilePhotoPreview');
    if (editPrev) editPrev.src = src;
    // Update user messages avatars if any
    document.querySelectorAll('.msg.user .mini-avatar').forEach(img => img.src = src);
    alert('Avatar do utilizador actualizado. Reflecte-se nas mensagens e no cabeçalho.');
}
document.addEventListener('DOMContentLoaded', () => {
    const galleryBtn = document.getElementById('nexaAvatarGalleryBtn');
    if (galleryBtn) {
        galleryBtn.addEventListener('click', () => {
            new bootstrap.Modal(document.getElementById('userAvatarGalleryModal')).show();
        });
    }
    const upload = document.getElementById('userAvatarUpload');
    if (upload) {
        upload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                selectUserAvatar(ev.target.result);
            };
            reader.readAsDataURL(file);
        });
    }
});

window.addEventListener('load', () => {
    setTimeout(initRadarCharts, 500);
            if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
            if (window._leafletMap) setTimeout(() => window._leafletMap.invalidateSize(), 300);
            if (window._heatmapMap) setTimeout(() => window._heatmapMap.invalidateSize(), 350);
            updateGreetingAndDateTime();
        });
   