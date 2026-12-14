"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.polygonPathName = void 0;
exports.loadPolygonPath = loadPolygonPath;
exports.polygonPathName = "polygonPathGenerator";
async function loadPolygonPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.polygonPathName, async (container) => {
            const { PolygonPathGenerator } = await import("./PolygonPathGenerator.js");
            return new PolygonPathGenerator(container);
        });
    });
}
