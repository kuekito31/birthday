import { HsvColorManager } from "./HsvColorManager.js";
export async function loadHsvColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("hsv", new HsvColorManager());
    });
}
