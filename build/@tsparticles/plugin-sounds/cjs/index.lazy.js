"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSoundsPlugin = loadSoundsPlugin;
async function loadSoundsPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { SoundsPlugin } = await import("./SoundsPlugin.js");
        e.pluginManager.addPlugin(new SoundsPlugin(e));
    });
}
