"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FontTextMask = void 0;
const engine_1 = require("@tsparticles/engine");
class FontTextMask {
    family = "sans-serif";
    size = 100;
    style = "";
    variant = "";
    weight = "";
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "family", data.family);
        (0, engine_1.loadProperty)(this, "size", data.size);
        (0, engine_1.loadProperty)(this, "style", data.style);
        (0, engine_1.loadProperty)(this, "variant", data.variant);
        (0, engine_1.loadProperty)(this, "weight", data.weight);
    }
}
exports.FontTextMask = FontTextMask;
