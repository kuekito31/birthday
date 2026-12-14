"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadThemesPlugin = loadThemesPlugin;
async function loadThemesPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ThemesPlugin } = await import("./ThemesPlugin.js");
        e.pluginManager.addPlugin(new ThemesPlugin());
    });
}
