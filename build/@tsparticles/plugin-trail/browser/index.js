import { TrailPlugin } from "./TrailPlugin.js";
export async function loadTrailPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new TrailPlugin(e.pluginManager));
    });
}
