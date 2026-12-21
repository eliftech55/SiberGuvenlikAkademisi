import { getLocalProfile, hasActiveMemberSession, logout, exitTeacherTestMode, getLeaderboard, updateMetaData, updateLeaderboardPreference, addCustomBadge, removeCustomBadge } from './authService.js';
import { audioService } from './audioService.js';
import { speechService, earButtonHTML } from './speechService.js';
import { ACADEMY_GAMES, computeActivitySuccess } from '../config/academyCatalog.js';
import { buildFishSVG, FISH_COLOR_PALETTES, FISH_TYPES, normalizeFishColor, normalizeFishType } from './fishSvgBuilder.js';
import { openTeacherPanel } from './teacherPanelService.js';
import { getLocalTeacher, teacherLogout } from './teacherService.js';
import { settingsService } from './settingsService.js';
import { t, getInstructionsMap, GAME_EN_META } from './i18nService.js';
import { accessibilityService } from './accessibilityService.js';
import { annotateGlossaryHTML, GLOSSARY_CATEGORIES, GLOSSARY_TERMS } from '../config/glossaryData.js';
import { ASSET_MANIFEST_ENTRIES } from '../config/assetManifest.js';
import { renderRememberCardPreviewHTML, downloadRememberCardPNG, printRememberCard, getRememberRules } from './summaryCardService.js';

class UIService {
    constructor() {
        this.currentScene = null;
        this.isInstructionsOpen = false;
        this.isProfileOpen = false;
        this.isTeacherGuideOpen = false;
        
        // 7 Mini-Game Instructions - Audited from Code
        this.instructions = {
            'HubScene': {
                title: 'Akademi Kampüsü',
                body: `
                    <p>Siber Güvenlik Akademisi'ne hoş geldin! Kampüste özgürce dolaşabilir ve eğitimlere katılabilirsin.</p>
                    <ul>
                        <li><b>Hareket:</b> Yön (Ok) tuşlarını kullanarak yüz.</li>
                        <li><b>Eğitimler:</b> Su altındaki parlayan yemlere (Mini Oyunlar) dokunarak görevleri başlat.</li>
                    </ul>
                `
            },
            'MalwareFirewall': {
                title: 'Zararlı Yazılım Temizliği',
                body: `
                    <p>Okyanusu istila eden zararlı dosyaları süpürgenle temizle!</p>
                    <ul>
                        <li><b>Kontrol:</b> Farenin ucuyla balığı yönlendir.</li>
                        <li><b>Süpürme:</b> Sol tık veya "Boşluk" tuşu ile vakumu çalıştır.</li>
                        <li><b>Hedef:</b> Zararlı dosyaları (.exe, .bat, .scr, .zip) vakumla.</li>
                        <li><b>Dikkat:</b> Güvenli dosyaları vakumlarsan veya zararlıların kaçmasına izin verirsen puan kaybedersin.</li>
                    </ul>
                `
            },
            'SocialEng': {
                title: 'Sosyal Mühendislik Analizi',
                body: `
                    <p>Telefona gelen mesajlardaki gizli tuzakları tespit et.</p>
                    <ul>
                        <li><b>Analiz:</b> Mesajın içeriğini ve gönderen kişiyi dikkatlice oku.</li>
                        <li><b>Karar:</b> Mesaj şüpheliyse "ŞÜPHELİ", güvenliyse "GÜVENİLİR" butonuna bas.</li>
                        <li><b>Puanlama:</b> Her doğru analiz 50 XP kazandırır.</li>
                    </ul>
                `
            },
            'TreasurePassword': {
                title: 'Hazine Şifresi',
                body: `
                    <p>Hazine sandıklarını kırılamaz şifrelerle koru!</p>
                    <ul>
                        <li><b>Kilit:</b> Sandıklara tıkla ve şifre belirle.</li>
                        <li><b>Güçlü Şifre:</b> Şifren 8 karakterden uzun olmalı; büyük harf, küçük harf, rakam ve özel karakter içermelidir.</li>
                        <li><b>Kural:</b> Ardışık sayılar/harfler (123, abc) ve daha önce kullandığın şifreleri kullanamazsın!</li>
                    </ul>
                `
            },
            'URLSurf': {
                title: 'URL Sörf Oyunu',
                body: `
                    <p>Zararlı URL'li balıkları avla, güvenli olanları koru!</p>
                    <ul>
                        <li><b>Kırmızı Çerçeveli Konuşma Balonlu URL'ler:</b> Zararlı veya kandırmaya yönelik sahte sitelerdir. "Boşluk" tuşuyla lazer fırlatarak onları temizle.</li>
                        <li><b>Yeşil Çerçeveli Konuşma Balonlu URL'ler:</b> Güvenli sitelerdir (<b>https://</b> ile başlar). Onlara ateş etme, serbestçe yüzmelerine izin ver.</li>
                        <li><b>Hareket:</b> Yön (Ok) veya W,A,S,D tuşlarını kullanarak hareket et.</li>
                        <li><b>Uyarı:</b> Canını korumak için balıklara çarpmamaya dikkat et.</li>
                    </ul>
                `
            },
            'EmailSimulator': {
                title: 'E-posta Simülatörü',
                body: `
                    <p>Gelen kutundaki siber saldırıları durdur!</p>
                    <ul>
                        <li><b>İnceleme:</b> E-postaları açarak gönderen adresini ve içeriği kontrol et.</li>
                        <li><b>Linkler:</b> Linklerin üzerine fareyle gelerek nereye gittiklerini kontrol et.</li>
                        <li><b>Karar:</b> Şüpheli e-postaları "GÜVENLİ DEĞİL", güvenli olanları "GÜVENLİ" olarak işaretle.</li>
                    </ul>
                `
            },
            'PhishingPuzzle': {
                title: 'Oltalama Avcısı',
                body: `
                    <p>Siber okyanustaki güvenli kaynakları topla, oltalama tuzaklarından kaç!</p>
                    <ul>
                        <li><b>Güvenli Balıklar (HTTPS):</b> Üzerinde güvenli bağlantı (HTTPS) olan balıklar temiz kaynaklardır. Onlara dokunarak puan topla.</li>
                        <li><b>Tehlikeli Balıklar (HTTP/Sahte):</b> Sahte veya güvensiz bağlantı içeren balıklardan uzak dur!</li>
                        <li><b>Hareket:</b> Yön (Ok) veya W,A,S,D tuşlarını kullanarak her yöne hareket et.</li>
                    </ul>
                `
            },
            'PrivacyConfigurator': {
                title: 'Gizlilik Yapılandırıcı',
                body: `
                    <p>Profilini ve paylaşımlarını güvenli hale getir.</p>
                    <ul>
                        <li><b>Ayarlar:</b> "GİZLİLİK AYARLARI" sekmesinde en güvenli seçenekleri işaretle.</li>
                        <li><b>Paylaşımlar:</b> "PAYLAŞIMLARIM" sekmesinde tehlikeli olabilecek mesajları paylaşmayı reddet.</li>
                        <li><b>Hedef:</b> Tüm alanları tamamlayarak siber koruyucu rozeti kazan.</li>
                    </ul>
                `
            },
            'CyberBullying': {
                title: 'Mercan Resifi: Siber Zorbalık',
                body: `
                    <p>Mercan Resifi’nde arkadaşlarına destek ol ve Siber Balık’ın güvenli evine giden haritayı tamamla.</p>
                    <ul>
                        <li><b>Oku:</b> Her hikâyedeki zorbalık durumunu dikkatlice incele.</li>
                        <li><b>Seç:</b> Üç seçenekten destek olma, kanıt toplama, engelleme veya bildirme adımlarını içeren güvenli cevabı seç.</li>
                        <li><b>Harita:</b> Her doğru cevap bir mercan haritası parçasını tamamlar; yanlış cevapta açıklamayı okuyup tekrar denersin.</li>
                        <li><b>Mini Oyun:</b> Her doğru cevaptan sonra Mercan Dalga Koşusu’nda 3 destek yıldızını topla, zorba mürekkep bulutlarından kaç!</li>
                        <li><b>Hedef:</b> 10 parçayı ve mini etabı tamamlayarak güvenli eve ulaş.</li>
                    </ul>
                `
            },
            'LicenseTypes': {
                title: 'Hazine Adası: Lisans Türleri',
                body: `
                    <p>Hazine Adası’ndaki sandıkları açmadan önce üzerlerindeki lisans etiketlerini oku.</p>
                    <ul>
                        <li><b>Etiketi incele:</b> ©, CC BY, NC, SA, ND, CC0, MIT ve GPL gibi lisans işaretlerinin koşullarını düşün.</li>
                        <li><b>Karar ver:</b> İzin, atıf, ticari kullanım, değişiklik ve paylaşım şartlarına uygun seçeneği işaretle.</li>
                        <li><b>Harita:</b> Her doğru lisans kararı bir hazine haritası parçasını tamamlar; yanlış seçim neden uygun olmadığını açıklar.</li>
                        <li><b>Mini Oyun:</b> Her doğru cevaptan sonra yukarıdan düşen 3 izinli hazineyi yakala, kilitli tuzaklardan kaç!</li>
                        <li><b>Hedef:</b> 10 parçayı ve mini oyunu tamamlayıp lisans kaptanı olarak güvenli eve ulaş.</li>
                    </ul>
                `
            },
            'AIAwareness': {
                title: 'Yansıma Körfezi: Yapay Zekâ Farkındalığı',
                body: `
                    <p>Yansıma Körfezi’nde gerçek ile yapay zekâ üretimi içerik birbirine benzeyebilir. Her kararı sorgulayarak ver.</p>
                    <ul>
                        <li><b>Şüphe et:</b> Görsel, video, ses, kaynak veya duyuru gerçek görünüyor diye hemen inanma.</li>
                        <li><b>Doğrula:</b> Kaynağı kontrol et, başka güvenilir kanallardan karşılaştır ve gerekirse farklı bir yoldan kişiyi ara.</li>
                        <li><b>Güvenli davran:</b> Kişisel bilgi veya doğrulama kodu paylaşma; yapay zekâ kullandığını şeffafça belirt.</li>
                        <li><b>Mini Oyun:</b> Her doğru karardan sonra 3 gerçek ışık küresini (✦) topla, sahte yansımalardan (🎭) kaç!</li>
                        <li><b>Harita:</b> Her doğru karar ve mini etap bir yansıma körfezi parçasını tamamlar. 10 parçayı bitirince güvenli eve ulaşırsın.</li>
                    </ul>
                `
            }
        };
    }

    init() {
        console.log("UIService: Global UI Initialized");
        this.manifestFilter = 'all';
        this.glossaryCategory = 'all';
        this.setupEventListeners();
        this.applyLocale();
        this.updateHeader();
        this.renderTeamHud();
        window.addEventListener('teacher-auth-changed', () => this.updateHeader());
        window.addEventListener('caq-settings-changed', () => {
            this.applyLocale();
            this.updateHeader();
            this.renderTeamHud();
            if (this.isProfileOpen) {
                const prof = getLocalProfile();
                this.renderReportCard(prof);
                this.renderBadgesPanel(prof);
                this.renderLeaderboard();
            }
            if (document.getElementById('a11y-modal')?.style.display === 'flex') this.populateAccessibilityModal();
            if (document.getElementById('manifest-modal')?.style.display === 'flex') this.renderManifestTable();
            if (document.getElementById('remember-modal')?.style.display === 'flex') this.renderRememberCardModal();
            if (document.getElementById('glossary-modal')?.style.display === 'flex') this.renderGlossaryModal();
            if (document.getElementById('team-modal')?.style.display === 'flex') this.renderTeamModal();
            if (document.getElementById('keyboard-launcher-modal')?.style.display === 'flex') this.renderKeyboardLauncher();
        });
        window.addEventListener('caq-team-updated', () => {
            this.renderTeamHud();
            if (document.getElementById('team-modal')?.style.display === 'flex') this.renderTeamSummaryBox();
        });
        audioService.syncUI();
    }

    applyLocale() {
        const lang = settingsService.getLang();
        document.title = t('appTitle');
        const setTxt = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        setTxt('skip-to-main', t('skipToMain'));
        setTxt('header-guest-badge', t('loginRequiredBanner'));
        setTxt('header-student-label', t('studentLabel'));
        setTxt('header-xp-label', t('xpLabel'));
        setTxt('header-main-title', t('bannerTitle'));
        setTxt('btn-back-to-campus', t('backToCampus'));
        setTxt('btn-menu-toggle', t('menuBtn'));
        setTxt('btn-keyboard-launcher', t('activitiesBtn'));
        setTxt('btn-how-to-play', t('howToPlay'));
        setTxt('btn-glossary', t('glossaryBtn'));
        setTxt('btn-remember-card', t('rememberCardBtn'));
        setTxt('btn-team-mode', settingsService.isTeamMode() ? t('teamBtnActive') : t('teamBtnPassive'));
        setTxt('btn-manifest', t('manifestBtn'));
        setTxt('btn-a11y-settings', t('a11yBtn'));
        setTxt('btn-lang-toggle', t('langMenuBtn'));
        setTxt('btn-teacher-panel', t('teacherPanelBtn'));
        setTxt('btn-teacher-guide', t('teacherGuideBtn'));
        setTxt('btn-logout', t('logoutBtn'));

        const menuBtn = document.getElementById('btn-menu-toggle');
        if (menuBtn) menuBtn.setAttribute('aria-label', t('menuBtnLabel'));

        const langBtn = document.getElementById('btn-lang-toggle');
        if (langBtn) langBtn.title = t('langToggleTitle');

        const profileModalTitle = document.getElementById('profile-modal-title');
        if (profileModalTitle) profileModalTitle.textContent = t('modalTitleProfile');
        setTxt('btn-open-remember-from-report', t('rememberBannerBtn'));

        const tabMap = { report: t('tabReport'), badges: t('tabBadges'), leaderboard: t('tabLeaderboard') };
        document.querySelectorAll('.profile-tab-btn').forEach((btn) => {
            const key = btn.getAttribute('data-tab');
            if (tabMap[key]) btn.textContent = tabMap[key];
        });

        const gameSelect = document.getElementById('cb-game');
        if (gameSelect) {
            const prev = gameSelect.value;
            gameSelect.innerHTML = ACADEMY_GAMES.map((g) => {
                const label = lang === 'en' && GAME_EN_META[g.scene] ? GAME_EN_META[g.scene].name : g.name;
                return `<option value="${g.scene}">${label}</option>`;
            }).join('');
            if (prev) gameSelect.value = prev;
        }

        const closeInstFooter = document.querySelector('#instruction-modal .close-btn-footer');
        if (closeInstFooter) closeInstFooter.textContent = t('understandStart');
    }

    renderTeamHud() {
        const bar = document.getElementById('team-hud-bar');
        if (!bar) return;
        const s = settingsService.get();
        if (!s.teamMode || !hasActiveMemberSession()) {
            bar.style.display = 'none';
            return;
        }
        bar.style.display = 'flex';
        const turnEl = document.getElementById('team-hud-turn');
        const nameEl = document.getElementById('team-hud-name');
        const scoresEl = document.getElementById('team-hud-scores');
        const switchBtn = document.getElementById('btn-team-switch-turn');
        if (nameEl) nameEl.textContent = `👥 ${s.teamName || (settingsService.getLang() === 'en' ? 'Cyber Team' : 'Siber Takım')}`;
        if (turnEl) turnEl.textContent = `${t('teamTurnPrefix')} ${settingsService.getActivePlayerName()}`;
        if (scoresEl) scoresEl.textContent = `${s.player1Name}: ${s.teamScores?.p1 || 0} (${s.teamScores?.p1Correct || 0}✓) | ${s.player2Name}: ${s.teamScores?.p2 || 0} (${s.teamScores?.p2Correct || 0}✓)`;
        if (switchBtn) switchBtn.textContent = t('teamSwitchTurnBtn');
    }

    updateMemberUIState() {
        const isMember = hasActiveMemberSession();
        const isTeacher = Boolean(getLocalTeacher()?.uid);
        const isAuthScene = ['LoginScene', 'CharacterCreationScene'].includes(this.currentScene);
        const canAccessActivities = isMember && !isAuthScene;

        const guestBadge = document.getElementById('header-guest-badge');
        const profileTrigger = document.getElementById('profile-trigger');
        const xpPill = document.getElementById('header-xp-pill');
        const logoutBtn = document.getElementById('btn-logout');
        const kbBtn = document.getElementById('btn-keyboard-launcher');
        const teamBtn = document.getElementById('btn-team-mode');
        const howToBtn = document.getElementById('btn-how-to-play');
        const backBtn = document.getElementById('btn-back-to-campus');

        if (guestBadge) guestBadge.style.display = isMember ? 'none' : '';
        if (profileTrigger) {
            profileTrigger.style.display = isMember ? '' : 'none';
            profileTrigger.classList.toggle('disabled', !isMember);
            profileTrigger.style.cursor = isMember ? 'pointer' : 'default';
        }
        if (xpPill) xpPill.style.display = isMember ? '' : 'none';
        if (logoutBtn) logoutBtn.style.display = (isMember || isTeacher) ? '' : 'none';
        if (kbBtn) kbBtn.style.display = canAccessActivities ? '' : 'none';
        if (teamBtn) teamBtn.style.display = canAccessActivities ? '' : 'none';
        if (howToBtn) howToBtn.style.display = canAccessActivities ? '' : 'none';
        if (backBtn) {
            const menuScenes = ['HubScene', 'LoginScene', 'CharacterCreationScene'];
            backBtn.style.display = (canAccessActivities && !menuScenes.includes(this.currentScene)) ? 'block' : 'none';
        }

        ['btn-teacher-guide', 'btn-teacher-panel'].forEach(id => {
            const button = document.getElementById(id);
            if (button) button.style.display = isTeacher ? '' : 'none';
        });
    }

    setCurrentScene(sceneKey) {
        this.currentScene = sceneKey;
        this.updateMemberUIState();
        this.renderTeamHud();

        const container = document.getElementById('game-container');
        if (container) {
            const lang = settingsService.getLang();
            const enName = GAME_EN_META[sceneKey]?.name;
            const trName = ACADEMY_GAMES.find(g => g.scene === sceneKey)?.name;
            const label = (lang === 'en' ? enName : trName) || t('appTitle');
            container.setAttribute('aria-label', `${label} — ${lang === 'en' ? 'Game Area' : 'Oyun Alanı'}`);
        }
    }

    updateHeader() {
        this.updateMemberUIState();
        const profile = getLocalProfile();
        if (!profile) return;
        
        const codenameEls = [document.getElementById('header-codename'), document.getElementById('prof-codename')];
        const xpEls = [document.getElementById('header-xp'), document.getElementById('prof-xp')];
        
        codenameEls.forEach(el => { if (el) el.innerText = profile.codename; });
        xpEls.forEach(el => { if (el) el.innerText = profile.xp || 0; });

        const fishData = profile?.metaData || { color: 'blue', type: 'standard' };
        this.renderColorPicker(fishData.color || 'blue');
        this.updateTypeButtons(fishData.type || 'standard');
        this.updateProfileCharacterPreview(fishData);
    }

    updateProfileCharacterPreview(fishData) {
        const previewEl = document.getElementById('profile-fish-preview');
        const previewLabel = document.getElementById('profile-fish-label');
        const color = normalizeFishColor(fishData?.color);
        const type = normalizeFishType(fishData?.type);
        const palette = FISH_COLOR_PALETTES[color];

        const colorLabels = settingsService.getLang() === 'en'
            ? { blue: 'Blue', green: 'Green', orange: 'Orange', pink: 'Pink', red: 'Red', brown: 'Brown', grey: 'Grey' }
            : { blue: 'Mavi', green: 'Yeşil', orange: 'Turuncu', pink: 'Pembe', red: 'Kırmızı', brown: 'Kahverengi', grey: 'Gri' };

        const typeLabels = settingsService.getLang() === 'en'
            ? { standard: 'Cyber Fish', puffer: 'Pufferfish', angler: 'Anglerfish', clown: 'Clownfish', skeleton: 'Skeleton' }
            : {
                ...Object.fromEntries(FISH_TYPES.map((tItem) => [tItem.id, tItem.label])),
                skeleton: 'İskelet'
            };

        if (previewEl) {
            previewEl.innerHTML = buildFishSVG({
                type,
                color,
                animated: true,
                width: 132,
                height: 132,
                idPrefix: 'profile_preview'
            });
            previewEl.style.filter = `drop-shadow(0 12px 18px ${palette.glow}66)`;
        }
        if (previewLabel) {
            const typeText = typeLabels[type] || (settingsService.getLang() === 'en' ? 'Cyber Fish' : 'Siber Balık');
            const colorText = (colorLabels && colorLabels[color]) || palette.label;
            previewLabel.innerText = `${colorText} · ${typeText}`;
        }
    }

    renderColorPicker(activeColor) {
        const grid = document.getElementById('color-picker-grid');
        if (!grid) return;
        const colors = ['blue', 'green', 'orange', 'pink', 'red', 'brown', 'grey'];
        grid.innerHTML = colors.map(c => `
            <div class="color-circle ${c === activeColor ? 'active' : ''}" 
                 data-color="${c}" 
                 style="background: ${c};"></div>
        `).join('');

        // Add listeners
        grid.querySelectorAll('.color-circle').forEach(el => {
            el.onclick = () => {
                const color = el.getAttribute('data-color');
                updateMetaData({ color });
                this.updateHeader();
                window.dispatchEvent(new CustomEvent('fish-updated'));
            };
        });
    }

    updateTypeButtons(activeType) {
        document.querySelectorAll('.fish-type-btn').forEach(btn => {
            if (btn.getAttribute('data-type') === activeType) {
                btn.style.background = 'var(--cyber-blue)';
                btn.style.color = 'black';
            } else {
                btn.style.background = 'transparent';
                btn.style.color = 'var(--cyber-blue)';
            }
            btn.onclick = () => {
                const type = btn.getAttribute('data-type');
                updateMetaData({ type });
                this.updateHeader();
                window.dispatchEvent(new CustomEvent('fish-updated'));
            };
        });
    }

    setupEventListeners() {
        // Back to Campus
        const backBtn = document.getElementById('btn-back-to-campus');
        if (backBtn) {
            backBtn.onclick = (e) => {
                e.preventDefault();
                
                // 1. Clear any DOM overlays (critical for DOM games)
                const overlay = document.getElementById('ui-overlay');
                if (overlay) {
                    overlay.innerHTML = '';
                    overlay.style.pointerEvents = 'none';
                }

                // 2. Clear detail modals if any
                const detailOverlay = document.getElementById('email-detail-overlay');
                if (detailOverlay) detailOverlay.remove();

                const passModal = document.getElementById('password-modal');
                if (passModal) passModal.remove();

                // 3. Resume and reset state
                speechService.stop();
                this.isInstructionsOpen = false;
                this.isProfileOpen = false;
                this.toggleGamePause(false);

                // 4. Switch Scene
                if (window.phaserGame) {
                    const active = window.phaserGame.scene.getScenes(true);
                    if (active.length > 0) {
                        active[0].scene.start('HubScene');
                    }
                }
            };
        }

        // Proper Logout Handler
        const btnLogout = document.getElementById('btn-logout');
        if (btnLogout) {
            btnLogout.onclick = () => {
                if (confirm(t('logoutConfirm'))) {
                    if (getLocalTeacher()?.uid) {
                        exitTeacherTestMode();
                        teacherLogout();
                        window.dispatchEvent(new CustomEvent('teacher-auth-changed'));
                        window.location.reload();
                        return;
                    }
                    logout();
                    settingsService.update({ teamMode: false });
                    // Clear UI overlay
                    const overlay = document.getElementById('ui-overlay');
                    if (overlay) overlay.innerHTML = '';
                    window.location.reload();
                }
            };
        }

        const btnHowTo = document.getElementById('btn-how-to-play');
        if (btnHowTo) {
            btnHowTo.onclick = () => this.showInstructions();
        }

        const teacherPanelBtn = document.getElementById('btn-teacher-panel');
        if (teacherPanelBtn) teacherPanelBtn.onclick = () => openTeacherPanel();

        const instModal = document.getElementById('instruction-modal');
        const closeInstructionsModal = () => {
            speechService.stop();
            instModal.style.display = 'none';
            this.isInstructionsOpen = false;
            this.toggleGamePause(false);
            accessibilityService.closeModal(instModal);
        };
        document.querySelectorAll('#instruction-modal .close-modal, #instruction-modal .close-btn-footer').forEach(btn => {
            btn.onclick = closeInstructionsModal;
        });

        const teacherGuideModal = document.getElementById('teacher-guide-modal');
        const teacherGuideBtn = document.getElementById('btn-teacher-guide');
        if (teacherGuideBtn && teacherGuideModal) {
            teacherGuideBtn.onclick = () => this.showTeacherGuide();
        }
        const closeTeacherGuideModal = () => {
            teacherGuideModal.style.display = 'none';
            this.isTeacherGuideOpen = false;
            this.toggleGamePause(false);
            accessibilityService.closeModal(teacherGuideModal);
        };
        document.querySelectorAll('.close-teacher-guide').forEach(btn => {
            btn.onclick = closeTeacherGuideModal;
        });

        // Global Profile Trigger (mouse + Enter/Space keyboard access)
        const profileTrigger = document.getElementById('profile-trigger');
        if (profileTrigger) {
            profileTrigger.onclick = () => this.showProfile();
            profileTrigger.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.showProfile();
                }
            });
        }

        // Profile Modal Close
        const profModal = document.getElementById('profile-modal');
        const closeProfileModal = () => {
            speechService.stop();
            profModal.style.display = 'none';
            this.isProfileOpen = false;
            this.toggleGamePause(false);
            accessibilityService.closeModal(profModal);
        };
        document.querySelectorAll('.close-profile-modal').forEach(btn => {
            btn.onclick = closeProfileModal;
        });

        // Header Dropdown Menu (#academy-menu-wrap)
        const menuToggleBtn = document.getElementById('btn-menu-toggle');
        const dropdownMenu = document.getElementById('academy-dropdown-menu');
        const closeMenu = (restoreFocus = false) => {
            if (!dropdownMenu || dropdownMenu.hidden) return;
            dropdownMenu.hidden = true;
            if (menuToggleBtn) {
                menuToggleBtn.setAttribute('aria-expanded', 'false');
                if (restoreFocus) menuToggleBtn.focus();
            }
        };
        const getVisibleMenuItems = () => {
            if (!dropdownMenu) return [];
            return Array.from(dropdownMenu.querySelectorAll('.dropdown-menu-item'))
                .filter((el) => el.style.display !== 'none' && !el.disabled);
        };
        const openMenu = () => {
            if (!dropdownMenu || !menuToggleBtn) return;
            this.updateMemberUIState();
            dropdownMenu.hidden = false;
            menuToggleBtn.setAttribute('aria-expanded', 'true');
            const items = getVisibleMenuItems();
            if (items.length > 0) {
                window.setTimeout(() => items[0].focus(), 10);
            }
        };
        this.closeHeaderMenu = closeMenu;

        if (menuToggleBtn && dropdownMenu) {
            menuToggleBtn.onclick = (e) => {
                e.stopPropagation();
                if (dropdownMenu.hidden) openMenu();
                else closeMenu(false);
            };
            menuToggleBtn.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    openMenu();
                }
            });
            dropdownMenu.addEventListener('keydown', (e) => {
                const items = getVisibleMenuItems();
                const idx = items.indexOf(document.activeElement);
                if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    closeMenu(true);
                } else if (e.key === 'ArrowDown' && items.length > 0) {
                    e.preventDefault();
                    items[(idx + 1) % items.length].focus();
                } else if (e.key === 'ArrowUp' && items.length > 0) {
                    e.preventDefault();
                    items[(idx - 1 + items.length) % items.length].focus();
                } else if (e.key === 'Home' && items.length > 0) {
                    e.preventDefault();
                    items[0].focus();
                } else if (e.key === 'End' && items.length > 0) {
                    e.preventDefault();
                    items[items.length - 1].focus();
                }
            });
            document.addEventListener('click', (e) => {
                if (!dropdownMenu.hidden && !dropdownMenu.contains(e.target) && e.target !== menuToggleBtn) {
                    closeMenu(false);
                }
            });
        }

        // Language Quick Toggle
        const langToggleBtn = document.getElementById('btn-lang-toggle');
        if (langToggleBtn) {
            langToggleBtn.onclick = () => {
                closeMenu(false);
                const next = settingsService.toggleLang();
                settingsService.announce(next.lang === 'en' ? 'Language switched to English' : 'Dil Türkçe olarak değiştirildi');
            };
        }

        // Open Remember Card directly from Report Card tab
        const rememberFromReportBtn = document.getElementById('btn-open-remember-from-report');
        if (rememberFromReportBtn) {
            rememberFromReportBtn.onclick = () => {
                if (profModal) profModal.style.display = 'none';
                this.isProfileOpen = false;
                this.showRememberCardModal();
            };
        }

        // Team HUD switch turn button
        const teamSwitchHudBtn = document.getElementById('btn-team-switch-turn');
        if (teamSwitchHudBtn) {
            teamSwitchHudBtn.onclick = () => {
                settingsService.switchTurn();
                settingsService.announce(`${t('teamTurnPrefix')} ${settingsService.getActivePlayerName()}`);
            };
        }

        // Header Buttons for Accessibility, Manifest, Remember Card, Glossary, Team Mode, Keyboard Launcher
        const wireSimpleModal = (btnId, modalId, onOpen) => {
            const btn = document.getElementById(btnId);
            const modal = document.getElementById(modalId);
            if (!btn || !modal) return;
            const closeFn = () => {
                speechService.stop();
                modal.style.display = 'none';
                this.toggleGamePause(false);
                accessibilityService.closeModal(modal);
            };
            btn.onclick = () => {
                if (this.closeHeaderMenu) this.closeHeaderMenu(false);
                onOpen(modal, closeFn);
            };
            modal.querySelectorAll('.a11y-modal-close, .close-modal').forEach((closeBtn) => {
                closeBtn.onclick = closeFn;
            });
        };

        wireSimpleModal('btn-a11y-settings', 'a11y-modal', (modal, closeFn) => {
            this.populateAccessibilityModal();
            modal.style.display = 'flex';
            this.toggleGamePause(true);
            accessibilityService.openModal(modal, closeFn);
        });

        wireSimpleModal('btn-manifest', 'manifest-modal', (modal, closeFn) => {
            this.renderManifestModal();
            modal.style.display = 'flex';
            this.toggleGamePause(true);
            accessibilityService.openModal(modal, closeFn);
        });

        wireSimpleModal('btn-remember-card', 'remember-modal', (modal, closeFn) => {
            this.renderRememberCardModal();
            modal.style.display = 'flex';
            this.toggleGamePause(true);
            accessibilityService.openModal(modal, closeFn);
        });

        wireSimpleModal('btn-glossary', 'glossary-modal', (modal, closeFn) => {
            this.renderGlossaryModal();
            modal.style.display = 'flex';
            this.toggleGamePause(true);
            accessibilityService.openModal(modal, closeFn);
        });

        wireSimpleModal('btn-team-mode', 'team-modal', (modal, closeFn) => {
            if (!hasActiveMemberSession()) {
                settingsService.announce(t('loginRequiredMsg'));
                return;
            }
            this.renderTeamModal();
            modal.style.display = 'flex';
            this.toggleGamePause(true);
            accessibilityService.openModal(modal, closeFn);
        });

        wireSimpleModal('btn-keyboard-launcher', 'keyboard-launcher-modal', (modal, closeFn) => {
            if (!hasActiveMemberSession()) {
                settingsService.announce(t('loginRequiredMsg'));
                document.getElementById('char-name')?.focus();
                return;
            }
            this.renderKeyboardLauncher(closeFn);
            modal.style.display = 'flex';
            this.toggleGamePause(true);
            accessibilityService.openModal(modal, closeFn);
        });

        // Keyboard shortcut Alt+G for Keyboard Launcher (only after member login)
        document.addEventListener('keydown', (e) => {
            if (e.altKey && (e.key === 'g' || e.key === 'G')) {
                e.preventDefault();
                if (!hasActiveMemberSession() || ['LoginScene', 'CharacterCreationScene'].includes(this.currentScene)) {
                    settingsService.announce(t('loginRequiredMsg'));
                    document.getElementById('char-name')?.focus();
                    return;
                }
                document.getElementById('btn-keyboard-launcher')?.click();
            }
        });

        // Accessibility Modal Controls
        const hcChk = document.getElementById('opt-high-contrast');
        if (hcChk) {
            hcChk.onchange = (e) => settingsService.update({ highContrast: e.target.checked });
        }
        const fontSel = document.getElementById('opt-font-scale');
        if (fontSel) {
            fontSel.onchange = (e) => settingsService.update({ fontScale: e.target.value });
        }
        const lowGfxChk = document.getElementById('opt-low-graphics');
        if (lowGfxChk) {
            lowGfxChk.onchange = (e) => settingsService.update({ lowGraphics: e.target.checked });
        }
        const langSel = document.getElementById('opt-lang-select');
        if (langSel) {
            langSel.onchange = (e) => settingsService.setLang(e.target.value);
        }

        // Manifest Search & Filter
        document.querySelectorAll('.manifest-filter-btn').forEach((btn) => {
            btn.onclick = () => {
                this.manifestFilter = btn.getAttribute('data-filter') || 'all';
                document.querySelectorAll('.manifest-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
                this.renderManifestTable();
            };
        });
        const manifestSearch = document.getElementById('manifest-search');
        if (manifestSearch) {
            const stop = (e) => e.stopPropagation();
            manifestSearch.addEventListener('keydown', stop);
            manifestSearch.addEventListener('keyup', stop);
            manifestSearch.addEventListener('input', () => this.renderManifestTable());
        }
        const manifestDownloadBtn = document.getElementById('btn-download-manifest-json');
        if (manifestDownloadBtn) {
            manifestDownloadBtn.onclick = () => {
                const blob = new Blob([JSON.stringify(ASSET_MANIFEST_ENTRIES, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'cyber-academy-asset-manifest.json';
                document.body.appendChild(a);
                a.click();
                a.remove();
                URL.revokeObjectURL(url);
            };
        }

        // Summary Card Download & Print
        const rememberPngBtn = document.getElementById('btn-remember-download-png');
        if (rememberPngBtn) rememberPngBtn.onclick = () => downloadRememberCardPNG();
        const rememberPrintBtn = document.getElementById('btn-remember-print');
        if (rememberPrintBtn) rememberPrintBtn.onclick = () => printRememberCard();

        // Glossary Search
        const glossarySearch = document.getElementById('glossary-search');
        if (glossarySearch) {
            const stop = (e) => e.stopPropagation();
            glossarySearch.addEventListener('keydown', stop);
            glossarySearch.addEventListener('keyup', stop);
            glossarySearch.addEventListener('input', () => {
                this.updateGlossaryGrid();
            });
        }

        // Team Form & Live Toggle
        const teamChk = document.getElementById('opt-team-mode');
        if (teamChk) {
            teamChk.onchange = (e) => {
                const enabled = Boolean(e.target.checked);
                settingsService.update({ teamMode: enabled });
                this.renderTeamHud();
                this.renderTeamModal();
                settingsService.announce(enabled ? t('teamStatusActiveNote') : t('teamStatusPassiveNote'));
            };
        }
        const teamForm = document.getElementById('team-mode-form');
        [document.getElementById('inp-team-name'), document.getElementById('inp-player1-name'), document.getElementById('inp-player2-name')].forEach((inp) => {
            if (!inp) return;
            const stop = (e) => e.stopPropagation();
            inp.addEventListener('keydown', stop);
            inp.addEventListener('keyup', stop);
            inp.addEventListener('keypress', stop);
        });
        if (teamForm) {
            teamForm.onsubmit = (e) => {
                e.preventDefault();
                const enabled = Boolean(document.getElementById('opt-team-mode')?.checked);
                const teamName = document.getElementById('inp-team-name')?.value || '';
                const player1Name = document.getElementById('inp-player1-name')?.value || '';
                const player2Name = document.getElementById('inp-player2-name')?.value || '';
                settingsService.update({ teamMode: enabled });
                settingsService.setTeamNames({ teamName, player1Name, player2Name });
                this.renderTeamHud();
                this.renderTeamSummaryBox();
                settingsService.announce(enabled ? `${t('teamTitle')} active` : 'Solo mode active');
            };
        }
        const teamResetBtn = document.getElementById('btn-team-reset');
        if (teamResetBtn) {
            teamResetBtn.onclick = () => {
                settingsService.resetTeamScores();
                this.renderTeamHud();
                this.renderTeamSummaryBox();
            };
        }

        // Profile Modal Tabs (Akademi Karnesi / Rozetler / Liderlik)
        document.querySelectorAll('.profile-tab-btn').forEach(tabBtn => {
            tabBtn.onclick = () => {
                const target = tabBtn.getAttribute('data-tab');
                this.switchProfileTab(target);
            };
        });

        const leaderboardOptIn = document.getElementById('leaderboard-opt-in');
        if (leaderboardOptIn) {
            leaderboardOptIn.onchange = (event) => {
                updateLeaderboardPreference(event.target.checked);
                this.renderLeaderboard();
            };
        }

        // Custom Badge Creation Form
        const toggleBadgeBtn = document.getElementById('btn-toggle-badge-form');
        const cancelBadgeBtn = document.getElementById('btn-cancel-badge-form');
        const badgeForm = document.getElementById('custom-badge-form');
        const gameSelect = document.getElementById('cb-game');

        if (gameSelect) {
            gameSelect.innerHTML = ACADEMY_GAMES.map(g => `<option value="${g.scene}">${g.name}</option>`).join('');
        }

        if (toggleBadgeBtn && badgeForm) {
            toggleBadgeBtn.onclick = () => {
                badgeForm.style.display = badgeForm.style.display === 'none' ? 'block' : 'none';
            };
        }
        if (cancelBadgeBtn && badgeForm) {
            cancelBadgeBtn.onclick = () => {
                badgeForm.reset();
                badgeForm.style.display = 'none';
            };
        }

        [document.getElementById('cb-name'), document.getElementById('cb-skill')].forEach(inp => {
            if (!inp) return;
            const stop = (e) => e.stopPropagation();
            inp.addEventListener('keydown', stop);
            inp.addEventListener('keyup', stop);
            inp.addEventListener('keypress', stop);
        });

        if (badgeForm) {
            badgeForm.onsubmit = async (e) => {
                e.preventDefault();
                const gameScene = document.getElementById('cb-game')?.value;
                const icon = document.getElementById('cb-icon')?.value || '🏅';
                const name = document.getElementById('cb-name')?.value || '';
                const skill = document.getElementById('cb-skill')?.value || '';
                if (!gameScene || !name.trim() || !skill.trim()) return;

                await addCustomBadge({ gameScene, name, icon, skill });
                badgeForm.reset();
                badgeForm.style.display = 'none';
                const updatedProfile = getLocalProfile();
                this.renderReportCard(updatedProfile);
                this.renderBadgesPanel(updatedProfile);
            };
        }

        const volSlider = document.getElementById('vol-slider');
        if (volSlider) {
            volSlider.oninput = (e) => {
                const vol = parseFloat(e.target.value);
                audioService.setVolume(vol);
            };
        }

        const volIcon = document.getElementById('vol-icon');
        if (volIcon) {
            volIcon.onclick = () => {
                audioService.toggleMute();
            };
        }
    }

    switchProfileTab(tabKey) {
        document.querySelectorAll('.profile-tab-btn').forEach(btn => {
            const active = btn.getAttribute('data-tab') === tabKey;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        document.querySelectorAll('.profile-tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `tab-panel-${tabKey}`);
        });
    }

    renderReportCard(profile) {
        const summaryEl = document.getElementById('report-summary');
        const listEl = document.getElementById('report-activities-list');
        if (!summaryEl || !listEl) return;

        const lang = settingsService.getLang();
        const rows = ACADEMY_GAMES.map(game => ({
            game,
            stats: computeActivitySuccess(profile, game)
        }));

        const completedCount = rows.filter(r => r.stats.isCompleted).length;
        const percentValues = rows
            .filter(r => r.stats.isCompleted && typeof r.stats.successPercent === 'number')
            .map(r => r.stats.successPercent);
        const avgSuccess = percentValues.length > 0
            ? Math.round(percentValues.reduce((sum, val) => sum + val, 0) / percentValues.length)
            : 0;

        const earnedOfficialBadges = ACADEMY_GAMES.filter(g =>
            profile?.badges?.includes(g.badgeId) || profile?.completedGames?.includes(g.scene)
        ).length;
        const earnedCustomBadges = (profile?.customBadges || []).filter(cb =>
            profile?.completedGames?.includes(cb.gameScene)
        ).length;
        const totalBadges = ACADEMY_GAMES.length + (profile?.customBadges?.length || 0);

        summaryEl.innerHTML = `
            <div class="report-stat-card">
                <div class="report-stat-label">${t('statStudent')}</div>
                <div class="report-stat-value">${profile?.codename || t('guestName')}</div>
            </div>
            <div class="report-stat-card">
                <div class="report-stat-label">${t('statCompleted')}</div>
                <div class="report-stat-value">${completedCount} / ${ACADEMY_GAMES.length}</div>
            </div>
            <div class="report-stat-card">
                <div class="report-stat-label">${t('statAvgSuccess')}</div>
                <div class="report-stat-value">%${avgSuccess}</div>
            </div>
            <div class="report-stat-card">
                <div class="report-stat-label">${t('statBadges')}</div>
                <div class="report-stat-value">${earnedOfficialBadges + earnedCustomBadges} / ${totalBadges}</div>
            </div>
        `;

        listEl.innerHTML = rows.map(({ game, stats }) => {
            const enMeta = GAME_EN_META[game.scene];
            const gameName = lang === 'en' && enMeta ? enMeta.name : game.name;
            const outcome = lang === 'en' && enMeta ? enMeta.learningOutcome : game.learningOutcome;
            const badgeName = lang === 'en' && enMeta ? enMeta.badgeName : game.badgeName;

            const pct = stats.successPercent ?? (stats.isCompleted ? 100 : 0);
            const pctLabel = stats.isCompleted
                ? (stats.successPercent !== null ? `%${stats.successPercent} ${t('successSuffix')}` : t('completedLabel'))
                : t('notPlayedLabel');
            const scoreLabel = stats.isCompleted
                ? (stats.bestRun !== null
                    ? t('bestScoreSummary', { best: stats.bestRun, max: game.maxScore, total: stats.totalCollected ?? stats.bestRun, count: stats.playCount })
                    : t('prevSessionCompleted'))
                : `${t('targetScoreLabel')} ${game.maxScore}`;

            return `
                <div class="report-activity-card ${stats.isCompleted ? 'completed' : ''}">
                    <div class="report-activity-header">
                        <span class="report-activity-title">${game.badgeIcon} ${gameName}</span>
                        <span class="report-status-pill ${stats.isCompleted ? 'done' : 'pending'}">${pctLabel}</span>
                    </div>
                    <div class="report-outcome-text" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;">
                        <span><b style="color: #00f2ff;">${t('outcomePrefix')}</b> ${annotateGlossaryHTML(outcome)}</span>
                        ${earButtonHTML(`${gameName}. ${t('outcomePrefix')} ${outcome}`, { title: lang === 'en' ? 'Listen to learning outcome' : 'Kazanımı sesli dinle' })}
                    </div>
                    <div class="report-progress-track">
                        <div class="report-progress-fill" style="width: ${stats.isCompleted ? pct : 0}%;"></div>
                    </div>
                    <div class="report-metrics-row">
                        <span>${scoreLabel}</span>
                        <span>${stats.isCompleted ? `${t('badgeEarnedText')} <b>${badgeName}</b>` : `${t('badgeLockedText')} ${badgeName}`}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderBadgesPanel(profile) {
        const grid = document.getElementById('badges-grid');
        if (!grid) return;

        const lang = settingsService.getLang();
        const headingEl = document.querySelector('#tab-panel-badges h3');
        const descEl = document.querySelector('#tab-panel-badges .badges-toolbar p');
        const addBtnEl = document.getElementById('btn-toggle-badge-form');
        if (headingEl) headingEl.textContent = t('badgesHeading');
        if (descEl) descEl.textContent = t('badgesDesc');
        if (addBtnEl) addBtnEl.textContent = t('createCustomBadge');

        const officialCards = ACADEMY_GAMES.map(game => {
            const enMeta = GAME_EN_META[game.scene];
            const gameName = lang === 'en' && enMeta ? enMeta.name : game.name;
            const badgeName = lang === 'en' && enMeta ? enMeta.badgeName : game.badgeName;
            const badgeSkill = lang === 'en' && enMeta ? enMeta.badgeSkill : game.badgeSkill;
            const isUnlocked = Boolean(
                profile?.badges?.includes(game.badgeId) ||
                profile?.completedGames?.includes(game.scene)
            );

            return `
                <div class="badge-card ${isUnlocked ? 'unlocked' : 'locked'}" data-badge-id="${game.badgeId}">
                    <div class="badge-card-top">
                        <div class="badge-icon-circle">${game.badgeIcon}</div>
                        <div>
                            <div style="font-weight: 800; font-size: 15px; color: ${isUnlocked ? '#f3ff00' : '#cbd5e1'};">${badgeName}</div>
                            <div style="font-size: 12px; color: #94a3b8;">${gameName}</div>
                        </div>
                    </div>
                    <span class="badge-status-tag">${isUnlocked ? t('badgeUnlockedTag') : t('badgeLockedTag')}</span>
                    <div class="badge-skill-box" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div>
                            <b style="color: ${isUnlocked ? '#00f2ff' : '#94a3b8'};">${isUnlocked ? t('badgeEarnedSkillHeading') : t('badgeNeededSkillHeading')}</b><br>
                            ${badgeSkill}
                        </div>
                        ${earButtonHTML(`${badgeName}. ${badgeSkill}`, { title: lang === 'en' ? 'Listen to badge description' : 'Rozet açıklamasını dinle' })}
                    </div>
                </div>
            `;
        });

        const customCards = (profile?.customBadges || []).map(cb => {
            const game = ACADEMY_GAMES.find(g => g.scene === cb.gameScene);
            const gameName = game ? (lang === 'en' && GAME_EN_META[game.scene] ? GAME_EN_META[game.scene].name : game.name) : cb.gameScene;
            const isUnlocked = Boolean(profile?.completedGames?.includes(cb.gameScene));

            return `
                <div class="badge-card ${isUnlocked ? 'unlocked' : 'locked'}" data-custom-badge-id="${cb.id}">
                    <button type="button" class="badge-delete-btn" data-delete-badge="${cb.id}" title="${lang === 'en' ? 'Delete custom badge' : 'Özel rozeti sil'}">✕</button>
                    <div class="badge-card-top">
                        <div class="badge-icon-circle">${cb.icon || '🏅'}</div>
                        <div>
                            <div style="font-weight: 800; font-size: 15px; color: ${isUnlocked ? '#f3ff00' : '#cbd5e1'};">${cb.name}</div>
                            <div style="font-size: 12px; color: #94a3b8;">${gameName}</div>
                        </div>
                    </div>
                    <span class="badge-status-tag">${isUnlocked ? t('badgeUnlockedTag') : t('badgeLockedTag')}</span>
                    <div class="badge-skill-box" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div>
                            <b style="color: ${isUnlocked ? '#00f2ff' : '#94a3b8'};">${isUnlocked ? t('badgeEarnedSkillHeading') : t('badgeNeededSkillHeading')}</b><br>
                            ${cb.skill}
                        </div>
                        ${earButtonHTML(`${cb.name}. ${cb.skill}`, { title: lang === 'en' ? 'Listen to badge description' : 'Rozet açıklamasını dinle' })}
                    </div>
                </div>
            `;
        });

        grid.innerHTML = [...officialCards, ...customCards].join('');

        grid.querySelectorAll('[data-delete-badge]').forEach(btn => {
            btn.onclick = async () => {
                const badgeId = btn.getAttribute('data-delete-badge');
                await removeCustomBadge(badgeId);
                const updated = getLocalProfile();
                this.renderReportCard(updated);
                this.renderBadgesPanel(updated);
            };
        });
    }

    async showProfile() {
        const modal = document.getElementById('profile-modal');
        if (!modal) return;
        
        this.updateHeader();
        const profile = getLocalProfile();
        this.switchProfileTab('report');
        this.renderReportCard(profile);
        this.renderBadgesPanel(profile);
        const leaderboardOptIn = document.getElementById('leaderboard-opt-in');
        if (leaderboardOptIn) leaderboardOptIn.checked = profile?.leaderboardVisible === true;

        modal.style.display = 'flex';
        this.isProfileOpen = true;
        this.toggleGamePause(true);
        accessibilityService.openModal(modal, () => {
            speechService.stop();
            modal.style.display = 'none';
            this.isProfileOpen = false;
            this.toggleGamePause(false);
            accessibilityService.closeModal(modal);
        });

        const lbBox = document.getElementById('leaderboard-list-box');
        if (lbBox) {
            if (profile?.leaderboardVisible !== true) {
                lbBox.innerHTML = `
                    <div class="leaderboard-self-view">
                        <div class="leaderboard-self-title">🌱 KENDİ İLERLEMEN</div>
                        <div class="leaderboard-self-score">${profile?.xp || 0} XP</div>
                        <p>Bu görünüm yalnızca senin ilerlemeni gösterir. Kod adın ve puanın genel listede paylaşılmaz.</p>
                    </div>
                `;
                return;
            }
            const leaders = await getLeaderboard();
            if (leaders && leaders.length > 0) {
                lbBox.innerHTML = leaders.map((l, i) => `
                    <div style="display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid rgba(0,242,255,0.1); ${i<3 ? 'color: #f3ff00; font-weight: bold;' : ''}">
                        <span>${i === 0 ? '🥇 ' : i === 1 ? '🥈 ' : i === 2 ? '🥉 ' : (i + 1) + '. '}${l.codename}</span>
                        <span>${l.xp || 0} XP</span>
                    </div>
                `).join('');
            } else {
                lbBox.innerHTML = '<div style="text-align: center; color: #888; padding: 15px;">Lider tablosu henüz oluşmadı.</div>';
            }
        }
    }

    async renderLeaderboard() {
        const lbBox = document.getElementById('leaderboard-list-box');
        if (!lbBox) return;

        const profile = getLocalProfile();
        if (profile?.leaderboardVisible !== true) {
            lbBox.innerHTML = `
                <div class="leaderboard-self-view">
                    <div class="leaderboard-self-title">🌱 KENDİ İLERLEMEN</div>
                    <div class="leaderboard-self-score">${profile?.xp || 0} XP</div>
                    <p>Bu görünüm yalnızca senin ilerlemeni gösterir. Kod adın ve puanın genel listede paylaşılmaz.</p>
                </div>
            `;
            return;
        }

        const leaders = await getLeaderboard();
        if (leaders && leaders.length > 0) {
            lbBox.innerHTML = leaders.map((l, i) => `
                <div style="display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid rgba(0,242,255,0.1); ${i<3 ? 'color: #f3ff00; font-weight: bold;' : ''}">
                    <span>${i === 0 ? '🥇 ' : i === 1 ? '🥈 ' : i === 2 ? '🥉 ' : (i + 1) + '. '}${l.codename}</span>
                    <span>${l.xp || 0} XP</span>
                </div>
            `).join('');
        } else {
            lbBox.innerHTML = '<div style="text-align: center; color: #888; padding: 15px;">Liderlik tablosu henüz oluşmadı.</div>';
        }
    }

    showInstructions() {
        const modal = document.getElementById('instruction-modal');
        const titleEl = document.getElementById('inst-title');
        const bodyEl = document.getElementById('inst-body');
        const ttsBtn = document.getElementById('btn-inst-tts');
        const lang = settingsService.getLang();
        const localized = getInstructionsMap(lang);
        const map = localized || this.instructions;
        const info = map[this.currentScene] || map['HubScene'];
        
        if (titleEl) titleEl.innerText = info.title;
        if (bodyEl) bodyEl.innerHTML = annotateGlossaryHTML(info.body);
        if (ttsBtn) {
            const plainBody = bodyEl ? (bodyEl.innerText || bodyEl.textContent || '') : '';
            ttsBtn.setAttribute('data-tts', `${info.title}. ${plainBody}`);
        }
        
        if (modal) {
            modal.style.display = 'flex';
            this.isInstructionsOpen = true;
            this.toggleGamePause(true);
            accessibilityService.openModal(modal, () => {
                speechService.stop();
                modal.style.display = 'none';
                this.isInstructionsOpen = false;
                this.toggleGamePause(false);
                accessibilityService.closeModal(modal);
            });
        }
    }

    showTeacherGuide() {
        const modal = document.getElementById('teacher-guide-modal');
        if (!modal) return;
        modal.style.display = 'flex';
        this.isTeacherGuideOpen = true;
        this.toggleGamePause(true);
        accessibilityService.openModal(modal, () => {
            modal.style.display = 'none';
            this.isTeacherGuideOpen = false;
            this.toggleGamePause(false);
            accessibilityService.closeModal(modal);
        });
    }

    populateAccessibilityModal() {
        const s = settingsService.get();
        const setTxt = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        setTxt('a11y-modal-title', t('a11yModalTitle'));
        setTxt('a11y-modal-lead', t('a11yLead'));
        setTxt('lbl-high-contrast', t('a11yContrastLabel'));
        setTxt('desc-high-contrast', t('a11yContrastDesc'));
        setTxt('lbl-font-scale', t('a11yFontLabel'));
        setTxt('opt-font-normal', t('a11yFontNormal'));
        setTxt('opt-font-large', t('a11yFontLarge'));
        setTxt('opt-font-xlarge', t('a11yFontXLarge'));
        setTxt('lbl-low-graphics', t('a11yLowGraphicsLabel'));
        setTxt('desc-low-graphics', t('a11yLowGraphicsDesc'));
        setTxt('lbl-lang-select', t('a11yLangLabel'));
        setTxt('a11y-kb-title', t('a11yKeyboardTitle'));
        setTxt('a11y-kb-desc', t('a11yKeyboardDesc'));
        setTxt('btn-a11y-done', t('closeBtn'));

        const hc = document.getElementById('opt-high-contrast');
        if (hc) hc.checked = Boolean(s.highContrast);
        const fs = document.getElementById('opt-font-scale');
        if (fs) fs.value = s.fontScale || 'normal';
        const lg = document.getElementById('opt-low-graphics');
        if (lg) lg.checked = Boolean(s.lowGraphics);
        const ls = document.getElementById('opt-lang-select');
        if (ls) ls.value = settingsService.getLang();
    }

    renderManifestModal() {
        const setTxt = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        setTxt('manifest-modal-title', t('manifestTitle'));
        setTxt('manifest-modal-lead', t('manifestLead'));
        setTxt('th-manifest-asset', t('manifestColAsset'));
        setTxt('th-manifest-type', t('manifestColType'));
        setTxt('th-manifest-source', t('manifestColSource'));
        setTxt('th-manifest-license', t('manifestColLicense'));
        setTxt('th-manifest-attr', t('manifestColAttribution'));

        const filterLabels = {
            all: t('manifestFilterAll'),
            image: t('manifestFilterImage'),
            audio: t('manifestFilterAudio'),
            library: t('manifestFilterLibrary')
        };
        document.querySelectorAll('.manifest-filter-btn').forEach((b) => {
            const key = b.getAttribute('data-filter');
            if (filterLabels[key]) b.textContent = filterLabels[key];
            b.classList.toggle('active', key === (this.manifestFilter || 'all'));
        });
        const searchEl = document.getElementById('manifest-search');
        if (searchEl) searchEl.placeholder = t('manifestSearchPlaceholder');
        this.renderManifestTable();
    }

    renderManifestTable() {
        const tbody = document.getElementById('manifest-table-body');
        if (!tbody) return;
        const lang = settingsService.getLang();
        const filter = this.manifestFilter || 'all';
        const q = (document.getElementById('manifest-search')?.value || '').trim().toLowerCase();

        const typeNames = lang === 'en'
            ? { image: 'Image / Sprite', audio: 'Audio', library: 'Library' }
            : { image: 'Görsel / Sprite', audio: 'Ses', library: 'Kütüphane' };

        const rows = ASSET_MANIFEST_ENTRIES.filter((entry) => {
            if (filter !== 'all' && entry.category !== filter) return false;
            if (!q) return true;
            return (
                entry.name.toLowerCase().includes(q) ||
                entry.path.toLowerCase().includes(q) ||
                entry.source.toLowerCase().includes(q) ||
                entry.license.toLowerCase().includes(q) ||
                entry.attributionTr.toLowerCase().includes(q) ||
                entry.attributionEn.toLowerCase().includes(q)
            );
        });

        tbody.innerHTML = rows.map((entry) => `
            <tr>
                <td><strong>${entry.name}</strong><br><small style="color:#94a3b8;">${entry.path}</small></td>
                <td>${typeNames[entry.category] || entry.category}</td>
                <td>${entry.source}</td>
                <td><span class="report-status-pill done">${entry.license}</span></td>
                <td>${lang === 'en' ? entry.attributionEn : entry.attributionTr}</td>
            </tr>
        `).join('') || `<tr><td colspan="5" style="text-align:center;">${lang === 'en' ? 'No matching asset found.' : 'Eşleşen kayıt bulunamadı.'}</td></tr>`;
    }

    renderRememberCardModal() {
        const title = document.getElementById('remember-modal-title');
        const lead = document.getElementById('remember-modal-lead');
        const wrap = document.getElementById('remember-card-preview');
        const dlBtn = document.getElementById('btn-remember-download-png');
        const prBtn = document.getElementById('btn-remember-print');
        const ttsBtn = document.getElementById('btn-remember-tts');
        if (title) title.textContent = t('rememberTitle');
        if (lead) lead.textContent = t('rememberLead');
        if (dlBtn) dlBtn.textContent = t('rememberDownloadPng');
        if (prBtn) prBtn.textContent = t('rememberPrintBtn');
        if (wrap) wrap.innerHTML = renderRememberCardPreviewHTML();
        if (ttsBtn) {
            const rules = getRememberRules();
            ttsBtn.setAttribute('data-tts', rules.map((r) => `${r.num}. ${r.title}: ${r.rule}`).join('. '));
        }
    }

    updateGlossaryGrid() {
        const search = document.getElementById('glossary-search');
        const grid = document.getElementById('glossary-grid');
        const countEl = document.getElementById('glossary-count-note');
        const cat = this.glossaryCategory || 'all';
        if (grid) grid.innerHTML = accessibilityService.renderGlossaryCardsHTML(search?.value || '', cat);
        if (countEl) {
            const shown = grid ? grid.querySelectorAll('.glossary-card').length : 0;
            const lang = settingsService.getLang();
            countEl.textContent = lang === 'en'
                ? `${shown} / ${GLOSSARY_TERMS.length} terms`
                : `${shown} / ${GLOSSARY_TERMS.length} terim`;
        }
    }

    renderGlossaryModal() {
        const title = document.getElementById('glossary-modal-title');
        const lead = document.getElementById('glossary-modal-lead');
        const search = document.getElementById('glossary-search');
        const filterHost = document.getElementById('glossary-category-filters');
        const lang = settingsService.getLang();

        if (title) title.textContent = t('glossaryTitle');
        if (lead) lead.textContent = t('glossaryLead');
        if (search) search.placeholder = t('glossarySearchPlaceholder');

        if (filterHost) {
            const activeCat = this.glossaryCategory || 'all';
            filterHost.innerHTML = GLOSSARY_CATEGORIES.map((c) => `
                <button type="button" class="manifest-filter-btn glossary-cat-btn ${c.key === activeCat ? 'active' : ''}" data-glossary-cat="${c.key}">
                    ${lang === 'en' ? c.labelEn : c.labelTr}
                </button>
            `).join('');
            filterHost.querySelectorAll('.glossary-cat-btn').forEach((btn) => {
                btn.onclick = () => {
                    this.glossaryCategory = btn.getAttribute('data-glossary-cat') || 'all';
                    filterHost.querySelectorAll('.glossary-cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
                    this.updateGlossaryGrid();
                };
            });
        }

        this.updateGlossaryGrid();
    }

    renderTeamModal() {
        const s = settingsService.get();
        const setTxt = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        setTxt('team-modal-title', t('teamTitle'));
        setTxt('team-modal-lead', t('teamLead'));
        setTxt('lbl-team-enable', t('teamEnableLabel'));
        setTxt('lbl-team-name', t('teamNameLabel'));
        setTxt('lbl-player1-name', t('player1Label'));
        setTxt('lbl-player2-name', t('player2Label'));
        setTxt('btn-team-save', t('teamSaveBtn'));
        setTxt('btn-team-reset', t('teamResetBtn'));

        const chk = document.getElementById('opt-team-mode');
        const tn = document.getElementById('inp-team-name');
        const p1 = document.getElementById('inp-player1-name');
        const p2 = document.getElementById('inp-player2-name');
        const resetBtn = document.getElementById('btn-team-reset');
        const active = Boolean(s.teamMode);
        if (chk) chk.checked = active;
        if (tn) { tn.value = s.teamName || ''; tn.disabled = !active; }
        if (p1) { p1.value = s.player1Name || ''; p1.disabled = !active; }
        if (p2) { p2.value = s.player2Name || ''; p2.disabled = !active; }
        if (resetBtn) { resetBtn.disabled = !active; resetBtn.style.opacity = active ? '1' : '0.45'; }
        this.renderTeamSummaryBox();
    }

    renderTeamSummaryBox() {
        const box = document.getElementById('team-score-summary-box');
        if (!box) return;
        const s = settingsService.get();
        const lang = settingsService.getLang();
        if (!s.teamMode) {
            box.innerHTML = `<span style="color:#cbd5e1;">⏸️ ${t('teamStatusPassiveNote')}</span>`;
            return;
        }
        const total = (s.teamScores?.p1 || 0) + (s.teamScores?.p2 || 0);
        box.innerHTML = `
            <strong style="color:#4ade80;">✅ ${t('teamStatusActiveNote')}</strong><br>
            <strong>${t('teamHudScore')} ${total}</strong><br>
            <span>${s.player1Name}: ${s.teamScores?.p1 || 0} ${lang === 'en' ? 'pts' : 'puan'} (${s.teamScores?.p1Correct || 0}✓) &nbsp;|&nbsp; ${s.player2Name}: ${s.teamScores?.p2 || 0} ${lang === 'en' ? 'pts' : 'puan'} (${s.teamScores?.p2Correct || 0}✓)</span>
        `;
    }

    renderKeyboardLauncher(closeFn = null) {
        if (!hasActiveMemberSession()) return;
        const title = document.getElementById('kb-launcher-title');
        const lead = document.getElementById('kb-launcher-lead');
        const grid = document.getElementById('kb-launcher-grid');
        if (!grid) return;

        const lang = settingsService.getLang();
        const profile = getLocalProfile();
        if (title) title.textContent = t('hubKeyboardBtn');
        if (lead) {
            lead.textContent = lang === 'en'
                ? 'Choose any activity using Tab and Enter/Space — great for keyboard-only and screen-reader play.'
                : 'Tab ve Enter/Boşluk tuşlarıyla istediğiniz etkinliği doğrudan başlatabilirsiniz.';
        }

        grid.innerHTML = ACADEMY_GAMES.map((game) => {
            const isDone = Boolean(profile?.completedGames?.includes(game.scene));
            const score = profile?.gameScores?.[game.scene];
            const displayName = lang === 'en' && GAME_EN_META[game.scene] ? GAME_EN_META[game.scene].name : game.name;
            const statusText = isDone
                ? (typeof score === 'number' ? `⭐ ${score} ${lang === 'en' ? 'pts' : 'Puan'} · ${t('completedLabel')}` : `✓ ${t('completedLabel')}`)
                : (lang === 'en' ? '✨ New Mission (Bright)' : '✨ Yeni Görev (Parlak)');

            return `
                <button type="button" class="kb-activity-btn ${isDone ? 'done' : ''}" data-launch-scene="${game.scene}" aria-label="${displayName} - ${statusText}">
                    <strong>${game.badgeIcon} ${displayName}</strong>
                    <span>${statusText}</span>
                </button>
            `;
        }).join('');

        grid.querySelectorAll('[data-launch-scene]').forEach((btn) => {
            btn.onclick = () => {
                if (!hasActiveMemberSession()) {
                    settingsService.announce(t('loginRequiredMsg'));
                    return;
                }
                const sceneKey = btn.getAttribute('data-launch-scene');
                const modal = document.getElementById('keyboard-launcher-modal');
                if (closeFn) closeFn();
                else if (modal) {
                    modal.style.display = 'none';
                    this.toggleGamePause(false);
                    accessibilityService.closeModal(modal);
                }
                const overlay = document.getElementById('ui-overlay');
                if (overlay) {
                    overlay.innerHTML = '';
                    overlay.style.pointerEvents = 'none';
                }
                speechService.stop();
                if (window.phaserGame?.scene && sceneKey) {
                    const activeScenes = window.phaserGame.scene.getScenes(false)
                        .filter((sc) => sc.scene.key !== 'BootScene' && (sc.scene.isActive() || sc.scene.isPaused()));
                    activeScenes.forEach((sc) => {
                        window.phaserGame.scene.stop(sc.scene.key);
                    });
                    window.phaserGame.scene.start(sceneKey);
                    settingsService.announce(btn.getAttribute('aria-label'));
                }
            };
        });
    }

    toggleGamePause(pause) {
        if (!window.phaserGame) return;
        try {
            const allScenes = window.phaserGame.scene.scenes;
            allScenes.forEach(s => {
                if (pause) {
                    if (s.scene.isActive()) {
                        s.scene.pause();
                        if (s.physics) s.physics.pause();
                        if (s.sound) s.sound.pauseAll();
                    }
                } else {
                    if (s.scene.isPaused()) {
                        s.scene.resume();
                        if (s.physics) s.physics.resume();
                        if (s.sound) s.sound.resumeAll();
                    }
                }
            });
        } catch (err) {
            console.error("UIService Global Pause Error:", err);
        }
    }
}

export const uiService = new UIService();
