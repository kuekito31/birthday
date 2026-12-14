"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadBackgroundMaskPlugin = loadBackgroundMaskPlugin;
const BackgroundMaskPlugin_js_1 = require("./BackgroundMaskPlugin.js");
async function loadBackgroundMaskPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new BackgroundMaskPlugin_js_1.BackgroundMaskPlugin(e.pluginManager));
    });
}
