"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadRoundedRectShape = loadRoundedRectShape;
const RoundedRectDrawer_js_1 = require("./RoundedRectDrawer.js");
async function loadRoundedRectShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["rounded-rect"], () => Promise.resolve(new RoundedRectDrawer_js_1.RoundedRectDrawer()));
    });
}
