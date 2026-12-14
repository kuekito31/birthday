"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadParticlesEffect = loadParticlesEffect;
const ParticlesDrawer_js_1 = require("./ParticlesDrawer.js");
async function loadParticlesEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("particles", container => {
            return Promise.resolve(new ParticlesDrawer_js_1.ParticlesDrawer(container));
        });
    });
}
