"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadArrowShape = loadArrowShape;
const ArrowDrawer_js_1 = require("./ArrowDrawer.js");
async function loadArrowShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["arrow"], () => Promise.resolve(new ArrowDrawer_js_1.ArrowDrawer()));
    });
}
