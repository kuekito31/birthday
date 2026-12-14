"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrailPluginInstance = void 0;
const engine_1 = require("@tsparticles/engine");
const minimumLength = 0;
class TrailPluginInstance {
    layer = engine_1.DrawLayer.PluginContent;
    #container;
    #pluginManager;
    #trailFill;
    constructor(pluginManager, container) {
        this.#container = container;
        this.#pluginManager = pluginManager;
    }
    canvasClear() {
        const container = this.#container, trail = container.actualOptions.trail, trailFill = this.#trailFill;
        if (!trail?.enable || !trailFill || trail.length <= minimumLength) {
            return false;
        }
        let handled = false;
        const canvas = container.canvas;
        if (trailFill.color) {
            canvas.render.paintBase((0, engine_1.getStyleFromRgb)(trailFill.color, container.hdr, trailFill.opacity, container.peakNits, container.hdrMode));
            handled = true;
        }
        else if (trailFill.image) {
            canvas.render.paintImage(trailFill.image, trailFill.opacity);
            handled = true;
        }
        return handled;
    }
    async init() {
        try {
            await this.#initTrail();
        }
        catch (e) {
            (0, engine_1.getLogger)().error(e);
        }
    }
    async #initTrail() {
        const options = this.#container.actualOptions, trail = options.trail;
        if (!trail?.enable) {
            return;
        }
        const trailFill = trail.fill, opacity = engine_1.inverseFactorNumerator / trail.length;
        if (trailFill.color) {
            const fillColor = (0, engine_1.rangeColorToRgb)(this.#pluginManager, trailFill.color);
            if (!fillColor) {
                return;
            }
            this.#trailFill = {
                color: {
                    ...fillColor,
                },
                opacity,
            };
        }
        else {
            await new Promise((resolve, reject) => {
                if (!trailFill.image) {
                    return;
                }
                const img = (0, engine_1.safeDocument)().createElement("img");
                img.addEventListener("load", () => {
                    this.#trailFill = {
                        image: img,
                        opacity,
                    };
                    resolve();
                });
                img.addEventListener("error", evt => {
                    (0, engine_1.getLogger)().error(evt);
                    reject(new Error("Error loading image"));
                });
                img.src = trailFill.image;
            });
        }
    }
}
exports.TrailPluginInstance = TrailPluginInstance;
