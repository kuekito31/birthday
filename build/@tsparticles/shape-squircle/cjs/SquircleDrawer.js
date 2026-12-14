"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SquircleDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const Utils_js_1 = require("./Utils.js");
class SquircleDrawer {
    draw(data) {
        (0, Utils_js_1.drawSquircle)(data);
    }
    particleInit(_container, particle) {
        const shapeData = particle.shapeData;
        particle.squircleExponent = (0, engine_1.getRangeValue)(shapeData?.exponent ?? Utils_js_1.defaultExponent);
        particle.squircleSteps = (0, engine_1.getRangeValue)(shapeData?.steps ?? Utils_js_1.defaultSteps);
    }
}
exports.SquircleDrawer = SquircleDrawer;
