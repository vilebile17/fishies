import { Application, Container, Sprite, Text, Ticker } from "pixi.js";
import { sound } from "@pixi/sound";

import { addWaterOverlay, animateWaterOverlay, addDisplacementFilter } from "./effects.ts";
import { addFishies, animateFishies } from "./fish.ts";
import { addBackground } from "./other.ts";

export async function addCredits(app: Application) {
        const width = app.screen.width;
        const height = app.screen.height;

        const pixiJS = Sprite.from("pixijs");
        const typeScript = Sprite.from("ts");
        const vercel = Sprite.from("vercel");
        const vue = Sprite.from("vue");
        const text = new Text({
                text: "Powered By...",
                style: {
                        fontSize: width > 1000 ? 88 : width * 88 / 1000,
                        align: "center",
                        fill: "#fff",
                }
        });
        const container = new Container();
        [pixiJS, typeScript, vercel, text, vue].forEach((n) => {
                container.addChild(n);
                n.anchor = 0.5;
        })

        const scale = width > 1400 ? 0.75 : width * 0.75 / 1400;

        text.x = width / 2;
        text.y = height / 5;

        pixiJS.x = width / 2;
        pixiJS.y = 2 * height / 5;

        vercel.scale.set(scale);
        vercel.x = width / 2;
        vercel.y = 4 * height / 5;

        typeScript.scale.set(scale);
        typeScript.x = width / 3;
        typeScript.y = 4 * height / 5;

        vue.scale.set(scale);
        vue.x = 2 * width / 3;
        vue.y = 4 * height / 5;

        app.stage.addChild(container);

        container.alpha = 0;
        let opacityIncreasing = true;
        const animationFunc = (time: Ticker) => {
                const dt = time.deltaTime;

                if (opacityIncreasing) {
                        container.alpha += 0.01 * dt;
                } else {
                        container.alpha -= 0.01 * dt;
                }

                if (container.alpha >= 1) {
                        opacityIncreasing = false;
                }

                if (!opacityIncreasing && container.alpha <= 0) {
                        app.ticker.remove(animationFunc);
                        container.destroy();
                        addStartScreen(app);
                }
        }
        app.ticker.add(animationFunc);

        document.getElementById("pixi-container")!.appendChild(app.canvas);
}

function addStartScreen(app: Application) {
        addBackground(app);

        const overlay = addWaterOverlay(app);

        app.ticker.add((time) => animateWaterOverlay(overlay, time));

        const button = Sprite.from("start button");
        button.anchor = 0.5;
        button.x = app.screen.width / 2;
        button.y = app.screen.height / 2;

        button.cursor = "pointer";
        button.eventMode = "static";
        button.on("mouseover", () => button.scale = 1.1);
        button.on("mouseleave", () => button.scale = 1.0);

        // button hovery thing
        let x = 0;
        const hoveryFunc = (time: Ticker) => {
                button.y += Math.sin(x * time.deltaTime * 0.05) * 0.5;
                x++;
        }
        app.ticker.add(hoveryFunc);

        button.once("pointerdown", () => {
                app.ticker.remove(hoveryFunc);
                button.destroy();
                sound.play("waves", { loop: true });
                startGame(app);
        })
        app.stage.addChild(button);
}

function startGame(app: Application) {
        const fishies = addFishies(app);
        addDisplacementFilter(app);

        app.ticker.add((time) => {animateFishies(app, fishies, time)});
}
