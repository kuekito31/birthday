"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadInfectionPlugin = loadInfectionPlugin;
async function loadInfectionPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const [{ ensureInteractivityPluginLoaded }, { InfectionPlugin },] = await Promise.all([
            import("@tsparticles/plugin-interactivity/lazy"),
            import("./InfectionPlugin.js"),
        ]);
        ensureInteractivityPluginLoaded(e);
        e.pluginManager.addPlugin(new InfectionPlugin());
        e.pluginManager.addInteractor?.("particlesInfection", async (container) => {
            const { ParticlesInfecter } = await import("./ParticlesInfecter.js");
            return new ParticlesInfecter(container);
        });
    });
}
