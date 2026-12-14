"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSpadesSuitShape = loadSpadesSuitShape;
async function loadSpadesSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["spade", "spades"], async () => {
            const { SpadeDrawer } = await import("./SpadeDrawer.js");
            return new SpadeDrawer();
        });
    });
}
