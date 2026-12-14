"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadLchColorPlugin = loadLchColorPlugin;
async function loadLchColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { LchColorManager } = await import("./LchColorManager.js");
        e.pluginManager.addColorManager("lch", new LchColorManager());
    });
}
