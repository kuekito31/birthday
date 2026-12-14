import { RibbonDrawer } from "./RibbonDrawer.js";
export async function loadRibbonShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["ribbon"], (container) => Promise.resolve(new RibbonDrawer(container)));
    });
}
