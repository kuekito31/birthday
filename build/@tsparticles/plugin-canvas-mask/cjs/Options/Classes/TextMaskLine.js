"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextMaskLine = void 0;
const engine_1 = require("@tsparticles/engine");
class TextMaskLine {
    separator = "\n";
    spacing = 10;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "separator", data.separator);
        (0, engine_1.loadProperty)(this, "spacing", data.spacing);
    }
}
exports.TextMaskLine = TextMaskLine;
