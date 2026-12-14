"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simplexNoisePathName = void 0;
exports.loadSimplexNoisePath = loadSimplexNoisePath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const SimplexNoiseGenerator_js_1 = require("./SimplexNoiseGenerator.js");
exports.simplexNoisePathName = "simplexNoise";
async function loadSimplexNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.simplexNoisePathName, container => {
            return Promise.resolve(new SimplexNoiseGenerator_js_1.SimplexNoiseGenerator(container));
        });
    });
}
