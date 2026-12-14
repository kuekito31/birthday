"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InteractivityParticleOptions = void 0;
const engine_1 = require("@tsparticles/engine");
class InteractivityParticleOptions {
    options;
    pauseOnStop = false;
    replaceCursor = false;
    stopDelay = 0;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.options !== undefined) {
            this.options = (0, engine_1.deepExtend)({}, data.options);
        }
        (0, engine_1.loadProperty)(this, "replaceCursor", data.replaceCursor);
        (0, engine_1.loadProperty)(this, "pauseOnStop", data.pauseOnStop);
        (0, engine_1.loadProperty)(this, "stopDelay", data.stopDelay);
    }
}
exports.InteractivityParticleOptions = InteractivityParticleOptions;
