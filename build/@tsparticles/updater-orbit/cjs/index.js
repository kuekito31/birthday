"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadOrbitUpdater = loadOrbitUpdater;
const OrbitUpdater_js_1 = require("./OrbitUpdater.js");
async function loadOrbitUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("orbit", container => {
            return Promise.resolve(new OrbitUpdater_js_1.OrbitUpdater(e.pluginManager, container));
        });
    });
}
