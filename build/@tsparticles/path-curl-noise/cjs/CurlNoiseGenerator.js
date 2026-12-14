"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurlNoiseGenerator = void 0;
const engine_1 = require("@tsparticles/engine");
const simplex_noise_1 = require("@tsparticles/simplex-noise");
const defaultOptions = {
    speed: 0.2,
    step: 250,
};
class CurlNoiseGenerator {
    options;
    #container;
    #res;
    #simplex;
    constructor(container) {
        this.#container = container;
        this.#res = engine_1.Vector.origin;
        const simplex = new simplex_noise_1.SimplexNoise();
        this.#simplex = simplex.noise2d;
        this.options = (0, engine_1.deepExtend)({}, defaultOptions);
    }
    generate(particle) {
        const pos = particle.getPosition(), { speed, step } = this.options, x = pos.x / step, y = pos.y / step, eps = 0.001, n1a = this.#simplex.noise(x, y + eps), n2a = this.#simplex.noise(x, y - eps), a = (n1a - n2a) / (engine_1.double * eps), n1b = this.#simplex.noise(x + eps, y), n2b = this.#simplex.noise(x - eps, y), b = (n1b - n2b) / (engine_1.double * eps);
        particle.velocity.x = 0;
        particle.velocity.y = 0;
        this.#res.x = speed * a;
        this.#res.y = speed * -b;
        return this.#res;
    }
    init() {
        const container = this.#container, sourceOptions = container.actualOptions.particles.move.path.options;
        this.options.seed = sourceOptions["seed"];
        this.options.speed =
            (sourceOptions["speed"] ?? defaultOptions.speed) * container.retina.pixelRatio;
        this.options.step = sourceOptions["step"] ?? defaultOptions.step;
        this.#simplex.seed(this.options.seed ?? (0, engine_1.getRandom)());
    }
    reset() {
    }
    update() {
    }
}
exports.CurlNoiseGenerator = CurlNoiseGenerator;
