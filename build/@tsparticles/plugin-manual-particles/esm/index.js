import { ManualParticlesPlugin } from "./ManualParticlesPlugin.js";
export async function loadManualParticlesPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ManualParticlesPlugin());
    });
}
