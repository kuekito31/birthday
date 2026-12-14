"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageMask = void 0;
const engine_1 = require("@tsparticles/engine");
class ImageMask {
    src = "";
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "src", data.src);
    }
}
exports.ImageMask = ImageMask;
