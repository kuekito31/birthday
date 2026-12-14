"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadRibbonShape = loadRibbonShape;
async function loadRibbonShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { RibbonDrawer } = await import("./RibbonDrawer.js");
        e.pluginManager.addShape(["ribbon"], (container) => Promise.resolve(new RibbonDrawer(container)));
    });
}
