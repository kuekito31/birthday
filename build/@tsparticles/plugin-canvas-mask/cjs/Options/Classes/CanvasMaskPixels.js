"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanvasMaskPixels = void 0;
const engine_1 = require("@tsparticles/engine");
const minAlpha = 0;
class CanvasMaskPixels {
    offset = 4;
    filter = (pixel) => pixel.a > minAlpha;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.filter !== undefined) {
            if ((0, engine_1.isString)(data.filter)) {
                if (data.filter in globalThis) {
                    const filter = globalThis[data.filter];
                    if ((0, engine_1.isFunction)(filter)) {
                        this.filter = filter;
                    }
                }
            }
            else {
                this.filter = data.filter;
            }
        }
        (0, engine_1.loadProperty)(this, "offset", data.offset);
    }
}
exports.CanvasMaskPixels = CanvasMaskPixels;
