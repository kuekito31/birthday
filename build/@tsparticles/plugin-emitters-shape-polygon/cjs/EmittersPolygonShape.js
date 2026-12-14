"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmittersPolygonShape = void 0;
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const engine_1 = require("@tsparticles/engine");
const utils_js_1 = require("./utils.js");
class EmittersPolygonShape extends plugin_emitters_1.EmitterShapeBase {
    angle;
    polygon;
    sides;
    constructor(position, size, fill, options) {
        super(position, size, fill, options);
        this.sides = options.sides;
        this.angle = (0, engine_1.degToRad)(options.angle);
        this.polygon = (0, utils_js_1.generateRandomPolygon)(position, this.sides, size.width * engine_1.half, this.angle);
    }
    draw(context) {
        const polygon = this.polygon;
        for (const [index, point] of polygon.entries()) {
            if (index) {
                context.lineTo(point.x, point.y);
            }
            else {
                context.moveTo(point.x, point.y);
            }
        }
        context.closePath();
    }
    async init() {
    }
    randomPosition() {
        const fill = this.fill, polygon = this.polygon, res = fill ? (0, utils_js_1.generateRandomPointWithinPolygon)(polygon) : (0, utils_js_1.generateRandomPointOnPolygonPerimeter)(polygon);
        return res ? { position: res } : null;
    }
    resize(position, size) {
        super.resize(position, size);
        this.polygon = (0, utils_js_1.generateRandomPolygon)(position, this.sides, size.width * engine_1.half, this.angle);
    }
}
exports.EmittersPolygonShape = EmittersPolygonShape;
