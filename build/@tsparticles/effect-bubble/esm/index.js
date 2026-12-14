import { BubbleDrawer } from "./BubbleDrawer.js";
export async function loadBubbleEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("bubble", () => {
            return Promise.resolve(new BubbleDrawer());
        });
    });
}
