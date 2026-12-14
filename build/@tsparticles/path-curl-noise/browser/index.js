import { ensureBaseMoverLoaded } from "@tsparticles/plugin-move";
import { CurlNoiseGenerator } from "./CurlNoiseGenerator.js";
export const curlNoisePathName = "curlNoise";
export async function loadCurlNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(curlNoisePathName, container => {
            return Promise.resolve(new CurlNoiseGenerator(container));
        });
    });
}
