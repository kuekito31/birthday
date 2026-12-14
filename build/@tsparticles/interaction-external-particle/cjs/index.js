"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExternalParticleInteraction = loadExternalParticleInteraction;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const InteractivityParticleMaker_js_1 = require("./InteractivityParticleMaker.js");
async function loadExternalParticleInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_interactivity_1.ensureInteractivityPluginLoaded)(e);
        e.pluginManager.addInteractor?.("externalParticle", container => {
            return Promise.resolve(new InteractivityParticleMaker_js_1.InteractivityParticleMaker(container));
        });
    });
}
