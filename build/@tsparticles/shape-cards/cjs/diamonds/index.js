"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadDiamondsSuitShape = loadDiamondsSuitShape;
const DiamondDrawer_js_1 = require("./DiamondDrawer.js");
async function loadDiamondsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["diamond", "diamonds"], () => Promise.resolve(new DiamondDrawer_js_1.DiamondDrawer()));
    });
}
