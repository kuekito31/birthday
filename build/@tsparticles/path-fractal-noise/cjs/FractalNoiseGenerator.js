"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FractalNoiseGenerator = void 0;
const fractal_noise_1 = require("@tsparticles/fractal-noise");
const noise_field_1 = require("@tsparticles/noise-field");
class FractalNoiseGenerator extends noise_field_1.NoiseFieldGenerator {
    constructor(container) {
        const fractalNoise = new fractal_noise_1.FractalNoise();
        super(container, {
            noise4d: (x, y, z, w) => fractalNoise.noise4d(x, y, z, w),
            seed: seed => {
                fractalNoise.seed(seed);
            },
        });
    }
}
exports.FractalNoiseGenerator = FractalNoiseGenerator;
