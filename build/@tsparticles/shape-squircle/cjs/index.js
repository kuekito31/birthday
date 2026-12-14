"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSquircleShape = loadSquircleShape;
const SquircleDrawer_js_1 = require("./SquircleDrawer.js");
async function loadSquircleShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["squircle"], () => Promise.resolve(new SquircleDrawer_js_1.SquircleDrawer()));
    });
}
