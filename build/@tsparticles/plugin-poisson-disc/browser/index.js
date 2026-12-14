import { PoissonDiscPlugin } from "./PoissonDiscPlugin.js";
export async function loadPoissonDiscPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new PoissonDiscPlugin());
    });
}
