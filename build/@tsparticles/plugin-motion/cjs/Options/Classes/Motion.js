"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Motion = void 0;
const engine_1 = require("@tsparticles/engine");
const MotionReduce_js_1 = require("./MotionReduce.js");
class Motion {
    disable = true;
    reduce = new MotionReduce_js_1.MotionReduce();
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "disable", data.disable);
        this.reduce.load(data.reduce);
    }
}
exports.Motion = Motion;
