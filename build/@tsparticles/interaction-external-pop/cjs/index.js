"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExternalPopInteraction = loadExternalPopInteraction;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const Popper_js_1 = require("./Popper.js");
async function loadExternalPopInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_interactivity_1.ensureInteractivityPluginLoaded)(e);
        e.pluginManager.addInteractor?.("externalPop", container => {
            return Promise.resolve(new Popper_js_1.Popper(container));
        });
    });
}
