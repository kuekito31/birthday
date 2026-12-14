"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.maxZoom = exports.minZoom = exports.defaultZoom = exports.Zoom = void 0;
const engine_1 = require("@tsparticles/engine");
const Constants_js_1 = require("../../Utils/Constants.js");
Object.defineProperty(exports, "maxZoom", { enumerable: true, get: function () { return Constants_js_1.maxZoom; } });
Object.defineProperty(exports, "minZoom", { enumerable: true, get: function () { return Constants_js_1.minZoom; } });
const defaultZoom = 1;
exports.defaultZoom = defaultZoom;
class Zoom {
    enable = false;
    max = Constants_js_1.maxZoom;
    min = Constants_js_1.minZoom;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        (0, engine_1.loadProperty)(this, "min", data.min);
        (0, engine_1.loadProperty)(this, "max", data.max);
    }
}
exports.Zoom = Zoom;
