"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRandomPointWithinPath = generateRandomPointWithinPath;
exports.generateRandomPointOnPathPerimeter = generateRandomPointOnPathPerimeter;
const engine_1 = require("@tsparticles/engine");
const maxAttempts = 100;
function generateRandomPointWithinPath(ctx, path, center, size) {
    let randomPoint = null;
    for (let attempts = 0; attempts < maxAttempts; attempts++) {
        const tmpPoint = {
            x: center.x + (0, engine_1.getRandom)() * size.width - size.width * engine_1.half,
            y: center.y + (0, engine_1.getRandom)() * size.height - size.height * engine_1.half,
        };
        if (ctx.isPointInPath(path, tmpPoint.x, tmpPoint.y)) {
            randomPoint = tmpPoint;
            break;
        }
    }
    return randomPoint;
}
function generateRandomPointOnPathPerimeter(ctx, path, center, size) {
    let randomPoint = null;
    for (let attempts = 0; attempts < maxAttempts; attempts++) {
        const tmpPoint = {
            x: center.x + (0, engine_1.getRandom)() * size.width - size.width * engine_1.half,
            y: center.y + (0, engine_1.getRandom)() * size.height - size.height * engine_1.half,
        };
        if (ctx.isPointInStroke(path, tmpPoint.x, tmpPoint.y)) {
            randomPoint = tmpPoint;
            break;
        }
    }
    return randomPoint;
}
