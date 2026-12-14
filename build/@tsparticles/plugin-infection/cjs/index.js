"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadInfectionPlugin = loadInfectionPlugin;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const InfectionPlugin_js_1 = require("./InfectionPlugin.js");
const ParticlesInfecter_js_1 = require("./ParticlesInfecter.js");
async function loadInfectionPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_interactivity_1.ensureInteractivityPluginLoaded)(e);
        e.pluginManager.addPlugin(new InfectionPlugin_js_1.InfectionPlugin());
        e.pluginManager.addInteractor?.("particlesInfection", (container) => {
            return Promise.resolve(new ParticlesInfecter_js_1.ParticlesInfecter(container));
        });
    });
}
