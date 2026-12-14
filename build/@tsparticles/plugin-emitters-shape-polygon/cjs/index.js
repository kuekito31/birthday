"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapePolygon = loadEmittersShapePolygon;
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const EmittersPolygonShapeGenerator_js_1 = require("./EmittersPolygonShapeGenerator.js");
async function loadEmittersShapePolygon(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_emitters_1.ensureEmittersPluginLoaded)(e);
        e.pluginManager.addEmitterShapeGenerator?.("polygon", new EmittersPolygonShapeGenerator_js_1.EmittersPolygonShapeGenerator());
    });
}
