"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadBackgroundMaskPlugin = loadBackgroundMaskPlugin;
async function loadBackgroundMaskPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { BackgroundMaskPlugin } = await import("./BackgroundMaskPlugin.js");
        e.pluginManager.addPlugin(new BackgroundMaskPlugin(e.pluginManager));
    });
}
