"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoundsAudio = void 0;
const engine_1 = require("@tsparticles/engine");
class SoundsAudio {
    loop = false;
    source = "";
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if ((0, engine_1.isObject)(data)) {
            (0, engine_1.loadProperty)(this, "loop", data.loop);
            if (data.source !== undefined) {
                this.source = data.source;
            }
        }
        else {
            this.source = data;
        }
    }
}
exports.SoundsAudio = SoundsAudio;
