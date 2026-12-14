"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadOrbitUpdater = loadOrbitUpdater;
async function loadOrbitUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("orbit", async (container) => {
            const { OrbitUpdater } = await import("./OrbitUpdater.js");
            return new OrbitUpdater(e.pluginManager, container);
        });
    });
}
