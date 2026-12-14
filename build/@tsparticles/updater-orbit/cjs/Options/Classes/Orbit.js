"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Orbit = void 0;
const engine_1 = require("@tsparticles/engine");
const OrbitRotation_js_1 = require("./OrbitRotation.js");
class Orbit {
    animation = new engine_1.AnimationOptions();
    color;
    enable = false;
    opacity = 1;
    radius;
    rotation = new OrbitRotation_js_1.OrbitRotation();
    width = 1;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.animation.load(data.animation);
        this.rotation.load(data.rotation);
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadRangeProperty)(this, "opacity", data.opacity);
        (0, engine_1.loadRangeProperty)(this, "width", data.width);
        (0, engine_1.loadRangeProperty)(this, "radius", data.radius);
        if (data.color !== undefined) {
            this.color = engine_1.OptionsColor.create(this.color, data.color);
        }
    }
}
exports.Orbit = Orbit;
