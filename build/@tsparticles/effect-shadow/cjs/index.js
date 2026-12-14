"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadShadowEffect = loadShadowEffect;
const ShadowDrawer_js_1 = require("./ShadowDrawer.js");
async function loadShadowEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("shadow", container => {
            return Promise.resolve(new ShadowDrawer_js_1.ShadowDrawer(e.pluginManager, container));
        });
    });
}
