import { Application, Text, TilingSprite } from "pixi.js";
import { sound } from "@pixi/sound";

import { preload, addBackground } from "./other.ts";
import type { Fish } from "./fish.ts";
import { addFishies, animateFishies } from "./fish.ts";
import { addWaterOverlay, animateWaterOverlay, addDisplacementFilter } from "./effects.ts";

function addStartScreen(app: Application) {
        const start = new Text({ text: "Click to Start", style: { fill: "white" } });
        start.eventMode = "static";

        start.once("pointerdown", () => {
                start.destroy();
                sound.play("waves", { loop: true });
                startGame(app);
        })
        app.stage.addChild(start);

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
