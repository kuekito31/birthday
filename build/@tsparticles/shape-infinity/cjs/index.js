"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadInfinityShape = loadInfinityShape;
const InfinityDrawer_js_1 = require("./InfinityDrawer.js");
async function loadInfinityShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["infinity"], () => Promise.resolve(new InfinityDrawer_js_1.InfinityDrawer()));
    });
}
