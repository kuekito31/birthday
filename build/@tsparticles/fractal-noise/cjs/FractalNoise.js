"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FractalNoise = void 0;
const smooth_value_noise_1 = require("@tsparticles/smooth-value-noise");
const defaultOctaves = 5, defaultPersistence = 0.5, defaultLacunarity = 2;
class FractalNoise {
    #smoothValueNoise;
    constructor() {
        this.#smoothValueNoise = new smooth_value_noise_1.SmoothValueNoise();
    }
    noise2d(x, y, octaves = defaultOctaves, persistence = defaultPersistence, lacunarity = defaultLacunarity) {
        let total = 0, frequency = 1, amplitude = 1, maxValue = 0;
        for (let i = 0; i < octaves; i++) {
            total += this.#smoothValueNoise.noise2d(x * frequency, y * frequency) * amplitude;
            maxValue += amplitude;
            amplitude *= persistence;
            frequency *= lacunarity;
        }
        return total / maxValue;
    }
    noise3d(x, y, z, octaves = defaultOctaves, persistence = defaultPersistence, lacunarity = defaultLacunarity) {
        let total = 0, frequency = 1, amplitude = 1, maxValue = 0;
        for (let i = 0; i < octaves; i++) {
            total += this.#smoothValueNoise.noise3d(x * frequency, y * frequency, z * frequency) * amplitude;
            maxValue += amplitude;
            amplitude *= persistence;
            frequency *= lacunarity;
        }
        return total / maxValue;
    }
    noise4d(x, y, z, w, octaves = defaultOctaves, persistence = defaultPersistence, lacunarity = defaultLacunarity) {
        let total = 0, frequency = 1, amplitude = 1, maxValue = 0;
        for (let i = 0; i < octaves; i++) {
            total += this.#smoothValueNoise.noise4d(x * frequency, y * frequency, z * frequency, w * frequency) * amplitude;
            maxValue += amplitude;
            amplitude *= persistence;
            frequency *= lacunarity;
        }
        return total / maxValue;
    }
    seed(seed) {
        this.#smoothValueNoise.seed(seed);
    }
}
exports.FractalNoise = FractalNoise;
