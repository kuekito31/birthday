"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.spiralPathName = void 0;
exports.loadSpiralPath = loadSpiralPath;
exports.spiralPathName = "spiralPathGenerator";
async function loadSpiralPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.spiralPathName, async (container) => {
            const { SpiralPathGenerator } = await import("./SpiralPathGenerator.js");
            return new SpiralPathGenerator(container);
        });
    });
}
