"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanvasMaskPluginInstance = void 0;
const canvas_utils_1 = require("@tsparticles/canvas-utils");
const engine_1 = require("@tsparticles/engine");
const utils_js_1 = require("./utils.js");
class CanvasMaskPluginInstance {
    #container;
    constructor(container) {
        this.#container = container;
    }
    async init() {
        const container = this.#container, options = container.actualOptions.canvasMask;
        if (!options?.enable) {
            return;
        }
        let pixelData = {
            pixels: [],
            height: 0,
            width: 0,
        };
        const offset = options.pixels.offset;
        if (options.image) {
            const url = options.image.src;
            if (!url) {
                return;
            }
            pixelData = await (0, canvas_utils_1.getImageData)(url, offset, container.canvas.render.settings);
        }
        else if (options.text) {
            const textOptions = options.text, data = (0, canvas_utils_1.getTextData)(textOptions, offset, textOptions.fill, container.canvas.render.settings);
            if ((0, engine_1.isNull)(data)) {
                return;
            }
            pixelData = data;
        }
        else if (options.element ?? options.selector) {
            const canvas = options.element ?? (options.selector && (0, engine_1.safeDocument)().querySelector(options.selector));
            if (!canvas) {
                return;
            }
            const context = canvas.getContext("2d", container.canvas.render.settings);
            if (!context) {
                return;
            }
            pixelData = (0, canvas_utils_1.getCanvasImageData)(context, canvas, offset);
        }
        (0, utils_js_1.addParticlesFromCanvasPixels)(container, pixelData, options.position, options.scale, options.override, options.pixels.filter);
    }
}
exports.CanvasMaskPluginInstance = CanvasMaskPluginInstance;
