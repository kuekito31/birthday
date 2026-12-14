"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadRibbonShape = loadRibbonShape;
const RibbonDrawer_js_1 = require("./RibbonDrawer.js");
async function loadRibbonShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["ribbon"], (container) => Promise.resolve(new RibbonDrawer_js_1.RibbonDrawer(container)));
    });
}
