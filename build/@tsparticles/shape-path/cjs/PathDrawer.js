"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PathDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const path_utils_1 = require("@tsparticles/path-utils");
class PathDrawer {
    draw(data) {
        const { context, particle, radius } = data;
        if (!particle.pathData) {
            return;
        }
        (0, path_utils_1.drawPath)(context, radius, particle.pathData);
    }
    particleInit(_container, particle) {
        const shape = particle.shapeData;
        if (!shape) {
            return;
        }
        particle.pathData = (0, engine_1.deepExtend)({}, shape);
    }
}
exports.PathDrawer = PathDrawer;
