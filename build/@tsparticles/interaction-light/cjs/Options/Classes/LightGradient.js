"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LightGradient = void 0;
const engine_1 = require("@tsparticles/engine");
class LightGradient {
    start = new engine_1.OptionsColor();
    stop = new engine_1.OptionsColor();
    constructor() {
        this.start.value = "#ffffff";
        this.stop.value = "#000000";
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.start = engine_1.OptionsColor.create(this.start, data.start);
        this.stop = engine_1.OptionsColor.create(this.stop, data.stop);
    }
}
exports.LightGradient = LightGradient;
