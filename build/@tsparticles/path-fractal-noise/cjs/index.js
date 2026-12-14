"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fractalNoisePathName = void 0;
exports.loadFractalNoisePath = loadFractalNoisePath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const FractalNoiseGenerator_js_1 = require("./FractalNoiseGenerator.js");
exports.fractalNoisePathName = "fractalNoise";
async function loadFractalNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.fractalNoisePathName, container => {
            return Promise.resolve(new FractalNoiseGenerator_js_1.FractalNoiseGenerator(container));
        });
    });
}
