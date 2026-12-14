"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadHeartsSuitShape = loadHeartsSuitShape;
async function loadHeartsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["heart", "hearts"], async () => {
            const { HeartDrawer } = await import("./HeartDrawer.js");
            return new HeartDrawer();
        });
    });
}
