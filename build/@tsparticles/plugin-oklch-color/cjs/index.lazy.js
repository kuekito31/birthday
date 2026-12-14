"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadOklchColorPlugin = loadOklchColorPlugin;
async function loadOklchColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { OklchColorManager } = await import("./OklchColorManager.js");
        e.pluginManager.addColorManager("oklch", new OklchColorManager());
    });
}
