"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const BackgroundMaskCover_js_1 = require("./Options/Classes/BackgroundMaskCover.js");
const defaultOpacity = 1, testOpacity = 0.5, testOpacity2 = 0.8;
(0, vitest_1.describe)("BackgroundMaskCover options", () => {
    (0, vitest_1.it)("default values", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        (0, vitest_1.expect)(cover.color).to.be.undefined;
        (0, vitest_1.expect)(cover.draw).to.be.undefined;
        (0, vitest_1.expect)(cover.element).to.be.undefined;
        (0, vitest_1.expect)(cover.image).to.be.undefined;
        (0, vitest_1.expect)(cover.opacity).to.equal(defaultOpacity);
    });
    (0, vitest_1.it)("loads element as CSS selector string", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        cover.load({ element: "#myCanvas" });
        (0, vitest_1.expect)(cover.element).to.equal("#myCanvas");
    });
    (0, vitest_1.it)("loads element as HTMLCanvasElement", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover(), canvas = document.createElement("canvas");
        cover.load({ element: canvas });
        (0, vitest_1.expect)(cover.element).to.equal(canvas);
    });
    (0, vitest_1.it)("loads draw callback", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        let callCount = 0;
        const expectedCallCount = 1, testDeltaValue = 16.67;
        cover.load({
            draw: (_ctx, _delta) => {
                callCount++;
            },
        });
        (0, vitest_1.expect)(cover.draw).to.be.a("function");
        cover.draw?.({}, { value: testDeltaValue, factor: 1 });
        (0, vitest_1.expect)(callCount).to.equal(expectedCallCount);
    });
    (0, vitest_1.it)("loads legacy color option unchanged", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        cover.load({ color: "#ff0000", opacity: testOpacity });
        (0, vitest_1.expect)(cover.color).not.to.be.undefined;
        (0, vitest_1.expect)(cover.color?.value).to.equal("#ff0000");
        (0, vitest_1.expect)(cover.opacity).to.equal(testOpacity);
    });
    (0, vitest_1.it)("loads legacy image option unchanged", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        cover.load({ image: "https://example.com/bg.png" });
        (0, vitest_1.expect)(cover.image).to.equal("https://example.com/bg.png");
    });
    (0, vitest_1.it)("preserves existing values when loading undefined", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        cover.load({
            element: "#bg",
            draw: (_ctx, _delta) => {
            },
        });
        (0, vitest_1.expect)(cover.element).to.equal("#bg");
        (0, vitest_1.expect)(cover.draw).to.be.a("function");
        cover.load({ element: undefined, draw: undefined });
        (0, vitest_1.expect)(cover.element).to.equal("#bg");
    });
    (0, vitest_1.it)("handles null data gracefully", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        cover.load(null);
        (0, vitest_1.expect)(cover.color).to.be.undefined;
        (0, vitest_1.expect)(cover.draw).to.be.undefined;
        (0, vitest_1.expect)(cover.element).to.be.undefined;
        (0, vitest_1.expect)(cover.image).to.be.undefined;
        (0, vitest_1.expect)(cover.opacity).to.equal(defaultOpacity);
    });
    (0, vitest_1.it)("loads all fields together", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover(), canvas = document.createElement("canvas");
        cover.load({
            color: "#00ff00",
            draw: () => {
            },
            element: canvas,
            image: "bg.png",
            opacity: testOpacity2,
        });
        (0, vitest_1.expect)(cover.color?.value).to.equal("#00ff00");
        (0, vitest_1.expect)(cover.draw).to.be.a("function");
        (0, vitest_1.expect)(cover.element).to.equal(canvas);
        (0, vitest_1.expect)(cover.image).to.equal("bg.png");
        (0, vitest_1.expect)(cover.opacity).to.equal(testOpacity2);
    });
    (0, vitest_1.it)("element defaults to undefined after load with no element", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        cover.load({ color: "#fff", opacity: defaultOpacity });
        (0, vitest_1.expect)(cover.element).to.be.undefined;
        (0, vitest_1.expect)(cover.draw).to.be.undefined;
    });
});
