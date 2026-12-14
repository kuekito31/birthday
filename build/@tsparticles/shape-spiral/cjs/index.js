"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSpiralShape = loadSpiralShape;
const SpiralDrawer_js_1 = require("./SpiralDrawer.js");
async function loadSpiralShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["spiral"], () => Promise.resolve(new SpiralDrawer_js_1.SpiralDrawer()));
    });
}
