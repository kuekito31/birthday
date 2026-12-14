"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTrailPlugin = loadTrailPlugin;
const TrailPlugin_js_1 = require("./TrailPlugin.js");
async function loadTrailPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new TrailPlugin_js_1.TrailPlugin(e.pluginManager));
    });
}
