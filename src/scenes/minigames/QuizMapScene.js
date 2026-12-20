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

    createJourneyMap(width) {
        const startX = 175;
        const tileWidth = 130;
        const gap = 18;
        const rows = [112, 151];
        const path = this.add.graphics().setDepth(104);
        path.lineStyle(4, 0x1c5874, 0.9);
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
            const tile = this.add.rectangle(0, 0, tileWidth, 31, 0x284d68, 1)
                .setStrokeStyle(2, 0x7dd3fc);
            const label = this.add.text(0, 0, `PARÇA ${i + 1}`, {
                fontSize: '11px', fill: '#ffffff', fontStyle: 'bold'
            }).setOrigin(0.5);
            node.add([tile, label]);
            node.setData('tile', tile);
            node.setData('label', label);
            this.mapNodes.push(node);
        }

        this.homeMarker = this.add.container(1100, 132).setDepth(107);
        const home = this.add.circle(0, 0, 27, 0x00c853).setStrokeStyle(3, 0xf3ff00);
        const homeIcon = this.add.text(0, -2, '⌂', { fontSize: '28px', fill: '#ffffff', fontStyle: 'bold' }).setOrigin(0.5);
        this.homeMarker.add([home, homeIcon]);
        this.add.text(1100, 169, 'GÜVENLİ EV', { fontSize: '11px', fill: '#b7f7d0', fontStyle: 'bold' }).setOrigin(0.5).setDepth(108);

        this.mapLabel = this.add.text(width / 2, 184, '', {
            fontSize: '15px', fill: '#dff9ff', fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(110);
        this.updateMap();
    }

    updateMap() {
        const completed = this.questionIndex;
        this.mapNodes.forEach((node, index) => {
            const tile = node.getData('tile');
            const label = node.getData('label');
            if (index < completed) {
                tile.setFillStyle(0x00c853);
                label.setText('✓ TAMAM');
            } else if (index === completed) {
                tile.setFillStyle(0xf3ff00);
                label.setText(`PARÇA ${index + 1}`);
                label.setColor('#06283d');
            } else {
                tile.setFillStyle(0x284d68);
                label.setText(`PARÇA ${index + 1}`);
                label.setColor('#ffffff');
            }
        });
        this.mapLabel.setText(`${completed}/10 parça tamamlandı  •  Hedef: Siber Balık'ın güvenli evi`);
    }

    renderQuestion() {
        this.questionPanel.removeAll(true);
        const question = this.mapConfig.questions[this.questionIndex];
        if (!question) return;
        this.answerLocked = false;

        const panel = this.add.graphics();
        panel.fillStyle(0x031d30, 0.94);
        panel.fillRoundedRect(-555, -232, 1110, 425, 22);
        panel.lineStyle(2, 0x00f2ff, 0.75);
        panel.strokeRoundedRect(-555, -232, 1110, 425, 22);

        const title = this.add.text(0, -205, `${this.questionIndex + 1}. ${question.title}`, {
            fontSize: '22px', fill: '#00f2ff', fontStyle: 'bold', align: 'center',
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
            bg.fillStyle(0x123b52, 1);
            bg.fillRoundedRect(-optionWidth / 2, -55, optionWidth, 125, 14);
            bg.lineStyle(2, 0x267a96, 1);
            bg.strokeRoundedRect(-optionWidth / 2, -55, optionWidth, 125, 14);
            const letter = this.add.text(-optionWidth / 2 + 18, -38, `${String.fromCharCode(65 + index)})`, {
                fontSize: '18px', fill: '#f3ff00', fontStyle: 'bold'
            });
            const text = this.add.text(0, 5, option.text, {
                fontSize: '15px', fill: '#ffffff', align: 'center',
                wordWrap: { width: optionWidth - 35 }, lineSpacing: 3
            }).setOrigin(0.5);
            optionContainer.add([bg, letter, text]);
            optionContainer.setSize(optionWidth, 125);
            optionContainer.setInteractive({ useHandCursor: true });
            optionContainer.on('pointerover', () => bg.setFillStyle(0x1c5874));
            optionContainer.on('pointerout', () => bg.setFillStyle(0x123b52));
            optionContainer.on('pointerdown', () => this.chooseOption(option, optionContainer));
            this.questionPanel.add(optionContainer);
        });

        this.feedbackText = this.add.text(0, 155, '', {
            fontSize: '16px', fill: '#f3ff00', fontStyle: 'bold', align: 'center',
            wordWrap: { width: 980 }, lineSpacing: 4
        }).setOrigin(0.5);
        this.questionPanel.add(this.feedbackText);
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
