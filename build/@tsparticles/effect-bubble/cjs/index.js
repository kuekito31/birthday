"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadBubbleEffect = loadBubbleEffect;
const BubbleDrawer_js_1 = require("./BubbleDrawer.js");
async function loadBubbleEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("bubble", () => {
            return Promise.resolve(new BubbleDrawer_js_1.BubbleDrawer());
        });
    });
}
