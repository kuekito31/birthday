"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualParticle = void 0;
const engine_1 = require("@tsparticles/engine");
const manualDefaultPosition = 50;
class ManualParticle {
    options;
    position;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.position) {
            this.position = {
                x: data.position.x ?? manualDefaultPosition,
                y: data.position.y ?? manualDefaultPosition,
                mode: data.position.mode ?? engine_1.PixelMode.percent,
            };
        }
        if (data.options) {
            this.options = (0, engine_1.deepExtend)({}, data.options);
        }
    }
}
exports.ManualParticle = ManualParticle;
