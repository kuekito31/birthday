"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimatableGradient = void 0;
const engine_1 = require("@tsparticles/engine");
const AnimatableGradientColor_js_1 = require("./AnimatableGradientColor.js");
const GradientAngle_js_1 = require("./GradientAngle.js");
class AnimatableGradient {
    angle = new GradientAngle_js_1.GradientAngle();
    colors = [];
    type = engine_1.GradientType.random;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.angle.load(data.angle);
        if (data.colors !== undefined) {
            this.colors = data.colors.map(s => {
                const tmp = new AnimatableGradientColor_js_1.AnimatableGradientColor();
                tmp.load(s);
                return tmp;
            });
        }
        (0, engine_1.loadProperty)(this, "type", data.type);
    }
}
exports.AnimatableGradient = AnimatableGradient;
