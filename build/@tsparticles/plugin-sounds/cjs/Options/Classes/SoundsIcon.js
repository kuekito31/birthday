"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoundsIcon = void 0;
const engine_1 = require("@tsparticles/engine");
class SoundsIcon {
    height = 24;
    path;
    style = "";
    svg;
    width = 24;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "path", data.path);
        (0, engine_1.loadProperty)(this, "svg", data.svg);
        (0, engine_1.loadProperty)(this, "width", data.width);
        (0, engine_1.loadProperty)(this, "height", data.height);
    }
}
exports.SoundsIcon = SoundsIcon;
