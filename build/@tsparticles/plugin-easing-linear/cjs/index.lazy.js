"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEasingLinearPlugin = loadEasingLinearPlugin;
async function loadEasingLinearPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { easingsFunctions } = await import("./easingsFunctions.js");
        for (const [easing, easingFn] of easingsFunctions) {
            e.pluginManager.addEasing(easing, easingFn);
        }
    });
}
