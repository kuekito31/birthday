"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadFilterEffect = loadFilterEffect;
const FilterDrawer_js_1 = require("./FilterDrawer.js");
async function loadFilterEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("filter", () => {
            return Promise.resolve(new FilterDrawer_js_1.FilterDrawer());
        });
    });
}
