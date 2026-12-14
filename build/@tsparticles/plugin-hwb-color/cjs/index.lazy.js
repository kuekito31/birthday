"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadHwbColorPlugin = loadHwbColorPlugin;
async function loadHwbColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { HwbColorManager } = await import("./HwbColorManager.js");
        e.pluginManager.addColorManager("hwb", new HwbColorManager());
    });
}
