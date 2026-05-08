const config = {

    type: Phaser.AUTO,

    width: 1280,
    height: 720,

    backgroundColor: "#000000",

    scale: {

        mode: Phaser.Scale.FIT,

        autoCenter: Phaser.Scale.CENTER_BOTH,

        width: 1280,
        height: 720

    },

    physics: {

        default: "arcade",

        arcade: {

            debug: false

        }

    },

    scene: [
        Boot,
        Carga,
        Inicio,
        Instrucciones,
        Juego,
        GameOver,
        Victoria
    ]

};

window.onload = function () {

    new Phaser.Game(config);

};