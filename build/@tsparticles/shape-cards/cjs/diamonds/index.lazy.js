"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadDiamondsSuitShape = loadDiamondsSuitShape;
async function loadDiamondsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["diamond", "diamonds"], async () => {
            const { DiamondDrawer } = await import("./DiamondDrawer.js");
            return new DiamondDrawer();
        });
    });
}
