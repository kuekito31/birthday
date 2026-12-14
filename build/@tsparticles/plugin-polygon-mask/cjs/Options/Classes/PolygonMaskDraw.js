"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolygonMaskDraw = void 0;
const engine_1 = require("@tsparticles/engine");
const PolygonMaskDrawStroke_js_1 = require("./PolygonMaskDrawStroke.js");
class PolygonMaskDraw {
    enable = false;
    stroke;
    constructor(pluginManager) {
        this.stroke = new PolygonMaskDrawStroke_js_1.PolygonMaskDrawStroke(pluginManager);
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        const stroke = data.stroke;
        this.stroke.load(stroke);
    }
}
exports.PolygonMaskDraw = PolygonMaskDraw;
