"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadMotionPlugin = loadMotionPlugin;
const MotionPlugin_js_1 = require("./MotionPlugin.js");
async function loadMotionPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new MotionPlugin_js_1.MotionPlugin());
    });
}
