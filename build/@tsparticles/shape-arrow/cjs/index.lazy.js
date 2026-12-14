"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadArrowShape = loadArrowShape;
async function loadArrowShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ArrowDrawer } = await import("./ArrowDrawer.js");
        e.pluginManager.addShape(["arrow"], () => Promise.resolve(new ArrowDrawer()));
    });
}
