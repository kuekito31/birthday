"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapePath = loadEmittersShapePath;
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const engine_1 = require("@tsparticles/engine");
const EmittersPathShapeGenerator_js_1 = require("./EmittersPathShapeGenerator.js");
const ErrorMessages_js_1 = require("./ErrorMessages.js");
async function loadEmittersShapePath(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        (0, engine_1.addErrorMessages)(ErrorMessages_js_1.ErrorMessages);
    }
    await engine.pluginManager.register((e) => {
        (0, plugin_emitters_1.ensureEmittersPluginLoaded)(e);
        e.pluginManager.addEmitterShapeGenerator?.("path", new EmittersPathShapeGenerator_js_1.EmittersPathShapeGenerator());
    });
}
