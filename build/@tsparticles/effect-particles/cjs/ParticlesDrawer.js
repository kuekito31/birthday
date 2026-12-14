"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParticlesDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const minSpawnRate = 0, defaultSpawnRate = 1, defaultSpawnQuantity = 1;
class ParticlesDrawer {
    #container;
    constructor(container) {
        this.#container = container;
    }
    drawAfter(data) {
        const { particle } = data, container = this.#container;
        if (!particle.particlesNextSpawn) {
            return;
        }
        const currentTime = performance.now();
        if (currentTime < particle.particlesNextSpawn) {
            return;
        }
        particle.particlesNextSpawn =
            currentTime + (particle.particlesSpawnRate ?? defaultSpawnRate * engine_1.millisecondsToSeconds);
        const quantity = particle.particlesSpawnQuantity ?? defaultSpawnQuantity, pOptions = (0, engine_1.deepExtend)({}, particle.particlesData?.spawn?.particles), pos = { ...particle.getPosition() };
        for (let i = 0; i < quantity; i++) {
            container.particles.addParticle(pos, pOptions);
        }
    }
    particleInit(_container, particle) {
        const effectData = particle.effectData, spawnRate = (0, engine_1.getRangeValue)(effectData?.spawn?.rate?.delay ?? defaultSpawnRate);
        particle.particlesSpawnQuantity = (0, engine_1.getRangeValue)(effectData?.spawn?.rate?.quantity ?? defaultSpawnQuantity);
        particle.particlesSpawnRate = (spawnRate > minSpawnRate ? spawnRate : defaultSpawnRate) * engine_1.millisecondsToSeconds;
        particle.particlesNextSpawn = performance.now() + particle.particlesSpawnRate;
        particle.particlesData = effectData;
    }
}
exports.ParticlesDrawer = ParticlesDrawer;
