"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapePolygon = loadEmittersShapePolygon;
async function loadEmittersShapePolygon(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureEmittersPluginLoaded } = await import("@tsparticles/plugin-emitters/lazy");
        ensureEmittersPluginLoaded(e);
        const { EmittersPolygonShapeGenerator } = await import("./EmittersPolygonShapeGenerator.js");
        e.pluginManager.addEmitterShapeGenerator?.("polygon", new EmittersPolygonShapeGenerator());
    });
}
