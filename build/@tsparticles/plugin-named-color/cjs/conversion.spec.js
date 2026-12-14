"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const NamedColorManager_js_1 = require("./NamedColorManager.js");
(0, vitest_1.describe)("NamedColorManager", () => {
    const manager = new NamedColorManager_js_1.NamedColorManager(), testCases = [
        { name: "red", input: "red", expected: { r: 255, g: 0, b: 0 } },
        { name: "green", input: "lime", expected: { r: 0, g: 255, b: 0 } },
        { name: "blue", input: "blue", expected: { r: 0, g: 0, b: 255 } },
        { name: "yellow", input: "yellow", expected: { r: 255, g: 255, b: 0 } },
        { name: "cyan", input: "aqua", expected: { r: 0, g: 255, b: 255 } },
        { name: "magenta", input: "fuchsia", expected: { r: 255, g: 0, b: 255 } },
        { name: "white", input: "white", expected: { r: 255, g: 255, b: 255 } },
        { name: "black", input: "black", expected: { r: 0, g: 0, b: 0 } },
    ];
    for (const { name, input, expected } of testCases) {
        (0, vitest_1.it)(`should convert "${input}" to ${name}`, () => {
            const result = manager.handleColor({ value: input });
            (0, vitest_1.expect)(result).toMatchObject(expected);
        });
    }
});
