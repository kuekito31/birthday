"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadInfinityShape = loadInfinityShape;
async function loadInfinityShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { InfinityDrawer } = await import("./InfinityDrawer.js");
        e.pluginManager.addShape(["infinity"], () => Promise.resolve(new InfinityDrawer()));
    });
}
