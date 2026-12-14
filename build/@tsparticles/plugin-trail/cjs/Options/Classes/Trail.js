"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Trail = void 0;
const engine_1 = require("@tsparticles/engine");
const TrailFill_js_1 = require("./TrailFill.js");
class Trail {
    enable = false;
    fill = new TrailFill_js_1.TrailFill();
    length = 10;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        if (data.fill !== undefined) {
            this.fill.load(data.fill);
        }
        (0, engine_1.loadProperty)(this, "length", data.length);
    }
}
exports.Trail = Trail;
