import { Application, Assets, Sprite } from "pixi.js"

type Vector = [number, number];

export async function setUpDVD(): Promise<void> {
        // Creates an app an initialises the screen values
        const app = new Application();
        await app.init({
                height: 600,
                width: 800,
                background: "#1099bb",
        });

        // loads in a bunny sprite and adds it to the stage
        const bunnyTexture = await Assets.load('https://pixijs.com/assets/bunny.png');
        const bunny = new Sprite(bunnyTexture);
        app.stage.addChild(bunny);

        // .anchor defines where the reference point of the bunny is.
        bunny.anchor = 0.5;
        bunny.x = app.screen.width / 2;
        bunny.y = app.screen.height / 2;

        let bunnyVelocity: Vector = [2, -2];

        const size = bunny.getSize();
        console.log(`The bunny's size is ${size.width}x${size.height}`)

        app.ticker.add((time) => {
                if (bunny.x + bunny.width / 2 > app.screen.width || bunny.x - bunny.width / 2 < 0) {
                        bunnyVelocity[0] *= -1;
                }
                if (bunny.y + bunny.height / 2 > app.screen.height || bunny.y - bunny.height / 2 < 0) {
                        bunnyVelocity[1] *= -1;
                }

                bunny.x += bunnyVelocity[0] * time.deltaTime;
                bunny.y += bunnyVelocity[1] * time.deltaTime;
        })

        document.getElementById("pixi-container")!.appendChild(app.canvas);
}
