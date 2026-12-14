"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.curvesPathName = void 0;
exports.loadCurvesPath = loadCurvesPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const CurvesPathGenerator_js_1 = require("./CurvesPathGenerator.js");
exports.curvesPathName = "curvesPathGenerator";
async function loadCurvesPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.curvesPathName, container => {
            return Promise.resolve(new CurvesPathGenerator_js_1.CurvesPathGenerator(container));
        });
    });
}
