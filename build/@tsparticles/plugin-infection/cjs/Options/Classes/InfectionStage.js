"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfectionStage = void 0;
const engine_1 = require("@tsparticles/engine");
class InfectionStage {
    color = new engine_1.OptionsColor();
    duration;
    infectedStage;
    radius = 0;
    rate = 1;
    constructor() {
        this.color.value = "#ff0000";
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.color !== undefined) {
            this.color = engine_1.OptionsColor.create(this.color, data.color);
        }
        this.duration = data.duration;
        this.infectedStage = data.infectedStage;
        (0, engine_1.loadProperty)(this, "radius", data.radius);
        (0, engine_1.loadProperty)(this, "rate", data.rate);
    }
}
exports.InfectionStage = InfectionStage;
