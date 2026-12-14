"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Repulser = void 0;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const engine_1 = require("@tsparticles/engine");
const ParticlesRepulse_js_1 = require("./Options/Classes/ParticlesRepulse.js");
class Repulser extends plugin_interactivity_1.ParticlesInteractorBase {
    #maxDistance;
    #normVec;
    #velocityVec;
    constructor(container) {
        super(container);
        this.#maxDistance = 0;
        this.#normVec = engine_1.Vector.origin;
        this.#velocityVec = engine_1.Vector.origin;
    }
    get maxDistance() {
        return this.#maxDistance;
    }
    clear() {
    }
    init() {
    }
    interact(p1) {
        const container = this.container;
        if (!p1.repulse) {
            const repulseOpt1 = p1.options.repulse;
            if (!repulseOpt1) {
                return;
            }
            const repulseDistance = (0, engine_1.getRangeValue)(repulseOpt1.distance);
            if (repulseDistance > this.maxDistance) {
                this.#maxDistance = repulseDistance;
            }
            p1.repulse = {
                distance: repulseDistance * container.retina.pixelRatio,
                speed: (0, engine_1.getRangeValue)(repulseOpt1.speed),
                factor: (0, engine_1.getRangeValue)(repulseOpt1.factor),
            };
        }
        const pos1 = p1.getPosition(), query = container.particles.grid.queryCircle(pos1, p1.repulse.distance), p1DistanceFactor = engine_1.identity / p1.repulse.distance, p1DistanceFactorSq = p1DistanceFactor * p1DistanceFactor, velocity = p1.repulse.speed * p1.repulse.factor;
        for (const p2 of query) {
            if (p1 === p2 || p2.destroyed) {
                continue;
            }
            const pos2 = p2.getPosition(), dx = pos2.x - pos1.x, dy = pos2.y - pos1.y, distanceSq = dx * dx + dy * dy;
            if (distanceSq > engine_1.minDistance) {
                const repulseFactor = (0, engine_1.clamp)((engine_1.identity - distanceSq * p1DistanceFactorSq) * velocity, engine_1.minVelocity, velocity) / Math.sqrt(distanceSq);
                this.#normVec.x = dx * repulseFactor;
                this.#normVec.y = dy * repulseFactor;
                p2.position.addTo(this.#normVec);
            }
            else {
                this.#velocityVec.x = velocity;
                this.#velocityVec.y = velocity;
                p2.position.addTo(this.#velocityVec);
            }
        }
    }
    isEnabled(particle) {
        return particle.options.repulse?.enabled ?? false;
    }
    loadParticlesOptions(options, ...sources) {
        (0, engine_1.loadOptionProperty)(options, "repulse", ParticlesRepulse_js_1.ParticlesRepulse, ...sources);
    }
    reset() {
    }
}
exports.Repulser = Repulser;
