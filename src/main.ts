import { Application, Sprite, Ticker } from "pixi.js";
import { sound } from "@pixi/sound";

import { preload, addBackground } from "./other.ts";
import { addFishies, animateFishies } from "./fish.ts";
import { addWaterOverlay, animateWaterOverlay, addDisplacementFilter } from "./effects.ts";
import { addCredits } from "./credits.ts"

function addStartScreen(app: Application) {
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

async function main() {
        const app = new Application();
        await app.init({
                resizeTo: window,
                background: "#000000",
        });

        await preload();
        addCredits(app);
        return 0;

        addBackground(app);

        const overlay = addWaterOverlay(app);

        app.ticker.add((time) => animateWaterOverlay(overlay, time));

        addStartScreen(app);
}

main()
