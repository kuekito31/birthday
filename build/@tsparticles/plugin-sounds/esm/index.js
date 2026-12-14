import { SoundsPlugin } from "./SoundsPlugin.js";
export async function loadSoundsPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new SoundsPlugin(e));
    });
}
