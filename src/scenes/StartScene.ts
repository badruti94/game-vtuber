import Phaser from "phaser";

export class StartScene extends Phaser.Scene {
    private player!: Phaser.Physics.Arcade.Sprite;

    constructor() {
        super('StartScene');
    }

    preload() {
        this.load.image('bg', 'assets/bg.jpg');
        this.load.image('player', '../assets/player.png');

    }

    create() {
        const bg = this.add.image(400, 300, 'bg');
        bg.setDisplaySize(800, 600);

        this.player = this.physics.add.sprite(400, 530, 'player');
        this.player.setDisplaySize(80, 80);

        const titleText = this.add.text(400, 220, 'TANGKAP ITEM', {
            fontSize: '52px',
            fontFamily: 'Arial',
            fontStyle: 'bold',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 8,
        });
        titleText.setOrigin(0.5);

        const keterangan = `Jika kena gelas skor bertambah. \nJika kena bom skor berkurang`;
        const keteranganText = this.add.text(400, 300, keterangan, {
            fontSize: '25px',
            fontFamily: 'Arial',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
        });
        keteranganText.setOrigin(0.5);

        const startText = this.add.text(400, 420, 'Tekan SPACE untuk Mulai', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#f1c40f',
            stroke: '#000000',
            strokeThickness: 6,
        });
        startText.setOrigin(0.5);

        this.tweens.add({
            targets: startText,
            alpha: 0.2,
            duration: 600,
            yoyo: true,
            repeat: -1,
        });

        if (this.input.keyboard) {
            this.input.keyboard.once('keydown-SPACE', () => {
                this.scene.start('GameScene');
            });
        }
    }
}