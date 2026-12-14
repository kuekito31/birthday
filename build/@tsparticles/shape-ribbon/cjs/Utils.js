"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setRibbonBounds = setRibbonBounds;
exports.createRibbonState = createRibbonState;
exports.updateRibbon = updateRibbon;
exports.drawRibbon = drawRibbon;
const engine_1 = require("@tsparticles/engine");
const defaultParticleDist = 8, defaultMass = 1, defaultDrag = 0.05, defaultVelocityInherit = 5, defaultOscillationSpeed = 3, defaultOscillationDistance = 40, defaultAngle = 45, defaultPointCount = 30, minPointCount = 4, noPoint = 0, firstPoint = 1, secondPoint = 2, lineWidth = 1, randomTimeFactor = 100, degrees = 180, fixedDurationFrames = 50, fixedDuration = firstPoint / fixedDurationFrames, minDelta = 1e-6, maxVelocityInherit = 800, noDistance = 0;
function setRibbonBounds(particle, width, height) {
    particle.ribbonBounds = engine_1.Vector.create(width, height);
}
function getMass(particle) {
    return particle.ribbonMass ?? defaultMass;
}
function getDrag(particle) {
    return particle.ribbonDrag ?? defaultDrag;
}
function getVelocityInherit(particle) {
    return particle.ribbonVelocityInherit ?? defaultVelocityInherit;
}
function getParticleDist(particle) {
    return particle.ribbonParticleDist ?? defaultParticleDist;
}
function getOscillationSpeed(particle) {
    return particle.ribbonOscillationSpeed ?? defaultOscillationSpeed;
}
function getOscillationDistance(particle) {
    return particle.ribbonOscillationDistance ?? defaultOscillationDistance;
}
function getHead(particle) {
    particle.ribbonHead ??= engine_1.Vector.create(particle.position.x, particle.position.y);
    return particle.ribbonHead;
}
function getPreviousHead(particle) {
    particle.ribbonPreviousHead ??= engine_1.Vector.create(particle.position.x, particle.position.y);
    return particle.ribbonPreviousHead;
}
function createRibbonState(particle) {
    const shapeData = particle.shapeData, countConfig = shapeData?.count ?? defaultPointCount, count = Math.max(minPointCount, Math.round((0, engine_1.getRangeValue)(countConfig))), particleDist = (0, engine_1.getRangeValue)(shapeData?.particleDist ?? defaultParticleDist), mass = (0, engine_1.getRangeValue)(shapeData?.mass ?? defaultMass), drag = (0, engine_1.getRangeValue)(shapeData?.drag ?? defaultDrag), velocityInherit = (0, engine_1.getRangeValue)(shapeData?.velocityInherit ?? defaultVelocityInherit), oscillationSpeed = (0, engine_1.getRangeValue)(shapeData?.oscillationSpeed ?? defaultOscillationSpeed), oscillationDistance = (0, engine_1.getRangeValue)(shapeData?.oscillationDistance ?? defaultOscillationDistance), angle = (0, engine_1.getRangeValue)(shapeData?.angle ?? defaultAngle), angleRad = (Math.PI / degrees) * angle, head = engine_1.Vector.create(particle.position.x, particle.position.y), bounds = particle.ribbonBounds;
    if (!bounds) {
        return;
    }
    particle.ribbonCountConfig = countConfig;
    particle.ribbonPointsCount = count;
    particle.ribbonParticleDist = particleDist;
    particle.ribbonMass = mass;
    particle.ribbonDrag = drag;
    particle.ribbonVelocityInherit = velocityInherit;
    particle.ribbonOscillationSpeed = oscillationSpeed;
    particle.ribbonOscillationDistance = oscillationDistance;
    particle.ribbonTime = (0, engine_1.getRandom)() * randomTimeFactor;
    particle.ribbonOffsets = engine_1.Vector.create(Math.cos(angleRad), Math.sin(angleRad));
    particle.ribbonHead = head;
    particle.ribbonPreviousHead = engine_1.Vector.create(head.x, head.y);
    particle.ribbonPreviousPosition = engine_1.Vector.create(particle.position.x, particle.position.y);
    const trailAngle = particle.velocity.angle + Math.PI, noiseScale = particleDist * engine_1.half;
    particle.ribbonPoints = new Array(count);
    for (let i = noPoint; i < count; i++) {
        const offset = i * particleDist, perpNoise = ((0, engine_1.getRandom)() - engine_1.half) * noiseScale, perpAngle = trailAngle + Math.PI * engine_1.half;
        particle.ribbonPoints[i] = {
            force: engine_1.Vector.origin,
            position: engine_1.Vector.create(head.x + Math.cos(trailAngle) * offset + Math.cos(perpAngle) * perpNoise, head.y + Math.sin(trailAngle) * offset + Math.sin(perpAngle) * perpNoise),
            velocity: engine_1.Vector.origin,
        };
    }
}
function resetRibbonState(particle) {
    const points = particle.ribbonPoints, bounds = particle.ribbonBounds, width = bounds?.x ?? noDistance, height = bounds?.y ?? noDistance, position = engine_1.Vector.create((0, engine_1.getRandom)() * width, -(0, engine_1.getRandom)() * height);
    if (!bounds) {
        return;
    }
    if (!points?.length) {
        createRibbonState(particle);
        return;
    }
    particle.position.x = position.x;
    particle.position.y = position.y;
    particle.ribbonHead = engine_1.Vector.create(position.x, position.y);
    particle.ribbonPreviousHead = engine_1.Vector.create(position.x, position.y);
    particle.ribbonPreviousPosition = engine_1.Vector.create(position.x, position.y);
    particle.ribbonTime = (0, engine_1.getRandom)() * randomTimeFactor;
    for (let i = noPoint; i < points.length; i++) {
        const point = points[i];
        if (!point) {
            continue;
        }
        point.position = engine_1.Vector.create(position.x, position.y - i * getParticleDist(particle));
        point.force = engine_1.Vector.origin;
        point.velocity = engine_1.Vector.origin;
    }
}
function addPointForce(particle, index, force) {
    const point = particle.ribbonPoints?.[index];
    if (!point) {
        return;
    }
    point.force.addTo(force);
}
function integratePoint(particle, index, dt) {
    const point = particle.ribbonPoints?.[index];
    if (!point) {
        return;
    }
    const mass = getMass(particle), drag = getDrag(particle), totalForce = engine_1.Vector.create(point.force.x, point.force.y), speed = point.velocity.length, dragVelocity = engine_1.Vector.create(point.velocity.x, point.velocity.y);
    dragVelocity.multTo(drag * mass * speed);
    totalForce.subFrom(dragVelocity);
    const acceleration = totalForce.div(mass);
    point.position.addTo(point.velocity.mult(dt));
    point.velocity.addTo(acceleration.mult(dt));
    point.force = engine_1.Vector.origin;
}
function updateRibbon(data) {
    const { particle, delta } = data, points = particle.ribbonPoints, offsets = particle.ribbonOffsets, bounds = particle.ribbonBounds;
    if (!points?.length || !offsets || !bounds) {
        return;
    }
    const dt = Math.min(fixedDuration, Math.max(delta.value / engine_1.millisecondsToSeconds, minDelta)), head = getHead(particle), previousHead = getPreviousHead(particle), velocityInherit = getVelocityInherit(particle), followsParticleMotion = particle.options.move.enable, oscillationSpeed = getOscillationSpeed(particle);
    particle.ribbonTime = (particle.ribbonTime ?? noPoint) + dt * oscillationSpeed;
    if (followsParticleMotion) {
        const oscillationDistance = getOscillationDistance(particle), oscillationOffset = oscillationSpeed
            ? (Math.cos(particle.ribbonTime) * oscillationDistance) / oscillationSpeed
            : noDistance;
        head.x = particle.position.x + oscillationOffset;
        head.y = particle.position.y;
    }
    else {
        head.x += Math.cos(particle.ribbonTime) * getOscillationDistance(particle) * dt;
    }
    if (particle.justWarped) {
        const trailAngle = particle.velocity.angle + Math.PI, dist = getParticleDist(particle), firstPointObj = points[noPoint];
        if (firstPointObj) {
            firstPointObj.position = engine_1.Vector.create(head.x, head.y);
            firstPointObj.velocity = engine_1.Vector.origin;
            firstPointObj.force = engine_1.Vector.origin;
        }
        for (let i = firstPoint; i < points.length; i++) {
            const point = points[i];
            if (!point) {
                continue;
            }
            const offset = i * dist;
            point.position = engine_1.Vector.create(head.x + Math.cos(trailAngle) * offset, head.y + Math.sin(trailAngle) * offset);
            point.velocity = engine_1.Vector.origin;
            point.force = engine_1.Vector.origin;
        }
    }
    const particleDist = getParticleDist(particle);
    if (!Number.isFinite(head.x) || !Number.isFinite(head.y)) {
        resetRibbonState(particle);
        return;
    }
    const first = points[noPoint];
    if (!first) {
        return;
    }
    first.position = engine_1.Vector.create(head.x, head.y);
    const dX = previousHead.x - head.x, dY = previousHead.y - head.y, movement = Math.sqrt(dX * dX + dY * dY), velocityFactor = Math.min((movement / dt) * velocityInherit, maxVelocityInherit);
    particle.ribbonPreviousHead = engine_1.Vector.create(head.x, head.y);
    particle.ribbonPreviousPosition = engine_1.Vector.create(particle.position.x, particle.position.y);
    for (let i = firstPoint; i < points.length; i++) {
        const point = points[i], previousPoint = points[i - firstPoint];
        if (!point || !previousPoint) {
            continue;
        }
        const direction = previousPoint.position.sub(point.position).copy();
        direction.normalize();
        direction.multTo(velocityFactor);
        addPointForce(particle, i, direction);
    }
    for (let i = firstPoint; i < points.length; i++) {
        integratePoint(particle, i, dt);
    }
    for (let i = firstPoint; i < points.length; i++) {
        const point = points[i], previousPoint = points[i - firstPoint];
        if (!point || !previousPoint) {
            continue;
        }
        const normalized = point.position.sub(previousPoint.position).copy();
        normalized.normalize();
        normalized.multTo(particleDist);
        point.position = previousPoint.position.add(normalized);
        if (!Number.isFinite(point.position.x) ||
            !Number.isFinite(point.position.y) ||
            !Number.isFinite(point.velocity.x) ||
            !Number.isFinite(point.velocity.y)) {
            resetRibbonState(particle);
            return;
        }
    }
}
function getSegmentSide(x1, y1, x2, y2, x3, y3) {
    return (x1 - x2) * (y3 - y2) - (y1 - y2) * (x3 - x2);
}
function getMidpoint(a, b) {
    return engine_1.Vector.create((a.x + b.x) * engine_1.half, (a.y + b.y) * engine_1.half);
}
function drawPolygonSegment(context, drawData) {
    context.beginPath();
    context.moveTo(drawData.a.x, drawData.a.y);
    context.lineTo(drawData.b.x, drawData.b.y);
    context.lineTo(drawData.c.x, drawData.c.y);
    if (drawData.d) {
        context.lineTo(drawData.d.x, drawData.d.y);
    }
    context.closePath();
    if (drawData.stroke) {
        context.stroke();
    }
    if (drawData.fill) {
        context.fill();
    }
}
function resolveBackFill(hasStroke, frontFill, frontStroke, shapeData, particle, hdr, peakNits, mode) {
    let backFill = hasStroke ? frontStroke : frontFill;
    if (shapeData?.backColor) {
        backFill = shapeData.backColor;
    }
    else if (shapeData?.darken?.enable) {
        const frontHsl = (0, engine_1.getHslFromAnimation)(particle.fillColor);
        if (frontHsl) {
            const altered = (0, engine_1.alterHsl)(frontHsl, engine_1.AlterType.darken, (0, engine_1.getRangeValue)(shapeData.darken.value));
            backFill = (0, engine_1.getStyleFromHsl)(altered, hdr, undefined, peakNits, mode);
        }
    }
    else if (shapeData?.enlighten?.enable) {
        const frontHsl = (0, engine_1.getHslFromAnimation)(particle.fillColor);
        if (frontHsl) {
            const altered = (0, engine_1.alterHsl)(frontHsl, engine_1.AlterType.enlighten, (0, engine_1.getRangeValue)(shapeData.enlighten.value));
            backFill = (0, engine_1.getStyleFromHsl)(altered, hdr, undefined, peakNits, mode);
        }
    }
    return backFill;
}
function drawEdgeSegments(context, currentBase, nextBase, currentSide, nextSide, isFirst, isLast, hasFill, hasStroke) {
    if (isFirst) {
        drawPolygonSegment(context, {
            a: currentBase,
            b: nextBase,
            c: getMidpoint(nextBase, nextSide),
            fill: hasFill,
            stroke: hasStroke,
        });
        drawPolygonSegment(context, {
            a: nextSide,
            b: currentSide,
            c: getMidpoint(nextBase, nextSide),
            fill: hasFill,
            stroke: hasStroke,
        });
    }
    else if (isLast) {
        drawPolygonSegment(context, {
            a: currentBase,
            b: nextBase,
            c: getMidpoint(currentBase, currentSide),
            fill: hasFill,
            stroke: hasStroke,
        });
        drawPolygonSegment(context, {
            a: nextSide,
            b: currentSide,
            c: getMidpoint(currentBase, currentSide),
            fill: hasFill,
            stroke: hasStroke,
        });
    }
    else {
        drawPolygonSegment(context, {
            a: currentBase,
            b: nextBase,
            c: nextSide,
            d: currentSide,
            fill: hasFill,
            stroke: hasStroke,
        });
    }
}
function drawRibbon(data, hdr, peakNits, mode) {
    const { context, particle, radius } = data, points = particle.ribbonPoints, offsets = particle.ribbonOffsets, bounds = particle.ribbonBounds, hasFill = data.fill, hasStroke = data.stroke;
    if (!points || !offsets || !bounds || points.length < minPointCount || (!hasFill && !hasStroke)) {
        return;
    }
    const drawOffsets = offsets.mult(radius), center = particle.position, frontFill = typeof context.fillStyle === "string" ? context.fillStyle : "", frontStroke = typeof context.strokeStyle === "string" ? context.strokeStyle : "", shapeData = particle.shapeData, backFill = resolveBackFill(hasStroke, frontFill, frontStroke, shapeData, particle, hdr, peakNits, mode);
    context.lineWidth = lineWidth;
    context.lineJoin = "round";
    context.lineCap = "round";
    const currentOffset = engine_1.Vector.origin, nextOffset = engine_1.Vector.origin, currentBase = engine_1.Vector.origin, nextBase = engine_1.Vector.origin, currentSide = engine_1.Vector.origin, nextSide = engine_1.Vector.origin;
    for (let i = noPoint; i < points.length - firstPoint; i++) {
        const current = points[i], next = points[i + firstPoint];
        if (!current || !next) {
            continue;
        }
        currentOffset.setTo(current.position);
        currentOffset.addTo(drawOffsets);
        nextOffset.setTo(next.position);
        nextOffset.addTo(drawOffsets);
        currentBase.setTo(current.position);
        currentBase.subFrom(center);
        nextBase.setTo(next.position);
        nextBase.subFrom(center);
        currentSide.setTo(currentOffset);
        currentSide.subFrom(center);
        nextSide.setTo(nextOffset);
        nextSide.subFrom(center);
        const minY = Math.min(current.position.y, next.position.y, currentOffset.y, nextOffset.y), maxY = Math.max(current.position.y, next.position.y, currentOffset.y, nextOffset.y), isFront = getSegmentSide(current.position.x, current.position.y, next.position.x, next.position.y, nextOffset.x, nextOffset.y) < noDistance, segmentStyle = isFront ? frontFill : backFill;
        if (minY > bounds.y + drawOffsets.length || maxY < -drawOffsets.length) {
            continue;
        }
        context.fillStyle = segmentStyle;
        if (hasStroke) {
            context.strokeStyle = segmentStyle;
        }
        if (i === noPoint) {
            drawEdgeSegments(context, currentBase, nextBase, currentSide, nextSide, true, false, hasFill, hasStroke);
        }
        else if (i === points.length - secondPoint) {
            drawEdgeSegments(context, currentBase, nextBase, currentSide, nextSide, false, true, hasFill, hasStroke);
        }
        else {
            drawEdgeSegments(context, currentBase, nextBase, currentSide, nextSide, false, false, hasFill, hasStroke);
        }
    }
    context.fillStyle = frontFill;
    if (hasStroke) {
        context.strokeStyle = frontStroke;
    }
    context.beginPath();
}
