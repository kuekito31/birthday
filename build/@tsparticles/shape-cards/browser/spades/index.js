import { SpadeDrawer } from "./SpadeDrawer.js";
export async function loadSpadesSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["spade", "spades"], () => Promise.resolve(new SpadeDrawer()));
    });
}
