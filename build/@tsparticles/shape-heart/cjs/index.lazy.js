"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadHeartShape = loadHeartShape;
async function loadHeartShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { HeartDrawer } = await import("./HeartDrawer.js");
        e.pluginManager.addShape(["heart"], () => Promise.resolve(new HeartDrawer()));
    });
}
