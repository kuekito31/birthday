"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadRoundedRectShape = loadRoundedRectShape;
async function loadRoundedRectShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["rounded-rect"], async () => {
            const { RoundedRectDrawer } = await import("./RoundedRectDrawer.js");
            return new RoundedRectDrawer();
        });
    });
}
