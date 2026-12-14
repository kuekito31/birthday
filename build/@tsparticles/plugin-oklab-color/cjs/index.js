"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadOklabColorPlugin = loadOklabColorPlugin;
const OklabColorManager_js_1 = require("./OklabColorManager.js");
async function loadOklabColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("oklab", new OklabColorManager_js_1.OklabColorManager());
    });
}
