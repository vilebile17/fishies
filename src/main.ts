import { Application, Sprite, Ticker, DisplacementFilter } from "pixi.js";
import { sound } from "@pixi/sound";

import { preload, addBackground } from "./other.ts";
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

        // button hovery thing
        let x = 0;
        const hoveryFunc = (time: Ticker) => {
                button.y += Math.sin(x * time.deltaTime * 0.05) * 0.5;
                x++;
        }
        app.ticker.add(hoveryFunc);

        // undoing the displacement filter. It barely works but it gets the job done
        const displacementSprite = Sprite.from("displacement");
        const displacementFilter = new DisplacementFilter({
                sprite: displacementSprite,
                scale: -50,
        });
        button.filters = [displacementFilter];

        button.once("pointerdown", () => {
                app.ticker.remove(hoveryFunc);
                button.destroy();
                sound.play("waves", { loop: true });
                startGame(app);
        })
        app.stage.addChild(button);

        document.getElementById("pixi-container")!.appendChild(app.canvas);
}

function startGame(app: Application) {
        const fishies = addFishies(app);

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
        addDisplacementFilter(app);

        addStartScreen(app);
}

main()
