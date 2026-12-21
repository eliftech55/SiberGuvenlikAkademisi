import { normalizeFishColor, normalizeFishType } from './fishSvgBuilder';

export const FISH_SWIM_SEQUENCE = [
    0, 1, 2, 3, 4, 3, 2, 1,
    0, 1, 2, 3, 4, 3, 5, 6, 6, 7, 5, 1
];

export const getFishTextureKey = ({ color = 'blue', type = 'standard' } = {}) => {
    const safeType = normalizeFishType(type);
    const safeColor = normalizeFishColor(color);
    return `fish_sheet_${safeType}_${safeColor}`;
};

export const getFishAnimKey = ({ color = 'blue', type = 'standard' } = {}) => {
    const safeType = normalizeFishType(type);
    const safeColor = normalizeFishColor(color);
    return `anim_fish_${safeType}_${safeColor}`;
};

export const ensureFishAnimation = (scene, fishData = {}) => {
    const textureKey = getFishTextureKey(fishData);
    const animKey = getFishAnimKey(fishData);
    if (!scene?.anims || !scene.textures?.exists(textureKey)) {
        return null;
    }
    if (!scene.anims.exists(animKey)) {
        scene.anims.create({
            key: animKey,
            frames: FISH_SWIM_SEQUENCE.map((frame) => ({ key: textureKey, frame })),
            frameRate: 10,
            repeat: -1
        });
    }
    return { textureKey, animKey };
};

export const applyFishAppearance = (scene, sprite, fishData = {}, displaySize = 96) => {
    if (!scene || !sprite) return null;
    const resolved = ensureFishAnimation(scene, fishData);
    if (!resolved) {
        const fallbackKey = `hd_fish_${normalizeFishColor(fishData?.color)}`;
        if (scene.textures?.exists(fallbackKey)) {
            sprite.setTexture(fallbackKey);
            sprite.setDisplaySize(displaySize, displaySize);
        }
        return null;
    }

    sprite.setTexture(resolved.textureKey, 2);
    sprite.setDisplaySize(displaySize, displaySize);
    sprite.play(resolved.animKey);
    return resolved;
};

export class CuteFishAnimator {
    constructor(scene, sprite, fishData = {}, displaySize = 96) {
        this.scene = scene;
        this.sprite = sprite;
        this.fishData = { ...fishData };
        this.displaySize = displaySize;
        this.drawDecorations();
    }

    drawDecorations() {
        applyFishAppearance(this.scene, this.sprite, this.fishData, this.displaySize);
    }

    update() {
        // Animation is driven natively by Phaser Sprite Animation (`sprite.anims`)
        // so `tweens.killTweensOf(sprite)` and `sprite.setFlipX(...)` work seamlessly.
    }

    destroy() {
        if (this.sprite?.anims) {
            this.sprite.anims.stop();
        }
    }
}
