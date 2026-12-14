import { MotionPlugin } from "./MotionPlugin.js";
export async function loadMotionPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new MotionPlugin());
    });
}
