"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RibbonDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const Utils_js_1 = require("./Utils.js");
const defaultSides = 12, defaultRibbonCount = 30, sidesMultiplier = 2, insideMargin = 0;
function prepareRibbonParticle(particle, width, height) {
    (0, Utils_js_1.setRibbonBounds)(particle, width, height);
    ensureRibbonState(particle);
}
function getRibbonCountConfig(particle) {
    return particle.shapeData?.count ?? defaultRibbonCount;
}
function ensureRibbonState(particle) {
    const points = particle.ribbonPoints, countConfig = getRibbonCountConfig(particle);
    if (!points?.length || points.length !== particle.ribbonPointsCount || particle.ribbonCountConfig !== countConfig) {
        (0, Utils_js_1.createRibbonState)(particle);
    }
}
function isInsideByDirection(data, minX, maxX, minY, maxY, margin) {
    const { canvasSize, direction } = data;
    if (direction === engine_1.OutModeDirection.bottom) {
        return minY <= canvasSize.height + margin;
    }
    if (direction === engine_1.OutModeDirection.left) {
        return maxX >= -margin;
    }
    if (direction === engine_1.OutModeDirection.right) {
        return minX <= canvasSize.width + margin;
    }
    if (direction === engine_1.OutModeDirection.top) {
        return maxY >= -margin;
    }
    return maxX >= -margin && maxY >= -margin && minX <= canvasSize.width + margin && minY <= canvasSize.height + margin;
}
function isInsideOnBounce(data) {
    const { canvasSize, direction, particle, radius } = data, collisionPosition = particle.getPosition();
    switch (direction) {
        case engine_1.OutModeDirection.bottom:
            return collisionPosition.y + radius < canvasSize.height;
        case engine_1.OutModeDirection.left:
            return collisionPosition.x - radius > 0;
        case engine_1.OutModeDirection.right:
            return collisionPosition.x + radius < canvasSize.width;
        case engine_1.OutModeDirection.top:
            return collisionPosition.y - radius > 0;
        default:
            return (collisionPosition.x >= -radius &&
                collisionPosition.y >= -radius &&
                collisionPosition.y <= canvasSize.height + radius &&
                collisionPosition.x <= canvasSize.width + radius);
    }
}
class RibbonDrawer {
    #container;
    constructor(container) {
        this.#container = container;
    }
    draw(data) {
        const bounds = this.#container.canvas.size;
        prepareRibbonParticle(data.particle, bounds.width, bounds.height);
        (0, Utils_js_1.updateRibbon)(data);
        (0, Utils_js_1.drawRibbon)(data, this.#container.hdr, this.#container.peakNits, this.#container.hdrMode);
    }
    getSidesCount(particle) {
        const pointsLen = particle.ribbonPoints?.length;
        if (!pointsLen) {
            return defaultSides;
        }
        return Math.max(defaultSides, pointsLen * sidesMultiplier);
    }
    isInsideCanvas(data) {
        const { outMode, particle, radius } = data, points = particle.ribbonPoints, offsets = particle.ribbonOffsets, position = particle.position, strictBounds = outMode === engine_1.OutMode.destroy || outMode === engine_1.OutMode.out, scaledOffsetLen = (offsets?.length ?? engine_1.minRadius) * radius, headRadius = Math.max(radius, scaledOffsetLen);
        if (outMode === engine_1.OutMode.bounce || outMode === engine_1.OutMode.split) {
            return isInsideOnBounce(data);
        }
        if (!strictBounds || !points?.length || !offsets) {
            return isInsideByDirection(data, position.x - headRadius, position.x + headRadius, position.y - headRadius, position.y + headRadius, insideMargin);
        }
        let minX = Number.POSITIVE_INFINITY, maxX = Number.NEGATIVE_INFINITY, minY = Number.POSITIVE_INFINITY, maxY = Number.NEGATIVE_INFINITY;
        for (const point of points) {
            const baseX = point.position.x, baseY = point.position.y, sideX = baseX + offsets.x * radius, sideY = baseY + offsets.y * radius;
            minX = Math.min(minX, baseX, sideX);
            maxX = Math.max(maxX, baseX, sideX);
            minY = Math.min(minY, baseY, sideY);
            maxY = Math.max(maxY, baseY, sideY);
        }
        if (!Number.isFinite(minX) || !Number.isFinite(minY) || !Number.isFinite(maxX) || !Number.isFinite(maxY)) {
            return false;
        }
        const oscAmp = particle.ribbonOscillationSpeed && particle.ribbonOscillationDistance
            ? particle.ribbonOscillationDistance / particle.ribbonOscillationSpeed
            : engine_1.minRadius, margin = Math.max(headRadius, particle.ribbonParticleDist ?? engine_1.minRadius) + oscAmp;
        return isInsideByDirection(data, minX, maxX, minY, maxY, margin);
    }
    loadShape(particle) {
        if (!particle.shapeData) {
            return;
        }
        ensureRibbonState(particle);
    }
    particleDestroy(particle) {
        delete particle.ribbonPoints;
        delete particle.ribbonPointsCount;
        delete particle.ribbonCountConfig;
        delete particle.ribbonHead;
        delete particle.ribbonPreviousHead;
        delete particle.ribbonPreviousPosition;
        delete particle.ribbonTime;
        delete particle.ribbonOffsets;
        delete particle.ribbonParticleDist;
        delete particle.ribbonMass;
        delete particle.ribbonDrag;
        delete particle.ribbonVelocityInherit;
        delete particle.ribbonOscillationSpeed;
        delete particle.ribbonOscillationDistance;
    }
    particleInit(container, particle) {
        prepareRibbonParticle(particle, container.canvas.size.width, container.canvas.size.height);
    }
}
exports.RibbonDrawer = RibbonDrawer;
