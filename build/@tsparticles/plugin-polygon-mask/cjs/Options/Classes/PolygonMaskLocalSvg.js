"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolygonMaskLocalSvg = void 0;
const engine_1 = require("@tsparticles/engine");
class PolygonMaskLocalSvg {
    path = [];
    size;
    constructor() {
        this.size = {
            height: 0,
            width: 0,
        };
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "path", data.path);
        if (data.size !== undefined) {
            if (data.size.width !== undefined) {
                this.size.width = data.size.width;
            }
            if (data.size.height !== undefined) {
                this.size.height = data.size.height;
            }
        }
    }
}
exports.PolygonMaskLocalSvg = PolygonMaskLocalSvg;
