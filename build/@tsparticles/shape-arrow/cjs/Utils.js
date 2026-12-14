"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawArrow = drawArrow;
const engine_1 = require("@tsparticles/engine");
const defaultHeightFactor = engine_1.half, defaultHeadWidthFactor = 0.2, defaultBodyHeightFactor = engine_1.half;
function drawArrow(data) {
    const { context, particle, radius } = data, width = radius * engine_1.double, heightFactor = particle.heightFactor ?? defaultHeightFactor, headWidthFactor = particle.headWidthFactor ?? defaultHeadWidthFactor, bodyHeightFactor = particle.bodyHeightFactor ?? defaultBodyHeightFactor, height = width * heightFactor, headWidth = width * headWidthFactor, bodyHeight = height * bodyHeightFactor;
    context.moveTo(-width * engine_1.half, engine_1.originPoint.y);
    context.lineTo(-width * engine_1.half, -bodyHeight * engine_1.half);
    context.lineTo(width * engine_1.half - headWidth, -bodyHeight * engine_1.half);
    context.lineTo(width * engine_1.half - headWidth, -height * engine_1.half);
    context.lineTo(width * engine_1.half + headWidth, engine_1.originPoint.y);
    context.lineTo(width * engine_1.half - headWidth, height * engine_1.half);
    context.lineTo(width * engine_1.half - headWidth, bodyHeight * engine_1.half);
    context.lineTo(-width * engine_1.half, bodyHeight * engine_1.half);
    context.lineTo(-width * engine_1.half, engine_1.originPoint.y);
}
