"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const HsvColorManager_js_1 = require("./HsvColorManager.js");
(0, vitest_1.describe)("HsvColorManager", () => {
    const manager = new HsvColorManager_js_1.HsvColorManager(), testCases = [
        { name: "red", input: { h: 0, s: 100, v: 100 }, expected: { r: 255, g: 0, b: 0 } },
        { name: "green", input: { h: 120, s: 100, v: 100 }, expected: { r: 0, g: 255, b: 0 } },
        { name: "blue", input: { h: 240, s: 100, v: 100 }, expected: { r: 0, g: 0, b: 255 } },
        { name: "yellow", input: { h: 60, s: 100, v: 100 }, expected: { r: 255, g: 255, b: 0 } },
        { name: "cyan", input: { h: 180, s: 100, v: 100 }, expected: { r: 0, g: 255, b: 255 } },
        { name: "magenta", input: { h: 300, s: 100, v: 100 }, expected: { r: 255, g: 0, b: 255 } },
        { name: "white", input: { h: 0, s: 0, v: 100 }, expected: { r: 255, g: 255, b: 255 } },
        { name: "black", input: { h: 0, s: 0, v: 0 }, expected: { r: 0, g: 0, b: 0 } },
    ];
    for (const { name, input, expected } of testCases) {
        (0, vitest_1.it)(`should convert HSV(${input.h}°,${input.s}%,${input.v}%) to ${name}`, () => {
            const result = manager.handleColor({ value: input });
            (0, vitest_1.expect)(result).toMatchObject(expected);
        });
    }
});
