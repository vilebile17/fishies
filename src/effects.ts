import { Sprite, Application, TilingSprite, Texture,  DisplacementFilter } from "pixi.js";
import type { Ticker } from "pixi.js";

export function addWaterOverlay(app: Application) {
        const texture = Texture.from('overlay');

        const overlay = new TilingSprite({
                texture,
                width: app.screen.width,
                height: app.screen.height,
        });

        app.stage.addChild(overlay);
        return overlay;
}

export function animateWaterOverlay(overlay: TilingSprite, time: Ticker) {
        overlay.tilePosition.x -= time.deltaTime;
        overlay.tilePosition.y -= time.deltaTime;
}

export function addDisplacementFilter(app: Application) {
        const displacementSprite = Sprite.from("displacement");

        const displacementFilter = new DisplacementFilter({
                sprite: displacementSprite,
                scale: 50,
        });

        app.stage.filters = [displacementFilter];
}
