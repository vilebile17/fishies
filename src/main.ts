import { Application } from "pixi.js";

import { preload } from "./assets.ts";
import { addCredits } from "./credits.ts"
import { addStartScreen } from "./start.ts";
import { addFishies, animateFishies } from "./fish.ts";
import { addDisplacementFilter } from "./effects.ts";

async function main() {
        const app = new Application();
        await app.init({
                resizeTo: window,
                background: "#000000",
        });

        await preload();
        await addCredits(app);
        await addStartScreen(app)

        const fishies = addFishies(app);
        addDisplacementFilter(app);

        app.ticker.add((time) => animateFishies(app, fishies, time));
}

main()
