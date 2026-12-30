import { Application, Sprite, Ticker } from "pixi.js";
import { sound } from "@pixi/sound";

export async function addStartButton(app: Application) {
        return new Promise<void>((resolve) => {
                const button = Sprite.from("start button");
                button.anchor = 0.5;
                button.x = app.screen.width / 2;
                button.y = app.screen.height / 2;

                button.cursor = "pointer";
                button.eventMode = "static";

                const scale = app.screen.width > 700 ? 1 : app.screen.width / 700;

                button.scale.set(scale);
                button.on("mouseover", () => button.scale = scale * 1.05);
                button.on("mouseleave", () => button.scale = scale);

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
