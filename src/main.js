import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { CharacterCreationScene } from './scenes/CharacterCreationScene';
import { LoginScene } from './scenes/LoginScene';
import { HubScene } from './scenes/HubScene';
import { GraduationScene } from './scenes/GraduationScene';

// Mini-games
import { EmailSimulator } from './scenes/minigames/EmailSimulator';
import { PrivacyConfigurator } from './scenes/minigames/PrivacyConfigurator';
import { URLSurf } from './scenes/minigames/URLSurf';
import { PhishingPuzzle } from './scenes/minigames/PhishingPuzzle';
import { TreasurePassword } from './scenes/minigames/TreasurePassword';
import { SocialEng } from './scenes/minigames/SocialEng';
import { MalwareFirewall } from './scenes/minigames/MalwareFirewall';
import { CyberBullying } from './scenes/minigames/CyberBullying';
import { LicenseTypes } from './scenes/minigames/LicenseTypes';
import { AIAwareness } from './scenes/minigames/AIAwareness';

const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: 1280,
    height: 720,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        expandParent: false
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    dom: {
        createContainer: true
    },
    transparent: true,
    scene: [
        BootScene,
        CharacterCreationScene,
        LoginScene,
        HubScene,
        EmailSimulator,
        PrivacyConfigurator,
        URLSurf,
        PhishingPuzzle,
        TreasurePassword,
        SocialEng,
        MalwareFirewall,
        CyberBullying,
        LicenseTypes,
        AIAwareness,
        GraduationScene
    ]
};

import { uiService } from './services/uiService';
import { audioService } from './services/audioService';
import { speechService } from './services/speechService';

const game = new Phaser.Game(config);
window.phaserGame = game;
window.audioService = audioService;
window.speechService = speechService;

// Initialize Background Audio, Global UI & Speech Accessibility
audioService.init();
uiService.init();
speechService.init();

// Global sound reference for UI slider
game.events.on('ready', () => {
    window.gameSoundManager = game.sound;
});

export default game;
