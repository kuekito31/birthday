"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadRoundedPolygonShape = loadRoundedPolygonShape;
const RoundedPolygonDrawer_js_1 = require("./RoundedPolygonDrawer.js");
async function loadRoundedPolygonShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["rounded-polygon"], () => Promise.resolve(new RoundedPolygonDrawer_js_1.RoundedPolygonDrawer()));
    });
}
