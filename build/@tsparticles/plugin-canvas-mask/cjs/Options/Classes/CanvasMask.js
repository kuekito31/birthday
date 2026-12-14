"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanvasMask = void 0;
const engine_1 = require("@tsparticles/engine");
const CanvasMaskOverride_js_1 = require("./CanvasMaskOverride.js");
const CanvasMaskPixels_js_1 = require("./CanvasMaskPixels.js");
const ImageMask_js_1 = require("./ImageMask.js");
const TextMask_js_1 = require("./TextMask.js");
class CanvasMask {
    element;
    enable = false;
    image;
    override = new CanvasMaskOverride_js_1.CanvasMaskOverride();
    pixels = new CanvasMaskPixels_js_1.CanvasMaskPixels();
    position;
    scale = 1;
    selector;
    text;
    constructor() {
        this.position = {
            x: 50,
            y: 50,
        };
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.element !== undefined && data.element instanceof HTMLCanvasElement) {
            this.element = data.element;
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        if (data.image) {
            this.image ??= new ImageMask_js_1.ImageMask();
            this.image.load(data.image);
        }
        this.pixels.load(data.pixels);
        if (data.position) {
            this.position = {
                x: data.position.x ?? this.position.x,
                y: data.position.y ?? this.position.y,
            };
        }
        this.override.load(data.override);
        (0, engine_1.loadProperty)(this, "scale", data.scale);
        (0, engine_1.loadProperty)(this, "selector", data.selector);
        if (data.text) {
            this.text ??= new TextMask_js_1.TextMask();
            this.text.load(data.text);
        }
    }
}
exports.CanvasMask = CanvasMask;
