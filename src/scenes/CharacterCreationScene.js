import Phaser from 'phaser';
import { settingsService } from '../services/settingsService';
import { t } from '../services/i18nService';
import { createProfile, checkCodenameUnique, loginWithCodenameAndPassword, getLocalProfile } from '../services/authService';
import { audioService } from '../services/audioService';
import { openTeacherPanel } from '../services/teacherPanelService';
import { CuteFishAnimator, getFishTextureKey } from '../services/fishAppearance';

export class CharacterCreationScene extends Phaser.Scene {
    constructor() {
        super('CharacterCreationScene');
        this.selectedColor = 'blue';
        this.selectedType = 'standard';
    }

    create() {
        // Start background ambient music
        audioService.playBGM();

        // If user already has a profile, jump straight to Hub
        const existing = getLocalProfile();
        if (existing && existing.codename) {
            this.scene.start('HubScene');
            return;
        }

        const { width, height } = this.cameras.main;

        this.bgMain = this.add.image(width / 2, height / 2, 'bg_main').setDisplaySize(width, height);
        this.bgCliffs = this.add.tileSprite(width / 2, height / 2, width, height, 'bg_cliffs');
        this.bgCliffs.setAlpha(0.6).setScale(1.2);

        const lowGfx = settingsService.isLowGraphics();
        if (!lowGfx) {
            this.createBubbles(width, height);
        }
        this.createSeaweed(width, height);

        const previewX = width * 0.7;
        const previewY = height / 2;
        
        this.glow = this.add.circle(previewX, previewY, 150, 0x00f2ff, 0.2);
        if (lowGfx) {
            this.glow.setVisible(false);
        } else {
            this.tweens.add({ targets: this.glow, scale: 1.15, alpha: 0.3, duration: 2000, yoyo: true, loop: -1 });
        }
        
        this.fishPreview = this.add.sprite(previewX, previewY, getFishTextureKey({ color: this.selectedColor, type: this.selectedType }));
        this.fishPreview.setDisplaySize(210, 210);
        this.fishAnimator = new CuteFishAnimator(this, this.fishPreview, { color: this.selectedColor, type: this.selectedType }, 210);
        
        if (!lowGfx) {
            this.tweens.add({ targets: this.fishPreview, y: previewY - 30, duration: 2500, ease: 'Sine.easeInOut', yoyo: true, loop: -1 });
        }

        this.setupUI();

        this.onSettingsChanged = () => {
            if (!this.scene) return;
            const lowGfxNow = settingsService.isLowGraphics();
            if (this.glow) this.glow.setVisible(!lowGfxNow);
            if (this.scene.isActive() || this.scene.isPaused()) {
                this.setupUI();
            }
        };
        window.addEventListener('caq-settings-changed', this.onSettingsChanged);
        this.events.once('shutdown', () => {
            window.removeEventListener('caq-settings-changed', this.onSettingsChanged);
        });
    }

    createSeaweed(width, height) {
        this.seaweedGroup = this.add.group();
        const frames = ['background_seaweed_a', 'background_seaweed_b', 'background_seaweed_c'];
        for (let i = 0; i < 6; i++) {
            let sw = this.add.image(Phaser.Math.Between(0, width), height - 60, 'fish_atlas', Phaser.Math.RND.pick(frames));
            sw.setAlpha(0.5).setScale(Phaser.Math.FloatBetween(2, 3)).setDepth(1);
            this.seaweedGroup.add(sw);
        }
    }

    createBubbles(width, height) {
        this.time.addEvent({
            delay: 600,
            callback: () => {
                const x = Phaser.Math.Between(0, width);
                const bubble = this.add.image(x, height + 50, 'fish_atlas', 'bubble_a');
                bubble.setScale(Phaser.Math.FloatBetween(0.3, 0.6)).setAlpha(0.4);
                this.tweens.add({ targets: bubble, y: -100, x: x + Phaser.Math.Between(-50, 50), duration: Phaser.Math.Between(6000, 10000), onComplete: () => bubble.destroy() });
            },
            loop: true
        });
    }

    setupUI() {
        const isEn = settingsService.getLang() === 'en';
        const overlay = document.getElementById('ui-overlay');
        overlay.innerHTML = `
            <div class="hud-panel" style="position: absolute; top: calc(50% + 42px); left: 10%; transform: translateY(-50%); width: 390px; max-height: calc(100vh - 100px); overflow-y: auto; padding: 35px; background: rgba(0, 15, 30, 0.95); border: 3px solid #00f2ff; border-radius: 20px; color: white; box-shadow: 0 0 30px rgba(0, 242, 255, 0.3);">
                <h1 style="margin-top: 0; color: #f3ff00; text-transform: uppercase; letter-spacing: 3px; border-bottom: 2px solid #00f2ff; padding-bottom: 15px; font-size: 26px;">${t('loginHeading')}</h1>
                
                <div style="margin: 15px 0;">
                    <label for="char-name" style="display: block; margin-bottom: 5px; font-weight: bold; color: #00f2ff;">${t('loginCodename')}</label>
                    <input type="text" id="char-name" class="cyber-input" style="width: 100%; padding: 12px; background: #001a33; border: 2px solid #00f2ff; color: white; border-radius: 8px; font-size: 18px;" placeholder="${t('loginCodenamePlaceholder')}" maxlength="15">
                </div>

                <div style="margin: 15px 0;">
                    <label for="student-password" style="display: block; margin-bottom: 5px; font-weight: bold; color: #00f2ff;">${t('loginPassword')}</label>
                    <input type="password" id="student-password" class="cyber-input" style="width: 100%; padding: 10px; background: #001a33; border: 2px solid #00f2ff; color: white; border-radius: 8px;" placeholder="${t('loginPasswordPlaceholder')}">
                </div>
                <div style="margin: 12px 0;">
                    <label for="char-type" style="display: block; margin-bottom: 5px; font-weight: bold; color: #00f2ff;">${t('loginFishType')}</label>
                    <select id="char-type" class="cyber-input" style="width: 100%; padding: 10px; background: #001a33; border: 2px solid #00f2ff; color: white; border-radius: 8px; cursor: pointer;">
                        <option value="standard">${isEn ? 'Cyber Fish' : 'Siber Balık'}</option>
                        <option value="puffer">${isEn ? 'Puffer Fish' : 'Balon Balığı'}</option>
                        <option value="angler">${isEn ? 'Angler Fish' : 'Fener Balığı'}</option>
                        <option value="clown">${isEn ? 'Clown Fish' : 'Palyaço Balığı'}</option>
                    </select>
                </div>
                <div style="margin: 12px 0;">
                    <label style="display: block; margin-bottom: 8px; font-weight: bold; color: #00f2ff;">${t('loginFishColor')}</label>
                    <div id="login-color-picker" style="display: flex; gap: 10px; flex-wrap: wrap;">
                        ${['blue', 'green', 'orange', 'red', 'pink', 'brown', 'grey'].map(c =>
                            `<button type="button" class="color-btn" data-color="${c}" aria-label="${isEn ? 'Color' : 'Renk'}: ${c}" style="width: 30px; height: 30px; border-radius: 50%; background: ${c}; cursor: pointer; border: 3px solid transparent; transition: all 0.2s;"></button>`
                        ).join('')}
                    </div>
                </div>
                <button id="btn-save" class="cyber-button" style="width: 100%; padding: 14px; background: #f3ff00; color: #001a33; border: none; font-weight: bold; font-size: 18px; border-radius: 10px; cursor: pointer; margin-top: 10px;">${t('loginSubmit')}</button>
                <button id="btn-teacher-access" type="button" class="header-button" style="width: 100%; margin-top: 10px;">${t('loginTeacherAccess')}</button>
                <div id="status-msg" style="margin-top: 10px; text-align: center; font-size: 13px; color: #f3ff00;"></div>
            </div>
        `;

        this.input.keyboard?.clearCaptures?.();
        ['char-name', 'student-password'].forEach((id) => {
            const input = document.getElementById(id);
            if (!input) return;
            const stopGameKeyboard = (event) => event.stopImmediatePropagation();
            ['keydown', 'keyup', 'keypress'].forEach((type) => input.addEventListener(type, stopGameKeyboard, true));
        });

        const fishTypeInput = document.getElementById('char-type');
        if (fishTypeInput) {
            fishTypeInput.value = this.selectedType;
            fishTypeInput.onchange = (event) => {
                this.selectedType = event.target.value;
                this.updatePreview();
            };
        }

        this.updateColorSelection();
        document.querySelectorAll('#login-color-picker .color-btn').forEach(btn => {
            btn.onclick = () => {
                this.selectedColor = btn.dataset.color;
                this.updateColorSelection();
                this.updatePreview();
            };
        });

        document.getElementById('btn-teacher-access').onclick = () => openTeacherPanel();

        document.getElementById('btn-save').onclick = async () => {
            const name = document.getElementById('char-name').value.trim();
            const password = document.getElementById('student-password')?.value || '';
            const msg = document.getElementById('status-msg');
            if (!name) {
                msg.innerText = t('loginErrName');
                msg.style.color = '#ff6666';
                return;
            }
            if (password.length < 6) {
                msg.innerText = t('loginErrPass');
                msg.style.color = '#ff6666';
                return;
            }

            msg.innerText = t('loginChecking');
            msg.style.color = '#f3ff00';

            try {
                const isUnique = await checkCodenameUnique(name);
                let profile;
                if (isUnique) {
                    const profileData = { color: this.selectedColor, type: this.selectedType };
                    profile = await createProfile(name, 'fish', profileData, password);
                } else {
                    profile = await loginWithCodenameAndPassword(name, password);
                }

                if (profile) {
                    msg.innerText = t('loginSuccess');
                    msg.style.color = '#00ff00';
                    this.time.delayedCall(500, () => {
                        overlay.innerHTML = '';
                        this.scene.start('HubScene');
                    });
                }
            } catch (error) {
                msg.innerText = error.code === 'auth/invalid-credential'
                    ? t('loginErrAuth')
                    : t('loginErrGeneric');
                msg.style.color = '#ff6666';
            }
        };
    }

    updateColorSelection() {
        document.querySelectorAll('.color-btn').forEach(btn => {
            if (btn.dataset.color === this.selectedColor) {
                btn.style.borderColor = 'white';
                btn.style.transform = 'scale(1.2)';
            } else {
                btn.style.borderColor = 'transparent';
                btn.style.transform = 'scale(1)';
            }
        });
    }

    updatePreview() {
        if (this.fishPreview) {
            if (this.fishAnimator) {
                this.fishAnimator.fishData = { color: this.selectedColor, type: this.selectedType };
                this.fishAnimator.drawDecorations();
            } else {
                const textureKey = getFishTextureKey({ color: this.selectedColor, type: this.selectedType });
                this.fishPreview.setTexture(textureKey, 2);
                this.fishPreview.setDisplaySize(210, 210);
            }
        }
    }

    update() {
        this.fishAnimator?.update();
        if (settingsService.isLowGraphics()) return;
        this.bgCliffs.tilePositionX += 0.3;
        this.seaweedGroup.getChildren().forEach(sw => { sw.x -= 0.15; if (sw.x < -150) sw.x = 1174; });
    }
}
