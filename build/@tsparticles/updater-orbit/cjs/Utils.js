"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawEllipse = drawEllipse;
const engine_1 = require("@tsparticles/engine");
const minWidth = 0;
function drawEllipse(container, context, particle, fillColorValue, radius, opacity, width, rotation, start, end) {
    if (width <= minWidth) {
        return;
    }
    const pos = particle.getPosition();
    if (fillColorValue) {
        context.strokeStyle = (0, engine_1.getStyleFromHsl)(fillColorValue, container.hdr, opacity, container.peakNits, container.hdrMode);
    }
    context.lineWidth = width;
    const rotationRadian = (0, engine_1.degToRad)(rotation);
    context.beginPath();
    context.ellipse(pos.x, pos.y, radius * engine_1.half, radius * engine_1.double, rotationRadian, start, end);
    context.stroke();
}
