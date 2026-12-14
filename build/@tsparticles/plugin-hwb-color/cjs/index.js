"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadHwbColorPlugin = loadHwbColorPlugin;
const HwbColorManager_js_1 = require("./HwbColorManager.js");
async function loadHwbColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("hwb", new HwbColorManager_js_1.HwbColorManager());
    });
}
