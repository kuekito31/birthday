import { BackgroundMaskPlugin } from "./BackgroundMaskPlugin.js";
export async function loadBackgroundMaskPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new BackgroundMaskPlugin(e.pluginManager));
    });
}
