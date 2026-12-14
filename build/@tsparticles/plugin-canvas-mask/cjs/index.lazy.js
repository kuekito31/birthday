"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCanvasMaskPlugin = loadCanvasMaskPlugin;
async function loadCanvasMaskPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { CanvasMaskPlugin } = await import("./CanvasMaskPlugin.js");
        e.pluginManager.addPlugin(new CanvasMaskPlugin());
    });
}
