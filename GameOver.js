class GameOver extends Phaser.Scene {

    constructor() {
        super("GameOver");
    }

    create() {

        let ancho = this.scale.width;
        let alto = this.scale.height;

        let frames = [
            "win_1",
            "win_2",
            "win_3",
            "win_4"
        ];

        // ===== MÚSICA =====
        let musica = this.sound.add('musica_GameOver', {
            loop: true,
            volume: 0.5
        });

        musica.play();

        this.events.on('shutdown', () => {
            musica.stop();
        });

        // ===== FONDO ANIMADO =====
        let img = this.add.image(
            ancho / 2,
            alto / 2,
            frames[0]
        ).setDisplaySize(ancho, alto);

        let i = 0;

        this.time.addEvent({
            delay: 8000,
            repeat: frames.length - 1,
            callback: () => {
                i++;
                img.setTexture(frames[i]);
            }
        });

        // ===== MOSTRAR UI GAME OVER =====
        this.time.delayedCall(9600, () => {

            img.setTint(0xff0000);

            this.add.rectangle(
                ancho / 2,
                alto / 2,
                ancho,
                alto,
                0xff0000,
                0.25
            );

            // Título
            this.add.text(
                ancho / 2,
                alto * 0.18,
                "GAME OVER",
                {
                    fontFamily: "Gameplay",
                    fontSize: "90px",
                    fill: "#ffffff",
                    stroke: "#000000",
                    strokeThickness: 10
                }
            ).setOrigin(0.5);

            // =========================
            // BOTÓN VOLVER A JUGAR
            // =========================
            let fondoRetry = this.add.image(
                ancho / 2,
                alto * 0.52,
                "boton"
            ).setScale(0.42);

            let retry = this.add.text(
                ancho / 2,
                alto * 0.52,
                "VOLVER A JUGAR",
                {
                    fontFamily: "Gameplay",
                    fontSize: "28px",
                    fill: "#ffffff",
                    fontStyle: "bold"
                }
            )
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

            retry.on("pointerover", () => {
                fondoRetry.setScale(0.46);
                retry.setScale(1.08);
            });

            retry.on("pointerout", () => {
                fondoRetry.setScale(0.42);
                retry.setScale(1);
            });

            retry.on("pointerdown", () => {
                musica.stop();
                this.scene.start("Juego");
            });

            // =========================
            // BOTÓN MENÚ
            // =========================
            let fondoMenu = this.add.image(
                ancho / 2,
                alto * 0.68,
                "boton"
            ).setScale(0.42);

            let menu = this.add.text(
                ancho / 2,
                alto * 0.68,
                "MENÚ",
                {
                    fontFamily: "Gameplay",
                    fontSize: "30px",
                    fill: "#ffffff",
                    fontStyle: "bold"
                }
            )
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

            menu.on("pointerover", () => {
                fondoMenu.setScale(0.46);
                menu.setScale(1.08);
            });

            menu.on("pointerout", () => {
                fondoMenu.setScale(0.42);
                menu.setScale(1);
            });

            menu.on("pointerdown", () => {
                musica.stop();
                this.scene.start("Carga");
            });

        });
    }
}