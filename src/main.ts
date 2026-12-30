import { Application } from "pixi.js";

import { addBackground, preload } from "./assets.ts";
import { addCredits } from "./credits.ts"
import { addStartButton } from "./start.ts";
import { addFishies, animateFishies } from "./fish.ts";
import { addDisplacementFilter } from "./effects.ts";
import { addWaterOverlay, animateWaterOverlay } from "./effects.ts";

async function main() {
        const app = new Application();
        await app.init({
                resizeTo: window,
                background: "#000000",
        });

        await preload();
        await addCredits(app);

        addBackground(app);
        const overlay = addWaterOverlay(app);
        app.ticker.add((time) => animateWaterOverlay(overlay, time));
        await addStartButton(app)

        const fishies = addFishies(app);
        addDisplacementFilter(app);

        app.ticker.add((time) => animateFishies(app, fishies, time));
}

main()
