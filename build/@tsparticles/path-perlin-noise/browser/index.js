import { ensureBaseMoverLoaded } from "@tsparticles/plugin-move";
import { PerlinNoiseGenerator } from "./PerlinNoiseGenerator.js";
export const perlinNoisePathName = "perlinNoise";
export async function loadPerlinNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(perlinNoisePathName, container => {
            return Promise.resolve(new PerlinNoiseGenerator(container));
        });
    });
}
