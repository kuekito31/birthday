"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.branchingPathName = void 0;
exports.loadBranchesPath = loadBranchesPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const BranchesPathGenerator_js_1 = require("./BranchesPathGenerator.js");
exports.branchingPathName = "branchesPathGenerator";
async function loadBranchesPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.branchingPathName, container => {
            return Promise.resolve(new BranchesPathGenerator_js_1.BranchesPathGenerator(container));
        });
    });
}
