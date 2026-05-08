class Boot extends Phaser.Scene {

    constructor(){
        super("Boot");
    }

    preload(){

        // ===== Logo =====

        this.load.image("logo", "assets/logo.png");

        // ===== Precarga de fuente =====

        this.add.text(0, 0, ".", {
            fontFamily: "Gameplay",
            fontSize: "1px"
        });

    }

    create(){

        this.scale.refresh();

        this.scene.start("Carga");

    }
}