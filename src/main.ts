import Phaser from "phaser";
import { GameScene } from "./scenes/GameScene";
import { StartScene } from "./scenes/StartScene";

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    transparent: true,
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
        }
    },
    scene: [StartScene, GameScene],
};

new Phaser.Game(config);