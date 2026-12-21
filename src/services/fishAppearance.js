import Phaser from 'phaser';

const BODY_COLORS = {
    blue: 0x149dd4,
    green: 0x22b573,
    orange: 0xf28c28,
    red: 0xe84a5f,
    pink: 0xec72b7,
    brown: 0x9b6a45,
    grey: 0x8a9aaa
};

const getBodyColor = (color = 'blue') => BODY_COLORS[color] || BODY_COLORS.blue;

export const getFishTextureKey = ({ color = 'blue', type = 'standard' } = {}) => {
    // Keep the polished, color-shaded PNG body for every type. Type-specific
    // silhouettes and details are drawn by CuteFishAnimator so tinting remains
    // consistent with the original Cyber Fish palette.
    return type === 'skeleton' ? `hd_fish_${color}_skeleton` : `hd_fish_${color}`;
};

export class CuteFishAnimator {
    constructor(scene, sprite, fishData = {}, displaySize = 96) {
        this.scene = scene;
        this.sprite = sprite;
        this.fishData = fishData;
        this.displaySize = displaySize;
        this.scale = displaySize / 512;
        this.blinking = false;
        this.mouthOpen = false;
        this.backDecor = scene.add.graphics();
        this.frontDecor = scene.add.graphics();
        this.backDecor.setDepth((sprite.depth || 0) - 1);
        this.frontDecor.setDepth((sprite.depth || 0) + 1);
        this.tailTween = scene.tweens.add({
            targets: sprite,
            angle: { from: -1.6, to: 1.6 },
            duration: 900,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
        this.blinkTimer = scene.time.addEvent({ delay: 2600, loop: true, callback: () => this.blink() });
        this.mouthTimer = scene.time.addEvent({ delay: 1900, loop: true, callback: () => this.talk() });
        this.drawDecorations();
        this.update();
    }

    blink() {
        if (this.blinking) return;
        this.blinking = true;
        this.drawDecorations();
        this.scene.time.delayedCall(150, () => {
            this.blinking = false;
            this.drawDecorations();
        });
    }

    talk() {
        this.mouthOpen = true;
        this.drawDecorations();
        this.scene.time.delayedCall(180, () => {
            this.mouthOpen = false;
            this.drawDecorations();
        });
    }

    drawDecorations() {
        const s = this.scale;
        const body = getBodyColor(this.fishData.color);
        const type = this.fishData.type || 'standard';
        const back = this.backDecor;
        const front = this.frontDecor;
        back.clear();
        front.clear();

        if (type === 'puffer') {
            back.fillStyle(0xf8c84b, 0.95);
            for (let i = 0; i < 11; i++) {
                const angle = (Math.PI * 2 * i) / 11;
                const x = Math.cos(angle) * 55 * s;
                const y = Math.sin(angle) * 38 * s;
                back.fillTriangle(x, y, x + Math.cos(angle + 0.22) * 15 * s, y + Math.sin(angle + 0.22) * 15 * s, x + Math.cos(angle - 0.22) * 15 * s, y + Math.sin(angle - 0.22) * 15 * s);
            }
            front.fillStyle(0xffa8bd, 0.9);
            front.fillCircle(34 * s, 12 * s, 7 * s);
            front.fillCircle(55 * s, 8 * s, 7 * s);
        } else if (type === 'angler') {
            front.lineStyle(Math.max(1, 3 * s), 0x253b59, 0.95);
            front.beginPath();
            front.moveTo(35 * s, -35 * s);
            front.lineTo(46 * s, -68 * s);
            front.strokePath();
            front.fillStyle(0xf3ff00, 1);
            front.fillCircle(47 * s, -70 * s, 8 * s);
            front.fillStyle(0xffffff, 0.65);
            front.fillCircle(44 * s, -73 * s, 3 * s);
        } else if (type === 'clown') {
            front.fillStyle(0xffffff, 0.72);
            front.fillRoundedRect(-18 * s, -38 * s, 11 * s, 70 * s, 5 * s);
            front.fillRoundedRect(18 * s, -37 * s, 10 * s, 70 * s, 5 * s);
            front.fillStyle(0xffd34e, 1);
            front.fillCircle(44 * s, -32 * s, 4 * s);
        } else {
            front.fillStyle(0xffa8bd, 0.75);
            front.fillCircle(39 * s, 11 * s, 5 * s);
        }

        // Cover the original eye and mouth for a clear, friendly blink/talk animation.
        const eyeX = 60 * s;
        const eyeY = -12 * s;
        const mouthX = 79 * s;
        const mouthY = 7 * s;
        if (this.blinking) {
            front.fillStyle(body, 1);
            front.fillCircle(eyeX, eyeY, 11 * s);
            front.lineStyle(Math.max(1, 3 * s), 0x18324b, 1);
            front.beginPath();
            front.moveTo(eyeX - 8 * s, eyeY);
            front.lineTo(eyeX + 8 * s, eyeY);
            front.strokePath();
        }
        if (this.mouthOpen) {
            front.fillStyle(body, 1);
            front.fillEllipse(mouthX, mouthY, 20 * s, 12 * s);
            front.fillStyle(0x26384d, 1);
            front.fillEllipse(mouthX + 1 * s, mouthY + 1 * s, 12 * s, 8 * s);
            front.fillStyle(0xff7894, 1);
            front.fillEllipse(mouthX + 1 * s, mouthY + 4 * s, 7 * s, 3 * s);
        }
    }

    update() {
        if (!this.sprite || !this.sprite.active) return;
        this.backDecor.setPosition(this.sprite.x, this.sprite.y);
        this.frontDecor.setPosition(this.sprite.x, this.sprite.y);
        this.backDecor.setRotation(this.sprite.rotation);
        this.frontDecor.setRotation(this.sprite.rotation);
    }

    destroy() {
        this.blinkTimer?.remove();
        this.mouthTimer?.remove();
        this.tailTween?.remove();
        this.backDecor?.destroy();
        this.frontDecor?.destroy();
    }
}
