"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.perlinNoisePathName = void 0;
exports.loadPerlinNoisePath = loadPerlinNoisePath;
exports.perlinNoisePathName = "perlinNoise";
async function loadPerlinNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.perlinNoisePathName, async (container) => {
            const { PerlinNoiseGenerator } = await import("./PerlinNoiseGenerator.js");
            return new PerlinNoiseGenerator(container);
        });
    });
}
