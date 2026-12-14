"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExternalPopInteraction = loadExternalPopInteraction;
async function loadExternalPopInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureInteractivityPluginLoaded } = await import("@tsparticles/plugin-interactivity/lazy");
        ensureInteractivityPluginLoaded(e);
        e.pluginManager.addInteractor?.("externalPop", async (container) => {
            const { Popper } = await import("./Popper.js");
            return new Popper(container);
        });
    });
}
