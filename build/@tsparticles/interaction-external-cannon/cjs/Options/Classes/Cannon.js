"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cannon = void 0;
const engine_1 = require("@tsparticles/engine");
class Cannon {
    drawVector = true;
    maxDragDistance = 0;
    maxParticles = 200;
    minParticles = 5;
    particleFactor = 0.2;
    spread = 30;
    vectorColor = "#ffffff80";
    velocityFactor = 0.5;
    load(data) {
        if (!data) {
            return;
        }
        (0, engine_1.loadProperty)(this, "spread", data.spread);
        (0, engine_1.loadProperty)(this, "velocityFactor", data.velocityFactor);
        (0, engine_1.loadProperty)(this, "particleFactor", data.particleFactor);
        (0, engine_1.loadProperty)(this, "minParticles", data.minParticles);
        (0, engine_1.loadProperty)(this, "maxParticles", data.maxParticles);
        (0, engine_1.loadProperty)(this, "maxDragDistance", data.maxDragDistance);
        (0, engine_1.loadProperty)(this, "drawVector", data.drawVector);
        (0, engine_1.loadProperty)(this, "vectorColor", data.vectorColor);
    }
}
exports.Cannon = Cannon;
