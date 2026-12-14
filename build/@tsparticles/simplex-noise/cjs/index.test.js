"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("./index.js");
const vitest_1 = require("vitest");
(0, vitest_1.describe)("SimplexNoise", () => {
    (0, vitest_1.it)("returns deterministic 2D values for a fixed seed", () => {
        const a = new index_js_1.SimplexNoise(), b = new index_js_1.SimplexNoise();
        a.noise2d.seed(1234);
        b.noise2d.seed(1234);
        const va = a.noise2d.noise(0.5, 0.75), vb = b.noise2d.noise(0.5, 0.75);
        (0, vitest_1.expect)(Number.isFinite(va)).to.be.true;
        (0, vitest_1.expect)(va).to.equal(vb);
        (0, vitest_1.expect)(Math.abs(va)).to.be.lessThanOrEqual(1);
    });
    (0, vitest_1.it)("produces different values for different seeds", () => {
        const a = new index_js_1.SimplexNoise(), b = new index_js_1.SimplexNoise();
        a.noise2d.seed(1);
        b.noise2d.seed(2);
        (0, vitest_1.expect)(a.noise2d.noise(0.33, 0.66)).to.not.equal(b.noise2d.noise(0.33, 0.66));
    });
    (0, vitest_1.it)("supports bounded 3D and 4D sampling", () => {
        const n = new index_js_1.SimplexNoise(), samples = [
            [0.1, 0.2, 0.3, 0.4],
            [0.5, 0.5, 0.5, 0.5],
        ];
        n.noise3d.seed(42);
        n.noise4d.seed(42);
        for (const [x, y, z, w] of samples) {
            (0, vitest_1.expect)(Math.abs(n.noise3d.noise(x, y, z))).to.be.lessThanOrEqual(1);
            (0, vitest_1.expect)(Math.abs(n.noise4d.noise(x, y, z, w))).to.be.lessThanOrEqual(1);
        }
    });
});
