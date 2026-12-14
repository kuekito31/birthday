"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Responsive = void 0;
const engine_1 = require("@tsparticles/engine");
const ResponsiveMode_js_1 = require("../../ResponsiveMode.js");
const preserveElementReference = (source, destination) => {
    if (typeof source !== "object" || source === null || typeof destination !== "object" || destination === null) {
        return;
    }
    const element = source.element;
    if (element !== undefined && typeof element !== "string") {
        destination.element = element;
    }
};
class Responsive {
    maxWidth = Infinity;
    mode = ResponsiveMode_js_1.ResponsiveMode.canvas;
    options = {};
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (!(0, engine_1.isNull)(data.maxWidth)) {
            this.maxWidth = data.maxWidth;
        }
        if (!(0, engine_1.isNull)(data.mode)) {
            if (data.mode === ResponsiveMode_js_1.ResponsiveMode.screen) {
                this.mode = ResponsiveMode_js_1.ResponsiveMode.screen;
            }
            else {
                this.mode = ResponsiveMode_js_1.ResponsiveMode.canvas;
            }
        }
        if (!(0, engine_1.isNull)(data.options)) {
            const options = (0, engine_1.deepExtend)({}, data.options), sourceBackgroundMask = data.options["backgroundMask"], copiedBackgroundMask = options["backgroundMask"];
            preserveElementReference(data.options.background, options.background);
            preserveElementReference(sourceBackgroundMask?.cover, copiedBackgroundMask?.cover);
            this.options = options;
        }
    }
}
exports.Responsive = Responsive;
