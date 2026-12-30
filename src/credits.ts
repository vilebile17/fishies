import { Application, Container, Sprite, Text, Ticker } from "pixi.js";

function makeText(height: number) {
        return new Text({
                text: "Powered By...",
                style: {
                        fontSize: height > 1000 ? 88 : height * 88 / 1000,
                        align: "center",
                        fill: "#fff",
                }
        });
}

function makeAnimation(app: Application, container: Container, resolve: () => void) {
        let opacityIncreasing = true;
        const animationFunc = (time: Ticker) => {
                const dt = time.deltaTime;

                if (opacityIncreasing) {
                        container.alpha += 0.01 * dt;
                } else {
                        container.alpha -= 0.01 * dt;
                }

                if (container.alpha >= 1) {
                        opacityIncreasing = false;
                }

                if (!opacityIncreasing && container.alpha <= 0) {
                        app.ticker.remove(animationFunc);
                        container.destroy();
                        resolve();
                }
        }
        return animationFunc;
}

export async function addCredits(app: Application) {
        return new Promise<void>((resolve) => {
                const width = app.screen.width;
                const height = app.screen.height;

                const pixiJS = Sprite.from("pixijs");
                const typeScript = Sprite.from("ts");
                const vercel = Sprite.from("vercel");
                const vue = Sprite.from("vue");
                const text = makeText(height);
                const container = new Container();
                [pixiJS, typeScript, vercel, text, vue].forEach((n) => {
                        container.addChild(n);
                        n.anchor = 0.5;
                })

                const scale = width > 1400 ? 0.75 : width * 0.75 / 1400;

                text.x = width / 2;
                text.y = height / 5;

                pixiJS.x = width / 2;
                pixiJS.y = 2 * height / 5;

                vercel.scale.set(scale);
                vercel.x = width / 2;
                vercel.y = 4 * height / 5;

                typeScript.scale.set(scale);
                typeScript.x = width / 3;
                typeScript.y = 4 * height / 5;

                vue.scale.set(scale);
                vue.x = 2 * width / 3;
                vue.y = 4 * height / 5;

                app.stage.addChild(container);

                // The resolve() function is called once the animation done in
                // makeAnimation() is finished
                container.alpha = 0;
                const animationFunc = makeAnimation(app, container, resolve);
                app.ticker.add(animationFunc);

                document.getElementById("pixi-container")!.appendChild(app.canvas);
        });
}
