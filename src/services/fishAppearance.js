import Phaser from 'phaser';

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
        this.drawDecorations();
        this.update();
    }

    drawDecorations() {
        const s = this.scale;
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
        this.tailTween?.remove();
        this.backDecor?.destroy();
        this.frontDecor?.destroy();
    }
}
