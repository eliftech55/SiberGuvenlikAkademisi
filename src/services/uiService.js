import { getLocalProfile, logout, exitTeacherTestMode, getLeaderboard, updateMetaData, updateLeaderboardPreference, addCustomBadge, removeCustomBadge } from './authService.js';
import { audioService } from './audioService.js';
import { speechService, earButtonHTML } from './speechService.js';
import { ACADEMY_GAMES, computeActivitySuccess } from '../config/academyCatalog.js';
import { openTeacherPanel } from './teacherPanelService.js';
import { getLocalTeacher, teacherLogout } from './teacherService.js';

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
                        <li><b>Hedef:</b> 10 parçayı tamamlayarak güvenli eve ulaş.</li>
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
                        <li><b>Hedef:</b> 10 parçayı tamamlayıp lisans kaptanı olarak güvenli eve ulaş.</li>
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
                        <li><b>Harita:</b> Her doğru karar bir yansıma körfezi parçasını tamamlar. 10 parçayı bitirince güvenli eve ulaşırsın.</li>
                    </ul>
                `
            }
        };
    }

    init() {
        console.log("UIService: Global UI Initialized");
        this.setupEventListeners();
        this.updateHeader();
        window.addEventListener('teacher-auth-changed', () => this.updateHeader());
        audioService.syncUI();
    }

    setCurrentScene(sceneKey) {
        this.currentScene = sceneKey;
        const backBtn = document.getElementById('btn-back-to-campus');
        if (backBtn) {
            const menuScenes = ['HubScene', 'LoginScene', 'CharacterCreationScene'];
            backBtn.style.display = menuScenes.includes(sceneKey) ? 'none' : 'block';
        }

        const profileTrigger = document.getElementById('profile-trigger');
        if (profileTrigger) {
            profileTrigger.classList.remove('disabled');
            profileTrigger.style.cursor = 'pointer';
        }
    }

    updateHeader() {
        const profile = getLocalProfile();
        const isTeacher = Boolean(getLocalTeacher()?.uid);
        ['btn-teacher-guide', 'btn-teacher-panel'].forEach(id => {
            const button = document.getElementById(id);
            if (button) button.style.display = isTeacher ? '' : 'none';
        });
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
        const previewImg = document.getElementById('profile-fish-preview');
        const previewLabel = document.getElementById('profile-fish-label');
        const color = fishData?.color || 'blue';
        const type = fishData?.type || 'standard';

        const colorLabels = {
            blue: 'Mavi',
            green: 'Yeşil',
            orange: 'Turuncu',
            pink: 'Pembe',
            red: 'Kırmızı',
            brown: 'Kahverengi',
            grey: 'Gri'
        };
        const glowColors = {
            blue: '#00f2ff',
            green: '#00ff88',
            orange: '#ffaa00',
            pink: '#ff44cc',
            red: '#ff4444',
            brown: '#eab308',
            grey: '#cbd5e1'
        };

        const typeAssets = {
            puffer: 'assets/fishpack/fish_puffer.svg',
            angler: 'assets/fishpack/fish_angler.svg',
            clown: 'assets/fishpack/fish_clown.svg'
        };
        const src = typeAssets[type] || (type === 'skeleton'
            ? `assets/fishpack/fish_${color}_skeleton.png`
            : `assets/fishpack/fish_${color}.png`);

        if (previewImg) {
            previewImg.src = src;
            previewImg.style.filter = `drop-shadow(0 12px 18px ${glowColors[color] || '#00f2ff'}66)`;
        }
        if (previewLabel) {
            const typeLabels = {
                standard: 'Siber Balık',
                puffer: 'Balon Balığı',
                angler: 'Fener Balığı',
                clown: 'Palyaço Balığı',
                skeleton: 'İskelet'
            };
            const typeText = typeLabels[type] || 'Siber Balık';
            previewLabel.innerText = `${colorLabels[color] || color} · ${typeText}`;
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
                if (confirm("Oturumu kapatıp karakter seçim ekranına dönmek istediğinize emin misiniz?")) {
                    if (getLocalTeacher()?.uid) {
                        exitTeacherTestMode();
                        teacherLogout();
                        window.dispatchEvent(new CustomEvent('teacher-auth-changed'));
                        window.location.reload();
                        return;
                    }
                    logout();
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
        document.querySelectorAll('#instruction-modal .close-modal, #instruction-modal .close-btn-footer').forEach(btn => {
            btn.onclick = () => {
                speechService.stop();
                instModal.style.display = 'none';
                this.isInstructionsOpen = false;
                this.toggleGamePause(false);
            };
        });

        const teacherGuideModal = document.getElementById('teacher-guide-modal');
        const teacherGuideBtn = document.getElementById('btn-teacher-guide');
        if (teacherGuideBtn && teacherGuideModal) {
            teacherGuideBtn.onclick = () => this.showTeacherGuide();
        }
        document.querySelectorAll('.close-teacher-guide').forEach(btn => {
            btn.onclick = () => {
                teacherGuideModal.style.display = 'none';
                this.isTeacherGuideOpen = false;
                this.toggleGamePause(false);
            };
        });

        // Global Profile Trigger
        const profileTrigger = document.getElementById('profile-trigger');
        if (profileTrigger) {
            profileTrigger.onclick = () => this.showProfile();
        }

        // Profile Modal Close
        const profModal = document.getElementById('profile-modal');
        document.querySelectorAll('.close-profile-modal').forEach(btn => {
            btn.onclick = () => {
                speechService.stop();
                profModal.style.display = 'none';
                this.isProfileOpen = false;
                this.toggleGamePause(false);
            };
        });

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
            btn.classList.toggle('active', btn.getAttribute('data-tab') === tabKey);
        });
        document.querySelectorAll('.profile-tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `tab-panel-${tabKey}`);
        });
    }

    renderReportCard(profile) {
        const summaryEl = document.getElementById('report-summary');
        const listEl = document.getElementById('report-activities-list');
        if (!summaryEl || !listEl) return;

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
                <div class="report-stat-label">Öğrenci</div>
                <div class="report-stat-value">${profile?.codename || 'Aday'}</div>
            </div>
            <div class="report-stat-card">
                <div class="report-stat-label">Tamamlanan Etkinlik</div>
                <div class="report-stat-value">${completedCount} / ${ACADEMY_GAMES.length}</div>
            </div>
            <div class="report-stat-card">
                <div class="report-stat-label">Başarı Ortalaması</div>
                <div class="report-stat-value">%${avgSuccess}</div>
            </div>
            <div class="report-stat-card">
                <div class="report-stat-label">Kazanılan Rozet</div>
                <div class="report-stat-value">${earnedOfficialBadges + earnedCustomBadges} / ${totalBadges}</div>
            </div>
        `;

        listEl.innerHTML = rows.map(({ game, stats }) => {
            const pct = stats.successPercent ?? (stats.isCompleted ? 100 : 0);
            const pctLabel = stats.isCompleted
                ? (stats.successPercent !== null ? `%${stats.successPercent} Başarı` : 'Tamamlandı')
                : '%0 (Henüz Oynanmadı)';
            const scoreLabel = stats.isCompleted
                ? (stats.bestRun !== null
                    ? `En İyi: ${stats.bestRun}/${game.maxScore} · Toplanan: ${stats.totalCollected ?? stats.bestRun} Puan (${stats.playCount}x)`
                    : 'Önceki oturumda tamamlandı (tekrar oynayarak puanı kaydet)')
                : `Hedef Puan: ${game.maxScore}`;

            return `
                <div class="report-activity-card ${stats.isCompleted ? 'completed' : ''}">
                    <div class="report-activity-header">
                        <span class="report-activity-title">${game.badgeIcon} ${game.name}</span>
                        <span class="report-status-pill ${stats.isCompleted ? 'done' : 'pending'}">${pctLabel}</span>
                    </div>
                    <div class="report-outcome-text" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;">
                        <span><b style="color: #00f2ff;">Kazanım:</b> ${game.learningOutcome}</span>
                        ${earButtonHTML(`${game.name}. Kazanım: ${game.learningOutcome}`, { title: 'Kazanımı sesli dinle' })}
                    </div>
                    <div class="report-progress-track">
                        <div class="report-progress-fill" style="width: ${stats.isCompleted ? pct : 0}%;"></div>
                    </div>
                    <div class="report-metrics-row">
                        <span>${scoreLabel}</span>
                        <span>${stats.isCompleted ? `🏅 Rozet Kazanıldı: <b>${game.badgeName}</b>` : `🔒 Beklenen Rozet: ${game.badgeName}`}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderBadgesPanel(profile) {
        const grid = document.getElementById('badges-grid');
        if (!grid) return;

        const officialCards = ACADEMY_GAMES.map(game => {
            const isUnlocked = Boolean(
                profile?.badges?.includes(game.badgeId) ||
                profile?.completedGames?.includes(game.scene)
            );

            return `
                <div class="badge-card ${isUnlocked ? 'unlocked' : 'locked'}" data-badge-id="${game.badgeId}">
                    <div class="badge-card-top">
                        <div class="badge-icon-circle">${game.badgeIcon}</div>
                        <div>
                            <div style="font-weight: 800; font-size: 15px; color: ${isUnlocked ? '#f3ff00' : '#cbd5e1'};">${game.badgeName}</div>
                            <div style="font-size: 12px; color: #94a3b8;">Etkinlik: ${game.name}</div>
                        </div>
                    </div>
                    <span class="badge-status-tag">${isUnlocked ? '✨ KAZANILDI' : '🔒 KİLİTLİ'}</span>
                    <div class="badge-skill-box" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div>
                            <b style="color: ${isUnlocked ? '#00f2ff' : '#94a3b8'};">${isUnlocked ? 'Kazanılan Beceri:' : 'Kazanmak İçin Gereken Beceri:'}</b><br>
                            ${game.badgeSkill}
                        </div>
                        ${earButtonHTML(`${game.badgeName}. ${game.badgeSkill}`, { title: 'Rozet açıklamasını dinle' })}
                    </div>
                </div>
            `;
        });

        const customCards = (profile?.customBadges || []).map(cb => {
            const game = ACADEMY_GAMES.find(g => g.scene === cb.gameScene);
            const isUnlocked = Boolean(profile?.completedGames?.includes(cb.gameScene));

            return `
                <div class="badge-card ${isUnlocked ? 'unlocked' : 'locked'}" data-custom-badge-id="${cb.id}">
                    <button type="button" class="badge-delete-btn" data-delete-badge="${cb.id}" title="Özel rozeti sil">✕</button>
                    <div class="badge-card-top">
                        <div class="badge-icon-circle">${cb.icon || '🏅'}</div>
                        <div>
                            <div style="font-weight: 800; font-size: 15px; color: ${isUnlocked ? '#f3ff00' : '#cbd5e1'};">${cb.name}</div>
                            <div style="font-size: 12px; color: #94a3b8;">Özel Rozet · ${game ? game.name : cb.gameScene}</div>
                        </div>
                    </div>
                    <span class="badge-status-tag">${isUnlocked ? '✨ KAZANILDI' : '🔒 KİLİTLİ'}</span>
                    <div class="badge-skill-box" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div>
                            <b style="color: ${isUnlocked ? '#00f2ff' : '#94a3b8'};">${isUnlocked ? 'Kazanılan Beceri:' : 'Kazanmak İçin Gereken Beceri:'}</b><br>
                            ${cb.skill}
                        </div>
                        ${earButtonHTML(`${cb.name}. ${cb.skill}`, { title: 'Rozet açıklamasını dinle' })}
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
        const info = this.instructions[this.currentScene] || this.instructions['HubScene'];
        
        if (titleEl) titleEl.innerText = info.title;
        if (bodyEl) bodyEl.innerHTML = info.body;
        if (ttsBtn) {
            const plainBody = bodyEl ? (bodyEl.innerText || bodyEl.textContent || '') : '';
            ttsBtn.setAttribute('data-tts', `${info.title}. ${plainBody}`);
        }
        
        if (modal) {
            modal.style.display = 'flex';
            this.isInstructionsOpen = true;
            this.toggleGamePause(true);
        }
    }

    showTeacherGuide() {
        const modal = document.getElementById('teacher-guide-modal');
        if (!modal) return;
        modal.style.display = 'flex';
        this.isTeacherGuideOpen = true;
        this.toggleGamePause(true);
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
