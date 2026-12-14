"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapeCanvas = loadEmittersShapeCanvas;
async function loadEmittersShapeCanvas(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureEmittersPluginLoaded } = await import("@tsparticles/plugin-emitters/lazy");
        ensureEmittersPluginLoaded(e);
        const { EmittersCanvasShapeGenerator } = await import("./EmittersCanvasShapeGenerator.js");
        e.pluginManager.addEmitterShapeGenerator?.("canvas", new EmittersCanvasShapeGenerator());
    });
}
