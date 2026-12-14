"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadPoissonDiscPlugin = loadPoissonDiscPlugin;
async function loadPoissonDiscPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { PoissonDiscPlugin } = await import("./PoissonDiscPlugin.js");
        e.pluginManager.addPlugin(new PoissonDiscPlugin());
    });
}
