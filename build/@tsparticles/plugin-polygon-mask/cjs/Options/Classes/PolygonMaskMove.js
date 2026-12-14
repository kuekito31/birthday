"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolygonMaskMove = void 0;
const engine_1 = require("@tsparticles/engine");
const PolygonMaskMoveType_js_1 = require("../../Enums/PolygonMaskMoveType.js");
class PolygonMaskMove {
    radius = 10;
    type = PolygonMaskMoveType_js_1.PolygonMaskMoveType.path;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "radius", data.radius);
        (0, engine_1.loadProperty)(this, "type", data.type);
    }
}
exports.PolygonMaskMove = PolygonMaskMove;
