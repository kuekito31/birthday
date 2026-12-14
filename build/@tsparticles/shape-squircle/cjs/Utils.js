"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultSteps = exports.defaultExponent = void 0;
exports.drawSquircle = drawSquircle;
const engine_1 = require("@tsparticles/engine");
exports.defaultExponent = 4, exports.defaultSteps = 64;
function sign(v) {
    return v < engine_1.none ? -engine_1.identity : engine_1.identity;
}
function drawSquircle(data) {
    const { context, particle, radius } = data;
    if (particle.squircleExponent === undefined || particle.squircleSteps === undefined) {
        return;
    }
    const steps = particle.squircleSteps, step = engine_1.doublePI / steps, exponent = engine_1.double / particle.squircleExponent;
    context.save();
    context.scale(radius, radius);
    context.beginPath();
    for (let i = 0; i <= steps; i++) {
        const t = i * step, cos = Math.cos(t), sin = Math.sin(t), x = sign(cos) * Math.pow(Math.abs(cos), exponent), y = sign(sin) * Math.pow(Math.abs(sin), exponent);
        if (i) {
            context.lineTo(x, y);
        }
        else {
            context.moveTo(x, y);
        }
    }
    context.closePath();
    context.restore();
}
