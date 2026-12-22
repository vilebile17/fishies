import { Application, Assets, Sprite, Text } from "pixi.js";
import { sound } from "@pixi/sound";

import type { Fish } from "./fish.ts";
import { addFishes, animateFishes } from "./fish.ts";
import { addWaterOverlay, animateWaterOverlay, addDisplacementFilter } from "./effects.ts";

async function preload() {
        const assets = [
                { alias: "background", src: "https://pixijs.com/assets/tutorials/fish-pond/pond_background.jpg" },
                { alias: "fish1", src: "https://pixijs.com/assets/tutorials/fish-pond/fish1.png" },
                { alias: "fish2", src: "https://pixijs.com/assets/tutorials/fish-pond/fish2.png" },
                { alias: "fish3", src: "https://pixijs.com/assets/tutorials/fish-pond/fish3.png" },
                { alias: "fish4", src: "https://pixijs.com/assets/tutorials/fish-pond/fish4.png" },
                { alias: "fish5", src: "https://pixijs.com/assets/tutorials/fish-pond/fish5.png" },
                { alias: "overlay", src: "https://pixijs.com/assets/tutorials/fish-pond/wave_overlay.png" },
                { alias: "displacement", src: "https://pixijs.com/assets/tutorials/fish-pond/displacement_map.png" },
                { alias: "bonk", src: "assets/bonk.mp3", data: { channel: "sfx" } },
                { alias: "waves", src: "assets/waves.mp3", data: { channel: "music" } },
        ];
        await Assets.load(assets);

        sound.channel("sfx").volume = 0.5;
        sound.channel("music").volume = 0.5;
}

function addBackground(app: Application) {
        const background = Sprite.from("background");
        background.anchor.set(0.5);

        if (app.screen.width > app.screen.height) {
                background.width = 1.2 * app.screen.width;
                background.scale.y = background.scale.x;
        } else {
                background.height = 1.2 * app.screen.height;
                background.scale.x = background.scale.y;
        }

        background.x = app.screen.width / 2;
        background.y = app.screen.height / 2;

        app.stage.addChild(background);
}

function addStartScreen(app: Application) {
        const start = new Text({ text: "Click to Start", style: { fill: "white" } });
        start.eventMode = "static";
        start.once("pointerdown", () => {
                start.destroy();
                sound.play("waves", { loop: true });
        })
        app.stage.addChild(start);
}

async function main() {
        const app = new Application();
        await app.init({
                resizeTo: window,
                background: "#1099bb",
        });

        await preload();
        addBackground(app);

        addStartScreen(app);

        const fishes: Fish[] = [];
        addFishes(app, fishes);
        const overlay = addWaterOverlay(app);

        addDisplacementFilter(app);

        app.ticker.add((time) => {
                animateFishes(app, fishes, time);
                animateWaterOverlay(overlay, time)
        });

        document.getElementById("pixi-container")!.appendChild(app.canvas);
}

main()
