class Instrucciones extends Phaser.Scene {

    constructor() {
        super("Instrucciones");
    }

    create() {

        let ancho = this.scale.width;
        let alto = this.scale.height;

        // ===== FONDO =====

        this.add.image(
            ancho / 2,
            alto / 2,
            "instrucciones"
        ).setDisplaySize(ancho, alto);

        // ===== OVERLAY =====

        this.add.rectangle(
            0,
            0,
            ancho,
            alto,
            0x000000
        )
        .setOrigin(0)
        .setAlpha(0.45);

        // ===== MÚSICA =====

        let musica = this.sound.add("musica_Instrucciones", {
            loop: true,
            volume: 0.5
        });

        // Importante para móviles
        this.input.once("pointerdown", () => {

            if (!musica.isPlaying) {
                musica.play();
            }

        });

        this.events.on("shutdown", () => {
            musica.stop();
        });

        // ===== TÍTULO =====

        this.add.text(
            ancho / 2,
            alto * 0.08,
            "INSTRUCCIONES",
            {
                fontSize: Math.floor(alto * 0.06) + "px",
                fill: "#610707",
                fontStyle: "bold",
                fontFamily: "Gameplay"
            }
        ).setOrigin(0.5);

        // ===== TEXTO =====

        let instrucciones =
`♟️ Organiza tu estrategia en el tablero como si jugaras ajedrez.

🌞 Junta abstracciones para invocar más personajes.

✨ Cada unidad ataca de una forma única.

🔓 Completa columnas para desbloquear nuevas zonas.

🌊 Resiste todas las oleadas enemigas.

😈 Jeffery te espera en la ronda final.

👑 Derrota a Caine en sus 3 fases y consigue la victoria...?`;

        this.add.text(
            ancho / 2,
            alto * 0.48,
            instrucciones,
            {
                fontSize: Math.floor(alto * 0.03) + "px",
                fill: "#ffffff",
                fontFamily: "Gameplay",
                align: "center",

                wordWrap: {
                    width: ancho * 0.82
                },

                lineSpacing: 12
            }
        ).setOrigin(0.5);

        // =====================================
        // BOTÓN VOLVER
        // =====================================

        let botonContainer = this.add.container(
            ancho / 2,
            alto * 0.90
        );

        let botonBg = this.add.image(
            0,
            0,
            "boton"
        ).setScale(0.28);

        let botonText = this.add.text(
            0,
            0,
            "Volver",
            {
                fontFamily: "Gameplay",
                fontSize: "28px",
                fill: "#ffffff",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        botonContainer.add([
            botonBg,
            botonText
        ]);

        botonContainer.setSize(
            botonBg.width * 0.28,
            botonBg.height * 0.28
        );

        botonContainer.setInteractive({
            useHandCursor: true
        });

        // Hover

        botonContainer.on("pointerover", () => {
            botonContainer.setScale(1.08);
        });

        botonContainer.on("pointerout", () => {
            botonContainer.setScale(1);
        });

        // Click

        botonContainer.on("pointerdown", () => {

            musica.stop();

            this.scene.start("Inicio");

        });

    }
}