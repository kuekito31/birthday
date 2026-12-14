"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanvasMaskOverride = void 0;
const engine_1 = require("@tsparticles/engine");
class CanvasMaskOverride {
    color = true;
    opacity = false;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "color", data.color);
        (0, engine_1.loadProperty)(this, "opacity", data.opacity);
    }
}
exports.CanvasMaskOverride = CanvasMaskOverride;
