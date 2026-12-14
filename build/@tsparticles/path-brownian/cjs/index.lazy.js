"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.brownianPathName = void 0;
exports.loadBrownianPath = loadBrownianPath;
exports.brownianPathName = "brownianPathGenerator";
async function loadBrownianPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.brownianPathName, async (container) => {
            const { BrownianPathGenerator } = await import("./BrownianPathGenerator.js");
            return new BrownianPathGenerator(container);
        });
    });
}
