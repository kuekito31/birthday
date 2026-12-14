"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadShadowEffect = loadShadowEffect;
async function loadShadowEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("shadow", async (container) => {
            const { ShadowDrawer } = await import("./ShadowDrawer.js");
            return new ShadowDrawer(e.pluginManager, container);
        });
    });
}
