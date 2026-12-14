"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomPathName = void 0;
exports.loadRandomPath = loadRandomPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const RandomPathGenerator_js_1 = require("./RandomPathGenerator.js");
exports.randomPathName = "randomPathGenerator";
async function loadRandomPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.randomPathName, () => {
            return Promise.resolve(new RandomPathGenerator_js_1.RandomPathGenerator());
        });
    });
}
