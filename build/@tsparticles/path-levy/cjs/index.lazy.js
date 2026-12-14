"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.levyPathName = void 0;
exports.loadLevyPath = loadLevyPath;
exports.levyPathName = "levyPathGenerator";
async function loadLevyPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.levyPathName, async (container) => {
            const { LevyPathGenerator } = await import("./LevyPathGenerator.js");
            return new LevyPathGenerator(container);
        });
    });
}
