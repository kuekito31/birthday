"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("./index.js");
const vitest_1 = require("vitest");
class TestNoiseFieldGenerator extends index_js_1.NoiseFieldGenerator {
    constructor(container, noiseGen) {
        super(container, noiseGen);
    }
}
const noiseGen = {
    noise4d: () => 0,
    seed: () => { },
}, container = {};
(0, vitest_1.describe)("NoiseFieldGenerator", () => {
    (0, vitest_1.it)("returns the origin when the field is empty", () => {
        const generator = new TestNoiseFieldGenerator(container, noiseGen), particle = { getPosition: () => ({ x: 0, y: 0, z: 0 }) }, res = generator.generate(particle);
        (0, vitest_1.expect)(res.x).to.equal(0);
        (0, vitest_1.expect)(res.y).to.equal(0);
    });
    (0, vitest_1.it)("has an inert reset", () => {
        const generator = new TestNoiseFieldGenerator(container, noiseGen);
        (0, vitest_1.expect)(() => generator.reset()).to.not.throw();
    });
    (0, vitest_1.it)("starts with an empty field and zero noise weight", () => {
        const generator = new TestNoiseFieldGenerator(container, noiseGen);
        (0, vitest_1.expect)(generator.field.length).to.equal(0);
        (0, vitest_1.expect)(generator.noiseW).to.equal(0);
    });
});
