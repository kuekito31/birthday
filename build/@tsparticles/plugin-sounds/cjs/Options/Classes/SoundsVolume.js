"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoundsVolume = void 0;
const engine_1 = require("@tsparticles/engine");
class SoundsVolume {
    max = 100;
    min = 0;
    step = 10;
    value = 100;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if ((0, engine_1.isObject)(data)) {
            (0, engine_1.loadProperty)(this, "max", data.max);
            (0, engine_1.loadProperty)(this, "min", data.min);
            (0, engine_1.loadProperty)(this, "step", data.step);
            if (data.value !== undefined) {
                this.value = data.value;
            }
        }
        else {
            this.value = data;
        }
    }
}
exports.SoundsVolume = SoundsVolume;
