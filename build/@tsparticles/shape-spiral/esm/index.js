import { SpiralDrawer } from "./SpiralDrawer.js";
export async function loadSpiralShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["spiral"], () => Promise.resolve(new SpiralDrawer()));
    });
}
