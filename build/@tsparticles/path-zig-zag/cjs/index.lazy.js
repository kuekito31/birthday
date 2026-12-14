"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.zigZagPathName = void 0;
exports.loadZigZagPath = loadZigZagPath;
exports.zigZagPathName = "zigZagPathGenerator";
async function loadZigZagPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.zigZagPathName, async (container) => {
            const { ZigZagPathGenerator } = await import("./ZigZagPathGenerator.js");
            return new ZigZagPathGenerator(container);
        });
    });
}
