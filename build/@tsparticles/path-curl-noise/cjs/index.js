"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.curlNoisePathName = void 0;
exports.loadCurlNoisePath = loadCurlNoisePath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const CurlNoiseGenerator_js_1 = require("./CurlNoiseGenerator.js");
exports.curlNoisePathName = "curlNoise";
async function loadCurlNoisePath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.curlNoisePathName, container => {
            return Promise.resolve(new CurlNoiseGenerator_js_1.CurlNoiseGenerator(container));
        });
    });
}
