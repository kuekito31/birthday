"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadHeartsSuitShape = loadHeartsSuitShape;
const HeartDrawer_js_1 = require("./HeartDrawer.js");
async function loadHeartsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["heart", "hearts"], () => Promise.resolve(new HeartDrawer_js_1.HeartDrawer()));
    });
}
