"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCanvasMaskPlugin = loadCanvasMaskPlugin;
const CanvasMaskPlugin_js_1 = require("./CanvasMaskPlugin.js");
async function loadCanvasMaskPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new CanvasMaskPlugin_js_1.CanvasMaskPlugin());
    });
}
