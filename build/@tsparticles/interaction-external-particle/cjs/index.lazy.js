"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExternalParticleInteraction = loadExternalParticleInteraction;
async function loadExternalParticleInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureInteractivityPluginLoaded } = await import("@tsparticles/plugin-interactivity/lazy");
        ensureInteractivityPluginLoaded(e);
        e.pluginManager.addInteractor?.("externalParticle", async (container) => {
            const { InteractivityParticleMaker } = await import("./InteractivityParticleMaker.js");
            return new InteractivityParticleMaker(container);
        });
    });
}
