"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSquircleShape = loadSquircleShape;
async function loadSquircleShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { SquircleDrawer } = await import("./SquircleDrawer.js");
        e.pluginManager.addShape(["squircle"], () => Promise.resolve(new SquircleDrawer()));
    });
}
