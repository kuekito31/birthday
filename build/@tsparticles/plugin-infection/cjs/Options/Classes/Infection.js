"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Infection = void 0;
const engine_1 = require("@tsparticles/engine");
const InfectionStage_js_1 = require("./InfectionStage.js");
class Infection {
    cure;
    delay;
    enable;
    infections;
    stages;
    constructor() {
        this.cure = false;
        this.delay = 0;
        this.enable = false;
        this.infections = 0;
        this.stages = [];
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "cure", data.cure);
        (0, engine_1.loadProperty)(this, "delay", data.delay);
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadProperty)(this, "infections", data.infections);
        if (data.stages === undefined) {
            return;
        }
        this.stages = data.stages.map(t => {
            const s = new InfectionStage_js_1.InfectionStage();
            s.load(t);
            return s;
        });
    }
}
exports.Infection = Infection;
