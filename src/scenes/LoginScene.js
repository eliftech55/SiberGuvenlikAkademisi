import Phaser from 'phaser';

export class LoginScene extends Phaser.Scene {
    constructor() {
        super('LoginScene');
    }

    create() {
        // Route strictly through CharacterCreationScene so password + membership registration is enforced
        this.scene.start('CharacterCreationScene');
    }
}
