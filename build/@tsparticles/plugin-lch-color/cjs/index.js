"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadLchColorPlugin = loadLchColorPlugin;
const LchColorManager_js_1 = require("./LchColorManager.js");
async function loadLchColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("lch", new LchColorManager_js_1.LchColorManager());
    });
}
