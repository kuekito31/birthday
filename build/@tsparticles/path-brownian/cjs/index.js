"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.brownianPathName = void 0;
exports.loadBrownianPath = loadBrownianPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const BrownianPathGenerator_js_1 = require("./BrownianPathGenerator.js");
exports.brownianPathName = "brownianPathGenerator";
async function loadBrownianPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.brownianPathName, container => {
            return Promise.resolve(new BrownianPathGenerator_js_1.BrownianPathGenerator(container));
        });
    });
}
