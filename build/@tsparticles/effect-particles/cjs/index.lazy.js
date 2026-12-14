"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadParticlesEffect = loadParticlesEffect;
async function loadParticlesEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("particles", async (container) => {
            const { ParticlesDrawer } = await import("./ParticlesDrawer.js");
            return new ParticlesDrawer(container);
        });
    });
}
