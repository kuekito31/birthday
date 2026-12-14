"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpiralPathGenerator = void 0;
const engine_1 = require("@tsparticles/engine");
const SpiralDirection_js_1 = require("./SpiralDirection.js");
const speedFactor = 0.01, defaultOptions = {
    maxRadius: { min: 10, max: 50 },
    angularSpeed: { min: 0.01, max: 0.04 },
    radialSpeed: { min: 0.1, max: 0.3 },
};
class SpiralPathGenerator {
    options;
    #container;
    #res;
    constructor(container) {
        this.#container = container;
        this.#res = engine_1.Vector.origin;
        this.options = (0, engine_1.deepExtend)({}, defaultOptions);
    }
    generate(particle, delta) {
        const options = this.options;
        particle.spiral ??= {
            angle: (0, engine_1.getRandom)() * engine_1.doublePI,
            radius: engine_1.minRadius,
            direction: SpiralDirection_js_1.SpiralDirection.positive,
            maxRadius: (0, engine_1.getRangeValue)(options.maxRadius),
            angularSpeed: (0, engine_1.getRangeValue)(options.angularSpeed) * speedFactor,
            radialSpeed: (0, engine_1.getRangeValue)(options.radialSpeed) * speedFactor,
        };
        const spiral = particle.spiral;
        spiral.angle += spiral.angularSpeed * delta.factor;
        spiral.radius += spiral.radialSpeed * spiral.direction * delta.factor;
        if (spiral.radius > spiral.maxRadius && spiral.direction === SpiralDirection_js_1.SpiralDirection.positive) {
            spiral.radius = spiral.maxRadius;
            spiral.direction = SpiralDirection_js_1.SpiralDirection.negative;
        }
        else if (spiral.radius < engine_1.minRadius && spiral.direction === SpiralDirection_js_1.SpiralDirection.negative) {
            spiral.radius = engine_1.minRadius;
            spiral.direction = SpiralDirection_js_1.SpiralDirection.positive;
        }
        const offsetX = Math.cos(spiral.angle) * spiral.radius, offsetY = Math.sin(spiral.angle) * spiral.radius;
        particle.position.x += offsetX;
        particle.position.y += offsetY;
        this.#res.x = 0;
        this.#res.y = 0;
        return this.#res;
    }
    init() {
        const sourceOptions = this.#container.actualOptions.particles.move.path.options;
        this.options.maxRadius = sourceOptions["maxRadius"] ?? this.options.maxRadius;
        this.options.angularSpeed = sourceOptions["angularSpeed"] ?? this.options.angularSpeed;
        this.options.radialSpeed = sourceOptions["radialSpeed"] ?? this.options.radialSpeed;
    }
    reset(particle) {
        delete particle.spiral;
    }
    update() {
    }
}
exports.SpiralPathGenerator = SpiralPathGenerator;
