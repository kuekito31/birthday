import { CanvasMaskPlugin } from "./CanvasMaskPlugin.js";
export async function loadCanvasMaskPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new CanvasMaskPlugin());
    });
}
