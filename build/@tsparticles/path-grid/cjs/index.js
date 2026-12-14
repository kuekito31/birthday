"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gridPathName = void 0;
exports.loadGridPath = loadGridPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const GridPathGenerator_js_1 = require("./GridPathGenerator.js");
exports.gridPathName = "gridPathGenerator";
async function loadGridPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.gridPathName, container => {
            return Promise.resolve(new GridPathGenerator_js_1.GridPathGenerator(container));
        });
    });
}
