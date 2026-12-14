"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadPoissonDiscPlugin = loadPoissonDiscPlugin;
const PoissonDiscPlugin_js_1 = require("./PoissonDiscPlugin.js");
async function loadPoissonDiscPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new PoissonDiscPlugin_js_1.PoissonDiscPlugin());
    });
}
