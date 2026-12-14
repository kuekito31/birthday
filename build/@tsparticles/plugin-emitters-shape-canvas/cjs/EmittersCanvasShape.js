"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmittersCanvasShape = void 0;
const engine_1 = require("@tsparticles/engine");
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const canvas_utils_1 = require("@tsparticles/canvas-utils");
const maxRetries = 100;
class EmittersCanvasShape extends plugin_emitters_1.EmitterShapeBase {
    filter;
    pixelData;
    scale;
    #container;
    constructor(container, position, size, fill, options) {
        super(position, size, fill, options);
        this.#container = container;
        const filter = options.filter, minAlpha = 0;
        let filterFunc = (pixel) => pixel.a > minAlpha;
        if ((0, engine_1.isString)(filter)) {
            if (filter in globalThis) {
                const wndFilter = globalThis[filter];
                if ((0, engine_1.isFunction)(wndFilter)) {
                    filterFunc = wndFilter;
                }
            }
        }
        else {
            filterFunc = filter;
        }
        this.filter = filterFunc;
        this.scale = options.scale;
        this.pixelData = {
            pixels: [],
            height: 0,
            width: 0,
        };
    }
    async init() {
        let pixelData;
        const options = this.options, selector = options.selector, pixels = options.pixels, image = options.image, element = options.element, text = options.text, offset = pixels.offset;
        if (image) {
            const url = image.src;
            if (!url) {
                return;
            }
            pixelData = await (0, canvas_utils_1.getImageData)(url, offset, this.#container.canvas.render.settings);
        }
        else if (element ?? selector) {
            const canvas = element ?? (selector && (0, engine_1.safeDocument)().querySelector(selector));
            if (!canvas) {
                return;
            }
            const context = canvas.getContext("2d", this.#container.canvas.render.settings);
            if (!context) {
                return;
            }
            pixelData = (0, canvas_utils_1.getCanvasImageData)(context, canvas, offset);
        }
        else {
            const data = (0, canvas_utils_1.getTextData)(text, offset, this.fill, this.#container.canvas.render.settings);
            if ((0, engine_1.isNull)(data)) {
                return;
            }
            pixelData = data;
        }
        this.pixelData = pixelData;
    }
    randomPosition() {
        const { height, width } = this.pixelData, data = this.pixelData, position = this.position, scale = this.scale, positionOffset = {
            x: position.x - width * scale * engine_1.half,
            y: position.y - height * scale * engine_1.half,
        };
        for (let i = 0; i < maxRetries; i++) {
            const nextIndex = Math.floor((0, engine_1.getRandom)() * width * height), pixelPos = {
                x: nextIndex % width,
                y: Math.floor(nextIndex / width),
            }, row = data.pixels[pixelPos.y];
            if (!row) {
                continue;
            }
            const pixel = row[pixelPos.x];
            if (!pixel) {
                continue;
            }
            const shouldCreateParticle = this.filter(pixel);
            if (!shouldCreateParticle) {
                continue;
            }
            return {
                position: {
                    x: pixelPos.x * scale + positionOffset.x,
                    y: pixelPos.y * scale + positionOffset.y,
                },
                color: { ...pixel },
                opacity: pixel.a,
            };
        }
        return null;
    }
    resize(position, size) {
        super.resize(position, size);
    }
}
exports.EmittersCanvasShape = EmittersCanvasShape;
