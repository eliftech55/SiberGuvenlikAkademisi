import Phaser from 'phaser';
import { MiniGameScene } from './MiniGameScene';

/**
 * Ortak 10 duraklı harita oyunu. Her doğru cevap Siber Balık'ın evine giden
 * yoldaki bir parçayı tamamlar; yanlış cevapta oyuncu açıklamayı görüp aynı
 * soruyu tekrar deneyebilir.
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
    }

    create() {
        const { width, height } = this.cameras.main;
        this.createBaseUI(this.mapConfig.title);
        this.createSceneAtmosphere(width, height);

        this.add.text(width / 2, 82, this.mapConfig.title, {
            fontSize: '26px', fill: '#f3ff00', fontStyle: 'bold',
            stroke: '#00111f', strokeThickness: 6
        }).setOrigin(0.5).setDepth(110);

        this.createJourneyMap(width);
        this.questionPanel = this.add.container(width / 2, height / 2 + 42).setDepth(120);
        this.renderQuestion();
        this.showGuideMessage(this.mapConfig.intro, { duration: 9000 });
        if (this.guideFish) this.guideFish.setDepth(1000);
    }

    createSceneAtmosphere() {}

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

    createJourneyMap(width) {
        const theme = this.getTheme();
        const startX = 175;
        const tileWidth = 130;
        const gap = 18;
        const rows = [112, 151];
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
            const label = this.add.text(0, 0, `PARÇA ${i + 1}`, {
                fontSize: '11px', fill: '#ffffff', fontStyle: 'bold'
            }).setOrigin(0.5);
            node.add([tile, label]);
            node.setData('tile', tile);
            node.setData('label', label);
            this.mapNodes.push(node);
        }

        this.homeMarker = this.add.container(1100, 132).setDepth(107);
        const home = this.add.circle(0, 0, 27, theme.secondary).setStrokeStyle(3, theme.primary);
        const homeIcon = this.add.text(0, -2, this.mapConfig.homeIcon || '⌂', { fontSize: '28px', fill: '#ffffff', fontStyle: 'bold' }).setOrigin(0.5);
        this.homeMarker.add([home, homeIcon]);
        this.add.text(1100, 169, 'GÜVENLİ EV', { fontSize: '11px', fill: theme.text, fontStyle: 'bold' }).setOrigin(0.5).setDepth(108);

        this.mapLabel = this.add.text(width / 2, 184, '', {
            fontSize: '15px', fill: theme.text, fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(110);
        this.updateMap();
    }

    updateMap() {
        const theme = this.getTheme();
        const completed = this.questionIndex;
        this.mapNodes.forEach((node, index) => {
            const tile = node.getData('tile');
            const label = node.getData('label');
            if (index < completed) {
                tile.setFillStyle(theme.secondary);
                label.setText(`${this.mapConfig.mapIcon || '✓'} TAMAM`);
            } else if (index === completed) {
                tile.setFillStyle(theme.primary);
                label.setText(`PARÇA ${index + 1}`);
                label.setColor('#06283d');
            } else {
                tile.setFillStyle(theme.tile);
                label.setText(`PARÇA ${index + 1}`);
                label.setColor('#ffffff');
            }
        });
        this.mapLabel.setText(`${completed}/10 parça tamamlandı  •  Hedef: Siber Balık'ın güvenli evi`);
    }

    renderQuestion() {
        const theme = this.getTheme();
        this.questionPanel.removeAll(true);
        const question = this.mapConfig.questions[this.questionIndex];
        if (!question) return;
        this.answerLocked = false;

        const panel = this.add.graphics();
        panel.fillStyle(theme.panel, 0.96);
        panel.fillRoundedRect(-555, -232, 1110, 425, 22);
        panel.lineStyle(2, theme.primary, 0.85);
        panel.strokeRoundedRect(-555, -232, 1110, 425, 22);

        const chapter = this.add.text(-515, -216, this.mapConfig.chapterLabel || 'GÜVENLİ KARAR', {
            fontSize: '11px', fill: theme.text, fontStyle: 'bold',
            backgroundColor: 'rgba(0,0,0,0.25)', padding: { x: 8, y: 5 }
        }).setOrigin(0, 0.5);
        this.questionPanel.add(chapter);

        const title = this.add.text(0, -205, `${this.questionIndex + 1}. ${question.title}`, {
            fontSize: '22px', fill: theme.primary === 0xffd166 ? '#ffe08a' : '#ff9fcf', fontStyle: 'bold', align: 'center',
            wordWrap: { width: 1020 }
        }).setOrigin(0.5);
        const situation = this.add.text(0, -145, question.situation, {
            fontSize: '17px', fill: '#ffffff', align: 'center', lineSpacing: 5,
            wordWrap: { width: 1000 }
        }).setOrigin(0.5);
        this.questionPanel.add([panel, title, situation]);

        const optionWidth = 330;
        question.options.forEach((option, index) => {
            const x = (index - 1) * 365;
            const optionContainer = this.add.container(x, 35);
            const bg = this.add.graphics();
            bg.fillStyle(theme.tile, 1);
            bg.fillRoundedRect(-optionWidth / 2, -55, optionWidth, 125, 14);
            bg.lineStyle(2, theme.primary, 0.8);
            bg.strokeRoundedRect(-optionWidth / 2, -55, optionWidth, 125, 14);
            const icon = this.add.text(0, -37, theme.choiceIcons?.[index] || String.fromCharCode(65 + index), {
                fontSize: '20px', fill: '#ffffff', fontStyle: 'bold'
            }).setOrigin(0.5);
            const letter = this.add.text(-optionWidth / 2 + 18, -38, `${String.fromCharCode(65 + index)})`, {
                fontSize: '18px', fill: theme.primary === 0xffd166 ? '#ffe08a' : '#ff9fcf', fontStyle: 'bold'
            });
            const text = this.add.text(0, 5, option.text, {
                fontSize: '15px', fill: '#ffffff', align: 'center',
                wordWrap: { width: optionWidth - 35 }, lineSpacing: 3
            }).setOrigin(0.5);
            optionContainer.add([bg, icon, letter, text]);
            optionContainer.setSize(optionWidth, 125);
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
        graphics.fillRoundedRect(-165, -55, 330, 125, 14);
        graphics.lineStyle(2, theme.primary, 0.8);
        graphics.strokeRoundedRect(-165, -55, 330, 125, 14);
    }

    chooseOption(option, selected) {
        if (this.answerLocked || this.isGameOver) return;
        if (option.correct) {
            this.answerLocked = true;
            this.updateScore(100);
            this.questionIndex += 1;
            this.updateMap();
            this.showGuideMessage('Harika! Güvenli yolu seçtin. Haritana bir parça daha eklendi.', { duration: 2500 });
            selected.setAlpha(0.7);
            if (this.questionIndex >= this.mapConfig.questions.length) {
                this.time.delayedCall(900, () => this.reachHome());
            } else {
                this.time.delayedCall(900, () => this.renderQuestion());
            }
            return;
        }

        this.updateScore(-25);
        this.feedbackText.setText(`Henüz değil: ${option.feedback}`);
        this.feedbackText.setFill('#ffb4a2');
        this.cameras.main.shake(180, 0.008);
        this.showGuideMessage('Bu seçim Siber Balık için güvenli değil. İpucunu oku ve tekrar dene.', { isWarning: true, duration: 3500 });
    }

    reachHome() {
        this.updateMap();
        this.homeMarker.setScale(1.2);
        this.showGuideMessage('Siber Balık evine ulaştı! Artık bu sularda daha bilinçli ve güvendesin.', { duration: 5000 });
        this.time.delayedCall(1200, () => this.handleWin(this.mapConfig.badgeId));
    }
}
