"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadHsvColorPlugin = loadHsvColorPlugin;
const HsvColorManager_js_1 = require("./HsvColorManager.js");
async function loadHsvColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("hsv", new HsvColorManager_js_1.HsvColorManager());
    });
}
