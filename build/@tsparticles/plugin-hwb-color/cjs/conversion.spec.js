"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const HwbColorManager_js_1 = require("./HwbColorManager.js");
(0, vitest_1.describe)("HwbColorManager", () => {
    const manager = new HwbColorManager_js_1.HwbColorManager(), testCases = [
        { name: "red", input: { h: 0, w: 0, b: 0 }, expected: { r: 255, g: 0, b: 0 } },
        { name: "green", input: { h: 120, w: 0, b: 0 }, expected: { r: 0, g: 255, b: 0 } },
        { name: "blue", input: { h: 240, w: 0, b: 0 }, expected: { r: 0, g: 0, b: 255 } },
        { name: "yellow", input: { h: 60, w: 0, b: 0 }, expected: { r: 255, g: 255, b: 0 } },
        { name: "cyan", input: { h: 180, w: 0, b: 0 }, expected: { r: 0, g: 255, b: 255 } },
        { name: "magenta", input: { h: 300, w: 0, b: 0 }, expected: { r: 255, g: 0, b: 255 } },
        { name: "white", input: { h: 0, w: 100, b: 0 }, expected: { r: 255, g: 255, b: 255 } },
        { name: "black", input: { h: 0, w: 0, b: 100 }, expected: { r: 0, g: 0, b: 0 } },
    ];
    for (const { name, input, expected } of testCases) {
        (0, vitest_1.it)(`should convert HWB(${input.h},${input.w}%,${input.b}%) to ${name}`, () => {
            const color = { value: { hwb: input } }, result = manager.handleColor(color);
            (0, vitest_1.expect)(result).toMatchObject(expected);
        });
    }
});
