import { MiniGameScene } from './MiniGameScene';
import { speechService, earButtonHTML } from '../../services/speechService';
import { applyFishAppearance, getFishTextureKey } from '../../services/fishAppearance';
import { settingsService } from '../../services/settingsService';

export class URLSurf extends MiniGameScene {
    constructor() {
        super('URLSurf');
    }

    create() {
        const isEn = settingsService.getLang() === 'en';
        this.createBaseUI(isEn ? 'URL Surf Game' : 'URL Sörfü');
        const { width, height } = this.cameras.main;

        // Reset and Prep Guide Fish
        this.tweens.killTweensOf(this.guideFish);
        this.physics.add.existing(this.guideFish);
        this.guideFish.setPosition(150, height / 2);
        this.guideFish.body.setAllowGravity(false);
        this.guideFish.setDepth(2000);

        // Physics World Bounds (Accounting for Top Header)
        this.physics.world.setBounds(0, 75, width, height - 75);
        this.guideFish.body.setCollideWorldBounds(true);

        // Level & Stats
        this.lives = 3;
        this.currentLevel = 1;
        this.badUrlsHit = 0;
        this.totalBadNeeded = 5;
        this.score = 0;
        this.isGameOver = false;
        this.isBriefing = true;
        this.briefingInterval = null;
        this.lastFired = 0;

        // UI (Shifted down to avoid header)
        const isEnUI = settingsService.getLang() === 'en';
        this.levelText = this.add.text(width / 2, 110, isEnUI ? 'LEVEL: 1' : 'SEVİYE: 1', { fontSize: '24px', fill: '#00f2ff', fontStyle: 'bold' }).setOrigin(0.5).setDepth(2100);
        this.progressText = this.add.text(width / 2, 140, isEnUI ? `Target: 0/${this.totalBadNeeded} Harmful URLs` : `Hedef: 0/${this.totalBadNeeded} Zararlı URL`, { fontSize: '18px', fill: '#ffffff' }).setOrigin(0.5).setDepth(2100);
        this.livesText = this.add.text(width - 220, 120, isEnUI ? 'LIVES: ❤️❤️❤️' : 'CAN: ❤️❤️❤️', { fontSize: '22px', fill: '#ff0000', fontStyle: 'bold' }).setDepth(2100);

        // Controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D');
        this.spaceBar = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        // Groups
        this.urlGroup = this.physics.add.group();
        this.laserGroup = this.physics.add.group();

        // Global Collisions
        this.physics.add.overlap(this.laserGroup, this.urlGroup, (laser, target) => this.handleHit(laser, target));
        this.physics.add.overlap(this.guideFish, this.urlGroup, (player, target) => {
            // Check if player actually touched the FISH body, NOT the speech bubble above it!
            // target.y is the fish center. The speech bubble is at target.y - 65.
            const dy = Math.abs(player.y - target.y);
            const dx = Math.abs(player.x - target.x);
            // Only take damage if directly colliding with the fish body (not the bubble)
            if (dy < 32 && dx < 45) {
                this.handlePlayerCollision(target);
            }
        });

        this.urlTemplates = [
            { text: 'https://e-devlet.gov.tr', safe: true },
            { text: 'https://meb.gov.tr', safe: true },
            { text: 'https://okul.edu.tr', safe: true },
            { text: 'https://e-okul.meb.gov.tr', safe: true },
            { text: 'http://bedava-oyun.xyz', safe: false },
            { text: 'https://banka-onlayn.ru', safe: false },
            { text: 'oyun-indir.exe', safe: false },
            { text: 'bit.ly/bedava-hediye', safe: false },
            { text: 'http://bedava-roblox.tk', safe: false },
            { text: 'tinyurl.com/sana-ozel-hediye', safe: false }
        ];

        this.showPreGameBriefing();
    }

    showPreGameBriefing() {
        const overlay = document.getElementById('ui-overlay');
        if (!overlay) {
            this.startGameplay();
            return;
        }

        this.sound.play('sfx_bubble', { volume: 0.6 });
        let secondsLeft = 12;

        overlay.style.pointerEvents = 'all';
        overlay.innerHTML = `
            <div id="url-briefing-backdrop" style="position: absolute; inset: 0; background: rgba(0, 10, 24, 0.55); display: flex; align-items: center; justify-content: center; padding: 20px;">
                <div id="url-briefing-card" style="position: relative; max-width: 560px; width: 100%; background: #ffffff; color: #111827; border: 3px solid #00f2ff; border-radius: 16px; padding: 22px 26px; box-shadow: 0 12px 40px rgba(0, 242, 255, 0.35); text-align: left;">
                    <button id="btn-close-briefing" aria-label="Bilgilendirmeyi Kapat" title="Kapat ve Başla" style="position: absolute; top: 12px; right: 14px; background: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5; border-radius: 8px; width: 32px; height: 32px; font-size: 18px; font-weight: bold; cursor: pointer; line-height: 1;">✕</button>
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px; padding-right: 40px;">
                        <span style="font-size: 24px;">🐠</span>
                        <h3 style="margin: 0; color: #0369a1; font-size: 19px; flex: 1;">Siber Balık'tan Kısa Bilgi: URL Nedir?</h3>
                        ${earButtonHTML('', { targetSelector: '#url-briefing-body', title: 'Bilgilendirmeyi sesli dinle', extraClass: 'tts-light' })}
                    </div>
                    <div id="url-briefing-body">
                        <p style="font-size: 14px; line-height: 1.55; margin-bottom: 10px;">
                            <b>URL</b>, internette ziyaret ettiğimiz web sitelerinin adresidir (örneğin <code>https://meb.gov.tr</code>).
                        </p>
                        <ul style="font-size: 14px; line-height: 1.55; padding-left: 18px; margin-bottom: 14px;">
                            <li style="margin-bottom: 6px;"><b>Güvenilir Siteler (<code>https://</code>):</b> Güvenli ve şifreli bağlantılar <b>https</b> ile başlar ve resmi/bilinen alan adı uzantılarına sahiptir (<code>.gov.tr</code>, <code>.edu.tr</code> gibi). Oyunda <b>yeşil çerçeveli konuşma balonu</b> içinde görünürler; onlara ateş etme!</li>
                            <li><b>Güvenilir Olmayan Siteler:</b> Adres uzantıları farklı ve şüpheli olabilir (<code>.xyz</code>, <code>.tk</code>, <code>.ru</code>, <code>.exe</code> veya kısaltılmış bağlantılar) ve adres isimleri insanları kandırmaya dönük yazılabilir (ör. <i>banka-onlayn.ru</i>). Oyunda <b>kırmızı çerçeveli konuşma balonu</b> içindedirler; onları lazerinle temizle!</li>
                        </ul>
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; border-top: 1px solid #e5e7eb; padding-top: 12px;">
                        <span id="briefing-countdown" style="font-size: 13px; color: #475569; font-weight: 600;">Oyun ${secondsLeft} saniye içinde başlayacak...</span>
                        <button id="btn-start-urlsurf" style="background: #0284c7; color: #ffffff; border: none; border-radius: 10px; padding: 10px 18px; font-weight: 700; font-size: 14px; cursor: pointer;">KAPAT VE OYUNA BAŞLA</button>
                    </div>
                </div>
            </div>
        `;

        const finishBriefing = () => {
            if (!this.isBriefing) return;
            this.startGameplay();
        };

        const closeBtn = document.getElementById('btn-close-briefing');
        const startBtn = document.getElementById('btn-start-urlsurf');
        if (closeBtn) closeBtn.onclick = finishBriefing;
        if (startBtn) startBtn.onclick = finishBriefing;

        const ttsBriefingBtn = document.querySelector('#url-briefing-card .tts-ear-btn');
        if (ttsBriefingBtn) {
            ttsBriefingBtn.addEventListener('click', () => {
                if (this.briefingInterval) {
                    clearInterval(this.briefingInterval);
                    this.briefingInterval = null;
                }
                const countdownEl = document.getElementById('briefing-countdown');
                if (countdownEl) {
                    countdownEl.innerText = 'Sesli okuma açık — hazır olduğunda oyunu başlatabilirsin.';
                }
            });
        }

        this.briefingInterval = window.setInterval(() => {
            secondsLeft -= 1;
            const countdownEl = document.getElementById('briefing-countdown');
            if (secondsLeft <= 0) {
                finishBriefing();
            } else if (countdownEl) {
                countdownEl.innerText = `Oyun ${secondsLeft} saniye içinde başlayacak...`;
            }
        }, 1000);
    }

    startGameplay() {
        if (!this.isBriefing) return;
        this.isBriefing = false;
        speechService.stop();

        if (this.briefingInterval) {
            clearInterval(this.briefingInterval);
            this.briefingInterval = null;
        }

        const overlay = document.getElementById('ui-overlay');
        if (overlay) {
            overlay.innerHTML = '';
            overlay.style.pointerEvents = 'none';
        }

        const isEn = settingsService.getLang() === 'en';
        this.showGuideMessage(isEn
            ? "Blast red-framed harmful URLs with your laser! Press Space to fire."
            : "Kırmızı çerçeveli zararlı URL'leri lazerinle vur! Boşluk (Space) ile ateş et.");

        this.spawnEvent = this.time.addEvent({
            delay: 1800,
            callback: () => this.spawnTarget(),
            loop: true
        });
    }

    spawnTarget() {
        if (this.isGameOver) return;
        const { width, height } = this.cameras.main;
        const data = Phaser.Math.RND.pick(this.urlTemplates);
        const y = Phaser.Math.Between(120, height - 120);

        const container = this.add.container(width + 200, y);
        container.setDepth(1000);
        container.isSafeUrl = data.safe; // Use direct property for reliability

        const colors = ['blue', 'green', 'orange', 'red', 'pink'];
        const types = ['standard', 'puffer', 'angler', 'clown'];
        const color = Phaser.Math.RND.pick(colors);
        const type = Phaser.Utils.Array.GetRandom(types);
        const fish = this.add.sprite(0, 0, getFishTextureKey({ color, type }), 2).setFlipX(true);
        applyFishAppearance(this, fish, { color, type }, 84);

        const bubbleWidth = 240;
        const bubbleHeight = 45;
        const bubble = this.add.rectangle(0, -65, bubbleWidth, bubbleHeight, 0xffffff, 1);
        bubble.setStrokeStyle(5, data.safe ? 0x00ff00 : 0xff0000);
        
        const pointer = this.add.triangle(0, -42, -7, 0, 7, 0, 0, 8, data.safe ? 0x00ff00 : 0xff0000, 1);
        
        const text = this.add.text(0, -65, data.text, { fontSize: '14px', fill: '#000000', fontStyle: 'bold' }).setOrigin(0.5);
        container.add([fish, bubble, pointer, text]);

        this.physics.add.existing(container);
        container.body.setAllowGravity(false);
        // Cover container for laser hits (player collision specifically checks fish body distance)
        container.body.setSize(240, 110);
        container.body.setOffset(-120, -90);
        
        const duration = 7000 / (this.currentLevel * 0.8);
        
        // Horizontal swim movement
        this.tweens.add({
            targets: container,
            x: -300,
            duration: duration,
            onComplete: () => {
                if (container && container.active) {
                    if (container.isSafeUrl === false && !this.isGameOver) {
                        this.updateScore(-25);
                        this.showGuideMessage("Eyvah! Zararlı bir site siber okyanusa sızdı!");
                    } else if (container.isSafeUrl === true && !this.isGameOver) {
                        this.updateScore(10);
                    }
                    container.destroy();
                }
            }
        });

        // Vertical wavy movement so fish and speech bubble move up and down together!
        this.tweens.add({
            targets: container,
            y: y + Phaser.Math.Between(-30, 30),
            duration: 1600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.urlGroup.add(container);
    }

    handleHit(laser, target) {
        if (this.isGameOver || !target.active || !target.list) return;
        
        // Find the bubble (Rectangle) in the container to check its color
        const bubble = target.list.find(child => child.strokeColor !== undefined);
        const isSafe = bubble && bubble.strokeColor === 0x00ff00; // Green stroke means SAFE
        
        laser.destroy();
        
        console.log(`URL Hit - Bubble Color: ${bubble?.strokeColor === 0x00ff00 ? 'GREEN' : 'RED'}`);

        const isEn = settingsService.getLang() === 'en';
        if (isSafe) {
            // Penalty for hitting safe URLs (Green)
            this.updateScore(-60);
            this.takeDamage();
            this.showFloatingText(target.x, target.y, "-60", "#ff0000");
            this.showGuideMessage(isEn ? "Oh no! That was a trusted website!" : "Hayır olamaz! O güvenilir bir siteydi!");
        } else {
            // Reward for hitting bad URLs (Red)
            this.updateScore(37);
            this.badUrlsHit++;
            this.showFloatingText(target.x, target.y, "+37", "#00ff00");
            this.progressText.setText(isEn ? `Target: ${this.badUrlsHit}/${this.totalBadNeeded} Harmful URLs` : `Hedef: ${this.badUrlsHit}/${this.totalBadNeeded} Zararlı URL`);
            this.sound.play('sfx_correct', { volume: 0.4 });
            
            if (this.badUrlsHit >= this.totalBadNeeded) {
                this.nextLevel();
            }
        }
        target.destroy();
    }

    showFloatingText(x, y, text, color) {
        const ft = this.add.text(x, y, text, { fontSize: '24px', fill: color, fontStyle: 'bold' }).setDepth(2500);
        this.tweens.add({
            targets: ft,
            y: y - 100,
            alpha: 0,
            duration: 1000,
            onComplete: () => ft.destroy()
        });
    }

    nextLevel() {
        if (this.currentLevel >= 3) {
            this.handleWin('url_inspector');
            return;
        }

        const { width, height } = this.cameras.main;
        const isEn = settingsService.getLang() === 'en';
        this.currentLevel++;
        this.badUrlsHit = 0;
        this.levelText.setText(isEn ? `LEVEL: ${this.currentLevel}` : `SEVİYE: ${this.currentLevel}`);
        this.progressText.setText(isEn ? `Target: 0/${this.totalBadNeeded} Harmful URLs` : `Hedef: 0/${this.totalBadNeeded} Zararlı URL`);
        if (settingsService.isTeamMode()) {
            const nextPlayer = settingsService.switchTurn();
            settingsService.announce(isEn ? `Level ${this.currentLevel} - Turn: ${nextPlayer}` : `Seviye ${this.currentLevel} - Sıra: ${nextPlayer}`);
        }
        
        // Visual Feedback for Level Up
        const levelUp = this.add.text(width / 2, height / 2, isEn ? `LEVEL ${this.currentLevel} STARTING!` : `SEVİYE ${this.currentLevel} BAŞLIYOR!`, {
            fontSize: '48px', fill: '#f3ff00', fontStyle: 'bold', stroke: '#000', strokeThickness: 6
        }).setOrigin(0.5).setDepth(2500);
        
        this.tweens.add({ targets: levelUp, alpha: 0, scale: 2, duration: 2000, onComplete: () => levelUp.destroy() });
        this.sound.play('sfx_bubble', { volume: 0.8 });

        // Speed up spawn rate
        this.spawnEvent.delay = 1800 / (this.currentLevel * 0.9);
    }

    fireLaser() {
        if (this.isGameOver) return;
        // Thicker and larger laser for better hit detection
        const laser = this.add.rectangle(this.guideFish.x + 50, this.guideFish.y, 60, 12, 0x00f2ff);
        laser.setDepth(2001);
        this.physics.add.existing(laser);
        this.laserGroup.add(laser);
        if (laser.body) {
            laser.body.setAllowGravity(false);
            laser.body.setVelocityX(1600); // Faster laser
        }
        this.sound.play('sfx_click', { volume: 0.3 });
    }

    handlePlayerCollision(target) {
        target.destroy();
        this.takeDamage();
        this.showGuideMessage("Dikkat et! Balığa çarptın!");
    }

    takeDamage() {
        this.lives--;
        this.cameras.main.shake(200, 0.01);
        this.sound.play('sfx_error', { volume: 0.5 });
        let hearts = '';
        for (let i = 0; i < 3; i++) hearts += (i < this.lives) ? '❤️' : '🖤';
        this.livesText.setText(`CAN: ${hearts}`);
        if (this.lives <= 0) this.gameOver();
    }

    gameOver() {
        this.isGameOver = true;
        this.physics.pause();
        const { width, height } = this.cameras.main;
        this.add.text(width / 2, height / 2, 'OYUN BİTTİ!', { fontSize: '64px', fill: '#ff0000', fontStyle: 'bold' }).setOrigin(0.5).setDepth(3000);
        this.time.delayedCall(2500, () => this.scene.start('HubScene'));
    }

    update(time, delta) {
        super.update(time, delta);
        if (this.isGameOver || this.isBriefing) return;

        const body = this.guideFish.body;
        if (body) {
            body.setVelocity(0);
            const speed = 450;
            let isMoving = false;
            
            if (this.cursors.up.isDown || this.wasd.W.isDown) { body.setVelocityY(-speed); isMoving = true; }
            else if (this.cursors.down.isDown || this.wasd.S.isDown) { body.setVelocityY(speed); isMoving = true; }
            
            if (this.cursors.left.isDown || this.wasd.A.isDown) { body.setVelocityX(-speed); isMoving = true; }
            else if (this.cursors.right.isDown || this.wasd.D.isDown) { body.setVelocityX(speed); isMoving = true; }

            // Movement sound
            if (isMoving && (!this.lastMoveSoundTime || time - this.lastMoveSoundTime > 400)) {
                this.sound.play('sfx_swim', { volume: 0.2 });
                this.lastMoveSoundTime = time;
            }
        }

        if (this.spaceBar.isDown && time > this.lastFired) {
            this.fireLaser();
            this.lastFired = time + 250;
        }

        this.laserGroup.getChildren().forEach(l => {
            if (l.x > this.cameras.main.width + 100) l.destroy();
        });
    }

    shutdown() {
        speechService.stop();
        if (this.briefingInterval) {
            clearInterval(this.briefingInterval);
            this.briefingInterval = null;
        }
        const overlay = document.getElementById('ui-overlay');
        if (overlay) {
            overlay.innerHTML = '';
            overlay.style.pointerEvents = 'none';
        }
    }
}
