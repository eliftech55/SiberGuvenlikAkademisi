import { MiniGameScene } from './MiniGameScene';
import { speechService, earButtonHTML } from '../../services/speechService';
import { settingsService } from '../../services/settingsService';
import { getLocalProfile } from '../../services/authService';
import { buildFishSVG, FISH_COLOR_PALETTES, normalizeFishColor, normalizeFishType } from '../../services/fishSvgBuilder';

const TURKISH_CHAR_REGEX = /[çğıİöşüÇĞÖŞÜ]/;
const NON_ASCII_OR_SPACE_REGEX = /\s|[^\x00-\x7F]/;
const LOCAL_PART_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9._+-]*[a-zA-Z0-9])?$/;
const DOMAIN_LABEL_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/;
const TLD_REGEX = /^[a-zA-Z]{2,}$/;

export function validateEmailAddress(rawEmail) {
    const email = (rawEmail ?? '').trim();
    const isEn = settingsService.getLang() === 'en';

    if (!email) {
        return {
            valid: false,
            error: isEn ? 'Please enter an email address and try again.' : 'Lütfen bir e-posta adresi giriniz ve tekrar deneyiniz.',
            guide: isEn ? 'You should type a valid email address first. Try again!' : 'Önce geçerli bir e-posta adresi yazmalısın. Tekrar dene!'
        };
    }

    if (TURKISH_CHAR_REGEX.test(email)) {
        return {
            valid: false,
            error: isEn
                ? 'Email addresses cannot contain Turkish characters (ç, ğ, ı, İ, ö, ş, ü)! Please use only English ASCII characters.'
                : 'E-posta adreslerinde Türkçe karakter (ç, ğ, ı, İ, ö, ş, ü) kullanılmaz! Lütfen yalnızca İngilizce karakterlerle tekrar deneyiniz.',
            guide: isEn
                ? 'Warning! Turkish characters (ç, ğ, ı, İ, ö, ş, ü) are not allowed in email addresses! Try English characters only.'
                : 'Uyarı! E-posta adreslerinde Türkçe karakter (ç, ğ, ı, İ, ö, ş, ü) kullanılmaz! Lütfen İngilizce karakterlerle tekrar dene.'
        };
    }

    if (NON_ASCII_OR_SPACE_REGEX.test(email)) {
        return {
            valid: false,
            error: 'E-posta adresinde boşluk veya geçersiz özel karakter bulunamaz. Lütfen tekrar deneyiniz.',
            guide: 'E-posta adresinde boşluk ya da desteklenmeyen karakterler olmamalı. Lütfen tekrar dene!'
        };
    }

    const parts = email.split('@');
    if (parts.length !== 2) {
        return {
            valid: false,
            error: 'Geçerli bir e-posta adresinde tek bir "@" işareti bulunmalıdır (örnek: adiniz@akademi.edu.tr). Lütfen tekrar deneyiniz.',
            guide: 'Bu adres gerçek bir e-posta formatında görünmüyor. Örnek: adiniz@akademi.edu.tr şeklinde tekrar dene!'
        };
    }

    const [localPart, domainPart] = parts;
    if (
        localPart.length > 64 ||
        domainPart.length > 253 ||
        localPart.includes('..') ||
        domainPart.includes('..') ||
        !LOCAL_PART_REGEX.test(localPart)
    ) {
        return {
            valid: false,
            error: 'Var olması mümkün, geçerli bir e-posta adresi giriniz (örnek: adiniz@akademi.edu.tr). Lütfen tekrar deneyiniz.',
            guide: 'Bu adres gerçek bir e-posta formatında görünmüyor. Örnek: adiniz@akademi.edu.tr şeklinde tekrar dene!'
        };
    }

    const domainLabels = domainPart.split('.');
    const hasValidLabels =
        domainLabels.length >= 2 &&
        domainLabels.slice(0, -1).every((label) => DOMAIN_LABEL_REGEX.test(label)) &&
        TLD_REGEX.test(domainLabels[domainLabels.length - 1]);

    if (!hasValidLabels) {
        return {
            valid: false,
            error: 'Alan adı geçersiz (örnek: akademi.edu.tr veya gmail.com). Lütfen geçerli bir e-posta ile tekrar deneyiniz.',
            guide: 'E-posta alan adı geçerli değil (örneğin @akademi.edu.tr). Lütfen düzeltip tekrar dene!'
        };
    }

    return { valid: true, email };
}

export class EmailSimulator extends MiniGameScene {
    constructor() {
        super('EmailSimulator');
    }

    init() {
        super.init();
        this.currentPhase = 1; // 1: Creation, 2: Inbox
        this.emails = [];
        this.processedCount = 0;
        this.targetCount = 10;
        this.userEmail = '';
        this.domBubbleTimer = null;
    }

    create() {
        if (this.input?.keyboard) {
            this.input.keyboard.clearCaptures();
            this.input.keyboard.enabled = false;
        }

        const isEn = settingsService.getLang() === 'en';
        this.createBaseUI(isEn ? 'Secure Email Simulator' : 'Güvenli E-posta Simülatörü');

        // Hide Phaser sprite fish in this DOM-heavy scene and render the crisp SVG avatar in bottom-left DOM layer
        if (this.guideFish) {
            this.tweens.killTweensOf(this.guideFish);
            this.guideFish.setVisible(false);
            this.guideFish.setActive(false);
        }

        this.renderEmailGuideFishDOM();
        this.onEmailFishUpdated = () => this.renderEmailGuideFishDOM();
        window.addEventListener('fish-updated', this.onEmailFishUpdated);
        this.events.once('shutdown', () => {
            window.removeEventListener('fish-updated', this.onEmailFishUpdated);
            if (this.domBubbleTimer) {
                clearTimeout(this.domBubbleTimer);
                this.domBubbleTimer = null;
            }
        });

        if (this.currentPhase === 1) {
            this.showCreationPhase();
        } else {
            this.showInboxPhase();
        }
    }

    renderEmailGuideFishDOM() {
        const overlay = document.getElementById('ui-overlay');
        if (!overlay) return;

        const profile = getLocalProfile() || { metaData: { color: 'blue', type: 'standard' } };
        const fishColor = normalizeFishColor(profile.metaData?.color);
        const fishType = normalizeFishType(profile.metaData?.type);
        const glowColor = FISH_COLOR_PALETTES[fishColor]?.glow || '#00f2ff';
        const guideFishSvg = buildFishSVG({
            type: fishType,
            color: fishColor,
            animated: true,
            width: 96,
            height: 96,
            idPrefix: 'email_guide'
        });

        let wrapper = document.getElementById('email-guide-wrapper');
        if (!wrapper) {
            wrapper = document.createElement('div');
            wrapper.id = 'email-guide-wrapper';
            wrapper.style.cssText = 'position: absolute; bottom: 22px; left: 22px; z-index: 2500; pointer-events: none; display: flex; flex-direction: column; align-items: flex-start;';
            wrapper.innerHTML = `
                <div id="email-guide-bubble" class="container arrow-down" style="--arrow-left: 44px; display: none; margin-bottom: 22px; max-width: 300px; text-align: left;">
                    <div class="tts-bubble-row">
                        <span id="email-guide-text"></span>
                        <button type="button" id="email-guide-tts" class="tts-ear-btn tts-light" data-tts="" title="Konuşmayı dinle" aria-label="Konuşmayı dinle">👂</button>
                    </div>
                </div>
                <div id="email-guide-avatar" class="dom-fish-svg-host" role="img" aria-label="Seçilen Rehber Balık" style="width: 96px; height: 96px; filter: drop-shadow(0 0 12px ${glowColor});"></div>
            `;
            overlay.appendChild(wrapper);
        }
        const avatarHost = document.getElementById('email-guide-avatar');
        if (avatarHost) {
            avatarHost.innerHTML = guideFishSvg;
            avatarHost.style.filter = `drop-shadow(0 0 12px ${glowColor})`;
        }
    }

    getOrEnsureMainStage() {
        const overlay = document.getElementById('ui-overlay');
        if (!overlay) return null;
        overlay.style.pointerEvents = 'all';
        this.renderEmailGuideFishDOM();
        let stage = document.getElementById('email-stage-host');
        if (!stage) {
            stage = document.createElement('div');
            stage.id = 'email-stage-host';
            stage.style.cssText = 'position: relative; width: 100%; height: 100%; z-index: 10;';
            overlay.prepend(stage);
        }
        return stage;
    }

    showGuideMessage(text, options = {}) {
        this.renderEmailGuideFishDOM();
        const bubble = document.getElementById('email-guide-bubble');
        const content = document.getElementById('email-guide-text');
        const ttsBtn = document.getElementById('email-guide-tts');

        if (!bubble || !content) {
            super.showGuideMessage(text, options);
            return;
        }

        if (this.domBubbleTimer) {
            clearTimeout(this.domBubbleTimer);
            this.domBubbleTimer = null;
        }

        this.sound?.play('sfx_bubble', { volume: 0.6 });
        settingsService.announce(text);

        bubble.className = options.isWarning ? 'container arrow-down warning-bubble' : 'container arrow-down';
        content.innerText = text;
        if (ttsBtn) ttsBtn.setAttribute('data-tts', text);
        bubble.style.display = 'block';
        bubble.style.opacity = '1';

        const scheduleHide = (delayMs) => {
            if (this.domBubbleTimer) clearTimeout(this.domBubbleTimer);
            this.domBubbleTimer = setTimeout(() => {
                if (bubble) bubble.style.display = 'none';
                this.domBubbleTimer = null;
            }, delayMs);
        };

        if (ttsBtn) {
            ttsBtn.onclick = () => scheduleHide(15000);
        }
        scheduleHide(options.duration ?? 6500);
    }

    showCreationPhase() {
        const isEn = settingsService.getLang() === 'en';
        const stage = this.getOrEnsureMainStage();
        if (!stage) return;

        stage.innerHTML = `
            <div style="position: absolute; top: 50%; left: calc(50% + 120px); transform: translate(-50%, -50%); width: 400px; padding: 35px; background: rgba(0, 15, 30, 0.95); border: 3px solid #00f2ff; border-radius: 20px; color: white; text-align: center; box-shadow: 0 0 35px rgba(0, 242, 255, 0.25);">
                <h2 style="color: #f3ff00; margin-bottom: 10px;">${isEn ? 'CREATE EMAIL' : 'E-POSTA OLUŞTUR'}</h2>
                <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 20px;">
                    <p style="font-size: 14px; margin: 0; color: #ccc;">${isEn ? 'Choose an academy email address using standard English letters.' : 'Akademi sistemine giriş için kurumsal bir e-posta adresi belirle.'}</p>
                    ${earButtonHTML(isEn ? 'Create an academy email address using English letters only.' : 'E-posta oluştur. Akademi sistemine giriş için kurumsal bir e-posta adresi belirle. Türkçe karakter kullanma.', { title: isEn ? 'Listen' : 'Açıklamayı sesli dinle' })}
                </div>
                <input type="text" id="email-input" placeholder="${isEn ? 'cadet@academy.edu' : 'ornek@akademi.edu.tr'}" style="width: 100%; padding: 12px; background: #001a33; border: 2px solid #00f2ff; color: white; border-radius: 8px; font-size: 16px; margin-bottom: 20px;">
                <button id="btn-create-email" class="cyber-button" style="width: 100%; padding: 14px; background: #00f2ff; color: #000; font-weight: bold; border: none; border-radius: 10px; cursor: pointer;">${isEn ? 'CREATE ACCOUNT' : 'HESABI OLUŞTUR'}</button>
                <div id="email-error" style="color: #ff4444; margin-top: 10px; font-size: 12px;"></div>
            </div>
        `;
        this.showGuideMessage(isEn
            ? "Hi! First create a valid academy email address (English ASCII characters only)."
            : "Selam! Önce kendine güvenli bir e-posta adresi oluşturmalısın. Geçerli bir adres yaz!");

        const emailInput = document.getElementById('email-input');
        const emailError = document.getElementById('email-error');
        const submitEmail = () => {
            const result = validateEmailAddress(emailInput.value);

            if (result.valid) {
                this.userEmail = result.email;
                this.currentPhase = 2;
                this.showInboxPhase();
            } else {
                this.sound?.play('sfx_error', { volume: 0.5 });
                emailInput.style.borderColor = '#ff4444';
                emailError.innerText = result.error;
                this.showGuideMessage(result.guide, { isWarning: true, duration: 8000 });
                emailInput.focus();
            }
        };

        if (emailInput) {
            emailInput.focus();
            const stopProp = (e) => {
                e.stopPropagation();
                if (e.type === 'keydown' && e.key === 'Enter') {
                    e.preventDefault();
                    submitEmail();
                }
            };
            emailInput.addEventListener('keydown', stopProp);
            emailInput.addEventListener('keyup', stopProp);
            emailInput.addEventListener('keypress', stopProp);
            emailInput.addEventListener('input', () => {
                emailInput.style.borderColor = '#00f2ff';
                if (emailError.innerText) {
                    emailError.innerText = '';
                }
            });
        }

        document.getElementById('btn-create-email').onclick = submitEmail;
    }

    showInboxPhase() {
        const isEn = settingsService.getLang() === 'en';
        const stage = this.getOrEnsureMainStage();
        if (!stage) return;

        if (this.emails.length === 0) {
            this.emails = this.generateEmails();
        }

        stage.innerHTML = `
            <div id="email-app" style="position: absolute; top: 50%; left: calc(50% + 120px); transform: translate(-50%, -50%); width: min(560px, 92%); height: min(520px, 92%); background: rgba(0, 10, 20, 0.98); border: 2px solid #00f2ff; border-radius: 15px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 0 35px rgba(0, 242, 255, 0.25);">
                <!-- Header -->
                <div style="background: rgba(0, 242, 255, 0.1); padding: 10px 18px; border-bottom: 1px solid #00f2ff; display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 20px;">📬</span>
                        <span style="font-weight: bold; color: #00f2ff; font-size: 14px;">${isEn ? 'INBOX' : 'GELEN KUTUSU'} (${this.userEmail})</span>
                    </div>
                    <div id="email-score-badge" style="font-size: 12px; color: #f3ff00; font-weight: bold;">${isEn ? 'SCORE' : 'SKOR'}: ${this.score} | ${isEn ? 'REVIEWED' : 'İNCELENEN'}: ${this.processedCount}/${this.targetCount}</div>
                </div>
                
                <!-- Email List -->
                <div id="inbox-list" style="flex: 1; overflow-y: auto; padding: 6px;">
                    ${this.renderEmailList()}
                </div>
            </div>
        `;

        this.attachListListeners();
        this.showGuideMessage(isEn
            ? 'Welcome! Inspect your inbox emails. Mark phishing/risky ones as "NOT SAFE"!'
            : `Hoş geldin! Gelen kutusundaki e-postaları incele. Şüpheli olanları "GÜVENLİ DEĞİL" olarak işaretle!`);
    }

    renderEmailList() {
        return this.emails.map((email, idx) => {
            if (email.processed) return '';
            return `
                <div class="email-row" data-idx="${idx}" style="display: flex; align-items: center; padding: 10px 14px; border-bottom: 1px solid rgba(0,242,255,0.1); cursor: pointer; transition: background 0.2s; background: rgba(255,255,255,0.03);">
                    <div style="margin-right: 10px; font-size: 18px;">✉️</div>
                    <div style="width: 140px; font-weight: bold; color: #f3ff00; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 13px;">${email.sender}</div>
                    <div style="flex: 1; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-right: 10px; font-size: 13px;">${email.subject}</div>
                    <div style="color: #888; font-size: 11px; flex-shrink: 0;">Bugün</div>
                </div>
            `;
        }).join('');
    }

    attachListListeners() {
        const rows = document.querySelectorAll('.email-row');
        rows.forEach(row => {
            row.onclick = () => {
                const idx = parseInt(row.getAttribute('data-idx'));
                this.showEmailDetail(this.emails[idx], idx);
            };
            row.onmouseover = () => row.style.background = 'rgba(0, 242, 255, 0.1)';
            row.onmouseout = () => row.style.background = 'rgba(255, 255, 255, 0.03)';
        });
    }

    showEmailDetail(email, index) {
        const overlay = document.getElementById('ui-overlay');
        const detailHtml = `
            <div id="email-detail-overlay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.75); display: flex; justify-content: center; align-items: center; z-index: 100; padding: 12px;">
                <div style="width: 94%; max-width: 470px; background: #001a33; border: 3px solid #f3ff00; border-radius: 15px; overflow: hidden; box-shadow: 0 0 40px rgba(243, 255, 0, 0.3);">
                    <div style="background: rgba(243, 255, 0, 0.1); padding: 10px 18px; border-bottom: 1px solid #f3ff00; display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: #f3ff00; font-weight: bold; font-size: 14px;">E-POSTA AYRINTISI</span>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            ${earButtonHTML(`Gönderen: ${email.sender}. Konu: ${email.subject}. Mesaj: ${email.body}`, { title: 'E-postayı sesli dinle' })}
                            <button id="close-detail" style="background: none; border: none; color: #ff4444; font-size: 22px; cursor: pointer; line-height: 1;">✕</button>
                        </div>
                    </div>
                    <div style="padding: 18px;">
                        <div style="margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px; font-size: 13px;">
                            <div style="margin-bottom: 5px;"><span style="color: #00f2ff; font-weight: bold;">GÖNDEREN:</span> ${email.sender}</div>
                            <div><span style="color: #00f2ff; font-weight: bold;">KONU:</span> ${email.subject}</div>
                        </div>
                        <div style="background: rgba(255,255,255,0.05); padding: 14px; border-radius: 8px; margin-bottom: 18px; line-height: 1.45; font-size: 13px; min-height: 80px; border-left: 4px solid #00f2ff; color: #eee;">
                            ${email.body}
                        </div>
                        <div style="display: flex; gap: 12px;">
                            <button id="btn-safe" class="cyber-button" style="flex: 1; background: #00e676; color: #000; border: none; font-weight: bold; padding: 10px;">${settingsService.getLang() === 'en' ? 'SAFE' : 'GÜVENLİ'}</button>
                            <button id="btn-risky" class="cyber-button" style="flex: 1; background: #ff1744; color: #fff; border: none; font-weight: bold; padding: 10px;">${settingsService.getLang() === 'en' ? 'NOT SAFE' : 'GÜVENLİ DEĞİL'}</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const app = document.getElementById('email-app');
        if (app) app.insertAdjacentHTML('beforeend', detailHtml);

        const closeBtn = document.getElementById('close-detail');
        if (closeBtn) {
            closeBtn.onclick = () => {
                speechService.stop();
                const det = document.getElementById('email-detail-overlay');
                if (det) det.remove();
            };
        }

        const btnSafe = document.getElementById('btn-safe');
        if (btnSafe) btnSafe.onclick = () => this.handleChoice(true, email, index);

        const btnRisky = document.getElementById('btn-risky');
        if (btnRisky) btnRisky.onclick = () => this.handleChoice(false, email, index);
    }

    handleChoice(choiceIsSafe, email, index) {
        speechService.stop();
        const isCorrect = (choiceIsSafe === email.isSafe);
        if (isCorrect) {
            this.updateScore(100);
            this.emails[index].processed = true;
            this.processedCount++;
            
            if (this.processedCount >= this.targetCount) {
                document.getElementById('ui-overlay').innerHTML = '';
                this.handleWin('email_expert');
            } else {
                if (settingsService.isTeamMode()) {
                    const nextPlayer = settingsService.switchTurn();
                    settingsService.announce(settingsService.getLang() === 'en' ? `Turn: ${nextPlayer}` : `Sıra: ${nextPlayer}`);
                }
                this.showInboxPhase(); // Re-render list
            }
        } else {
            this.updateScore(-50);
            if (!settingsService.isLowGraphics()) {
                this.cameras.main.shake(200, 0.01);
            }
            const isEn = settingsService.getLang() === 'en';
            const scoreEl = document.getElementById('email-score-badge');
            if (scoreEl) {
                scoreEl.textContent = `${isEn ? 'SCORE' : 'SKOR'}: ${this.score} | ${isEn ? 'REVIEWED' : 'İNCELENEN'}: ${this.processedCount}/${this.targetCount}`;
            }
            const warningText = isEn
                ? `Wrong decision! This email was actually ${email.isSafe ? 'safe.' : 'harmful / suspicious.'}`
                : `Hatalı karar! Bu e-posta ${email.isSafe ? 'güvenliydi.' : 'zararlıydı/şüpheliydi.'}`;
            this.showGuideMessage(warningText, { isWarning: true, duration: 7500 });
            const det = document.getElementById('email-detail-overlay');
            if (det) det.remove();
        }
    }

    generateEmails() {
        const safeTemplates = [
            { sender: 'destek@akademi.edu.tr', subject: 'Ders Programı', body: 'Yeni siber güvenlik ders programınız ektedir. Lütfen saatleri kontrol ediniz.' },
            { sender: 'bilgi@bankaniz.com.tr', subject: 'Hesap Özeti', body: 'Nisan ayı hesap özetiniz dijital olarak hazırlandı. Güvenli bankacılık uygulamanızdan bakabilirsiniz.' },
            { sender: 'noreply@google.com', subject: 'Güvenlik Uyarısı', body: 'Yeni bir cihazdan hesabınıza giriş yapıldı. Bu siz değilseniz şifrenizi resmi kanallardan güncelleyin.' },
            { sender: 'okul@meb.gov.tr', subject: 'Gezi Bilgilendirmesi', body: 'Yarın yapılacak müze gezisi için izin belgelerinizi öğretmenlerinize teslim ediniz.' },
            { sender: 'kutuphane@okul.edu.tr', subject: 'Kitap Hatırlatma', body: 'Ödünç aldığınız "Siber Savunma" kitabının teslim süresi yarın sona ermektedir.' },
            { sender: 'ogretmen@akademi.edu.tr', subject: 'Ödev Geri Bildirimi', body: 'Son ödevinizde kaynakça kısmına daha fazla özen göstermelisiniz. İyi çalışmalar.' },
            { sender: 'bilgi@universite.edu.tr', subject: 'Seminer Daveti', body: 'Yarın konferans salonunda yapılacak olan Yapay Zeka seminerine davetlisiniz.' },
            { sender: 'veli@okulailesi.com', subject: 'Toplantı Gündemi', body: 'Hafta sonu yapılacak olan veli toplantısı gündem maddeleri ektedir.' },
            { sender: 'muzik@platform.com', subject: 'Üyelik Bilgisi', body: 'Aboneliğiniz gelecek ay yenilenecektir. Mevcut planınızda bir değişiklik yoktur.' },
            { sender: 'etkinlik@belediye.gov.tr', subject: 'Bilim Şenliği', body: 'Şehrimizde düzenlenecek bilim şenliği için ücretsiz biletlerinizi alabilirsiniz.' }
        ];

        const riskyTemplates = [
            { sender: 'bedava-iphone@hediye-kazan.net', subject: 'TEBRİKLER!', body: 'Yeni iPhone kazandınız! Hemen bu bilinmeyen bağlantıya tıklayıp adres bilgilerinizi girin.' },
            { sender: 'admin@banka-onay-servis.ru', subject: 'HESABINIZ BLOKE OLDU', body: 'Güvenlik nedeniyle hesabınız kapatıldı. Açmak için kredi kartı bilgilerinizi doğrulayın.' },
            { sender: 'ptt-kargo@ptt-servis.xyz', subject: 'Teslimat Hatası', body: 'Paketiniz teslim edilemedi. 5 TL gümrük ücreti ödemek için aşağıdaki linki kullanın.' },
            { sender: 'ceo-ofis@sirket-mail.tk', subject: 'ACİL DOSYA', body: 'Bu gizli dosyayı hemen indirip çalıştırın ve bana rapor verin.' },
            { sender: 'security@micr0soft-alert.co', subject: 'VİRÜS TESPİT EDİLDİ', body: 'Bilgisayarınızda casus yazılım bulundu. Temizlemek için bu programı hemen kurun.' },
            { sender: 'instagram@destek-merkezi.info', subject: 'Telif Hakkı İhlali', body: 'Hesabınız 24 saat içinde kapatılacaktır. İtiraz etmek için şifrenizle giriş yapın.' },
            { sender: 'netflix@gmail-destek.com', subject: 'Ödeme Sorunu', body: 'Aylık ödemeniz alınamadı. Üyeliğinizin devamı için kart numaranızı güncelleyin.' },
            { sender: 'kanka123@hotmail.com', subject: 'Selam, bakar mısın?', body: 'Yeni numaram bu kanka. Eski resimlerimize bakmak için şu linke tıkla.' },
            { sender: 'bedava-para@kazanc-kapisi.pw', subject: 'Hızlı Kazanç Fırsatı', body: 'Günde 1000 TL kazanmak ister misin? Sadece bu formu doldur ve aramıza katıl.' },
            { sender: 'admin@update-system.bit', subject: 'Sistem Güncelleme', body: 'Windows kopyanızın süresi doldu. Ücretsiz lisans için bu dosyayı çalıştırın.' }
        ];

        let combined = [];
        safeTemplates.forEach(t => combined.push({ ...t, isSafe: true, processed: false }));
        riskyTemplates.forEach(t => combined.push({ ...t, isSafe: false, processed: false }));
        
        return Phaser.Utils.Array.Shuffle(combined);
    }

    shutdown() {
        speechService.stop();
        const overlay = document.getElementById('ui-overlay');
        if (overlay) {
            overlay.innerHTML = '';
            overlay.style.pointerEvents = 'none';
        }
        if (this.input?.keyboard) {
            this.input.keyboard.enabled = true;
        }
    }
}
