"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimplexNoiseGenerator = void 0;
const noise_field_1 = require("@tsparticles/noise-field");
const simplex_noise_1 = require("@tsparticles/simplex-noise");
class SimplexNoiseGenerator extends noise_field_1.NoiseFieldGenerator {
    constructor(container) {
        const simplex = new simplex_noise_1.SimplexNoise();
        super(container, {
            noise4d: (x, y, z, w) => simplex.noise4d.noise(x, y, z, w),
            seed: seed => {
                simplex.noise4d.seed(seed);
            },
        });
    }
}
exports.SimplexNoiseGenerator = SimplexNoiseGenerator;
