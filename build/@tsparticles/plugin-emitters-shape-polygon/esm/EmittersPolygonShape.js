import { EmitterShapeBase } from "@tsparticles/plugin-emitters";
import { degToRad, half } from "@tsparticles/engine";
import { generateRandomPointOnPolygonPerimeter, generateRandomPointWithinPolygon, generateRandomPolygon, } from "./utils.js";
export class EmittersPolygonShape extends EmitterShapeBase {
    angle;
    polygon;
    sides;
    constructor(position, size, fill, options) {
        super(position, size, fill, options);
        this.sides = options.sides;
        this.angle = degToRad(options.angle);
        this.polygon = generateRandomPolygon(position, this.sides, size.width * half, this.angle);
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
        const fill = this.fill, polygon = this.polygon, res = fill ? generateRandomPointWithinPolygon(polygon) : generateRandomPointOnPolygonPerimeter(polygon);
        return res ? { position: res } : null;
    }
    resize(position, size) {
        super.resize(position, size);
        this.polygon = generateRandomPolygon(position, this.sides, size.width * half, this.angle);
    }
}
