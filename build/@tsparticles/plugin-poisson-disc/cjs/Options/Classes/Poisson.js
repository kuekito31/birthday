"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Poisson = void 0;
const engine_1 = require("@tsparticles/engine");
class Poisson {
    dimensions = 2;
    enable = false;
    radius = 0;
    retries = 30;
    steps = 0;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadProperty)(this, "dimensions", data.dimensions);
        (0, engine_1.loadProperty)(this, "radius", data.radius);
        (0, engine_1.loadProperty)(this, "retries", data.retries);
    }
}
exports.Poisson = Poisson;
