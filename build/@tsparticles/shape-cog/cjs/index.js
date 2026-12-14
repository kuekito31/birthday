"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCogShape = loadCogShape;
const CogDrawer_js_1 = require("./CogDrawer.js");
async function loadCogShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["cog"], () => Promise.resolve(new CogDrawer_js_1.CogDrawer()));
    });
}
