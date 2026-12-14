"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackgroundMaskPluginInstance = void 0;
const engine_1 = require("@tsparticles/engine");
class BackgroundMaskPluginInstance {
    layer = engine_1.DrawLayer.BackgroundMask;
    #container;
    #coverColorStyle;
    #coverImage;
    #defaultCompositeValue;
    #maskElement;
    #maskWarnings = new Set();
    #pluginManager;
    constructor(pluginManager, container) {
        this.#pluginManager = pluginManager;
        this.#container = container;
    }
    canvasClear() {
        const backgroundMask = this.#container.actualOptions.backgroundMask;
        if (!backgroundMask?.enable) {
            return false;
        }
        this.#container.canvas.render.canvasClear();
        return true;
    }
    canvasPaint() {
        const { backgroundMask } = this.#container.actualOptions;
        if (!backgroundMask?.enable) {
            return false;
        }
        const canvas = this.#container.canvas, cover = backgroundMask.cover;
        let dynamicUsed = false;
        const maskElement = this.#maskElement;
        if (maskElement) {
            dynamicUsed = true;
            canvas.render.draw(ctx => {
                const previousAlpha = ctx.globalAlpha;
                ctx.globalAlpha = cover.opacity;
                try {
                    ctx.drawImage(maskElement, engine_1.originPoint.x, engine_1.originPoint.y, canvas.size.width, canvas.size.height);
                }
                catch {
                    this.#maskWarnOnce("mask-element-draw-error", "Error drawing background mask cover element onto canvas");
                }
                ctx.globalAlpha = previousAlpha;
            });
        }
        if (cover.draw) {
            dynamicUsed = true;
            const drawFn = cover.draw;
            canvas.render.draw(ctx => {
                try {
                    drawFn(ctx, { value: 0, factor: 1 });
                }
                catch {
                    this.#maskWarnOnce("mask-draw-error", "Error in mask cover.draw callback");
                }
            });
        }
        if (!dynamicUsed) {
            if (this.#coverImage) {
                canvas.render.paintImage(this.#coverImage.image, this.#coverImage.opacity);
            }
            else {
                canvas.render.paintBase(this.#coverColorStyle);
            }
        }
        return true;
    }
    destroy() {
        this.#maskElement = null;
        this.#maskWarnings.clear();
    }
    drawSettingsCleanup(context) {
        if (!this.#defaultCompositeValue) {
            return;
        }
        context.globalCompositeOperation = this.#defaultCompositeValue;
    }
    drawSettingsSetup(context) {
        const previousComposite = context.globalCompositeOperation, backgroundMask = this.#container.actualOptions.backgroundMask;
        this.#defaultCompositeValue = previousComposite;
        context.globalCompositeOperation = backgroundMask?.enable ? backgroundMask.composite : previousComposite;
    }
    async init() {
        this.#maskWarnings.clear();
        await this.#initCover();
        this.#resolveMaskElement();
    }
    #initCover = async () => {
        const options = this.#container.actualOptions, cover = options.backgroundMask?.cover, color = cover?.color;
        if (color) {
            const coverRgb = (0, engine_1.rangeColorToRgb)(this.#pluginManager, color);
            if (coverRgb) {
                const coverColor = {
                    ...coverRgb,
                    a: cover.opacity,
                };
                this.#coverColorStyle = (0, engine_1.getStyleFromRgb)(coverColor, this.#container.hdr, coverColor.a, this.#container.peakNits, this.#container.hdrMode);
            }
        }
        else if (cover?.image) {
            const coverImage = cover.image;
            await new Promise((resolve, reject) => {
                const img = (0, engine_1.safeDocument)().createElement("img");
                img.addEventListener("load", () => {
                    this.#coverImage = {
                        image: img,
                        opacity: cover.opacity,
                    };
                    resolve();
                });
                img.addEventListener("error", () => {
                    reject(new Error("Error loading image"));
                });
                img.src = coverImage;
            });
        }
    };
    #isSupportedMaskElement = (element) => (typeof HTMLCanvasElement !== "undefined" && element instanceof HTMLCanvasElement) ||
        (typeof OffscreenCanvas !== "undefined" && element instanceof OffscreenCanvas) ||
        (typeof HTMLVideoElement !== "undefined" && element instanceof HTMLVideoElement) ||
        (typeof HTMLImageElement !== "undefined" && element instanceof HTMLImageElement);
    #maskWarnOnce = (key, message) => {
        if (this.#maskWarnings.has(key)) {
            return;
        }
        this.#maskWarnings.add(key);
        (0, engine_1.getLogger)().warning(`[tsParticles BackgroundMask] ${message}`);
    };
    #resolveMaskElement = () => {
        const cover = this.#container.actualOptions.backgroundMask?.cover;
        this.#maskElement = null;
        if (!cover?.element) {
            return;
        }
        if (typeof cover.element === "string") {
            if (typeof document !== "undefined") {
                let node;
                try {
                    node = document.querySelector(cover.element);
                }
                catch {
                    this.#maskWarnOnce("mask-element-invalid-selector", `Mask cover element selector "${cover.element}" is invalid`);
                    return;
                }
                if (node && this.#isSupportedMaskElement(node)) {
                    this.#maskElement = node;
                }
                else if (node) {
                    this.#maskWarnOnce("mask-element-not-supported", `Mask cover element "${cover.element}" matched a non-drawable element (expected canvas, video, or img)`);
                }
                else {
                    this.#maskWarnOnce("mask-element-not-found", `Mask cover element selector "${cover.element}" not found in the DOM`);
                }
            }
        }
        else if (this.#isSupportedMaskElement(cover.element)) {
            this.#maskElement = cover.element;
        }
    };
}
exports.BackgroundMaskPluginInstance = BackgroundMaskPluginInstance;
