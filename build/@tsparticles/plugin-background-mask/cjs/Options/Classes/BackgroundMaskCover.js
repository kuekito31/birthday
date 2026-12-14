"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackgroundMaskCover = void 0;
const engine_1 = require("@tsparticles/engine");
class BackgroundMaskCover {
    color;
    draw;
    element;
    image;
    opacity = 1;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.color !== undefined) {
            this.color = engine_1.OptionsColor.create(this.color, data.color);
        }
        (0, engine_1.loadProperty)(this, "draw", data.draw);
        (0, engine_1.loadProperty)(this, "element", data.element);
        (0, engine_1.loadProperty)(this, "image", data.image);
        (0, engine_1.loadProperty)(this, "opacity", data.opacity);
    }
}
exports.BackgroundMaskCover = BackgroundMaskCover;
