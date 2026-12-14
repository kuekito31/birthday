"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MotionReduce = void 0;
const engine_1 = require("@tsparticles/engine");
class MotionReduce {
    factor = 4;
    value = true;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "factor", data.factor);
        (0, engine_1.loadProperty)(this, "value", data.value);
    }
}
exports.MotionReduce = MotionReduce;
