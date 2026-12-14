"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadMotionPlugin = loadMotionPlugin;
async function loadMotionPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { MotionPlugin } = await import("./MotionPlugin.js");
        e.pluginManager.addPlugin(new MotionPlugin());
    });
}
