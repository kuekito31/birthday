"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateGradient = updateGradient;
const engine_1 = require("@tsparticles/engine");
const animation_utils_1 = require("@tsparticles/animation-utils");
function updateGradient(particle, delta, hdr) {
    const { gradient } = particle;
    if (!gradient) {
        return;
    }
    (0, animation_utils_1.updateAnimation)(particle, gradient.angle, false, engine_1.DestroyType.none, delta);
    for (const color of gradient.colors) {
        (0, engine_1.updateColor)(color.value, delta, hdr);
        if (color.opacity) {
            (0, animation_utils_1.updateAnimation)(particle, color.opacity, true, engine_1.DestroyType.none, delta);
        }
    }
}
