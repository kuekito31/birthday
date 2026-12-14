"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradientColorOpacity = void 0;
const engine_1 = require("@tsparticles/engine");
const GradientColorOpacityAnimation_js_1 = require("./GradientColorOpacityAnimation.js");
class GradientColorOpacity {
    animation = new GradientColorOpacityAnimation_js_1.GradientColorOpacityAnimation();
    value = 0;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.animation.load(data.animation);
        (0, engine_1.loadRangeProperty)(this, "value", data.value);
    }
}
exports.GradientColorOpacity = GradientColorOpacity;
