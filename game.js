const config = {
    type: Phaser.AUTO,
    width: 1500,
    height: 600,
    backgroundColor: "#049cd8",
    parent: "game",
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    },
    scene: {
        preload,
        create,
        update
    }
}
new Phaser.Game(config)

function preload() {
    this.load.audio("mort", "./assets/sound/music/gameover")

    this.load.image(
        'cloud1',
        './assets/scenery/overworld/cloud1.png'
    )

    this.load.image(
        'floorbricks',
        './assets/scenery/overworld/floorbricks.png'
    )

    this.load.image(
        'vertical-lage-tube',
        './assets/scenery/overworld/floorbricks.png'
    )

    this.load.spritesheet(
        'mario',
        './assets/entities/mario.png',
        {
            frameWidth: 18, frameHeight: 16
        }
    )
}

function create() {
    this.teclas = this.input.keyboard.createCursorKeys();

    this.floor = this.physics.add.staticGroup();

    this.floor.create(0, config.height - 32, "floorbricks")
        .setOrigin(0, 0)
        .refreshBody();

    this.add.image(0, 0, 'cloud1')
        .setOrigin(0, 0)
        .setScale(0.25)

    this.mario = this.physics.add.sprite(80, 200, 'mario')
        .setOrigin(0, 1)

    this.mario.setCollideWorldBounds(true);
    this.mario.setGravityY(300);

    this.physics.add.collider(this.mario, this.floor);

    this.add.tileSprite(0, config.height - 32, config.width, 32, 'floorbricks')
        .setOrigin(0, 0)

    this.anims.create({
        key: "mario-camina",
        frames: this.anims.generateFrameNumbers(
            "mario",
            { start: 1, end: 3 }
        ),
        frameRate: 12,
        repeat: -1
    })

    this.anims.create({
        key: "mario-quiet",
        frames: [{ key: "mario", frame: 0 }],
        repeat: -1
    })

    this.anims.create({
        key: "mario-mort",
        frames: [{ key: "mario", frame: 4 }],
        repeat: -1
    })
}

function update() {
    if (this.teclas.left.isDown) {
        this.mario.x -= 2
        this.mario.flipX = true;
        this.mario.anims.play("mario-camina", true)

    } else if (this.teclas.right.isDown) {
        this.mario.x += 2
        this.mario.flipX = false;
        this.mario.anims.play("mario-camina", true)

    } else {
        this.mario.anims.play("mario-quiet", true)
    }

    if (this.teclas.up.isDown && this.mario.body.touching.down) {
        this.mario.setVelocityY(-250)
    }

    if (this.mario.y >= config.height) {
        this.mario.isDead = true;
        this.mario.anims.play("mario-mort")
        this.mario.setCollideWorldBounds(false);

        this.sound.add("mort", { volume: 0.2 }).play()

        setTimeout(() => {
            this.mario.setVelocityY(-350)
        }, 100)

        setTimeout(() => {
            this.scene.restart();
        }, 1400)
    }
}