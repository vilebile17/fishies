import { Application, Sprite, Ticker } from "pixi.js";
import { sound } from "@pixi/sound";

import { addWaterOverlay, animateWaterOverlay } from "./effects.ts";
import { addBackground } from "./assets.ts";

export async function addStartScreen(app: Application) {
        return new Promise<void>((resolve) => {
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
                        resolve();
                })
                app.stage.addChild(button);
        });
}
