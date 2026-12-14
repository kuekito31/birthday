"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadBubbleEffect = loadBubbleEffect;
async function loadBubbleEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("bubble", async () => {
            const { BubbleDrawer } = await import("./BubbleDrawer.js");
            return new BubbleDrawer();
        });
    });
}
