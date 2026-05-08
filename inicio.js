class Inicio extends Phaser.Scene {

    constructor() {
        super("Inicio");
    }

    create() {

        let ancho = this.scale.width;
        let alto = this.scale.height;

        // ===== MÚSICA =====

        let musica = this.sound.add("musica_Menu", {
            loop: true,
            volume: 0.5
        });

        // IMPORTANTE:
        // En móviles el audio necesita interacción
        this.input.once("pointerdown", () => {

            if (!musica.isPlaying) {
                musica.play();
            }

        });

        this.events.on("shutdown", () => {
            musica.stop();
        });

        // ===== FONDO =====

        let fondo = this.add.image(
            ancho / 2,
            alto / 2,
            "fondo_inicio"
        );

        fondo.setDisplaySize(ancho, alto);
        fondo.setAlpha(0.8);

        // ===== TÍTULO =====

        let titulo = this.add.image(
            ancho / 2,
            alto * 0.22,
            "titulo"
        );

        titulo.setScale(0.40);

        // Animación

        this.tweens.add({
            targets: titulo,
            scale: 0.50,
            duration: 800,
            yoyo: true,
            repeat: -1
        });

        // =====================================
        // BOTÓN PLAY
        // =====================================

        let playContainer = this.add.container(
            ancho / 2,
            alto * 0.50
        );

        let playBg = this.add.image(
            0,
            0,
            "boton"
        ).setScale(0.28);

        let playText = this.add.text(
            0,
            0,
            "Play",
            {
                fontFamily: "Gameplay",
                fontSize: "42px",
                fill: "#ffffff",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        playContainer.add([playBg, playText]);

        playContainer.setSize(
            playBg.width * 0.28,
            playBg.height * 0.28
        );

        playContainer.setInteractive({ useHandCursor: true });

        playContainer.on("pointerover", () => {
            playContainer.setScale(1.08);
        });

        playContainer.on("pointerout", () => {
            playContainer.setScale(1);
        });

        playContainer.on("pointerdown", () => {

            musica.stop();

            this.scene.start("Juego");

        });

        // =====================================
        // BOTÓN INSTRUCCIONES
        // =====================================

        let instruccionesContainer = this.add.container(
            ancho / 2,
            alto * 0.68
        );

        let instruccionesBg = this.add.image(
            0,
            0,
            "boton"
        ).setScale(0.28);

        let instruccionesText = this.add.text(
            0,
            0,
            "Instrucciones",
            {
                fontFamily: "Gameplay",
                fontSize: "28px",
                fill: "#ffffff",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        instruccionesContainer.add([
            instruccionesBg,
            instruccionesText
        ]);

        instruccionesContainer.setSize(
            instruccionesBg.width * 0.28,
            instruccionesBg.height * 0.28
        );

        instruccionesContainer.setInteractive({
            useHandCursor: true
        });

        instruccionesContainer.on("pointerover", () => {
            instruccionesContainer.setScale(1.08);
        });

        instruccionesContainer.on("pointerout", () => {
            instruccionesContainer.setScale(1);
        });

        instruccionesContainer.on("pointerdown", () => {

            musica.stop();

            this.scene.start("Instrucciones");

        });

    }
}