import { DiamondDrawer } from "./DiamondDrawer.js";
export async function loadDiamondsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["diamond", "diamonds"], () => Promise.resolve(new DiamondDrawer()));
    });
}
