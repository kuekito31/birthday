import { OrbitUpdater } from "./OrbitUpdater.js";
export async function loadOrbitUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("orbit", container => {
            return Promise.resolve(new OrbitUpdater(e.pluginManager, container));
        });
    });
}
