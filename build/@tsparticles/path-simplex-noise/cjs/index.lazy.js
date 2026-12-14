"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simplexNoisePathName = void 0;
exports.loadSimplexNoisePath = loadSimplexNoisePath;
exports.simplexNoisePathName = "simplexNoise";
async function loadSimplexNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.simplexNoisePathName, async (container) => {
            const { SimplexNoiseGenerator } = await import("./SimplexNoiseGenerator.js");
            return new SimplexNoiseGenerator(container);
        });
    });
}
