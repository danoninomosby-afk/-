class Victoria extends Phaser.Scene {

    constructor() {
        super("Victoria");
    }

    create() {

        let ancho = this.scale.width;
        let alto = this.scale.height;

        let frames = [
            "go_1",
            "go_2"
        ];

        // ===== MÚSICA (solo una vez) =====
        let musica = this.sound.add("musica_Victoria", {
            loop: false,
            volume: 0.5
        });

        musica.play();

        this.events.on("shutdown", () => {
            musica.stop();
        });

        // ===== FONDO =====
        let img = this.add.image(
            ancho / 2,
            alto / 2,
            frames[0]
        ).setDisplaySize(ancho, alto);

        // ===== ANIMACIÓN SOLO UNA VEZ =====
        let i = 0;

        this.time.addEvent({
            delay: 2500,
            repeat: frames.length - 2,
            callback: () => {
                i++;
                img.setTexture(frames[i]);
            }
        });

        // ===== CUANDO TERMINE EL AUDIO =====
        musica.once("complete", () => {

            img.setTint(0xcc99ff);

            this.add.rectangle(
                ancho / 2,
                alto / 2,
                ancho,
                alto,
                0xcc99ff,
                0.25
            );

            // ===== TÍTULO =====
            this.add.text(
                ancho / 2,
                alto * 0.18,
                "GANASTE...?",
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