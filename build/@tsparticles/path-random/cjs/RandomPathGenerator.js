"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RandomPathGenerator = void 0;
const engine_1 = require("@tsparticles/engine");
const minRandom = -1, maxRandom = 1;
class RandomPathGenerator {
    #res;
    constructor() {
        this.#res = engine_1.Vector.origin;
    }
    generate() {
        this.#res.x = (0, engine_1.getRandomInRange)(minRandom, maxRandom);
        this.#res.y = (0, engine_1.getRandomInRange)(minRandom, maxRandom);
        return this.#res;
    }
    init() {
    }
    reset() {
    }
    update() {
    }
}
exports.RandomPathGenerator = RandomPathGenerator;
