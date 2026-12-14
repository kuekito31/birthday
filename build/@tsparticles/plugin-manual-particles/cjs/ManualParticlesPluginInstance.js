"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualParticlesPluginInstance = void 0;
const engine_1 = require("@tsparticles/engine");
const noParticles = 0;
class ManualParticlesPluginInstance {
    #container;
    constructor(container) {
        this.#container = container;
    }
    particlesDensityCount() {
        return this.#container.actualOptions.manualParticles?.length ?? noParticles;
    }
    particlesInitialization() {
        const container = this.#container, options = container.actualOptions;
        options.manualParticles?.forEach(p => container.particles.addParticle(p.position ? (0, engine_1.getPosition)(p.position, container.canvas.size) : undefined, p.options));
        return false;
    }
}
exports.ManualParticlesPluginInstance = ManualParticlesPluginInstance;
