"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LightArea = void 0;
const engine_1 = require("@tsparticles/engine");
const LightGradient_js_1 = require("./LightGradient.js");
class LightArea {
    gradient = new LightGradient_js_1.LightGradient();
    radius = 1000;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.gradient.load(data.gradient);
        (0, engine_1.loadProperty)(this, "radius", data.radius);
    }
}
exports.LightArea = LightArea;
