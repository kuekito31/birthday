import { ensureBaseMoverLoaded } from "@tsparticles/plugin-move";
import { LevyPathGenerator } from "./LevyPathGenerator.js";
export const levyPathName = "levyPathGenerator";
export async function loadLevyPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(levyPathName, container => {
            return Promise.resolve(new LevyPathGenerator(container));
        });
    });
}
