"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadParticlesRepulseInteraction = loadParticlesRepulseInteraction;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const Repulser_js_1 = require("./Repulser.js");
async function loadParticlesRepulseInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_interactivity_1.ensureInteractivityPluginLoaded)(e);
        e.pluginManager.addInteractor?.("particlesRepulse", container => {
            return Promise.resolve(new Repulser_js_1.Repulser(container));
        });
    });
}
