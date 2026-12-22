import { Sprite, Application, Container } from "pixi.js"
import type {Ticker} from "pixi.js"
import { sound } from "@pixi/sound";

export type Fish = {
        sprite: Sprite,
        speed: number,
        direction: number,
        angularVelocity: number,
        additionalVelocity: number,
};

export function addFishies(app: Application) {
        const fishies = [];
        const fishContainer = new Container();

        // This places the fish above the background but below the overlay
        app.stage.addChildAt(fishContainer, 1);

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
                fish.sprite.on("pointerdown", () => {
                        sound.play("bonk", { speed: 1 + fish.additionalVelocity / 50 });
                        fish.additionalVelocity += 10;
                });

                fishContainer.addChild(fish.sprite);
                fishies.push(fish);
        }
        return fishies
}

export function animateFishies(app: Application, fishies: Fish[], time: Ticker) {
        const stagePadding = 100;
        const boundWidth = app.screen.width + stagePadding * 2;
        const boundHeight = app.screen.height + stagePadding * 2;

        fishies.forEach((fish) => {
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
