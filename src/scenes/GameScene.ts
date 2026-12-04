import Phaser from "phaser";
import { ITEMS_LIST, type ItemConfig } from "../config/items";

export class GameScene extends Phaser.Scene {
    private player!: Phaser.Physics.Arcade.Sprite;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private itemsGroup!: Phaser.Physics.Arcade.Group;
    private score: number = 5;
    private scoreText!: Phaser.GameObjects.Text;
    private isGameOver: boolean = false;

    private gameOverKeys: string[] = ['gameover_1', 'gameover_2', 'gameover_3'];

    constructor() {
        super('GameScene');
    }

    preload() {
        this.load.image('bg', 'assets/bg.jpg');

        this.load.image('player', '../assets/player.png');

        ITEMS_LIST.forEach((item) => {
            this.load.image(item.key, `assets/${item.key}.png`);
        });

        this.gameOverKeys.forEach((key) => {
            this.load.image(key, `assets/${key}.jpg`);
        });
    }

    create() {
        const bg = this.add.image(400, 300, 'bg');
        bg.setDisplaySize(800, 600);

        this.isGameOver = false;
        this.score = 5;

        this.player = this.physics.add.sprite(400, 530, 'player');
        this.player.setDisplaySize(80, 80);
        this.player.setCollideWorldBounds(true);

        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }

        this.itemsGroup = this.physics.add.group();

        this.time.addEvent({
            delay: 800,
            callback: this.spawnRandomItem,
            callbackScope: this,
            loop: true,
        });

        this.scoreText = this.add.text(20, 20, 'Skor: ' + this.score, {
            fontSize: '32px',
            fontFamily: 'Arial',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6,
        });

        this.physics.add.overlap(
            this.player,
            this.itemsGroup,
            this.handleCatchItem,
            undefined,
            this,
        )
    }

    private handleCatchItem(
        _playerObj:
            | Phaser.Types.Physics.Arcade.GameObjectWithBody
            | Phaser.Physics.Arcade.Body
            | Phaser.Physics.Arcade.StaticBody
            | Phaser.Tilemaps.Tile,
        itemObj:
            | Phaser.Types.Physics.Arcade.GameObjectWithBody
            | Phaser.Physics.Arcade.Body
            | Phaser.Physics.Arcade.StaticBody
            | Phaser.Tilemaps.Tile

    ) {
        if (this.isGameOver) return;

        const item = itemObj as Phaser.Physics.Arcade.Sprite;
        const itemScore = item.getData('score') as number;

        item.destroy();

        this.score += itemScore;
        this.scoreText.setText('Skor: ' + this.score);

        if (this.score <= 0) {
            this.triggerGameOver();
        }
    }

    private triggerGameOver() {
        this.isGameOver = true;

        this.physics.pause();
        this.player.setVelocityX(0);
        // this.score = 5;
        // this.scoreText.setText('Skor: ' + this.score);

        const randomKey = Phaser.Utils.Array.GetRandom(this.gameOverKeys);

        const gameOverImage = this.add.image(400, 300, randomKey);
        gameOverImage.setDisplaySize(800, 600);
        gameOverImage.setDepth(100);

        this.time.delayedCall(1000, () => {
            this.scene.start('StartScene');
        });
    }

    private spawnRandomItem() {
        if (this.isGameOver) return;

        const randomItem: ItemConfig = Phaser.Utils.Array.GetRandom(ITEMS_LIST);
        const randomX = Phaser.Math.Between(40, 760);

        const itemSprite = this.itemsGroup.create(
            randomX,
            -30,
            randomItem.key,
        ) as Phaser.Physics.Arcade.Sprite;

        itemSprite.setDisplaySize(45, 45);
        itemSprite.setData('score', randomItem.score);
        itemSprite.setVelocityY(randomItem.speed);
    }

    update(): void {
        if (this.isGameOver || !this.cursors) return;

        const speed = 400;

        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-speed);
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(speed);
        } else {
            this.player.setVelocityX(0);
        }

        this.itemsGroup.getChildren().forEach((child) => {
            const item = child as Phaser.Physics.Arcade.Sprite;
            if (item.y > 650) {
                item.destroy();
            }
        });
    }
}