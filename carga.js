class Carga extends Phaser.Scene {

    constructor(){
        super("Carga");
    }

    preload(){

        let ancho = this.scale.width;
        let alto = this.scale.height;

        // ===== Logo =====

        let logo = this.add.image(ancho/2, alto/2 - 180, "logo");
        logo.setScale(0.5);

        // ===== Texto =====

        this.add.text(ancho/2, alto/2 - 55, "Cargando...", {
            fontFamily: "Gameplay",
            fontSize: "50px",
            fill: "#ffffff",
            fontStyle: "bold"
        }).setOrigin(0.5);

        // ===== Barra =====

        this.add.rectangle(ancho/2, alto/2, 300, 30, 0xffffff, 0.3);

        let barra = this.add.rectangle(ancho/2 - 150, alto/2, 0, 30, 0xffffff)
        .setOrigin(0, 0.5);

        this.load.on("progress", (value) => {
            barra.width = 300 * value;
        });

        // ===== Barra de vida =====

        this.load.image("Pomni_Vida", "img/Pomni.png");
        this.load.image("Gangle_Vida", "img/Gangle.png");
        this.load.image("Jax_Vida", "img/Jax.png");
        this.load.image("Zooble_Vida", "img/Zooble.png");
        this.load.image("Ragatha_Vida", "img/Ragatha.png");

        // ===== Assets =====

        this.load.image("fondo", "assets/fondo.png");
        this.load.image("sol", "assets/sol.png");
        this.load.image("fondo_inicio", "assets/fondete.png");
        this.load.image("instrucciones", "assets/instrucciones.png");

        this.load.image("boton", "img/boton.png");
        this.load.image("titulo", "img/Titulos.png");

        // ===== Balas =====

        this.load.image("bala", "assets/Gummigoo.png");
        this.load.image("bala2", "assets/Llave.png");
        this.load.image("bala3", "assets/Aguja.png");
        this.load.image("bala4", "assets/nose.png");
        this.load.image("bala5", "assets/Mascara.png");

        // ===== Plantas =====

        this.load.image("planta", "assets/Pomni.png");
        this.load.image("planta2", "assets/Jax.png");
        this.load.image("planta3", "assets/Ragatha.png");
        this.load.image("planta4", "assets/Zooble.png");
        this.load.image("planta5", "assets/Gangle.png");

        // ===== Zombies =====

        this.load.image("zombie", "assets/Burbuja.png");

        // ===== Zombies animados =====

        this.load.image("bubble_1", "assets/Bubble_1.png");
        this.load.image("bubble_2", "assets/Bubble_2.png");
        this.load.image("bubble_3", "assets/Bubble_3.png");
        this.load.image("bubble_4", "assets/Bubble_4.png");

        this.load.image("jeffery_1", "assets/Jeffery_1.png");
        this.load.image("jeffery_2", "assets/Jeffery_2.png");
        this.load.image("jeffery_3", "assets/Jeffery_3.png");
        this.load.image("jeffery_4", "assets/Jeffery_4.png");

        // ===== Boss Fase 1 =====

        this.load.image("Cain1_1", "assets/Fase1_1.png");
        this.load.image("Cain1_2", "assets/Fase1_2.png");
        this.load.image("Cain1_3", "assets/Fase1_3.png");
        this.load.image("Cain1_4", "assets/Fase1_4.png");

        // ===== Boss Fase 2 =====

        this.load.image("Cain2_1", "assets/Fase2_1.png");
        this.load.image("Cain2_2", "assets/Fase2_2.png");
        this.load.image("Cain2_3", "assets/Fase2_3.png");
        this.load.image("Cain2_4", "assets/Fase2_4.png");

        // ===== Boss Fase 3 =====

        this.load.image("Cain3_1", "assets/Fase3_1.png");
        this.load.image("Cain3_2", "assets/Fase3_2.png");
        this.load.image("Cain3_3", "assets/Fase3_3.png");
        this.load.image("Cain3_4", "assets/Fase3_4.png");

        // ===== Animaciones =====

        // Pomni
        this.load.image("ponmi_1", "assets/Pomni_1.png");
        this.load.image("ponmi_2", "assets/Pomni_2.png");
        this.load.image("ponmi_3", "assets/Pomni_3.png");
        this.load.image("ponmi_4", "assets/Pomni_4.png");

        // Jax
        this.load.image("jax_1", "assets/Jax_1.png");
        this.load.image("jax_2", "assets/Jax_2.png");
        this.load.image("jax_3", "assets/Jax_3.png");
        this.load.image("jax_4", "assets/Jax_4.png");

        // Ragatha
        this.load.image("ragatha_1", "assets/ragatha_1.png");
        this.load.image("ragatha_2", "assets/ragatha_2.png");
        this.load.image("ragatha_3", "assets/ragatha_3.png");
        this.load.image("ragatha_4", "assets/ragatha_4.png");

        // Zooble
        this.load.image("zooble_1", "assets/zooble_1.png");
        this.load.image("zooble_2", "assets/zooble_2.png");
        this.load.image("zooble_3", "assets/zooble_3.png");
        this.load.image("zooble_4", "assets/zooble_4.png");

        // Gangle
        this.load.image("gangle_1", "assets/Gangle.png");

        // ===== Cinemática Game Over =====

        this.load.image("go_1", "img/Accidentalmenta Mate a Cain_1.png");
        this.load.image("go_2", "img/Accidentalmenta Mate a Cain_2.png");

        // ===== Cinemática Victoria =====

        this.load.image("win_1", "img/gameOver.png");
        this.load.image("win_2", "img/gameOver.png");
        this.load.image("win_3", "img/gameOver.png");
        this.load.image("win_4", "img/gameOver.png");

        // ===== Música =====

        this.load.audio("musica_Juego", "img/Juego.mp3");
        this.load.audio("musica_Menu", "img/Menu.mp3");
        this.load.audio("musica_Instrucciones", "img/instrucciones.mp3");
        this.load.audio("musica_GameOver", "img/GameOver.mp3");

        // IMPORTANTE:
        // Asegúrate que el archivo exista EXACTAMENTE así
        this.load.audio("musica_Victoria", "img/Vistoriaa.mp3");

    }

    create(){

        this.scale.refresh();

        this.time.delayedCall(1000, () => {
            this.scene.start("Inicio");
        });

    }
}