"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("./index.js");
const vitest_1 = require("vitest");
(0, vitest_1.describe)("SmoothValueNoise", () => {
    (0, vitest_1.it)("returns deterministic bounded values for the same seed", () => {
        const a = new index_js_1.SmoothValueNoise(), b = new index_js_1.SmoothValueNoise();
        a.seed(3);
        b.seed(3);
        const va = a.noise2d(0.4, 0.6);
        (0, vitest_1.expect)(Number.isFinite(va)).to.be.true;
        (0, vitest_1.expect)(va).to.equal(b.noise2d(0.4, 0.6));
        (0, vitest_1.expect)(Math.abs(va)).to.be.lessThanOrEqual(1);
    });
    (0, vitest_1.it)("changes with the seed", () => {
        const a = new index_js_1.SmoothValueNoise(), b = new index_js_1.SmoothValueNoise();
        a.seed(1);
        b.seed(2);
        (0, vitest_1.expect)(a.noise2d(0.4, 0.6)).to.not.equal(b.noise2d(0.4, 0.6));
    });
    (0, vitest_1.it)("supports bounded 3D and 4D sampling", () => {
        const n = new index_js_1.SmoothValueNoise();
        n.seed(11);
        for (const value of [n.noise3d(0.1, 0.2, 0.3), n.noise4d(0.1, 0.2, 0.3, 0.4)]) {
            (0, vitest_1.expect)(Number.isFinite(value)).to.be.true;
            (0, vitest_1.expect)(Math.abs(value)).to.be.lessThanOrEqual(1);
        }
    });
});
