import Phaser from 'phaser';
import { settingsService } from '../services/settingsService';
import { t, GAME_EN_META } from '../services/i18nService';
import { getLocalProfile, hasActiveMemberSession } from '../services/authService';
import { uiService } from '../services/uiService';
import { audioService } from '../services/audioService';
import { onboardingService } from '../services/onboardingService';
import { speechService, earButtonHTML } from '../services/speechService';
import { CuteFishAnimator, getFishTextureKey } from '../services/fishAppearance';

export class HubScene extends Phaser.Scene {
    constructor() {
        super('HubScene');
        this.activeBubble = null;
    }

    create() {
        if (!hasActiveMemberSession()) {
            settingsService.announce(t('loginRequiredMsg'));
            this.scene.start('CharacterCreationScene');
            return;
        }
        // Start background ambient music
        audioService.playBGM();

        const { width, height } = this.cameras.main;
        const profile = getLocalProfile();
        const fishData = profile?.metaData || { color: 'blue', type: 'standard' };

        // 1. Backgrounds
        const lowGfx = settingsService.isLowGraphics();
        this.bgMain = this.add.image(width / 2, height / 2, 'bg_main').setDisplaySize(width, height);
        this.bgCliffs = this.add.tileSprite(width / 2, height / 2, width, height, 'bg_cliffs');
        this.bgCliffs.setAlpha(lowGfx ? 0.35 : 0.6).setScale(1.2).setDepth(0);

        this.createSeaweed(width, height);
        if (!lowGfx) {
            this.createBubbles(width, height);
        }

        // 2. Player Fish
        this.player = this.physics.add.sprite(width / 2, 240, this.getFishFrame(fishData));
        this.player.setCollideWorldBounds(true);
        this.player.setDisplaySize(96, 96);
        this.player.setDrag(1000);
        this.player.setDepth(10);
        this.fishAnimator = new CuteFishAnimator(this, this.player, fishData, 96);

        // Click on avatar to manually trigger onboarding guide
        this.player.setInteractive({ useHandCursor: true });
        this.player.on('pointerdown', (pointer, localX, localY, event) => {
            if (event && event.stopPropagation) event.stopPropagation();
            onboardingService.start(true);
        });

        // 3. Mini-Games
        this.isLaunchingScene = false;
        this.baitGroup = this.physics.add.group();
        this.createBaits(profile);

        // 4. Collision
        this.physics.add.overlap(this.player, this.baitGroup, (player, bait) => {
            if (this.isLaunchingScene) return;
            const sceneKey = bait.getData('scene');
            if (sceneKey) {
                this.isLaunchingScene = true;
                speechService.stop();
                this.scene.start(sceneKey);
            }
        });

        // 5. Speech Bubble
        const hubGreeting = t('hubSpeech');
        this.createSpeechBubble(hubGreeting);
        settingsService.announce(hubGreeting);

        // 6. Global UI Integration
        uiService.setCurrentScene(this.scene.key);
        uiService.updateHeader();
        
        // Listen for global fish updates
        this.onFishUpdated = () => this.updatePlayerSprite();
        window.addEventListener('fish-updated', this.onFishUpdated);
        this.onSettingsChanged = () => {
            if (!this.scene) return;
            const lowGfxNow = settingsService.isLowGraphics();
            if (this.bgCliffs) this.bgCliffs.setAlpha(lowGfxNow ? 0.35 : 0.6);
            if (this.bubbleEvent) {
                this.bubbleEvent.paused = lowGfxNow;
            } else if (!lowGfxNow) {
                this.createBubbles(this.cameras.main.width, this.cameras.main.height);
            }
            if (Array.isArray(this.baitEntries)) {
                const isEn = settingsService.getLang() === 'en';
                this.baitEntries.forEach((entry) => {
                    const displayName = (isEn && GAME_EN_META[entry.room.scene]?.name) ? GAME_EN_META[entry.room.scene].name : entry.room.name;
                    let txt = displayName.toLocaleUpperCase(isEn ? 'en-US' : 'tr-TR');
                    if (entry.isCompleted) {
                        const scoreLine = entry.hasSavedScore
                            ? `⭐ ${entry.savedScore} ${isEn ? 'Pts' : 'Puan'}`
                            : (isEn ? '✓ Completed' : '✓ Tamamlandı');
                        txt = `${txt}\n${scoreLine}`;
                    }
                    entry.title.setText(txt);
                });
            }
        };
        window.addEventListener('caq-settings-changed', this.onSettingsChanged);
        this.events.once('shutdown', () => {
            window.removeEventListener('fish-updated', this.onFishUpdated);
            window.removeEventListener('caq-settings-changed', this.onSettingsChanged);
        });

        // 7. Controls (Arrow keys + WASD)
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D', true, false);

        // 8. Onboarding Trigger Check (First login or completed_games == 0)
        this.time.delayedCall(600, () => {
            onboardingService.start(false);
        });
    }

    getFishFrame(fishData) {
        return getFishTextureKey(fishData);
    }

    updatePlayerSprite() {
        const profile = getLocalProfile();
        if (this.player && this.player.active && profile?.metaData) {
            if (this.fishAnimator) {
                this.fishAnimator.fishData = { ...profile.metaData };
                this.fishAnimator.drawDecorations();
            } else {
                this.player.setTexture(this.getFishFrame(profile.metaData), 2);
                this.player.setDisplaySize(96, 96);
            }
        }
    }

    createSpeechBubble(text) {
        if (this.activeBubble) {
            this.activeBubble.destroy();
            this.activeBubble = null;
        }

        const bubbleX = this.player ? this.player.x : 640;
        const bubbleY = this.player ? this.player.y - 85 : 150;

        if (this.game?.domContainer) {
            this.game.domContainer.style.zIndex = '25';
        }

        this.activeBubble = this.add.dom(bubbleX, bubbleY).createFromHTML(`
            <div class="container arrow-down" style="--arrow-left: calc(50% - 11px);">
                <div class="tts-bubble-row">
                    <span>${text}</span>
                    ${earButtonHTML(text, { extraClass: 'tts-light', title: 'Konuşmayı dinle' })}
                </div>
            </div>
        `);
        this.activeBubble.setDepth(200);

        if (this.bubbleTimer) this.bubbleTimer.remove(false);
        const scheduleHide = (delayMs = 8000) => {
            if (this.bubbleTimer) this.bubbleTimer.remove(false);
            this.bubbleTimer = this.time.delayedCall(delayMs, () => {
                if (this.activeBubble) {
                    this.tweens.add({
                        targets: this.activeBubble,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => {
                            if (this.activeBubble) {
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
            earBtn.addEventListener('click', () => scheduleHide(15000));
        }
        scheduleHide(8000);
    }

    createBaits(profile) {
        const { width } = this.cameras.main;
        const skills = this.cache.json.get('skills');
        const spacing = (width - 300) / (skills.rooms.length - 1);

        this.baitEntries = [];
        skills.rooms.forEach((room, index) => {
            const isCompleted = Boolean(profile?.completedGames?.includes(room.scene));
            const savedScore = profile?.gameScores?.[room.scene];
            const hasSavedScore = typeof savedScore === 'number';
            const x = 150 + (index * spacing);
            const targetY = Phaser.Math.Between(390, 595);

            const line = this.add.graphics();
            line.lineStyle(isCompleted ? 2 : 3, isCompleted ? 0x64748b : 0xffffff, isCompleted ? 0.25 : 0.85);
            line.lineBetween(x, 0, x, targetY);

            const baitContainer = this.add.container(x, targetY);
            const glow = this.add.circle(0, 0, isCompleted ? 52 : 66, isCompleted ? 0x64748b : 0xf3ff00, isCompleted ? 0.12 : 0.32);
            const hook = this.add.circle(0, 0, 18, isCompleted ? 0x64748b : 0xf3ff00)
                .setStrokeStyle(isCompleted ? 2 : 3, isCompleted ? 0x94a3b8 : 0xffffff);

            const isEn = settingsService.getLang() === 'en';
            const roomDisplayName = (isEn && GAME_EN_META[room.scene]?.name) ? GAME_EN_META[room.scene].name : room.name;
            let labelText = roomDisplayName.toLocaleUpperCase(isEn ? 'en-US' : 'tr-TR');
            if (isCompleted) {
                const scoreLine = hasSavedScore
                    ? `⭐ ${savedScore} ${isEn ? 'Pts' : 'Puan'}`
                    : (isEn ? '✓ Completed' : '✓ Tamamlandı');
                labelText = `${labelText}\n${scoreLine}`;
            }

            const title = this.add.text(0, 58, labelText, {
                fontSize: '13px',
                fill: isCompleted ? '#94a3b8' : '#f3ff00',
                fontStyle: 'bold',
                backgroundColor: isCompleted ? 'rgba(10,18,30,0.85)' : 'rgba(0,10,20,0.95)',
                padding: { x: 10, y: 7 },
                align: 'center',
                wordWrap: { width: 150 },
                stroke: '#000000',
                strokeThickness: 4
            }).setOrigin(0.5);

            baitContainer.add([glow, hook, title]);
            this.physics.world.enable(baitContainer);
            baitContainer.body.setAllowGravity(false);
            baitContainer.body.setSize(52, 52);
            baitContainer.body.setOffset(-26, -26);
            baitContainer.setData('scene', room.scene);
            this.baitGroup.add(baitContainer);
            this.baitEntries.push({ room, isCompleted, hasSavedScore, savedScore, title });

            if (isCompleted) {
                baitContainer.setAlpha(0.55);
            } else {
                baitContainer.setAlpha(1);
                if (!settingsService.isLowGraphics()) {
                    this.tweens.add({
                        targets: glow,
                        scale: 1.18,
                        alpha: 0.45,
                        duration: 1100,
                        ease: 'Sine.easeInOut',
                        yoyo: true,
                        repeat: -1
                    });
                }
            }

            if (!settingsService.isLowGraphics()) {
                this.tweens.add({
                    targets: [baitContainer, line],
                    y: '+=20', duration: 2000 + Math.random() * 1000, ease: 'Sine.easeInOut', yoyo: true, loop: -1
                });
            }
        });
    }

    createSeaweed(width, height) {
        this.seaweedGroup = this.add.group();
        const frames = ['background_seaweed_a', 'background_seaweed_b', 'background_seaweed_c'];
        for (let i = 0; i < 8; i++) {
            let sw = this.add.image(Phaser.Math.Between(0, width), height - 80, 'fish_atlas', Phaser.Math.RND.pick(frames));
            sw.setAlpha(0.4).setScale(Phaser.Math.FloatBetween(2, 3.5)).setDepth(2);
            this.seaweedGroup.add(sw);
        }
    }

    createBubbles(width, height) {
        if (this.bubbleEvent) return;
        this.bubbleEvent = this.time.addEvent({
            delay: 400,
            callback: () => {
                if (settingsService.isLowGraphics()) return;
                const x = Phaser.Math.Between(0, width);
                const bubble = this.add.image(x, height + 50, 'fish_atlas', 'bubble_a');
                bubble.setScale(Phaser.Math.FloatBetween(0.3, 0.8)).setAlpha(0.4).setDepth(1);
                this.tweens.add({ targets: bubble, y: -100, x: x + Phaser.Math.Between(-60, 60), duration: Phaser.Math.Between(5000, 10000), onComplete: () => bubble.destroy() });
            },
            loop: true
        });
    }

    update(time, delta) {
        const body = this.player ? this.player.body : null;
        if (!body) return;
        this.fishAnimator?.update();
        body.setVelocity(0);

        // Pause controls during active onboarding guide
        if (window.isOnboardingActive) {
            return;
        }

        const speed = 350;

        let isMoving = false;
        if (this.cursors.left.isDown || this.wasd?.A?.isDown) { body.setVelocityX(-speed); this.player.setFlipX(true); isMoving = true; }
        else if (this.cursors.right.isDown || this.wasd?.D?.isDown) { body.setVelocityX(speed); this.player.setFlipX(false); isMoving = true; }

        if (this.cursors.up.isDown || this.wasd?.W?.isDown) { body.setVelocityY(-speed); isMoving = true; }
        else if (this.cursors.down.isDown || this.wasd?.S?.isDown) { body.setVelocityY(speed); isMoving = true; }

        if (isMoving && (!this.lastMoveSoundTime || time - this.lastMoveSoundTime > 400)) {
            this.sound.play('sfx_swim', { volume: 0.25 });
            this.lastMoveSoundTime = time;
        }

        if (this.activeBubble && this.player) {
            this.activeBubble.x = Phaser.Math.Clamp(this.player.x, 170, 1110);
            this.activeBubble.y = Math.max(120, this.player.y - 85);
        }

        if (!settingsService.isLowGraphics()) {
            this.bgCliffs.tilePositionX += 0.4;
            this.seaweedGroup.getChildren().forEach(sw => { sw.x -= 0.2; if (sw.x < -200) sw.x = 1224; });
        }
    }
}
