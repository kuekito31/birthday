"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEmittersShapePath = loadEmittersShapePath;
const lazy_1 = require("@tsparticles/engine/lazy");
const ErrorMessages_js_1 = require("./ErrorMessages.js");
async function loadEmittersShapePath(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        (0, lazy_1.addErrorMessages)(ErrorMessages_js_1.ErrorMessages);
    }
    await engine.pluginManager.register(async (e) => {
        const { ensureEmittersPluginLoaded } = await import("@tsparticles/plugin-emitters/lazy");
        ensureEmittersPluginLoaded(e);
        const { EmittersPathShapeGenerator } = await import("./EmittersPathShapeGenerator.js");
        e.pluginManager.addEmitterShapeGenerator?.("path", new EmittersPathShapeGenerator());
    });
}
