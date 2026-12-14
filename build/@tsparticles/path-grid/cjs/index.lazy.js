"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gridPathName = void 0;
exports.loadGridPath = loadGridPath;
exports.gridPathName = "gridPathGenerator";
async function loadGridPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.gridPathName, async (container) => {
            const { GridPathGenerator } = await import("./GridPathGenerator.js");
            return new GridPathGenerator(container);
        });
    });
}
