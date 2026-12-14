"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrailFill = void 0;
const engine_1 = require("@tsparticles/engine");
class TrailFill {
    color;
    image;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.color !== undefined) {
            this.color = engine_1.OptionsColor.create(this.color, data.color);
        }
        (0, engine_1.loadProperty)(this, "image", data.image);
    }
}
exports.TrailFill = TrailFill;
