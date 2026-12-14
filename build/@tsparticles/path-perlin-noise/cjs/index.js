"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.perlinNoisePathName = void 0;
exports.loadPerlinNoisePath = loadPerlinNoisePath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const PerlinNoiseGenerator_js_1 = require("./PerlinNoiseGenerator.js");
exports.perlinNoisePathName = "perlinNoise";
async function loadPerlinNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.perlinNoisePathName, container => {
            return Promise.resolve(new PerlinNoiseGenerator_js_1.PerlinNoiseGenerator(container));
        });
    });
}
