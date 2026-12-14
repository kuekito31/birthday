"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSoundsPlugin = loadSoundsPlugin;
const SoundsPlugin_js_1 = require("./SoundsPlugin.js");
async function loadSoundsPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new SoundsPlugin_js_1.SoundsPlugin(e));
    });
}
