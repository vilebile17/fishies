import {
        Application, Assets, Sprite, Container,
        Texture, TilingSprite, DisplacementFilter
} from "pixi.js";

import type {Ticker} from "pixi.js"

type Fish = {
        sprite: Sprite,
        speed: number,
        direction: number,
        angularVelocity: number,
        additionalVelocity: number,
};

export async function setUpFishies(): Promise<void> {
        const app = new Application();
        await app.init({
                resizeTo: window,
                background: "#1099bb",
        });

        await preload();
        addBackground(app);

        const fishes: Fish[] = [];
        addFishes(app, fishes);
        const overlay = addWaterOverlay(app);

        addDisplacementFilter(app);

        app.ticker.add((time) => {
                animateFishes(app, fishes, time);
                animateWaterOverlay(overlay, time)
        });

        document.getElementById("pixi-container")!.appendChild(app.canvas);
}

async function preload() {
        const assets = [
                { alias: 'background', src: 'https://pixijs.com/assets/tutorials/fish-pond/pond_background.jpg' },
                { alias: 'fish1', src: 'https://pixijs.com/assets/tutorials/fish-pond/fish1.png' },
                { alias: 'fish2', src: 'https://pixijs.com/assets/tutorials/fish-pond/fish2.png' },
                { alias: 'fish3', src: 'https://pixijs.com/assets/tutorials/fish-pond/fish3.png' },
                { alias: 'fish4', src: 'https://pixijs.com/assets/tutorials/fish-pond/fish4.png' },
                { alias: 'fish5', src: 'https://pixijs.com/assets/tutorials/fish-pond/fish5.png' },
                { alias: 'overlay', src: 'https://pixijs.com/assets/tutorials/fish-pond/wave_overlay.png' },
                { alias: 'displacement', src: 'https://pixijs.com/assets/tutorials/fish-pond/displacement_map.png' },
        ];
        await Assets.load(assets);
}

function addBackground(app: Application) {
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

function addFishes(app: Application, fishes: Fish[]) {
        const fishContainer = new Container();
        app.stage.addChild(fishContainer);

        const numFishes = 20;
        const fishAssets = ["fish1", "fish2", "fish3", "fish4", "fish5"];

        for (let i = 0; i < numFishes; i++) {
                let fish: Fish = {
                        sprite: Sprite.from(
                                fishAssets[Math.floor(Math.random() * fishAssets.length)]
                        ),
                        speed: 1 + Math.random(),
                        direction: Math.random() * Math.PI * 2,
                        angularVelocity: Math.random() - 0.8,
                        additionalVelocity: 0,
                };

                fish.sprite.anchor.set(0.5);

                fish.sprite.x = Math.random() * app.screen.width;
                fish.sprite.y = Math.random() * app.screen.height;
                fish.sprite.scale.set(0.5 + Math.random() * 0.2);

                // Defines the 'onclick' functionality
                fish.sprite.eventMode = "static";
                fish.sprite.cursor = "pointer";
                fish.sprite.on("pointerdown", () => fish.additionalVelocity += 10);

                fishContainer.addChild(fish.sprite);
                fishes.push(fish);
        }
}

function animateFishes(app: Application, fishes: Fish[], time: Ticker) {
        const stagePadding = 100;
        const boundWidth = app.screen.width + stagePadding * 2;
        const boundHeight = app.screen.height + stagePadding * 2;

        fishes.forEach((fish) => {
                fish.direction += fish.angularVelocity * 0.01 * time.deltaTime;
                fish.sprite.x += Math.sin(fish.direction) * (fish.speed + fish.additionalVelocity) * time.deltaTime;
                fish.sprite.y += Math.cos(fish.direction) * (fish.speed + fish.additionalVelocity) * time.deltaTime;
                fish.sprite.rotation = -(fish.direction + Math.PI / 2);

                if (fish.sprite.x < -stagePadding) {
                        fish.sprite.x += boundWidth;
                } else if (fish.sprite.x > app.screen.width + stagePadding) {
                        fish.sprite.x -= boundWidth;
                }

                if (fish.sprite.y < -stagePadding) {
                        fish.sprite.y += boundHeight;
                } else if (fish.sprite.y > app.screen.height + stagePadding) {
                        fish.sprite.y -= boundHeight;
                }

                if (fish.additionalVelocity > 0) {
                        fish.additionalVelocity -= 0.05 * time.deltaTime;
                }
        });
}

function addWaterOverlay(app: Application) {
        const texture = Texture.from('overlay');

        const overlay = new TilingSprite({
                texture,
                width: app.screen.width,
                height: app.screen.height,
        });

        app.stage.addChild(overlay);
        return overlay;
}

function animateWaterOverlay(overlay: TilingSprite, time: Ticker) {
        overlay.tilePosition.x -= time.deltaTime;
        overlay.tilePosition.y -= time.deltaTime;
}

function addDisplacementFilter(app: Application) {
        const displacementSprite = Sprite.from("displacement");

        const displacementFilter = new DisplacementFilter({
                sprite: displacementSprite,
                scale: 50,
        });

        app.stage.filters = [displacementFilter];
}
