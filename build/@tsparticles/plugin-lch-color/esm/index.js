import { LchColorManager } from "./LchColorManager.js";
export async function loadLchColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("lch", new LchColorManager());
    });
}
