"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadGradientUpdater = loadGradientUpdater;
const GradientUpdater_js_1 = require("./GradientUpdater.js");
async function loadGradientUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("gradient", container => {
            return Promise.resolve(new GradientUpdater_js_1.GradientUpdater(e.pluginManager, container));
        });
    });
}
