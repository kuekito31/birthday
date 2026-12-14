"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTrailEffect = loadTrailEffect;
const TrailDrawer_js_1 = require("./TrailDrawer.js");
async function loadTrailEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("trail", container => {
            return Promise.resolve(new TrailDrawer_js_1.TrailDrawer(container));
        });
    });
}
