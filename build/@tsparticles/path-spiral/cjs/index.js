"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.spiralPathName = void 0;
exports.loadSpiralPath = loadSpiralPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const SpiralPathGenerator_js_1 = require("./SpiralPathGenerator.js");
exports.spiralPathName = "spiralPathGenerator";
async function loadSpiralPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.spiralPathName, container => {
            return Promise.resolve(new SpiralPathGenerator_js_1.SpiralPathGenerator(container));
        });
    });
}
