"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomPathName = void 0;
exports.loadRandomPath = loadRandomPath;
exports.randomPathName = "randomPathGenerator";
async function loadRandomPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.randomPathName, async () => {
            const { RandomPathGenerator } = await import("./RandomPathGenerator.js");
            return new RandomPathGenerator();
        });
    });
}
