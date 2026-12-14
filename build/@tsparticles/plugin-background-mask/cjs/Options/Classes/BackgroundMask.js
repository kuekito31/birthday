"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackgroundMask = void 0;
const engine_1 = require("@tsparticles/engine");
const BackgroundMaskCover_js_1 = require("./BackgroundMaskCover.js");
class BackgroundMask {
    composite = "destination-out";
    cover = new BackgroundMaskCover_js_1.BackgroundMaskCover();
    enable = false;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "composite", data.composite);
        if (data.cover !== undefined) {
            const cover = data.cover, color = ((0, engine_1.isString)(data.cover) ? { color: data.cover } : data.cover);
            this.cover.load(cover.color !== undefined ||
                cover.draw !== undefined ||
                cover.element !== undefined ||
                cover.image !== undefined
                ? cover
                : { color: color });
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
    }
}
exports.BackgroundMask = BackgroundMask;
