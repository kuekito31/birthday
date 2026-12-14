"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("./index.js");
const vitest_1 = require("vitest");
(0, vitest_1.describe)("FractalNoise", () => {
    (0, vitest_1.it)("is deterministic and bounded for the same seed", () => {
        const a = new index_js_1.FractalNoise(), b = new index_js_1.FractalNoise();
        a.seed(7);
        b.seed(7);
        const va = a.noise2d(0.3, 0.7);
        (0, vitest_1.expect)(Number.isFinite(va)).to.be.true;
        (0, vitest_1.expect)(va).to.equal(b.noise2d(0.3, 0.7));
        (0, vitest_1.expect)(Math.abs(va)).to.be.lessThanOrEqual(1);
    });
    (0, vitest_1.it)("changes with the seed", () => {
        const a = new index_js_1.FractalNoise(), b = new index_js_1.FractalNoise();
        a.seed(1);
        b.seed(99);
        (0, vitest_1.expect)(a.noise2d(0.3, 0.7)).to.not.equal(b.noise2d(0.3, 0.7));
    });
    (0, vitest_1.it)("supports octave parameters and 3D/4D sampling", () => {
        const n = new index_js_1.FractalNoise();
        n.seed(5);
        const values = [n.noise2d(0.1, 0.2, 3, 0.5, 2), n.noise3d(0.1, 0.2, 0.3), n.noise4d(0.1, 0.2, 0.3, 0.4)];
        for (const value of values) {
            (0, vitest_1.expect)(Number.isFinite(value)).to.be.true;
            (0, vitest_1.expect)(Math.abs(value)).to.be.lessThanOrEqual(1);
        }
    });
});
