"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadParticlesRepulseInteraction = loadParticlesRepulseInteraction;
async function loadParticlesRepulseInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureInteractivityPluginLoaded } = await import("@tsparticles/plugin-interactivity/lazy");
        ensureInteractivityPluginLoaded(e);
        e.pluginManager.addInteractor?.("particlesRepulse", async (container) => {
            const { Repulser } = await import("./Repulser.js");
            return new Repulser(container);
        });
    });
}
