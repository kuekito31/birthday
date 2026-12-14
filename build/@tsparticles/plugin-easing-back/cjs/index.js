"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEasingBackPlugin = loadEasingBackPlugin;
const easingsFunctions_js_1 = require("./easingsFunctions.js");
async function loadEasingBackPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        for (const [easing, easingFn] of easingsFunctions_js_1.easingsFunctions) {
            e.pluginManager.addEasing(easing, easingFn);
        }
    });
}
