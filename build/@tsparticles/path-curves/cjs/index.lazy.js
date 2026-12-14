"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.curvesPathName = void 0;
exports.loadCurvesPath = loadCurvesPath;
exports.curvesPathName = "curvesPathGenerator";
async function loadCurvesPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.curvesPathName, async (container) => {
            const { CurvesPathGenerator } = await import("./CurvesPathGenerator.js");
            return new CurvesPathGenerator(container);
        });
    });
}
