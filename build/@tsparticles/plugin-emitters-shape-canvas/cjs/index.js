"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapeCanvas = loadEmittersShapeCanvas;
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const EmittersCanvasShapeGenerator_js_1 = require("./EmittersCanvasShapeGenerator.js");
async function loadEmittersShapeCanvas(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_emitters_1.ensureEmittersPluginLoaded)(e);
        e.pluginManager.addEmitterShapeGenerator?.("canvas", new EmittersCanvasShapeGenerator_js_1.EmittersCanvasShapeGenerator());
    });
}
