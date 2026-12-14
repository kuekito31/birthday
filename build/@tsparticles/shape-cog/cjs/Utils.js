"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawCogHole = drawCogHole;
exports.drawCog = drawCog;
const engine_1 = require("@tsparticles/engine");
const minAngle = 0, taperFactor = 0.005;
function drawCogHole(data) {
    const { context, particle, radius } = data;
    if (particle.cogHoleRadius === undefined ||
        particle.cogInnerRadius === undefined ||
        particle.cogInnerTaper === undefined ||
        particle.cogNotches === undefined ||
        particle.cogOuterTaper === undefined) {
        return;
    }
    const holeRadius = (radius * particle.cogHoleRadius) / engine_1.percentDenominator;
    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    context.moveTo(holeRadius, engine_1.originPoint.y);
    context.arc(engine_1.originPoint.x, engine_1.originPoint.y, holeRadius, minAngle, engine_1.doublePI);
    context.closePath();
    context.fill();
    context.globalCompositeOperation = "source-over";
}
function drawCog(data) {
    const { context, particle, radius } = data;
    if (particle.cogHoleRadius === undefined ||
        particle.cogInnerRadius === undefined ||
        particle.cogInnerTaper === undefined ||
        particle.cogNotches === undefined ||
        particle.cogOuterTaper === undefined) {
        return;
    }
    const angle = engine_1.doublePI / (particle.cogNotches * engine_1.double), taperAI = angle * particle.cogInnerTaper * taperFactor, taperAO = angle * particle.cogOuterTaper * taperFactor, innerRadius = (radius * particle.cogInnerRadius) / engine_1.percentDenominator;
    let a = angle, toggle = false;
    context.moveTo(radius * Math.cos(taperAO), radius * Math.sin(taperAO));
    for (; a <= engine_1.doublePI; a += angle) {
        if (toggle) {
            context.lineTo(innerRadius * Math.cos(a - taperAI), innerRadius * Math.sin(a - taperAI));
            context.lineTo(radius * Math.cos(a + taperAO), radius * Math.sin(a + taperAO));
        }
        else {
            context.lineTo(radius * Math.cos(a - taperAO), radius * Math.sin(a - taperAO));
            context.lineTo(innerRadius * Math.cos(a + taperAI), innerRadius * Math.sin(a + taperAI));
        }
        toggle = !toggle;
    }
}
