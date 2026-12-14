"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fractalNoisePathName = void 0;
exports.loadFractalNoisePath = loadFractalNoisePath;
exports.fractalNoisePathName = "fractalNoise";
async function loadFractalNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.fractalNoisePathName, async (container) => {
            const { FractalNoiseGenerator } = await import("./FractalNoiseGenerator.js");
            return new FractalNoiseGenerator(container);
        });
    });
}
