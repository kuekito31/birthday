"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadRoundedPolygonShape = loadRoundedPolygonShape;
async function loadRoundedPolygonShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { RoundedPolygonDrawer } = await import("./RoundedPolygonDrawer.js");
        e.pluginManager.addShape(["rounded-polygon"], () => Promise.resolve(new RoundedPolygonDrawer()));
    });
}
