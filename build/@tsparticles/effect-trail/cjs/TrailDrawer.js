"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrailDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const minTrailLength = 3, trailLengthOffset = 1, minWidth = -1, firstIndex = 0, defaultLength = 10, loopTrailLengthOffset = 2, loopTrailLengthMinIndex = 0, defaultWidth = 0, minBound = 0;
function isInsideByDirection(data, isBounce, bouncePosition, minX, maxX, minY, maxY) {
    const { canvasSize, direction, radius } = data;
    switch (direction) {
        case engine_1.OutModeDirection.bottom:
            return isBounce ? bouncePosition.y + radius < canvasSize.height : minY <= canvasSize.height;
        case engine_1.OutModeDirection.left:
            return isBounce ? bouncePosition.x - radius > minBound : maxX >= minBound;
        case engine_1.OutModeDirection.right:
            return isBounce ? bouncePosition.x + radius < canvasSize.width : minX <= canvasSize.width;
        case engine_1.OutModeDirection.top:
            return isBounce ? bouncePosition.y - radius > minBound : maxY >= minBound;
        default:
            return undefined;
    }
}
class TrailDrawer {
    #container;
    constructor(container) {
        this.#container = container;
    }
    drawAfter(data) {
        const { context, drawPosition, drawRadius, drawScale, particle, transformData } = data, container = this.#container, diameter = drawRadius * engine_1.double, pxRatio = container.retina.pixelRatio, trail = particle.trail;
        if (!trail || !particle.trailLength) {
            return;
        }
        const currentPos = drawPosition, pathLength = particle.trailLength * drawScale + drawRadius;
        trail.push({
            break: particle.justWarped,
            color: context.fillStyle || context.strokeStyle,
            position: {
                x: currentPos.x,
                y: currentPos.y,
            },
            transformData,
        });
        if (trail.length < minTrailLength) {
            return;
        }
        const pathLengthFloor = Math.floor(pathLength);
        if (trail.length > pathLengthFloor) {
            trail.splice(firstIndex, trail.length - pathLengthFloor);
        }
        const trailLength = Math.min(trail.length, pathLength);
        context.save();
        context.lineCap = "butt";
        context.lineJoin = "round";
        for (let i = trailLength - loopTrailLengthOffset; i > loopTrailLengthMinIndex; i--) {
            const previousStep = trail[i + trailLengthOffset], step = trail[i], nextStep = trail[i - trailLengthOffset];
            if (!previousStep || !step || !nextStep) {
                continue;
            }
            const previousPosition = previousStep.position, position = step.position, nextPosition = nextStep.position, stepTransformData = particle.trailTransform ? (step.transformData ?? engine_1.defaultTransform) : engine_1.defaultTransform;
            if (step.break || previousStep.break || nextStep.break) {
                continue;
            }
            context.setTransform(stepTransformData.a, stepTransformData.b, stepTransformData.c, stepTransformData.d, position.x, position.y);
            const startX = (previousPosition.x + position.x) * engine_1.half - position.x, startY = (previousPosition.y + position.y) * engine_1.half - position.y, endX = (position.x + nextPosition.x) * engine_1.half - position.x, endY = (position.y + nextPosition.y) * engine_1.half - position.y;
            context.beginPath();
            context.moveTo(startX, startY);
            context.quadraticCurveTo(engine_1.originPoint.x, engine_1.originPoint.y, endX, endY);
            const width = Math.max((i / trailLength) * diameter, pxRatio, (particle.trailMinWidth ?? minWidth) * drawScale), oldAlpha = context.globalAlpha;
            context.globalAlpha = particle.trailFade ? i / trailLength : engine_1.defaultAlpha;
            context.lineWidth = particle.trailMaxWidth ? Math.min(width, particle.trailMaxWidth * drawScale) : width;
            context.strokeStyle = step.color;
            context.stroke();
            context.globalAlpha = oldAlpha;
        }
        context.restore();
    }
    isInsideCanvas(data) {
        const { canvasSize, outMode, particle, radius } = data, position = particle.position, trail = particle.trail;
        let minX = position.x - radius, maxX = position.x + radius, minY = position.y - radius, maxY = position.y + radius;
        const useTrailBounds = outMode !== engine_1.OutMode.bounce && outMode !== engine_1.OutMode.split;
        if (trail?.length && useTrailBounds) {
            const widthPadding = Math.max(radius, particle.trailMaxWidth ?? defaultWidth, particle.trailMinWidth ?? defaultWidth);
            for (const step of trail) {
                minX = Math.min(minX, step.position.x - widthPadding);
                maxX = Math.max(maxX, step.position.x + widthPadding);
                minY = Math.min(minY, step.position.y - widthPadding);
                maxY = Math.max(maxY, step.position.y + widthPadding);
            }
        }
        const strictBounds = outMode === engine_1.OutMode.destroy, isBounce = outMode === engine_1.OutMode.bounce || outMode === engine_1.OutMode.split, bouncePosition = isBounce ? particle.getPosition() : position, directionalResult = isInsideByDirection(data, isBounce, bouncePosition, minX, maxX, minY, maxY);
        if (directionalResult !== undefined) {
            return directionalResult;
        }
        if (!strictBounds) {
            return (position.x + radius >= minBound &&
                position.y + radius >= minBound &&
                position.x - radius <= canvasSize.width &&
                position.y - radius <= canvasSize.height);
        }
        return maxX >= minBound && maxY >= minBound && minX <= canvasSize.width && minY <= canvasSize.height;
    }
    particleInit(container, particle) {
        particle.trail = [];
        const effectData = particle.effectData;
        particle.trailFade = effectData?.fade ?? true;
        particle.trailLength = (0, engine_1.getRangeValue)(effectData?.length ?? defaultLength) * container.retina.pixelRatio;
        particle.trailMaxWidth = effectData?.maxWidth
            ? (0, engine_1.getRangeValue)(effectData.maxWidth) * container.retina.pixelRatio
            : undefined;
        particle.trailMinWidth = effectData?.minWidth
            ? (0, engine_1.getRangeValue)(effectData.minWidth) * container.retina.pixelRatio
            : undefined;
        particle.trailTransform = effectData?.transform ?? false;
    }
}
exports.TrailDrawer = TrailDrawer;
