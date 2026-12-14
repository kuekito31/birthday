"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadHeartShape = loadHeartShape;
const HeartDrawer_js_1 = require("./HeartDrawer.js");
async function loadHeartShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["heart"], () => Promise.resolve(new HeartDrawer_js_1.HeartDrawer()));
    });
}
