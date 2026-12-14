"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoundsNote = void 0;
const engine_1 = require("@tsparticles/engine");
class SoundsNote {
    duration = 500;
    value = [];
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "duration", data.duration);
        (0, engine_1.loadProperty)(this, "value", data.value);
    }
}
exports.SoundsNote = SoundsNote;
