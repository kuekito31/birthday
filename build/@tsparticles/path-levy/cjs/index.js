"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.levyPathName = void 0;
exports.loadLevyPath = loadLevyPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const LevyPathGenerator_js_1 = require("./LevyPathGenerator.js");
exports.levyPathName = "levyPathGenerator";
async function loadLevyPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.levyPathName, container => {
            return Promise.resolve(new LevyPathGenerator_js_1.LevyPathGenerator(container));
        });
    });
}
