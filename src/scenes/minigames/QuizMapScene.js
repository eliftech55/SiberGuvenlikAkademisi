import Phaser from 'phaser';
import { MiniGameScene } from './MiniGameScene';
import { getLocalProfile } from '../../services/authService';
import { applyFishAppearance, getFishTextureKey } from '../../services/fishAppearance';
import { settingsService } from '../../services/settingsService';
import { getQuizSceneTranslation } from '../../services/i18nService';

/**
 * Ortak 10 duraklı harita oyunu. Her doğru cevap sonrası oyuncu kendi
 * balığıyla temaya uygun kısa bir mini oyun oynayarak güvenli eve doğru ilerler.
 */
export class QuizMapScene extends MiniGameScene {
    constructor(key, config) {
        super(key);
        this.mapConfig = config;
    }

    init() {
        super.init();
        this.questionIndex = 0;
        this.answerLocked = false;
        this.mapNodes = [];
        this.miniGameActive = false;
        this.miniGameLayer = null;
        this.miniItems = [];
        this.miniSpawnTimer = null;
        this.miniCountdownTimer = null;
        this.miniFish = null;
        this.mapFish = null;
        this.miniTargetPoint = null;
    }

    getActiveConfig() {
        const tr = getQuizSceneTranslation(this.scene.key, settingsService.getLang());
        return tr ? { ...this.mapConfig, ...tr } : this.mapConfig;
    }

    create() {
        const { width, height } = this.cameras.main;
        const cfg = this.getActiveConfig();
        this.createBaseUI(cfg.title);
        this.createSceneAtmosphere(width, height);

        const safeTop = 102;
        const titleSize = width < 1050 ? 22 : 26;
        this.sceneTitleText = this.add.text(width / 2, safeTop, cfg.title, {
            fontSize: `${titleSize}px`, fill: '#f3ff00', fontStyle: 'bold',
            stroke: '#00111f', strokeThickness: 6
        }).setOrigin(0.5).setDepth(110);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D');

        this.createJourneyMap(width, safeTop);
        this.questionPanel = this.add.container(width / 2, height / 2 + 60).setDepth(120);
        this.renderQuestion();
        this.showGuideMessage(cfg.intro, { duration: 9000 });
        if (this.guideFish) this.guideFish.setDepth(1000);

        this.onSettingsChanged = () => {
            if (!this.scene || (!this.scene.isActive() && !this.scene.isPaused())) return;
            const latest = this.getActiveConfig();
            const isEn = settingsService.getLang() === 'en';
            if (this.sceneTitleText) this.sceneTitleText.setText(latest.title);
            if (this.homeLabelText) this.homeLabelText.setText(isEn ? 'SAFE HOME' : 'GÜVENLİ EV');
            this.updateMap();
            if (!this.miniGameActive && !this.isGameOver) {
                this.renderQuestion();
            }
        };
        window.addEventListener('caq-settings-changed', this.onSettingsChanged);

        this.events.once('shutdown', () => {
            window.removeEventListener('caq-settings-changed', this.onSettingsChanged);
            this.cleanupMiniGame();
        });
    }

    createSceneAtmosphere() {}

    drawQuestionIllustration() {}

    getTheme() {
        return this.mapConfig.theme || {
            primary: 0x00f2ff,
            secondary: 0x00c853,
            panel: 0x031d30,
            tile: 0x284d68,
            line: 0x1c5874,
            text: '#dff9ff',
            choiceIcons: ['🛡️', '🔎', '🤝']
        };
    }

    createJourneyMap(width, safeTop = 102) {
        const theme = this.getTheme();
        const startX = 175;
        const tileWidth = 130;
        const gap = 18;
        const rows = [safeTop + 28, safeTop + 67];
        const path = this.add.graphics().setDepth(104);
        path.lineStyle(4, theme.line, 0.95);
        path.beginPath();
        path.moveTo(startX - 45, rows[0]);
        for (let i = 0; i < 10; i++) {
            const col = i % 5;
            const row = Math.floor(i / 5);
            const x = startX + col * (tileWidth + gap);
            path.lineTo(x, rows[row]);
            if (i === 4) path.lineTo(x + 48, rows[1]);
        }
        path.lineTo(1090, rows[1]);
        path.strokePath();

        for (let i = 0; i < 10; i++) {
            const col = i % 5;
            const row = Math.floor(i / 5);
            const x = startX + col * (tileWidth + gap);
            const node = this.add.container(x, rows[row]).setDepth(106);
            const tile = this.add.rectangle(0, 0, tileWidth, 31, theme.tile, 1)
                .setStrokeStyle(2, theme.primary);
            const label = this.add.text(0, 0, `${settingsService.getLang() === 'en' ? 'STOP' : 'PARÇA'} ${i + 1}`, {
                fontSize: '11px', fill: '#ffffff', fontStyle: 'bold'
            }).setOrigin(0.5);
            node.add([tile, label]);
            node.setData('tile', tile);
            node.setData('label', label);
            this.mapNodes.push(node);
        }

        this.homeMarker = this.add.container(1100, safeTop + 48).setDepth(107);
        const home = this.add.circle(0, 0, 27, theme.secondary).setStrokeStyle(3, theme.primary);
        const homeIcon = this.add.text(0, -2, this.mapConfig.homeIcon || '⌂', { fontSize: '28px', fill: '#ffffff', fontStyle: 'bold' }).setOrigin(0.5);
        this.homeMarker.add([home, homeIcon]);
        this.homeLabelText = this.add.text(1100, safeTop + 85, settingsService.getLang() === 'en' ? 'SAFE HOME' : 'GÜVENLİ EV', { fontSize: '11px', fill: theme.text, fontStyle: 'bold' }).setOrigin(0.5).setDepth(108);

        const fishData = getLocalProfile()?.metaData || { color: 'blue', type: 'standard' };
        this.mapFish = this.add.sprite(startX - 75, rows[0], getFishTextureKey(fishData), 2).setDepth(112);
        applyFishAppearance(this, this.mapFish, fishData, 36);

        this.mapLabel = this.add.text(width / 2, safeTop + 100, '', {
            fontSize: '15px', fill: theme.text, fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(110);
        this.updateMap();
    }

    updateMap() {
        const theme = this.getTheme();
        const completed = this.questionIndex;
        const isEn = settingsService.getLang() === 'en';
        this.mapNodes.forEach((node, index) => {
            const tile = node.getData('tile');
            const label = node.getData('label');
            if (index < completed) {
                tile.setFillStyle(theme.secondary);
                label.setText(`${this.mapConfig.mapIcon || '✓'} ${isEn ? 'DONE' : 'TAMAM'}`);
                label.setColor('#ffffff');
            } else if (index === completed) {
                tile.setFillStyle(theme.primary);
                label.setText(`${isEn ? 'STOP' : 'PARÇA'} ${index + 1}`);
                label.setColor('#06283d');
            } else {
                tile.setFillStyle(theme.tile);
                label.setText(`${isEn ? 'STOP' : 'PARÇA'} ${index + 1}`);
                label.setColor('#ffffff');
            }
        });

        if (this.mapFish) {
            let targetX = 100;
            let targetY = 130;
            if (completed >= 10 && this.homeMarker) {
                targetX = this.homeMarker.x;
                targetY = this.homeMarker.y;
            } else if (completed > 0 && this.mapNodes[completed - 1]) {
                targetX = this.mapNodes[completed - 1].x;
                targetY = this.mapNodes[completed - 1].y - 18;
            }
            this.tweens.add({
                targets: this.mapFish,
                x: targetX,
                y: targetY,
                duration: settingsService.isLowGraphics() ? 150 : 500,
                ease: 'Sine.easeOut'
            });
        }

        this.mapLabel.setText(isEn
            ? `${completed}/10 stops completed  •  Goal: Cyber Fish's Safe Home`
            : `${completed}/10 parça tamamlandı  •  Hedef: Siber Balık'ın güvenli evi`);
    }

    renderQuestion() {
        const theme = this.getTheme();
        const cfg = this.getActiveConfig();
        this.questionPanel.setVisible(true);
        this.questionPanel.removeAll(true);
        const question = cfg.questions[this.questionIndex];
        if (!question) return;
        this.answerLocked = false;

        const panel = this.add.graphics();
        panel.fillStyle(theme.panel, 0.96);
        panel.fillRoundedRect(-555, -232, 1110, 425, 22);
        panel.lineStyle(2, theme.primary, 0.85);
        panel.strokeRoundedRect(-555, -232, 1110, 425, 22);

        const illustrationPanel = this.add.graphics();
        illustrationPanel.fillStyle(0x071a31, 0.9);
        illustrationPanel.fillRoundedRect(-535, -207, 235, 375, 18);
        illustrationPanel.lineStyle(2, theme.primary, 0.55);
        illustrationPanel.strokeRoundedRect(-535, -207, 235, 375, 18);
        this.questionPanel.add(illustrationPanel);
        this.drawQuestionIllustration(this.questionPanel, question, theme);

        const chapter = this.add.text(-275, -216, cfg.chapterLabel || (settingsService.getLang() === 'en' ? 'SAFE CHOICE' : 'GÜVENLİ KARAR'), {
            fontSize: '11px', fill: theme.text, fontStyle: 'bold',
            backgroundColor: 'rgba(0,0,0,0.25)', padding: { x: 8, y: 5 }
        }).setOrigin(0, 0.5);
        this.questionPanel.add(chapter);

        const title = this.add.text(90, -178, `${this.questionIndex + 1}. ${question.title}`, {
            fontSize: '23px', fill: theme.primary === 0xffd166 ? '#ffe08a' : '#ff9fcf', fontStyle: 'bold', align: 'left',
            wordWrap: { width: 700 }
        }).setOrigin(0.5);
        const situation = this.add.text(90, -112, question.situation, {
            fontSize: '16px', fill: '#ffffff', align: 'left', lineSpacing: 4,
            wordWrap: { width: 700 }
        }).setOrigin(0.5);
        this.questionPanel.add([panel, title, situation]);

        const optionWidth = 690;
        question.options.forEach((option, index) => {
            const optionContainer = this.add.container(80, -38 + index * 63);
            const bg = this.add.graphics();
            bg.fillStyle(theme.tile, 1);
            bg.fillRoundedRect(-optionWidth / 2, -27, optionWidth, 54, 12);
            bg.lineStyle(2, theme.primary, 0.8);
            bg.strokeRoundedRect(-optionWidth / 2, -27, optionWidth, 54, 12);
            const icon = this.add.text(-optionWidth / 2 + 42, 0, theme.choiceIcons?.[index] || String.fromCharCode(65 + index), {
                fontSize: '21px', fill: '#ffffff', fontStyle: 'bold'
            }).setOrigin(0.5);
            const letter = this.add.text(-optionWidth / 2 + 18, 0, `${String.fromCharCode(65 + index)}`, {
                fontSize: '18px', fill: theme.primary === 0xffd166 ? '#ffe08a' : '#ff9fcf', fontStyle: 'bold'
            }).setOrigin(0.5);
            const text = this.add.text(-optionWidth / 2 + 78, 0, option.text, {
                fontSize: '15px', fill: '#ffffff', align: 'left',
                wordWrap: { width: optionWidth - 105 }, lineSpacing: 2
            }).setOrigin(0, 0.5);
            optionContainer.add([bg, icon, letter, text]);
            optionContainer.setSize(optionWidth, 54);
            optionContainer.setInteractive({ useHandCursor: true });
            optionContainer.on('pointerover', () => this.paintOptionBackground(bg, theme.primary, theme));
            optionContainer.on('pointerout', () => this.paintOptionBackground(bg, theme.tile, theme));
            optionContainer.on('pointerdown', () => this.chooseOption(option, optionContainer));
            this.questionPanel.add(optionContainer);
        });

        this.feedbackText = this.add.text(0, 155, '', {
            fontSize: '16px', fill: '#f3ff00', fontStyle: 'bold', align: 'center',
            wordWrap: { width: 980 }, lineSpacing: 4
        }).setOrigin(0.5);
        this.questionPanel.add(this.feedbackText);
    }

    paintOptionBackground(graphics, color, theme) {
        graphics.clear();
        graphics.fillStyle(color, 1);
        graphics.fillRoundedRect(-345, -27, 690, 54, 12);
        graphics.lineStyle(2, theme.primary, 0.8);
        graphics.strokeRoundedRect(-345, -27, 690, 54, 12);
    }

    chooseOption(option, selected) {
        if (this.answerLocked || this.isGameOver || this.miniGameActive) return;
        const isEn = settingsService.getLang() === 'en';
        if (option.correct) {
            this.answerLocked = true;
            this.updateScore(70);
            selected.setAlpha(0.75);
            this.showGuideMessage(
                isEn ? 'Awesome! Right answer. Now play the mini-game to swim forward!' : 'Harika! Doğru cevap. Şimdi haritada ilerlemek için mini oyunu oyna!',
                { duration: 3000 }
            );
            this.time.delayedCall(450, () => this.startMiniStage());
            return;
        }

        this.updateScore(-25);
        this.feedbackText.setText(isEn ? `Not yet: ${option.feedback}` : `Henüz değil: ${option.feedback}`);
        this.feedbackText.setFill('#ffb4a2');
        if (!settingsService.isLowGraphics()) {
            this.cameras.main.shake(180, 0.008);
        }
        this.showGuideMessage(
            isEn ? 'Not safe for Cyber Fish. Read the hint and try again!' : 'Bu seçim Siber Balık için güvenli değil. İpucunu oku ve tekrar dene.',
            { isWarning: true, duration: 3500 }
        );
    }

    getMiniStageSpec() {
        const mode = this.mapConfig.miniGameMode || 'reef_dash';
        const isEn = settingsService.getLang() === 'en';
        if (mode === 'treasure_catch') {
            return {
                mode,
                banner: isEn
                    ? '🪙 TREASURE CATCH: Catch 3 permitted treasures! (Arrows / A-D or Click)'
                    : '🪙 HAZİNE YAKALAMACA: Düşen 3 izinli hazineyi yakala! (Ok / A-D veya Tıkla)',
                goodIcons: ['🪙', '💎', '📜'],
                badIcons: ['🔒', '⛔'],
                guideTip: isEn
                    ? 'Move left and right to catch 3 permitted treasures and dodge lock traps!'
                    : 'Sağa sola hareket edip yukarıdan düşen 3 hazineyi yakala, kilitli tuzaklardan kaç!',
                clearText: isEn ? '✨ CHEST FILLED! +30 BONUS ✨' : '✨ HAZİNE SANDIĞI DOLDU! +30 BONUS ✨'
            };
        }
        if (mode === 'mirror_orbs') {
            return {
                mode,
                banner: isEn
                    ? '🔮 TRUE LIGHT HUNT: Collect 3 Truth Orbs (✦), avoid fake reflections (🎭)!'
                    : '🔮 GERÇEK IŞIK AVI: 3 Gerçek Küreyi (✦) topla, sahte yansımalardan (🎭) kaç!',
                goodIcons: ['✦', '💡', '🔍'],
                badIcons: ['🎭', '⚠️'],
                guideTip: isEn
                    ? 'Collect or click 3 glowing truth orbs; stay away from fake reflections!'
                    : 'Parlayan 3 gerçek ışık küresini yakala ya da üzerine tıkla; sahte yansımalara dokunma!',
                clearText: isEn ? '✨ REAL EVIDENCE FOUND! +30 BONUS ✨' : '✨ GERÇEK KANITLAR BULUNDU! +30 BONUS ✨'
            };
        }
        return {
            mode: 'reef_dash',
            banner: isEn
                ? '🪸 CORAL WAVE DASH: Collect 3 Support Pearls, dodge bully ink!'
                : '🪸 MERCAN DALGA OYUNU: 3 Destek İncisini Topla, Zorba Mürekkepten Kaç!',
            goodIcons: ['⭐', '🤝', '🛡️'],
            badIcons: ['👾', '💢'],
            guideTip: isEn
                ? 'Swim with arrow keys or mouse; gather 3 support stars and avoid ink traps!'
                : 'Balığını yön tuşları veya fareyle yüzdür; 3 destek yıldızını topla, mürekkep tuzaklarından kaç!',
            clearText: isEn ? '✨ SUPPORT PEARLS GATHERED! +30 BONUS ✨' : '✨ DESTEK İNCİLERİ TOPLANDI! +30 BONUS ✨'
        };
    }

    startMiniStage() {
        this.cleanupMiniGame();
        this.questionPanel.setVisible(false);

        const theme = this.getTheme();
        const spec = this.getMiniStageSpec();
        this.miniSpec = spec;
        this.miniGameActive = true;
        this.miniFinishing = false;
        this.miniCollected = 0;
        this.miniTargetNeeded = 3;
        this.miniTimeLeft = 10;
        this.miniTargetPoint = null;
        this.miniItems = [];

        this.arena = { left: 215, right: 1175, top: 252, bottom: 652 };
        const arenaW = this.arena.right - this.arena.left;
        const arenaH = this.arena.bottom - this.arena.top;
        const arenaCx = (this.arena.left + this.arena.right) / 2;
        const arenaCy = (this.arena.top + this.arena.bottom) / 2;

        this.miniGameLayer = this.add.container(0, 0).setDepth(140);

        const bg = this.add.graphics();
        bg.fillStyle(theme.panel, 0.94);
        bg.fillRoundedRect(this.arena.left, this.arena.top, arenaW, arenaH, 20);
        bg.lineStyle(3, theme.primary, 0.9);
        bg.strokeRoundedRect(this.arena.left, this.arena.top, arenaW, arenaH, 20);

        const headerBar = this.add.graphics();
        headerBar.fillStyle(0x041326, 0.85);
        headerBar.fillRoundedRect(this.arena.left + 12, this.arena.top + 10, arenaW - 24, 42, 12);

        const bannerText = this.add.text(this.arena.left + 26, this.arena.top + 31, spec.banner, {
            fontSize: '14px', fill: '#f3ff00', fontStyle: 'bold'
        }).setOrigin(0, 0.5);

        this.miniProgressText = this.add.text(this.arena.right - 140, this.arena.top + 31, `${settingsService.getLang() === 'en' ? 'Collected' : 'Toplanan'}: 0/${this.miniTargetNeeded}`, {
            fontSize: '14px', fill: '#69f0ae', fontStyle: 'bold'
        }).setOrigin(0.5);

        this.miniTimerText = this.add.text(this.arena.right - 46, this.arena.top + 31, `${this.miniTimeLeft}s`, {
            fontSize: '15px', fill: '#00f2ff', fontStyle: 'bold'
        }).setOrigin(0.5);

        const hitZone = this.add.rectangle(arenaCx, arenaCy + 20, arenaW - 16, arenaH - 64, 0x000000, 0)
            .setInteractive({ useHandCursor: true });
        hitZone.on('pointerdown', (pointer) => {
            this.miniTargetPoint = { x: pointer.x, y: pointer.y };
        });
        hitZone.on('pointermove', (pointer) => {
            if (pointer.isDown) {
                this.miniTargetPoint = { x: pointer.x, y: pointer.y };
            }
        });

        const fishData = getLocalProfile()?.metaData || { color: 'blue', type: 'standard' };
        const startX = spec.mode === 'reef_dash' ? this.arena.left + 110 : arenaCx;
        const startY = spec.mode === 'treasure_catch' ? this.arena.bottom - 55 : arenaCy + 20;

        this.miniFish = this.add.sprite(startX, startY, getFishTextureKey(fishData), 2);
        applyFishAppearance(this, this.miniFish, fishData, 80);

        this.miniGameLayer.add([bg, headerBar, bannerText, this.miniProgressText, this.miniTimerText, hitZone, this.miniFish]);
        this.showGuideMessage(spec.guideTip, { duration: 4000 });

        // Spawn initial pair immediately so action starts right away
        this.spawnMiniItem(true);
        this.spawnMiniItem(false);

        this.miniSpawnTimer = this.time.addEvent({
            delay: 680,
            loop: true,
            callback: () => {
                if (!this.miniGameActive || this.miniFinishing) return;
                const activeGood = this.miniItems.filter((it) => it.isGood).length;
                const spawnGood = activeGood < 2 || Math.random() < 0.68;
                this.spawnMiniItem(spawnGood);
            }
        });

        this.miniCountdownTimer = this.time.addEvent({
            delay: 1000,
            loop: true,
            callback: () => {
                if (!this.miniGameActive || this.miniFinishing) return;
                this.miniTimeLeft -= 1;
                if (this.miniTimerText) {
                    this.miniTimerText.setText(`${Math.max(0, this.miniTimeLeft)}s`);
                }
                if (this.miniTimeLeft <= 0) {
                    this.finishMiniStage(false);
                }
            }
        });
    }

    spawnMiniItem(isGood) {
        if (!this.miniGameLayer || !this.miniSpec) return;
        const { left, right, top, bottom } = this.arena;
        const mode = this.miniSpec.mode;
        const iconChar = isGood
            ? Phaser.Utils.Array.GetRandom(this.miniSpec.goodIcons)
            : Phaser.Utils.Array.GetRandom(this.miniSpec.badIcons);

        let x = 0;
        let y = 0;
        let vx = 0;
        let vy = 0;

        if (mode === 'treasure_catch') {
            x = Phaser.Math.Between(left + 60, right - 60);
            y = top + 76;
            vx = Phaser.Math.Between(-35, 35);
            vy = isGood ? Phaser.Math.Between(145, 205) : Phaser.Math.Between(160, 225);
        } else if (mode === 'mirror_orbs') {
            x = Phaser.Math.Between(left + 75, right - 75);
            y = Phaser.Math.Between(top + 88, bottom - 55);
            const speed = isGood ? Phaser.Math.Between(75, 120) : Phaser.Math.Between(95, 145);
            const ang = Phaser.Math.FloatBetween(0, Math.PI * 2);
            vx = Math.cos(ang) * speed;
            vy = Math.sin(ang) * speed;
        } else {
            x = right - 40;
            y = Phaser.Math.Between(top + 90, bottom - 52);
            vx = isGood ? -Phaser.Math.Between(185, 250) : -Phaser.Math.Between(210, 280);
            vy = 0;
        }

        const item = this.add.container(x, y);
        const ringColor = isGood ? 0x00f2ff : 0xff3b6b;
        const fillColor = isGood ? 0x064e63 : 0x4c0519;
        const glow = this.add.circle(0, 0, 24, fillColor, 0.92).setStrokeStyle(3, ringColor);
        const icon = this.add.text(0, 0, iconChar, {
            fontSize: '24px', fill: isGood ? '#fff799' : '#ffb4c8', fontStyle: 'bold'
        }).setOrigin(0.5);
        item.add([glow, icon]);

        if (mode === 'mirror_orbs' && isGood) {
            glow.setInteractive({ useHandCursor: true });
            glow.on('pointerdown', () => {
                if (this.miniGameActive && !this.miniFinishing) {
                    this.miniTargetPoint = { x: item.x, y: item.y };
                }
            });
        }

        this.miniGameLayer.add(item);
        this.miniItems.push({
            node: item,
            isGood,
            vx,
            vy,
            baseY: y,
            phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
            age: 0
        });
    }

    collectMiniItem(entry, index) {
        if (!entry?.node) return;
        const { x, y } = entry.node;
        entry.node.destroy();
        this.miniItems.splice(index, 1);

        if (entry.isGood) {
            this.miniCollected += 1;
            this.updateScore(10);
            this.sound.play('sfx_correct', { volume: 0.45 });
            if (this.miniProgressText) {
                this.miniProgressText.setText(`${settingsService.getLang() === 'en' ? 'Collected' : 'Toplanan'}: ${this.miniCollected}/${this.miniTargetNeeded}`);
            }
            if (!settingsService.isLowGraphics()) {
                this.showMiniBurst(x, y, '+10', '#69f0ae');
            }
            if (this.miniCollected >= this.miniTargetNeeded) {
                this.finishMiniStage(true);
            }
        } else {
            this.updateScore(-10);
            this.sound.play('sfx_error', { volume: 0.45 });
            if (!settingsService.isLowGraphics()) {
                this.cameras.main.shake(150, 0.006);
                this.showMiniBurst(x, y, '-10', '#ff6b81');
            }
        }
    }

    showMiniBurst(x, y, label, color) {
        if (!this.miniGameLayer) return;
        const txt = this.add.text(x, y, label, {
            fontSize: '20px', fill: color, fontStyle: 'bold', stroke: '#000', strokeThickness: 4
        }).setOrigin(0.5);
        this.miniGameLayer.add(txt);
        this.tweens.add({
            targets: txt,
            y: y - 42,
            alpha: 0,
            duration: 650,
            onComplete: () => txt.destroy()
        });
    }

    finishMiniStage(cleared) {
        if (!this.miniGameActive || this.miniFinishing) return;
        this.miniFinishing = true;

        if (this.miniSpawnTimer) {
            this.miniSpawnTimer.remove(false);
            this.miniSpawnTimer = null;
        }
        if (this.miniCountdownTimer) {
            this.miniCountdownTimer.remove(false);
            this.miniCountdownTimer = null;
        }

        const cx = (this.arena.left + this.arena.right) / 2;
        const cy = (this.arena.top + this.arena.bottom) / 2;
        const isEn = settingsService.getLang() === 'en';
        const message = cleared ? this.miniSpec.clearText : (isEn ? '⏱️ STAGE COMPLETE! ONWARD!' : '⏱️ ETAP TAMAMLANDI! YOLA DEVAM!');
        const badge = this.add.text(cx, cy, message, {
            fontSize: '24px',
            fill: cleared ? '#f3ff00' : '#00f2ff',
            fontStyle: 'bold',
            backgroundColor: 'rgba(2, 16, 36, 0.92)',
            padding: { x: 18, y: 12 },
            stroke: '#000',
            strokeThickness: 5
        }).setOrigin(0.5);
        this.miniGameLayer?.add(badge);

        this.questionIndex += 1;
        this.updateMap();

        if (this.questionIndex < this.getActiveConfig().questions.length && settingsService.isTeamMode()) {
            const nextPlayer = settingsService.switchTurn();
            settingsService.announce(isEn ? `Turn: ${nextPlayer}` : `Sıra: ${nextPlayer}`);
        }

        this.time.delayedCall(950, () => {
            this.cleanupMiniGame();
            if (this.questionIndex >= this.getActiveConfig().questions.length) {
                this.reachHome();
            } else {
                this.renderQuestion();
            }
        });
    }

    cleanupMiniGame() {
        this.miniGameActive = false;
        this.miniFinishing = false;
        this.miniTargetPoint = null;
        if (this.miniSpawnTimer) {
            this.miniSpawnTimer.remove(false);
            this.miniSpawnTimer = null;
        }
        if (this.miniCountdownTimer) {
            this.miniCountdownTimer.remove(false);
            this.miniCountdownTimer = null;
        }
        this.miniItems.forEach((it) => it.node?.destroy());
        this.miniItems = [];
        if (this.miniGameLayer) {
            this.miniGameLayer.destroy(true);
            this.miniGameLayer = null;
        }
        this.miniFish = null;
    }

    update(time, delta) {
        super.update(time, delta);
        if (!this.miniGameActive || this.miniFinishing || !this.miniFish || this.isGameOver) return;

        const dt = Math.min(0.05, (delta || 16) / 1000);
        const speed = 390;
        let vx = 0;
        let vy = 0;

        if (this.cursors?.left?.isDown || this.wasd?.A?.isDown) vx -= speed;
        if (this.cursors?.right?.isDown || this.wasd?.D?.isDown) vx += speed;
        if (this.cursors?.up?.isDown || this.wasd?.W?.isDown) vy -= speed;
        if (this.cursors?.down?.isDown || this.wasd?.S?.isDown) vy += speed;

        if (vx !== 0 || vy !== 0) {
            this.miniTargetPoint = null;
        } else if (this.miniTargetPoint) {
            const dx = this.miniTargetPoint.x - this.miniFish.x;
            const dy = this.miniTargetPoint.y - this.miniFish.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 10) {
                vx = (dx / dist) * speed;
                vy = (dy / dist) * speed;
            } else {
                this.miniTargetPoint = null;
            }
        }

        const minY = this.miniSpec?.mode === 'treasure_catch' ? this.arena.bottom - 120 : this.arena.top + 88;
        const maxY = this.arena.bottom - 44;
        this.miniFish.x = Phaser.Math.Clamp(this.miniFish.x + vx * dt, this.arena.left + 48, this.arena.right - 48);
        this.miniFish.y = Phaser.Math.Clamp(this.miniFish.y + vy * dt, minY, maxY);
        if (vx < -15) this.miniFish.setFlipX(true);
        else if (vx > 15) this.miniFish.setFlipX(false);

        const mode = this.miniSpec?.mode;
        for (let i = this.miniItems.length - 1; i >= 0; i--) {
            const entry = this.miniItems[i];
            const node = entry.node;
            if (!node || !node.active) {
                this.miniItems.splice(i, 1);
                continue;
            }

            entry.age += dt;
            if (mode === 'reef_dash') {
                node.x += entry.vx * dt;
                node.y = Phaser.Math.Clamp(
                    entry.baseY + Math.sin(entry.age * 3.4 + entry.phase) * 26,
                    this.arena.top + 86,
                    this.arena.bottom - 44
                );
                if (node.x < this.arena.left + 30) {
                    node.destroy();
                    this.miniItems.splice(i, 1);
                    continue;
                }
            } else if (mode === 'treasure_catch') {
                node.x += entry.vx * dt;
                node.y += entry.vy * dt;
                if (node.x < this.arena.left + 40 || node.x > this.arena.right - 40) entry.vx *= -1;
                if (node.y > this.arena.bottom - 26) {
                    node.destroy();
                    this.miniItems.splice(i, 1);
                    continue;
                }
            } else {
                node.x += entry.vx * dt;
                node.y += entry.vy * dt;
                if (node.x < this.arena.left + 45 || node.x > this.arena.right - 45) entry.vx *= -1;
                if (node.y < this.arena.top + 86 || node.y > this.arena.bottom - 44) entry.vy *= -1;
            }

            if (Phaser.Math.Distance.Between(this.miniFish.x, this.miniFish.y, node.x, node.y) < 48) {
                this.collectMiniItem(entry, i);
            }
        }
    }

    reachHome() {
        this.updateMap();
        if (this.homeMarker && !settingsService.isLowGraphics()) {
            this.tweens.add({ targets: this.homeMarker, scale: 1.25, duration: 400, yoyo: true });
        }
        const isEn = settingsService.getLang() === 'en';
        this.showGuideMessage(
            isEn ? 'Congratulations! You made smart choices, mastered every mini-game, and reached Safe Home!' : 'Tebrikler! Hem doğru kararlar verdin hem mini oyunları başarıp evine ulaştın!',
            { duration: 5000 }
        );
        this.time.delayedCall(1200, () => this.handleWin(this.mapConfig.badgeId));
    }
}
