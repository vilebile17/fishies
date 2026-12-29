import { Application, Container, Sprite, Text } from "pixi.js";

export function addCredits(app: Application) {
        const pixiJS = Sprite.from("pixijs");
        const typeScript = Sprite.from("ts");
        const vercel = Sprite.from("vercel");
        const vue = Sprite.from("vue");
        const text = new Text({
                text: "Powered By...",
                style: {
                        fontSize: 72,
                        align: "center",
                        fill: "#fff",
                }
        });
        const container = new Container();
        [pixiJS, typeScript, vercel, text, vue].forEach((n) => {
                container.addChild(n);
                n.anchor = 0.5;
        })

        const width = app.screen.width;
        const height = app.screen.height;

        text.x = width / 2;
        text.y = height / 5;

        pixiJS.x = width / 2;
        pixiJS.y = 2 * height / 5;

        vercel.scale.set(0.75);
        vercel.x = width / 2;
        vercel.y = 4 * height / 5;

        typeScript.scale.set(0.75);
        typeScript.x = width / 3;
        typeScript.y = 4 * height / 5;

        vue.scale.set(0.75);
        vue.x = 2 * width / 3;
        vue.y = 4 * height / 5;

        app.stage.addChild(container);

        document.getElementById("pixi-container")!.appendChild(app.canvas);
}
