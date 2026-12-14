import { CardDrawer } from "./CardDrawer.js";
export async function loadFullCardsShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["card"], container => Promise.resolve(new CardDrawer(container)));
    });
}
