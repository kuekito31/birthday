"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParticlesRepulse = void 0;
const engine_1 = require("@tsparticles/engine");
class ParticlesRepulse extends engine_1.ValueWithRandom {
    distance = 1;
    duration = 1;
    enabled = false;
    factor = 1;
    speed = 1;
    load(data) {
        super.load(data);
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "enabled", data.enabled);
        (0, engine_1.loadRangeProperty)(this, "distance", data.distance);
        (0, engine_1.loadRangeProperty)(this, "duration", data.duration);
        (0, engine_1.loadRangeProperty)(this, "factor", data.factor);
        (0, engine_1.loadRangeProperty)(this, "speed", data.speed);
    }
}
exports.ParticlesRepulse = ParticlesRepulse;
