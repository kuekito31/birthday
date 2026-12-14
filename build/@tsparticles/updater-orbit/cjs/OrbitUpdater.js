"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrbitUpdater = void 0;
const engine_1 = require("@tsparticles/engine");
const Orbit_js_1 = require("./Options/Classes/Orbit.js");
const Enums_js_1 = require("./Enums.js");
const Utils_js_1 = require("./Utils.js");
const defaultOrbitSpeed = 0, halfPI = Math.PI * engine_1.half, piAndAHalf = Math.PI + halfPI, startAngle = 0, defaultWidth = 1, defaultRotation = 0;
class OrbitUpdater {
    #container;
    #pluginManager;
    constructor(pluginManager, container) {
        this.#pluginManager = pluginManager;
        this.#container = container;
    }
    afterDraw(particle) {
        const orbitOptions = particle.options.orbit;
        if (orbitOptions?.enable) {
            this.drawOrbit(particle, Enums_js_1.OrbitType.front);
        }
    }
    beforeDraw(particle) {
        const orbitOptions = particle.options.orbit;
        if (orbitOptions?.enable) {
            this.drawOrbit(particle, Enums_js_1.OrbitType.back);
        }
    }
    drawOrbit(particle, type) {
        const container = this.#container;
        let start, end;
        switch (type) {
            case Enums_js_1.OrbitType.back:
                start = halfPI;
                end = piAndAHalf;
                break;
            case Enums_js_1.OrbitType.front:
                start = piAndAHalf;
                end = halfPI;
                break;
            default:
                start = startAngle;
                end = engine_1.doublePI;
        }
        container.canvas.render.draw(ctx => {
            (0, Utils_js_1.drawEllipse)(container, ctx, particle, particle.orbitColor ?? particle.getFillColor(), particle.retina.orbitRadius ?? container.retina.orbitRadius ?? particle.getRadius(), particle.orbitOpacity ?? engine_1.defaultOpacity, particle.orbitWidth ?? defaultWidth, (particle.orbitRotation ?? defaultRotation) * container.retina.pixelRatio, start, end);
        });
    }
    init(particle) {
        const container = this.#container, particlesOptions = particle.options, orbitOptions = particlesOptions.orbit;
        if (!orbitOptions?.enable) {
            return;
        }
        particle.orbitRotation = (0, engine_1.getRangeValue)(orbitOptions.rotation.value);
        particle.orbitColor = (0, engine_1.rangeColorToHsl)(this.#pluginManager, orbitOptions.color);
        particle.retina.orbitRadius =
            orbitOptions.radius !== undefined ? (0, engine_1.getRangeValue)(orbitOptions.radius) * container.retina.pixelRatio : undefined;
        container.retina.orbitRadius = particle.retina.orbitRadius;
        particle.orbitAnimationSpeed = orbitOptions.animation.enable
            ? (0, engine_1.getRangeValue)(orbitOptions.animation.speed)
            : defaultOrbitSpeed;
        particle.orbitWidth = (0, engine_1.getRangeValue)(orbitOptions.width);
        particle.orbitOpacity = (0, engine_1.getRangeValue)(orbitOptions.opacity);
    }
    isEnabled(particle) {
        const orbitAnimations = particle.options.orbit?.animation;
        return !particle.destroyed && !particle.spawning && !!orbitAnimations?.enable;
    }
    loadOptions(options, ...sources) {
        (0, engine_1.loadOptionProperty)(options, "orbit", Orbit_js_1.Orbit, ...sources);
    }
    update(particle, delta) {
        if (!this.isEnabled(particle)) {
            return;
        }
        particle.orbitRotation ??= defaultRotation;
        particle.orbitRotation += (particle.orbitAnimationSpeed ?? defaultOrbitSpeed / engine_1.doublePI) * delta.factor;
    }
}
exports.OrbitUpdater = OrbitUpdater;
