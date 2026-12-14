export async function loadGradientUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("gradient", async (container) => {
            const { GradientUpdater } = await import("./GradientUpdater.js");
            return new GradientUpdater(e.pluginManager, container);
        });
    });
}
