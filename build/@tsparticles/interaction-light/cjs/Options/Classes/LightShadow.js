"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LightShadow = void 0;
const engine_1 = require("@tsparticles/engine");
class LightShadow {
    color = new engine_1.OptionsColor();
    length = 2000;
    constructor() {
        this.color.value = "#000000";
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.color = engine_1.OptionsColor.create(this.color, data.color);
        (0, engine_1.loadProperty)(this, "length", data.length);
    }
}
exports.LightShadow = LightShadow;
