"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.branchingPathName = void 0;
exports.loadBranchesPath = loadBranchesPath;
exports.branchingPathName = "branchesPathGenerator";
async function loadBranchesPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(exports.branchingPathName, async (container) => {
            const { BranchesPathGenerator } = await import("./BranchesPathGenerator.js");
            return new BranchesPathGenerator(container);
        });
    });
}
