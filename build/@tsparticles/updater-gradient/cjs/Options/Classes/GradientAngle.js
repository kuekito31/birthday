"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradientAngle = void 0;
const engine_1 = require("@tsparticles/engine");
const GradientAngleAnimation_js_1 = require("./GradientAngleAnimation.js");
class GradientAngle {
    animation = new GradientAngleAnimation_js_1.GradientAngleAnimation();
    direction = engine_1.RotateDirection.clockwise;
    value = 0;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.animation.load(data.animation);
        (0, engine_1.loadRangeProperty)(this, "value", data.value);
        (0, engine_1.loadProperty)(this, "direction", data.direction);
    }
}
exports.GradientAngle = GradientAngle;
