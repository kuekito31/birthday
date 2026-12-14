"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradientAngleAnimation = void 0;
const engine_1 = require("@tsparticles/engine");
class GradientAngleAnimation {
    count = 0;
    decay = 0;
    delay = 0;
    enable = false;
    speed = 0;
    sync = false;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadRangeProperty)(this, "count", data.count);
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadRangeProperty)(this, "speed", data.speed);
        (0, engine_1.loadRangeProperty)(this, "decay", data.decay);
        (0, engine_1.loadRangeProperty)(this, "delay", data.delay);
        (0, engine_1.loadProperty)(this, "sync", data.sync);
    }
}
exports.GradientAngleAnimation = GradientAngleAnimation;
