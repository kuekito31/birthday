"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTrailEffect = loadTrailEffect;
async function loadTrailEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("trail", async (container) => {
            const { TrailDrawer } = await import("./TrailDrawer.js");
            return new TrailDrawer(container);
        });
    });
}
