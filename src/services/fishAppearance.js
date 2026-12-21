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
        this.backDecor.clear();
        this.frontDecor.clear();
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
