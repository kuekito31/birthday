"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradientColorOpacityAnimation = void 0;
const engine_1 = require("@tsparticles/engine");
class GradientColorOpacityAnimation {
    count = 0;
    decay = 0;
    delay = 0;
    enable = false;
    speed = 0;
    startValue = engine_1.StartValueType.random;
    sync = false;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadRangeProperty)(this, "count", data.count);
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadRangeProperty)(this, "speed", data.speed);
        (0, engine_1.loadProperty)(this, "sync", data.sync);
        (0, engine_1.loadProperty)(this, "startValue", data.startValue);
        (0, engine_1.loadRangeProperty)(this, "decay", data.decay);
        (0, engine_1.loadRangeProperty)(this, "delay", data.delay);
    }
}
exports.GradientColorOpacityAnimation = GradientColorOpacityAnimation;
