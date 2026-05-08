class Juego extends Phaser.Scene {

    constructor() {
        super("Juego");
    }

    create() {

        let ancho = this.scale.width;
        let alto = this.scale.height;

        // ===== MÚSICA =====
        let musica = this.sound.add('musica_Juego', {
            loop: true,
            volume: 0.5
        });

        musica.play();

        // detener al salir
        this.events.on('shutdown', () => {
            musica.stop();
        });


        this.add.image(ancho/2, alto/2, "fondo").setDisplaySize(ancho, alto);
        this.add.rectangle(ancho/2, 100, ancho, 160, 0x000000, 0.6);

        this.solContador = 50;
        this.textoSol = this.add.text(40, 40, "Soles: 50", {
            fontFamily: "Gameplay",
            fontSize: "28px",
            fill: "#fff"
        });

        this.soles = [];
        this.balas = [];
        this.zombies = [];
        this.plantas = [];


        this.wave = 1;

        this.zombiesMuertos = 0;
        this.bossActivo = false;
        this.boss = null;


        this.plantaSeleccionada = "planta";

        this.personajes = [
            { key: "planta", costo: 25, icono: "Pomni_Vida", anim: ["ponmi_1","ponmi_2","ponmi_3","ponmi_4"], daño: 1, bala: "bala" },
            { key: "planta2", costo: 50, icono: "Jax_Vida", anim: ["jax_1","jax_2","jax_3","jax_4"], daño: 2, bala: "bala2" },
            { key: "planta3", costo: 75, icono: "Ragatha_Vida", anim: ["ragatha_1","ragatha_2","ragatha_3","ragatha_4"], daño: 2, bala: "bala3" },
            { key: "planta4", costo: 100, icono: "Zooble_Vida", anim: ["zooble_1","zooble_2","zooble_3","zooble_4"], daño: 3, bala: "bala4" },
            { key: "planta5", costo: 125, icono: "Gangle_Vida", anim: ["gangle_1"], daño: 2, bala: "bala5" }
        ];

        this.iconos = [];

        this.personajes.forEach((p, i) => {
            let x = 250 + i * 170;
            let y = 100;

            let icono = this.add.image(x, y, p.icono)
                .setDisplaySize(120, 120)
                .setInteractive();

            let texto = this.add.text(x, y + 80, p.costo, {
                fontFamily: "Gameplay",
                fontSize: "26px",
                fill: "#fff"
            }).setOrigin(0.5);

            icono.on("pointerdown", () => {
                this.plantaSeleccionada = p.key;
                this.iconos.forEach(i => i.icono.setTint(0xffffff));
                icono.setTint(0x00ff00);
            });

            this.iconos.push({ icono, texto, data: p });
        });

        this.iconos[0].icono.setTint(0x00ff00);

        this.filas = 5;
        this.columnas = 8;

        let margenX = 80;
        let margenTop = 200;

        let anchoDisponible = ancho - margenX * 2;
        let altoDisponible = alto - margenTop - 40;

        this.tamCelda = Math.min(anchoDisponible / this.columnas, altoDisponible / this.filas);
        this.offsetX = (ancho - this.columnas * this.tamCelda) / 2;
        this.offsetY = margenTop;

        this.grid = [];
        this.columnaDisponible = 0;

        for (let f = 0; f < this.filas; f++) {
            this.grid[f] = [];
            for (let c = 0; c < this.columnas; c++) {
                this.grid[f][c] = null;
                let x = this.offsetX + c * this.tamCelda;
                let y = this.offsetY + f * this.tamCelda;
                let color = (f + c) % 2 === 0 ? 0xd6d6d6 : 0x8f8f8f;
                this.add.rectangle(x, y, this.tamCelda, this.tamCelda, color, 1).setOrigin(0);
            }
        }

        this.input.on("pointerdown", (pointer) => {
            this.colocarPlanta(pointer.x, pointer.y);
        });

        this.time.addEvent({ delay: 3000, callback: this.crearSol, callbackScope: this, loop: true });
        this.time.addEvent({ delay: 3000, callback: this.crearZombie, callbackScope: this, loop: true });

        // OLEADA 2
this.time.delayedCall(50000, () => {

    this.wave = 2;

    let textoWave2 = this.add.text(
    this.scale.width / 2,
    150,
    "OLEADA 1",
    {
        fontFamily: "Gameplay",
        fontSize: "48px",
        fill: "#ff0"
    }
).setOrigin(0.5);

this.tweens.add({

    targets: textoWave2,
    alpha: 0,
    duration: 8000,
    ease: "Power2"

});

this.time.delayedCall(8000, () => {

    textoWave2.destroy();

});

});

// OLEADA 3
this.time.delayedCall(90000, () => {

    this.wave = 3;

    this.columnaDisponible = 7;

    let textoWave3 = this.add.text(
    this.scale.width / 2,
    150,
    "JEFFERY HA APARECIDO",
    {
        fontFamily: "Gameplay",
        fontSize: "52px",
        fill: "#ff0000"
    }
).setOrigin(0.5);

textoWave3.setAlpha(0);
textoWave3.setScale(0.5);

this.tweens.add({

    targets: textoWave3,
    alpha: 1,
    scale: 1,
    duration: 700,
    ease: "Back.Out"

});

this.tweens.add({

    targets: textoWave3,
    alpha: 0,
    delay: 2500,
    duration: 1000,
    ease: "Power2"

});

this.time.delayedCall(3500, () => {

    textoWave3.destroy();

});

});
    }

    update() {
        this.soles.forEach(sol => sol.y += 1);

        this.zombies.forEach(zombie => {
            let zCol = Math.floor((zombie.x - this.offsetX) / this.tamCelda);
            let planta = this.plantas.find(p => p.fila === zombie.fila && p.col === zCol);

            if (planta) {
                zombie.atacando = true;
            } else {
                zombie.atacando = false;
                zombie.x -= zombie.velocidad || 0.5;
            }

            if (zombie.x < this.offsetX) {
                this.scene.start("GameOver");
            }
        });

        for (let i = this.balas.length - 1; i >= 0; i--) {
            let b = this.balas[i];

            if (!b.target || !b.target.active) {
                b.destroy();
                this.balas.splice(i, 1);
                continue;
            }

            let dx = b.target.x - b.x;
            let dy = b.target.y - b.y;
            let dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));

            b.x += (dx / dist) * 6;
            b.y += (dy / dist) * 6;

            if (Phaser.Geom.Intersects.RectangleToRectangle(b.getBounds(), b.target.getBounds())) {

    b.target.vida -= b.daño;

    // DESTRUIR BALA
    b.destroy();
    this.balas.splice(i, 1);
                // =========================
// CAMBIO A FASE 2
// =========================
if (
    b.target.esBoss &&

    //Vida de la fase 2 de cain
    b.target.vida <= 40 &&
    !b.target.fase2
) {

    b.target.fase2 = true;

    b.target.frames = [
        "Cain2_1",
        "Cain2_2",
        "Cain2_3",
        "Cain2_4"
    ];

    b.target.velocidad = 0.8;

    this.cameras.main.shake(1200, 0.02);

    let texto = this.add.text(
        this.scale.width / 2,
        180,
        "CAINE SE ENFURECE",
        {
            fontFamily: "Gameplay",
            fontSize: "60px",
            fill: "#ff0000",
            stroke: "#000",
            strokeThickness: 8
        }
    ).setOrigin(0.5);

    texto.setScale(0.5);
    texto.setAlpha(0);

    this.tweens.add({
        targets: texto,
        alpha: 1,
        scale: 1,
        duration: 500,
        ease: "Back.Out"
    });

    this.tweens.add({
        targets: texto,
        alpha: 0,
        delay: 2000,
        duration: 1000
    });

    this.time.delayedCall(3000, () => {
        texto.destroy();
    });

}


// =========================
// CAMBIO A FASE 3
// =========================
if (
    b.target.esBoss &&

    //Vida de la fase 2 de cain
    b.target.vida <= 25 &&
    !b.target.fase3
) {

    b.target.fase3 = true;

    b.target.frames = [
        "Cain3_1",
        "Cain3_2",
        "Cain3_3",
        "Cain3_4"
    ];

    b.target.velocidad = 1.2;

    //Daño que hace en de la fase 3

    b.target.daño = 8;

    this.cameras.main.shake(2000, 0.03);

    let texto = this.add.text(
        this.scale.width / 2,
        180,
        "FASE FINAL",
        {
            fontFamily: "Gameplay",
            fontSize: "72px",
            fill: "#ff0000",
            stroke: "#000",
            strokeThickness: 10
        }
    ).setOrigin(0.5);

    texto.setAlpha(0);
    texto.setScale(0.3);

    this.tweens.add({
        targets: texto,
        alpha: 1,
        scale: 1,
        duration: 400,
        ease: "Back.Out"
    });

    this.tweens.add({
        targets: texto,
        alpha: 0,
        delay: 2200,
        duration: 1000
    });

    this.time.delayedCall(3200, () => {
        texto.destroy();
    });

}



                

    if (b.target.vida <= 0) {

    // SI EL QUE MURIÓ ES EL BOSS
    if (b.target.esBoss) {

        b.target.destroy();

        this.scene.start("Victoria");
        return;

    }

    this.zombiesMuertos++;

    this.zombies = this.zombies.filter(
        z => z !== b.target
    );

    b.target.destroy();

}

    // BOSS

    //A CUANTOS MUERTOS APARECE VAEN ACA ESTA LINEA DE ABAJO 
    if (this.zombiesMuertos >= 60 && !this.bossActivo) {

        this.bossActivo = true;

        this.aparecerBoss();

    }


            }
        }
    }

    crearSol() {
        let x = Phaser.Math.Between(100, this.scale.width - 100);
        let sol = this.add.image(x, 0, "sol").setDisplaySize(80, 80);
        sol.setInteractive();
        sol.on("pointerdown", () => {
            this.solContador += 25;
            this.textoSol.setText("Soles: " + this.solContador);
            sol.destroy();
        });
        this.soles.push(sol);
    }

   crearZombie() {

    let fila = Phaser.Math.Between(0, this.filas - 1);

    let y = this.offsetY + fila * this.tamCelda + this.tamCelda / 2;

    let textura = "zombie";
    let vida = 10;

    // WAVE 2
    if (this.wave >= 2 && Phaser.Math.Between(1, 100) <= 40) {

        textura = "bubble_1";
        vida = 20;
    }

    // WAVE 3
    if (this.wave >= 3 && Phaser.Math.Between(1, 100) <= 35) {

        textura = "jeffery_1";
        vida = 35;
    }

    let zombie = this.add.image(this.scale.width, y, textura)
        .setDisplaySize(this.tamCelda * 0.9, this.tamCelda * 0.9);

    zombie.fila = fila;
    zombie.vida = vida;
    zombie.daño = 2;
    zombie.velocidad = 0.5;
    zombie.atacando = false;

    // ANIMACIONES ENEMIGOS
if (textura === "bubble_1") {

    zombie.frames = [
        "bubble_1",
        "bubble_2",
        "bubble_3",
        "bubble_4"
    ];

}
else if (textura === "jeffery_1") {

    zombie.frames = [
        "jeffery_1",
        "jeffery_2",
        "jeffery_3",
        "jeffery_4"
    ];

}

if (zombie.frames) {

    let i = 0;

    this.time.addEvent({

        delay: 180,
        loop: true,

        callback: () => {

            if (!zombie.active) return;

            zombie.setTexture(zombie.frames[i]);

            i++;

            if (i >= zombie.frames.length) {
                i = 0;
            }

        }

    });

}

   this.time.addEvent({

    delay: zombie.esBoss && zombie.fase3 ? 300 : 1000,

    callback: () => {

        if (!zombie.active || !zombie.atacando) return;

        let planta = this.plantas.find(p => {

            let distanciaX = Math.abs(p.x - zombie.x);

            return (
                p.fila === zombie.fila &&
                distanciaX < this.tamCelda / 2
            );

        });

        if (planta) {

            planta.vida -= zombie.daño;

            if (planta.vida <= 0) {

                this.grid[planta.fila][planta.col] = null;

                this.plantas = this.plantas.filter(
                    p => p !== planta
                );

                planta.activa = false;
                planta.destroy();
            }
        }
    },

    loop: true

});

    this.zombies.push(zombie);
}

    colocarPlanta(x, y) {
        let fila = Math.floor((y - this.offsetY) / this.tamCelda);
        let columna = Math.floor((x - this.offsetX) / this.tamCelda);

        if (fila < 0 || columna < 0 || fila >= this.filas || columna >= this.columnas) return;
        if (columna >= this.columnas - 2) return;
        if (columna > this.columnaDisponible) return;
        if (this.grid[fila][columna]) return;

        let data = this.personajes.find(p => p.key === this.plantaSeleccionada);
        if (this.solContador < data.costo) return;

        this.solContador -= data.costo;
        this.textoSol.setText("Soles: " + this.solContador);

        let posX = this.offsetX + columna * this.tamCelda + this.tamCelda / 2;
        let posY = this.offsetY + fila * this.tamCelda + this.tamCelda / 2;

        let planta = this.add.image(posX, posY, this.plantaSeleccionada)
            .setDisplaySize(this.tamCelda * 0.9, this.tamCelda * 0.9);

        planta.fila = fila;
        planta.col = columna;

        //Vida de mis plantas
        planta.vida = 10;
        planta.daño = data.daño;
        planta.balaTipo = data.bala;
        planta.animaciones = data.anim;
        if (!planta.active || planta.activa === false) return;
                        planta.atacando = false;

        this.grid[fila][columna] = planta;
        this.plantas.push(planta);

        let plantasEnCol0 = 0;
        let plantasEnCol1 = 0;
        let plantasEnCol2y3 = 0;

        for (let f = 0; f < this.filas; f++) {
            if (this.grid[f][0]) plantasEnCol0++;
            if (this.grid[f][1]) plantasEnCol1++;
            if (this.grid[f][2]) plantasEnCol2y3++;
            if (this.grid[f][3]) plantasEnCol2y3++;
        }

        if (plantasEnCol0 === this.filas) {
            this.columnaDisponible = Math.max(this.columnaDisponible, 1);
        }

        if (plantasEnCol0 === this.filas && plantasEnCol1 === this.filas) {
            this.columnaDisponible = Math.max(this.columnaDisponible, 3);
        }

        if (plantasEnCol2y3 >= 5) {
            this.columnaDisponible = Math.max(this.columnaDisponible, 5);
        }

        this.time.addEvent({
            delay: 1200,
            callback: () => {
                if (!planta.active || planta.activa === false) return;

                if (planta.balaTipo === "bala3") {
                    if (this.hayObjetivoRagatha(planta)) {
                        this.animarPlanta(planta);
                        this.dispararRagatha(planta);
                    }
                } else if (planta.balaTipo === "bala4") {
                    if (this.hayObjetivoZooble(planta)) {
                        this.animarPlanta(planta);
                        this.dispararZooble(planta);
                    }
                } else if (planta.balaTipo === "bala5") {
                    if (this.hayObjetivoGangle(planta)) {
                        this.animarPlanta(planta);
                        this.dispararGangle(planta);
                    }
                } else {
                    if (this.hayObjetivo(planta)) {
                        this.disparar(planta);
                    }
                }
            },
            loop: true
        });
    }

    hayObjetivo(planta) {
        return this.zombies.some(z => {
            let zCol = Math.floor((z.x - this.offsetX) / this.tamCelda);

            return (
                (z.fila === planta.fila && (zCol === planta.col + 1 || zCol === planta.col + 2)) ||
                (z.fila === planta.fila - 1 && zCol === planta.col + 1) ||
                (z.fila === planta.fila + 1 && zCol === planta.col + 1)
            );
        });
    }

    disparar(planta) {
        if (planta.atacando) return;

        let objetivo = this.zombies.find(z => {
            let zCol = Math.floor((z.x - this.offsetX) / this.tamCelda);

            return (
                (z.fila === planta.fila && (zCol === planta.col + 1 || zCol === planta.col + 2)) ||
                (z.fila === planta.fila - 1 && zCol === planta.col + 1) ||
                (z.fila === planta.fila + 1 && zCol === planta.col + 1)
            );
        });

        if (!objetivo) return;

        this.animarPlanta(planta);

        let bala = this.add.image(planta.x, planta.y, planta.balaTipo)
            .setDisplaySize(this.tamCelda * 0.3, this.tamCelda * 0.3);

        bala.daño = planta.daño;
        bala.target = objetivo;
        this.balas.push(bala);
    }
    animarPlanta(planta) {
        if (planta.atacando) return;

        planta.atacando = true;
        planta.setVisible(false);

        let frames = planta.animaciones;
        let i = 0;

        let anim = this.add.image(planta.x, planta.y, frames[0])
            .setDisplaySize(planta.displayWidth, planta.displayHeight);

        this.time.addEvent({
            delay: 80,
            repeat: frames.length - 1,
            callback: () => {
                anim.setTexture(frames[i]);
                i++;

                if (i >= frames.length) {
                    this.time.delayedCall(80, () => {
                        anim.destroy();
                        planta.setVisible(true);
                        planta.atacando = false;
                    });
                }
            }
        });
    }

    hayObjetivoRagatha(planta) {
        return this.zombies.some(z => {
            let zCol = Math.floor((z.x - this.offsetX) / this.tamCelda);
            let zFila = z.fila;

            let mismaFila = zFila === planta.fila;
            let mismaCol = zCol === planta.col;

            let distFila = Math.abs(zFila - planta.fila);
            let distCol = Math.abs(zCol - planta.col);

            return (
                (mismaFila && distCol > 0 && distCol <= 2) ||
                (mismaCol && distFila > 0 && distFila <= 2)
            );
        });
    }

    dispararRagatha(planta) {
        let direcciones = [
            { dx: 1, dy: 0 },
            { dx: -1, dy: 0 },
            { dx: 0, dy: 1 },
            { dx: 0, dy: -1 }
        ];

        direcciones.forEach(dir => {
            for (let i = 1; i <= 2; i++) {
                let targetCol = planta.col + dir.dx * i;
                let targetFila = planta.fila + dir.dy * i;

                let objetivo = this.zombies.find(z => {
                    let zCol = Math.floor((z.x - this.offsetX) / this.tamCelda);
                    return z.fila === targetFila && zCol === targetCol;
                });

                if (objetivo) {
                    let bala = this.add.image(planta.x, planta.y, "bala3")
                        .setDisplaySize(this.tamCelda * 0.3, this.tamCelda * 0.3);

                    bala.daño = planta.daño;
                    bala.target = objetivo;
                    this.balas.push(bala);
                    break;
                }
            }
        });
    }

    hayObjetivoZooble(planta) {
        return this.zombies.some(z => {
            let zCol = Math.floor((z.x - this.offsetX) / this.tamCelda);
            let dFila = Math.abs(z.fila - planta.fila);
            let dCol = Math.abs(zCol - planta.col);
            return dFila === dCol && dFila > 0 && dFila <= 2;
        });
    }

    dispararZooble(planta) {
        let objetivo = this.zombies.find(z => {
            let zCol = Math.floor((z.x - this.offsetX) / this.tamCelda);
            let dFila = Math.abs(z.fila - planta.fila);
            let dCol = Math.abs(zCol - planta.col);
            return dFila === dCol && dFila > 0 && dFila <= 2;
        });

        if (!objetivo) return;

        let bala = this.add.image(planta.x, planta.y, "bala4")
            .setDisplaySize(this.tamCelda * 0.3, this.tamCelda * 0.3);

        bala.daño = planta.daño;
        bala.target = objetivo;
        this.balas.push(bala);
    }
    hayObjetivoGangle(planta) {
        const movimientos = [
            { f: -2, c: -1 }, { f: -2, c: 1 },
            { f: -1, c: -2 }, { f: -1, c: 2 },
            { f: 1, c: -2 }, { f: 1, c: 2 },
            { f: 2, c: -1 }, { f: 2, c: 1 }
        ];

        return this.zombies.some(z => {
            let zCol = Math.floor((z.x - this.offsetX) / this.tamCelda);
            return movimientos.some(m =>
                z.fila === planta.fila + m.f && zCol === planta.col + m.c
            );
        });
    }

    dispararGangle(planta) {
        const movimientos = [
            { f: -2, c: -1 }, { f: -2, c: 1 },
            { f: -1, c: -2 }, { f: -1, c: 2 },
            { f: 1, c: -2 }, { f: 1, c: 2 },
            { f: 2, c: -1 }, { f: 2, c: 1 }
        ];

        let objetivo = this.zombies.find(z => {
            let zCol = Math.floor((z.x - this.offsetX) / this.tamCelda);
            return movimientos.some(m =>
                z.fila === planta.fila + m.f && zCol === planta.col + m.c
            );
        });

        if (!objetivo) return;

        let bala = this.add.image(planta.x, planta.y, "bala5")
            .setDisplaySize(this.tamCelda * 0.3, this.tamCelda * 0.3);

        bala.daño = planta.daño;
        bala.target = objetivo;
        this.balas.push(bala);
    }

    aparecerBoss() {

    let fila = Phaser.Math.Between(0, this.filas - 1);

    let y = this.offsetY +
            fila * this.tamCelda +
            this.tamCelda / 2;

    // TEXTO DRAMÁTICO
    let textoBoss = this.add.text(

        this.scale.width / 2,
        this.scale.height / 2,

        "CAINE HA LLEGADO",

        {
            fontFamily: "Gameplay",
            fontSize: "72px",
            fill: "#ff0000",
            stroke: "#000",
            strokeThickness: 8
        }

    ).setOrigin(0.5);

    textoBoss.setAlpha(0);
    textoBoss.setScale(0.5);

    this.tweens.add({

        targets: textoBoss,
        alpha: 1,
        scale: 1,
        duration: 1000,
        ease: "Back.Out"

    });

    this.cameras.main.shake(1000, 0.01);

    this.time.delayedCall(3500, () => {

        textoBoss.destroy();

    });

    // CREAR BOSS
    let boss = this.add.image(
    this.scale.width,
    y,
    "Cain1_1"
);


boss.setScale(0.22);
boss.setDepth(10);
    boss.fila = fila;
    boss.esBoss = true;
    boss.fase2 = false;
    boss.fase3 = false;

    //Vida de Cain
    boss.vida = 80;
    boss.daño = 4;
    boss.velocidad = 0.35;
    boss.esBoss = true;
    boss.fase = 1;

    boss.frames = [
    "Cain1_1",
    "Cain1_2",
    "Cain1_3",
    "Cain1_4"
];

    this.boss = boss;

    this.zombies.push(boss);

    let i = 0;

this.time.addEvent({

    delay: 160,

    loop: true,

    callback: () => {

        if (!boss.active) return;

        boss.setTexture(boss.frames[i]);

        i++;

        if (i >= boss.frames.length) {

            i = 0;

        }

    }

});

// ATAQUE DEL BOSS
this.time.addEvent({

    delay: boss.fase3 ? 180 : 500,

    loop: true,

    callback: () => {

        if (!boss.active) return;

        let planta = this.plantas.find(p => {

            let distanciaX = Math.abs(p.x - boss.x);

            return (
                p.fila === boss.fila &&
                distanciaX < this.tamCelda / 2
            );
        });

        if (planta) {

            planta.vida -= boss.daño;

            console.log("Cain golpea:", planta.vida);

            if (planta.vida <= 0) {

                this.grid[planta.fila][planta.col] = null;

                this.plantas = this.plantas.filter(
                    p => p !== planta
                );

                planta.destroy();
            }
        }
    }
});
}
}
 