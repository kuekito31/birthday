import { GradientUpdater } from "./GradientUpdater.js";
export async function loadGradientUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("gradient", container => {
            return Promise.resolve(new GradientUpdater(e.pluginManager, container));
        });
    });
}
