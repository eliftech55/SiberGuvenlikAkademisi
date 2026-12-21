import Phaser from 'phaser';
import { getLocalProfile, awardBadge, completeGame, hasActiveMemberSession } from '../../services/authService';
import { uiService } from '../../services/uiService';
import { audioService } from '../../services/audioService';
import { earButtonHTML } from '../../services/speechService';
import { applyFishAppearance, getFishTextureKey } from '../../services/fishAppearance';
import { settingsService } from '../../services/settingsService';
import { t, GAME_EN_META } from '../../services/i18nService';

export class MiniGameScene extends Phaser.Scene {
    constructor(key) {
        super(key);
        this.gameId = key.toLowerCase();
        this.activeBubble = null;
        this.bubbleTimer = null;
        this.bubbleTween = null;
    }

    init() {
        if (!hasActiveMemberSession()) {
            settingsService.announce(t('loginRequiredMsg'));
            this.time.delayedCall(0, () => this.scene.start('CharacterCreationScene'));
            return;
        }
        this.score = 0;
        this.isGameOver = false;
        this.activeBubble = null;
        this.bubbleTimer = null;
        this.bubbleTween = null;
        uiService.setCurrentScene(this.scene.key);
        uiService.updateHeader();
    }

    createBaseUI(title) {
        // Ensure background music continues seamlessly in minigames
        audioService.playBGM();

        const { width, height } = this.cameras.main;
        const profile = getLocalProfile();
        const fishData = profile?.metaData || { color: 'blue', type: 'standard' };
        
        // 1. Parallax Background Layers (Matching HubScene)
        const lowGfx = settingsService.isLowGraphics();
        this.bgMain = this.add.image(width / 2, height / 2, 'bg_main').setDisplaySize(width, height);
        this.bgCliffs = this.add.tileSprite(width / 2, height / 2, width, height, 'bg_cliffs');
        this.bgCliffs.setAlpha(lowGfx ? 0.25 : 0.5).setScale(1.2).setDepth(0);
        
        this.createSeaweed(width, height);
        if (!lowGfx) {
            this.createBubbles(width, height);
        }

        const SAFE_TOP = 70; // Header is 60px
        
        // 2. Header (Minimal background for Phaser text overlay if needed)
        this.add.rectangle(0, 0, width, 60, 0x1a1a2e, 0.4).setOrigin(0).setDepth(100);
        
        // 3. Score (Positioned below global header)
        this.scoreText = this.add.text(width - 20, SAFE_TOP + 20, `${t('scorePrefix')} 0`, {
            fontSize: '22px', fill: '#f3ff00', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
        }).setOrigin(1, 0.5).setDepth(101);

        // 4. Fish Guide (Animated sprite with tail wag + eye blink)
        const textureKey = getFishTextureKey(fishData);

        this.guideFish = this.add.sprite(100, height - 100, textureKey, 2);
        this.guideFish.setDisplaySize(96, 96).setDepth(100);
        applyFishAppearance(this, this.guideFish, fishData, 96);
        if (!lowGfx) {
            this.tweens.add({
                targets: this.guideFish,
                y: height - 120,
                duration: 2000,
                yoyo: true,
                loop: -1
            });
        }

        this.onFishUpdated = () => {
            const latestProfile = getLocalProfile();
            if (this.guideFish && this.guideFish.active && latestProfile?.metaData) {
                const w = this.guideFish.displayWidth || 96;
                applyFishAppearance(this, this.guideFish, latestProfile.metaData, w);
            }
        };
        window.addEventListener('fish-updated', this.onFishUpdated);
        this.events.once('shutdown', () => {
            window.removeEventListener('fish-updated', this.onFishUpdated);
        });

        // 4. Fish Guide (As requested)
    }

    createBubbles(width, height) {
        this.time.addEvent({
            delay: 1000,
            callback: () => {
                const x = Phaser.Math.Between(0, width);
                const bubble = this.add.image(x, height + 50, 'fish_atlas', 'bubble_a');
                bubble.setScale(Phaser.Math.FloatBetween(0.2, 0.5)).setAlpha(0.3).setDepth(1);
                this.tweens.add({ targets: bubble, y: -100, x: x + Phaser.Math.Between(-50, 50), duration: Phaser.Math.Between(6000, 10000), onComplete: () => bubble.destroy() });
            },
            loop: true
        });
    }

    createSeaweed(width, height) {
        this.seaweedGroup = this.add.group();
        const frames = ['background_seaweed_a', 'background_seaweed_b', 'background_seaweed_c'];
        for (let i = 0; i < 6; i++) {
            let sw = this.add.image(Phaser.Math.Between(0, width), height - 80, 'fish_atlas', Phaser.Math.RND.pick(frames));
            sw.setAlpha(0.4).setScale(Phaser.Math.FloatBetween(2, 3)).setDepth(2);
            this.seaweedGroup.add(sw);
        }
    }

    showGuideMessage(text, options = {}) {
        if (this.bubbleTimer) {
            this.bubbleTimer.remove(false);
            this.bubbleTimer = null;
        }
        if (this.bubbleTween) {
            this.bubbleTween.stop();
            this.bubbleTween = null;
        }
        if (this.activeBubble) {
            this.activeBubble.destroy();
            this.activeBubble = null;
        }

        // Ensure Phaser's DOM container renders above #ui-overlay (z-index: 10)
        if (this.game?.domContainer) {
            this.game.domContainer.style.zIndex = '25';
        }

        this.sound.play('sfx_bubble', { volume: 0.6 });
        settingsService.announce(text);

        const bx = this.guideFish ? Phaser.Math.Clamp(this.guideFish.x, 165, this.cameras.main.width - 165) : 170;
        const by = this.guideFish ? Phaser.Math.Clamp(this.guideFish.y - 68, 180, this.cameras.main.height - 40) : 550;
        const arrowOffset = this.guideFish ? Phaser.Math.Clamp(Math.round(this.guideFish.x - bx), -90, 90) : 0;
        const bubbleClass = options.isWarning ? 'container arrow-down warning-bubble' : 'container arrow-down';

        this.activeBubble = this.add.dom(bx, by).createFromHTML(`
            <div class="${bubbleClass}" style="--arrow-left: calc(50% + ${arrowOffset}px - 11px);">
                <div class="tts-bubble-row">
                    <span>${text}</span>
                    ${earButtonHTML(text, { extraClass: 'tts-light', title: 'Konuşmayı dinle' })}
                </div>
            </div>
        `);
        this.activeBubble.setOrigin(0.5, 1);
        this.activeBubble.setDepth(200);

        const scheduleFade = (delayMs) => {
            if (this.bubbleTimer) {
                this.bubbleTimer.remove(false);
                this.bubbleTimer = null;
            }
            this.bubbleTimer = this.time.delayedCall(delayMs, () => {
                this.bubbleTimer = null;
                if (this.activeBubble) {
                    const bubbleToFade = this.activeBubble;
                    this.bubbleTween = this.tweens.add({
                        targets: bubbleToFade,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => {
                            this.bubbleTween = null;
                            if (this.activeBubble === bubbleToFade) {
                                this.activeBubble.destroy();
                                this.activeBubble = null;
                            }
                        }
                    });
                }
            });
        };

        const earBtn = this.activeBubble.node?.querySelector('.tts-ear-btn');
        if (earBtn) {
            earBtn.addEventListener('click', () => scheduleFade(15000));
        }

        const duration = options.duration ?? 6000;
        scheduleFade(duration);
    }

    update() {
        if (!settingsService.isLowGraphics()) {
            if (this.bgCliffs) {
                this.bgCliffs.tilePositionX += 0.3;
            }
            
            if (this.seaweedGroup) {
                this.seaweedGroup.getChildren().forEach(sw => { 
                    sw.x -= 0.15; 
                    if (sw.x < -200) sw.x = 1480; 
                });
            }
        }

        // If guide bubble exists, keep it tracking the guide fish position accurately (both X and Y)
        if (this.activeBubble && this.guideFish) {
            this.activeBubble.x = Phaser.Math.Clamp(this.guideFish.x, 165, this.cameras.main.width - 165);
            this.activeBubble.y = Phaser.Math.Clamp(this.guideFish.y - 68, 180, this.cameras.main.height - 40);
        }
    }

    updateScore(amount) {
        this.score += amount;
        if (amount > 0) this.sound.play('sfx_correct', { volume: 0.5 });
        else this.sound.play('sfx_error', { volume: 0.5 });
        
        if (this.scoreText) this.scoreText.setText(`${t('scorePrefix')} ${this.score}`);
        if (settingsService.isTeamMode()) {
            settingsService.recordTeamContribution(amount, amount > 0);
        }
    }

    async handleWin(badgeId) {
        if (this.isGameOver) return;
        this.isGameOver = true;
        this.sound.play('sfx_correct', { volume: 0.8 });
        settingsService.announce(t('missionComplete'));

        const { width, height } = this.cameras.main;
        // Subtle overlay instead of solid black
        this.add.rectangle(0, height / 2 - 100, width, 200, 0x001528, 0.6).setOrigin(0, 0.5).setDepth(200);
        
        this.add.text(width / 2, height / 2 - 50, t('missionComplete'), { fontSize: '48px', fill: '#00f2ff', fontStyle: 'bold', stroke: '#000', strokeThickness: 8 }).setOrigin(0.5).setDepth(201);

        await completeGame(this.scene.key, this.score);
        if (badgeId) {
            await awardBadge(badgeId);
            const isEn = settingsService.getLang() === 'en';
            const badgeNames = {
                'email_expert': isEn ? GAME_EN_META.EmailSimulator.badgeName : 'E-posta Uzmanı',
                'privacy_pro': isEn ? GAME_EN_META.PrivacyConfigurator.badgeName : 'Gizlilik Ustası',
                'url_inspector': isEn ? GAME_EN_META.URLSurf.badgeName : 'URL Müfettişi',
                'phishing_hunter': isEn ? GAME_EN_META.PhishingPuzzle.badgeName : 'Oltalama Avcısı',
                'password_warden': isEn ? GAME_EN_META.TreasurePassword.badgeName : 'Şifre Muhafızı',
                'social_engineer': isEn ? GAME_EN_META.SocialEng.badgeName : 'Sosyal Dedektif',
                'cyber_bullying_guardian': isEn ? GAME_EN_META.CyberBullying.badgeName : 'Mercan Resifi Koruyucusu',
                'license_navigator': isEn ? GAME_EN_META.LicenseTypes.badgeName : 'Lisans Kaptanı',
                'ai_awareness_guardian': isEn ? GAME_EN_META.AIAwareness.badgeName : 'Yapay Zekâ Kaptanı',
                'firewall_guardian': isEn ? GAME_EN_META.MalwareFirewall.badgeName : 'Güvenlik Duvarı Koruyucusu'
            };
            const displayBadge = badgeNames[badgeId] || badgeId.toUpperCase();
            this.add.text(width / 2, height / 2 + 20, `${t('newBadgePrefix')} ${displayBadge}`, { fontSize: '24px', fill: '#f3ff00' }).setOrigin(0.5).setDepth(201);
        }

        this.time.delayedCall(3000, () => this.scene.start('HubScene'));
    }
}
