import { Assets, Sprite, Application } from "pixi.js";
import { sound } from "@pixi/sound";

export async function preload() {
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
                { alias: "start button", src: "assets/button.png" },
                { alias: "pixijs", src: "assets/pixijs.png" },
                { alias: "ts", src: "assets/ts.png" },
                { alias: "vercel", src: "assets/vercel.png" },
                { alias: "vue", src: "assets/vue.png" },
        ];
        await Assets.load(assets);

        sound.channel("sfx").volume = 0.5;
        sound.channel("music").volume = 0.5;
}

export function addBackground(app: Application) {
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
