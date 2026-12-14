"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PerlinNoiseGenerator = void 0;
const noise_field_1 = require("@tsparticles/noise-field");
const perlin_noise_1 = require("@tsparticles/perlin-noise");
class PerlinNoiseGenerator extends noise_field_1.NoiseFieldGenerator {
    constructor(container) {
        const perlinNoise = new perlin_noise_1.PerlinNoise();
        super(container, {
            noise4d: (x, y, z, w) => perlinNoise.noise4d(x, y, z, w),
            seed: seed => {
                perlinNoise.seed(seed);
            },
        });
    }
}
exports.PerlinNoiseGenerator = PerlinNoiseGenerator;
