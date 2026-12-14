"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSpadesSuitShape = loadSpadesSuitShape;
const SpadeDrawer_js_1 = require("./SpadeDrawer.js");
async function loadSpadesSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["spade", "spades"], () => Promise.resolve(new SpadeDrawer_js_1.SpadeDrawer()));
    });
}
