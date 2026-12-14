"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTrailPlugin = loadTrailPlugin;
async function loadTrailPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { TrailPlugin } = await import("./TrailPlugin.js");
        e.pluginManager.addPlugin(new TrailPlugin(e.pluginManager));
    });
}
