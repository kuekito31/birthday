"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadThemesPlugin = loadThemesPlugin;
const ThemesPlugin_js_1 = require("./ThemesPlugin.js");
async function loadThemesPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ThemesPlugin_js_1.ThemesPlugin());
    });
}
