import { ArrowDrawer } from "./ArrowDrawer.js";
export async function loadArrowShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["arrow"], () => Promise.resolve(new ArrowDrawer()));
    });
}
