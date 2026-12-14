"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const BackgroundMask_js_1 = require("./Options/Classes/BackgroundMask.js");
const BackgroundMaskCover_js_1 = require("./Options/Classes/BackgroundMaskCover.js");
const testOpacity = 0.8, fullOpacity = 1, half = 0.5;
(0, vitest_1.describe)("BackgroundMask integration", () => {
    (0, vitest_1.it)("BackgroundMask options route covers to BackgroundMaskCover", () => {
        const mask = new BackgroundMask_js_1.BackgroundMask(), element = "#myCanvas";
        mask.load({
            enable: true,
            cover: { element, opacity: testOpacity },
        });
        (0, vitest_1.expect)(mask.cover.element).to.equal(element);
        (0, vitest_1.expect)(mask.cover.opacity).to.equal(testOpacity);
        (0, vitest_1.expect)(mask.enable).to.equal(true);
        (0, vitest_1.expect)(mask.composite).to.equal("destination-out");
    });
    (0, vitest_1.it)("BackgroundMask with both element and draw works", () => {
        const mask = new BackgroundMask_js_1.BackgroundMask(), canvas = document.createElement("canvas");
        mask.load({
            enable: true,
            cover: {
                element: canvas,
                draw: () => {
                },
                opacity: fullOpacity,
            },
        });
        (0, vitest_1.expect)(mask.cover.element).to.equal(canvas);
        (0, vitest_1.expect)(mask.cover.draw).to.be.a("function");
        (0, vitest_1.expect)(mask.cover.opacity).to.equal(fullOpacity);
    });
    (0, vitest_1.it)("BackgroundMaskCover element accepts direct HTMLCanvasElement reference", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover(), canvas = document.createElement("canvas");
        cover.load({ element: canvas });
        (0, vitest_1.expect)(cover.element).to.equal(canvas);
        (0, vitest_1.expect)(cover.element).to.be.instanceOf(HTMLCanvasElement);
    });
    (0, vitest_1.it)("BackgroundMaskCover element accepts OffscreenCanvas (type-only test)", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        cover.load({ element: "#offscreen-selector" });
        (0, vitest_1.expect)(cover.element).to.equal("#offscreen-selector");
    });
    (0, vitest_1.it)("BackgroundMask preserves legacy image option alongside new fields", () => {
        const cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
        cover.load({
            color: "#000",
            image: "bg.png",
            opacity: half,
            element: document.createElement("canvas"),
        });
        (0, vitest_1.expect)(cover.color?.value).to.equal("#000");
        (0, vitest_1.expect)(cover.image).to.equal("bg.png");
        (0, vitest_1.expect)(cover.opacity).to.equal(half);
        (0, vitest_1.expect)(cover.element).to.be.instanceOf(HTMLCanvasElement);
    });
});
