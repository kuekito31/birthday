(function(g){g.__tsParticlesInternals=g.__tsParticlesInternals||{};g.__tsParticlesInternals.bundles=g.__tsParticlesInternals.bundles||{};g.__tsParticlesInternals.effects=g.__tsParticlesInternals.effects||{};g.__tsParticlesInternals.engine=g.__tsParticlesInternals.engine||{};g.__tsParticlesInternals.interactions=g.__tsParticlesInternals.interactions||{};g.__tsParticlesInternals.palettes=g.__tsParticlesInternals.palettes||{};g.__tsParticlesInternals.paths=g.__tsParticlesInternals.paths||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins.emittersShapes=g.__tsParticlesInternals.plugins.emittersShapes||{};g.__tsParticlesInternals.presets=g.__tsParticlesInternals.presets||{};g.__tsParticlesInternals.shapes=g.__tsParticlesInternals.shapes||{};g.__tsParticlesInternals.updaters=g.__tsParticlesInternals.updaters||{};g.__tsParticlesInternals.utils=g.__tsParticlesInternals.utils||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas.utils=g.__tsParticlesInternals.canvas.utils||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path.utils=g.__tsParticlesInternals.path.utils||{};var __tsProxyFactory=typeof Proxy!=="undefined"?function(obj){return new Proxy(obj,{get:function(target,key){if(!(key in target)){target[key]={};}return target[key];}});}:function(obj){return obj;};g.__tsParticlesInternals.bundles=__tsProxyFactory(g.__tsParticlesInternals.bundles);g.__tsParticlesInternals.effects=__tsProxyFactory(g.__tsParticlesInternals.effects);g.__tsParticlesInternals.interactions=__tsProxyFactory(g.__tsParticlesInternals.interactions);g.__tsParticlesInternals.palettes=__tsProxyFactory(g.__tsParticlesInternals.palettes);g.__tsParticlesInternals.paths=__tsProxyFactory(g.__tsParticlesInternals.paths);g.__tsParticlesInternals.plugins=__tsProxyFactory(g.__tsParticlesInternals.plugins);g.__tsParticlesInternals.plugins.emittersShapes=__tsProxyFactory(g.__tsParticlesInternals.plugins.emittersShapes);g.__tsParticlesInternals.presets=__tsProxyFactory(g.__tsParticlesInternals.presets);g.__tsParticlesInternals.shapes=__tsProxyFactory(g.__tsParticlesInternals.shapes);g.__tsParticlesInternals.updaters=__tsProxyFactory(g.__tsParticlesInternals.updaters);g.__tsParticlesInternals.utils=__tsProxyFactory(g.__tsParticlesInternals.utils);g.__tsParticlesInternals.canvas=__tsProxyFactory(g.__tsParticlesInternals.canvas);g.__tsParticlesInternals.path=__tsProxyFactory(g.__tsParticlesInternals.path);})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
(function (g) {
/* Particles Interaction v4.6.0 */
g.__tsParticlesInternals = g.__tsParticlesInternals || {};
g.__tsParticlesInternals.interactions = g.__tsParticlesInternals.interactions || {};
(function (exports, pluginInteractivity, engine) {
    'use strict';

    class ParticlesRepulse extends engine.ValueWithRandom {
        distance = 1;
        duration = 1;
        enabled = false;
        factor = 1;
        speed = 1;
        load(data) {
            super.load(data);
            if (engine.isNull(data)) {
                return;
            }
            engine.loadProperty(this, "enabled", data.enabled);
            engine.loadRangeProperty(this, "distance", data.distance);
            engine.loadRangeProperty(this, "duration", data.duration);
            engine.loadRangeProperty(this, "factor", data.factor);
            engine.loadRangeProperty(this, "speed", data.speed);
        }
    }

    class Repulser extends pluginInteractivity.ParticlesInteractorBase {
        #maxDistance;
        #normVec;
        #velocityVec;
        constructor(container) {
            super(container);
            this.#maxDistance = 0;
            this.#normVec = engine.Vector.origin;
            this.#velocityVec = engine.Vector.origin;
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
                const repulseDistance = engine.getRangeValue(repulseOpt1.distance);
                if (repulseDistance > this.maxDistance) {
                    this.#maxDistance = repulseDistance;
                }
                p1.repulse = {
                    distance: repulseDistance * container.retina.pixelRatio,
                    speed: engine.getRangeValue(repulseOpt1.speed),
                    factor: engine.getRangeValue(repulseOpt1.factor),
                };
            }
            const pos1 = p1.getPosition(), query = container.particles.grid.queryCircle(pos1, p1.repulse.distance), p1DistanceFactor = engine.identity / p1.repulse.distance, p1DistanceFactorSq = p1DistanceFactor * p1DistanceFactor, velocity = p1.repulse.speed * p1.repulse.factor;
            for (const p2 of query) {
                if (p1 === p2 || p2.destroyed) {
                    continue;
                }
                const pos2 = p2.getPosition(), dx = pos2.x - pos1.x, dy = pos2.y - pos1.y, distanceSq = dx * dx + dy * dy;
                if (distanceSq > engine.minDistance) {
                    const repulseFactor = engine.clamp((engine.identity - distanceSq * p1DistanceFactorSq) * velocity, engine.minVelocity, velocity) / Math.sqrt(distanceSq);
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
            engine.loadOptionProperty(options, "repulse", ParticlesRepulse, ...sources);
        }
        reset() {
        }
    }

    async function loadParticlesRepulseInteraction(engine) {
        engine.checkVersion("4.6.0");
        await engine.pluginManager.register((e) => {
            pluginInteractivity.ensureInteractivityPluginLoaded(e);
            e.pluginManager.addInteractor?.("particlesRepulse", container => {
                return Promise.resolve(new Repulser(container));
            });
        });
    }

    const globalObject = globalThis;
    globalObject.__tsParticlesInternals = globalObject.__tsParticlesInternals ?? {};
    globalObject.loadParticlesRepulseInteraction = loadParticlesRepulseInteraction;

    exports.loadParticlesRepulseInteraction = loadParticlesRepulseInteraction;

})(g.__tsParticlesInternals.interactions.particlesRepulse = g.__tsParticlesInternals.interactions.particlesRepulse || {}, g.__tsParticlesInternals.plugins.interactivity, g.__tsParticlesInternals.engine);
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : self);

Object.assign(globalThis.window || globalThis, { loadParticlesRepulseInteraction: (globalThis.__tsParticlesInternals.interactions.particlesRepulse || {}).loadParticlesRepulseInteraction });
