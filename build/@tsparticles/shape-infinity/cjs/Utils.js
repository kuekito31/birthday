"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawInfinity = drawInfinity;
const engine_1 = require("@tsparticles/engine");
const loopSizeFactor = 0.55;
function drawInfinity(data) {
    const { context, radius } = data, loopControl = radius * loopSizeFactor;
    context.moveTo(engine_1.originPoint.x, engine_1.originPoint.y);
    context.bezierCurveTo(loopControl, -radius, loopControl, radius, engine_1.originPoint.x, engine_1.originPoint.y);
    context.moveTo(engine_1.originPoint.x, engine_1.originPoint.y);
    context.bezierCurveTo(-loopControl, -radius, engine_1.originPoint.x - loopControl, radius, engine_1.originPoint.x, engine_1.originPoint.y);
}
