import { Application, Sprite, Text, TilingSprite } from "pixi.js";
import { sound } from "@pixi/sound";

import { preload, addBackground } from "./other.ts";
import type { Fish } from "./fish.ts";
import { addFishies, animateFishies } from "./fish.ts";
import { addWaterOverlay, animateWaterOverlay, addDisplacementFilter } from "./effects.ts";

function addStartScreen(app: Application) {
        const button = Sprite.from("start button");
        button.anchor = 0.5;
        button.x = app.screen.width / 2;
        button.y = app.screen.height / 2;

        button.cursor = "pointer";
        button.eventMode = "static";
        button.on("mouseover", () => button.scale = 1.1);
        button.on("mouseleave", () => button.scale = 1.0);

        button.once("pointerdown", () => {
                button.destroy();
                sound.play("waves", { loop: true });
                startGame(app);
        })
        app.stage.addChild(button);

        document.getElementById("pixi-container")!.appendChild(app.canvas);
}

function startGame(app: Application) {
        const fishies: Fish[] = [];
        addFishies(app, fishies);

        addDisplacementFilter(app);

        app.ticker.add((time) => {animateFishies(app, fishies, time)});
}

async function main() {
        const app = new Application();
        await app.init({
                resizeTo: window,
                background: "#1099bb",
        });

        await preload();
        addBackground(app);

        const overlay = addWaterOverlay(app);
        app.ticker.add((time) => animateWaterOverlay(overlay, time));

        addStartScreen(app);
}

main()
