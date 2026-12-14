"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadOklchColorPlugin = loadOklchColorPlugin;
const OklchColorManager_js_1 = require("./OklchColorManager.js");
async function loadOklchColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("oklch", new OklchColorManager_js_1.OklchColorManager());
    });
}
