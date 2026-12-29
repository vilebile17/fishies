import { Application } from "pixi.js";

import { preload } from "./other.ts";
import { addCredits } from "./start_screen.ts"

async function main() {
        const app = new Application();
        await app.init({
                resizeTo: window,
                background: "#000000",
        });

        await preload();
        addCredits(app);
}

main()
