"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadManualParticlesPlugin = loadManualParticlesPlugin;
const ManualParticlesPlugin_js_1 = require("./ManualParticlesPlugin.js");
async function loadManualParticlesPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ManualParticlesPlugin_js_1.ManualParticlesPlugin());
    });
}
