"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEasingSigmoidPlugin = loadEasingSigmoidPlugin;
async function loadEasingSigmoidPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { easingsFunctions } = await import("./easingsFunctions.js");
        for (const [easing, easingFn] of easingsFunctions) {
            e.pluginManager.addEasing(easing, easingFn);
        }
    });
}
