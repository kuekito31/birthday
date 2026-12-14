"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.svgPathName = void 0;
exports.loadSVGPath = loadSVGPath;
exports.svgPathName = "svgPathGenerator";
async function loadSVGPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.svgPathName, async (container) => {
            const { SVGPathGenerator } = await import("./SVGPathGenerator.js");
            return new SVGPathGenerator(container);
        });
    });
}
