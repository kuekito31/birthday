"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadOklabColorPlugin = loadOklabColorPlugin;
async function loadOklabColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { OklabColorManager } = await import("./OklabColorManager.js");
        e.pluginManager.addColorManager("oklab", new OklabColorManager());
    });
}
