import { ensureBaseMoverLoaded } from "@tsparticles/plugin-move";
import { BrownianPathGenerator } from "./BrownianPathGenerator.js";
export const brownianPathName = "brownianPathGenerator";
export async function loadBrownianPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(brownianPathName, container => {
            return Promise.resolve(new BrownianPathGenerator(container));
        });
    });
}
