"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.curlNoisePathName = void 0;
exports.loadCurlNoisePath = loadCurlNoisePath;
exports.curlNoisePathName = "curlNoise";
async function loadCurlNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.curlNoisePathName, async (container) => {
            const { CurlNoiseGenerator } = await import("./CurlNoiseGenerator.js");
            return new CurlNoiseGenerator(container);
        });
    });
}
