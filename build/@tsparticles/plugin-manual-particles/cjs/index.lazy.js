"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadManualParticlesPlugin = loadManualParticlesPlugin;
async function loadManualParticlesPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ManualParticlesPlugin } = await import("./ManualParticlesPlugin.js");
        e.pluginManager.addPlugin(new ManualParticlesPlugin());
    });
}
