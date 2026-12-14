"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZigZagPathGenerator = void 0;
const engine_1 = require("@tsparticles/engine");
const angularFrequencyFactor = 0.5, halfPI = Math.PI * engine_1.half;
const defaultOptions = {
    waveHeight: { min: 0, max: 3 },
    waveLength: { min: 0, max: 5 },
};
class ZigZagPathGenerator {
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
        particle.zigzag ??= {
            counter: (0, engine_1.getRandom)(),
            waveHeight: (0, engine_1.getRangeValue)(options.waveHeight),
            waveLength: (0, engine_1.getRangeValue)(options.waveLength),
        };
        const angularFrequency = (angularFrequencyFactor / particle.zigzag.waveLength) * delta.factor;
        particle.zigzag.counter += angularFrequency;
        const zigzagAngle = particle.zigzag.waveHeight * Math.sin(particle.zigzag.counter);
        particle.position.x += zigzagAngle * Math.cos(particle.velocity.angle + halfPI);
        particle.position.y += zigzagAngle * Math.sin(particle.velocity.angle + halfPI);
        this.#res.x = 0;
        this.#res.y = 0;
        return this.#res;
    }
    init() {
        const sourceOptions = this.#container.actualOptions.particles.move.path.options;
        this.options.waveLength = sourceOptions["waveLength"] ?? this.options.waveLength;
        this.options.waveHeight = sourceOptions["waveHeight"] ?? this.options.waveHeight;
    }
    reset() {
    }
    update() {
    }
}
exports.ZigZagPathGenerator = ZigZagPathGenerator;
