(function(g){g.__tsParticlesInternals=g.__tsParticlesInternals||{};g.__tsParticlesInternals.bundles=g.__tsParticlesInternals.bundles||{};g.__tsParticlesInternals.effects=g.__tsParticlesInternals.effects||{};g.__tsParticlesInternals.engine=g.__tsParticlesInternals.engine||{};g.__tsParticlesInternals.interactions=g.__tsParticlesInternals.interactions||{};g.__tsParticlesInternals.palettes=g.__tsParticlesInternals.palettes||{};g.__tsParticlesInternals.paths=g.__tsParticlesInternals.paths||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins.emittersShapes=g.__tsParticlesInternals.plugins.emittersShapes||{};g.__tsParticlesInternals.presets=g.__tsParticlesInternals.presets||{};g.__tsParticlesInternals.shapes=g.__tsParticlesInternals.shapes||{};g.__tsParticlesInternals.updaters=g.__tsParticlesInternals.updaters||{};g.__tsParticlesInternals.utils=g.__tsParticlesInternals.utils||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas.utils=g.__tsParticlesInternals.canvas.utils||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path.utils=g.__tsParticlesInternals.path.utils||{};var __tsProxyFactory=typeof Proxy!=="undefined"?function(obj){return new Proxy(obj,{get:function(target,key){if(!(key in target)){target[key]={};}return target[key];}});}:function(obj){return obj;};g.__tsParticlesInternals.bundles=__tsProxyFactory(g.__tsParticlesInternals.bundles);g.__tsParticlesInternals.effects=__tsProxyFactory(g.__tsParticlesInternals.effects);g.__tsParticlesInternals.interactions=__tsProxyFactory(g.__tsParticlesInternals.interactions);g.__tsParticlesInternals.palettes=__tsProxyFactory(g.__tsParticlesInternals.palettes);g.__tsParticlesInternals.paths=__tsProxyFactory(g.__tsParticlesInternals.paths);g.__tsParticlesInternals.plugins=__tsProxyFactory(g.__tsParticlesInternals.plugins);g.__tsParticlesInternals.plugins.emittersShapes=__tsProxyFactory(g.__tsParticlesInternals.plugins.emittersShapes);g.__tsParticlesInternals.presets=__tsProxyFactory(g.__tsParticlesInternals.presets);g.__tsParticlesInternals.shapes=__tsProxyFactory(g.__tsParticlesInternals.shapes);g.__tsParticlesInternals.updaters=__tsProxyFactory(g.__tsParticlesInternals.updaters);g.__tsParticlesInternals.utils=__tsProxyFactory(g.__tsParticlesInternals.utils);g.__tsParticlesInternals.canvas=__tsProxyFactory(g.__tsParticlesInternals.canvas);g.__tsParticlesInternals.path=__tsProxyFactory(g.__tsParticlesInternals.path);})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
(function (g) {
/* Shape v4.6.0 */
g.__tsParticlesInternals = g.__tsParticlesInternals || {};
g.__tsParticlesInternals.shapes = g.__tsParticlesInternals.shapes || {};
(function (exports, engine) {
    'use strict';

    const defaultParticleDist = 8, defaultMass = 1, defaultDrag = 0.05, defaultVelocityInherit = 5, defaultOscillationSpeed = 3, defaultOscillationDistance = 40, defaultAngle = 45, defaultPointCount = 30, minPointCount = 4, noPoint = 0, firstPoint = 1, secondPoint = 2, lineWidth = 1, randomTimeFactor = 100, degrees = 180, fixedDurationFrames = 50, fixedDuration = firstPoint / fixedDurationFrames, minDelta = 1e-6, maxVelocityInherit = 800, noDistance = 0;
    function setRibbonBounds(particle, width, height) {
        particle.ribbonBounds = engine.Vector.create(width, height);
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
        particle.ribbonHead ??= engine.Vector.create(particle.position.x, particle.position.y);
        return particle.ribbonHead;
    }
    function getPreviousHead(particle) {
        particle.ribbonPreviousHead ??= engine.Vector.create(particle.position.x, particle.position.y);
        return particle.ribbonPreviousHead;
    }
    function createRibbonState(particle) {
        const shapeData = particle.shapeData, countConfig = shapeData?.count ?? defaultPointCount, count = Math.max(minPointCount, Math.round(engine.getRangeValue(countConfig))), particleDist = engine.getRangeValue(shapeData?.particleDist ?? defaultParticleDist), mass = engine.getRangeValue(shapeData?.mass ?? defaultMass), drag = engine.getRangeValue(shapeData?.drag ?? defaultDrag), velocityInherit = engine.getRangeValue(shapeData?.velocityInherit ?? defaultVelocityInherit), oscillationSpeed = engine.getRangeValue(shapeData?.oscillationSpeed ?? defaultOscillationSpeed), oscillationDistance = engine.getRangeValue(shapeData?.oscillationDistance ?? defaultOscillationDistance), angle = engine.getRangeValue(shapeData?.angle ?? defaultAngle), angleRad = (Math.PI / degrees) * angle, head = engine.Vector.create(particle.position.x, particle.position.y), bounds = particle.ribbonBounds;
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
        particle.ribbonTime = engine.getRandom() * randomTimeFactor;
        particle.ribbonOffsets = engine.Vector.create(Math.cos(angleRad), Math.sin(angleRad));
        particle.ribbonHead = head;
        particle.ribbonPreviousHead = engine.Vector.create(head.x, head.y);
        particle.ribbonPreviousPosition = engine.Vector.create(particle.position.x, particle.position.y);
        const trailAngle = particle.velocity.angle + Math.PI, noiseScale = particleDist * engine.half;
        particle.ribbonPoints = new Array(count);
        for (let i = noPoint; i < count; i++) {
            const offset = i * particleDist, perpNoise = (engine.getRandom() - engine.half) * noiseScale, perpAngle = trailAngle + Math.PI * engine.half;
            particle.ribbonPoints[i] = {
                force: engine.Vector.origin,
                position: engine.Vector.create(head.x + Math.cos(trailAngle) * offset + Math.cos(perpAngle) * perpNoise, head.y + Math.sin(trailAngle) * offset + Math.sin(perpAngle) * perpNoise),
                velocity: engine.Vector.origin,
            };
        }
    }
    function resetRibbonState(particle) {
        const points = particle.ribbonPoints, bounds = particle.ribbonBounds, width = bounds?.x ?? noDistance, height = bounds?.y ?? noDistance, position = engine.Vector.create(engine.getRandom() * width, -engine.getRandom() * height);
        if (!bounds) {
            return;
        }
        if (!points?.length) {
            createRibbonState(particle);
            return;
        }
        particle.position.x = position.x;
        particle.position.y = position.y;
        particle.ribbonHead = engine.Vector.create(position.x, position.y);
        particle.ribbonPreviousHead = engine.Vector.create(position.x, position.y);
        particle.ribbonPreviousPosition = engine.Vector.create(position.x, position.y);
        particle.ribbonTime = engine.getRandom() * randomTimeFactor;
        for (let i = noPoint; i < points.length; i++) {
            const point = points[i];
            if (!point) {
                continue;
            }
            point.position = engine.Vector.create(position.x, position.y - i * getParticleDist(particle));
            point.force = engine.Vector.origin;
            point.velocity = engine.Vector.origin;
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
        const mass = getMass(particle), drag = getDrag(particle), totalForce = engine.Vector.create(point.force.x, point.force.y), speed = point.velocity.length, dragVelocity = engine.Vector.create(point.velocity.x, point.velocity.y);
        dragVelocity.multTo(drag * mass * speed);
        totalForce.subFrom(dragVelocity);
        const acceleration = totalForce.div(mass);
        point.position.addTo(point.velocity.mult(dt));
        point.velocity.addTo(acceleration.mult(dt));
        point.force = engine.Vector.origin;
    }
    function updateRibbon(data) {
        const { particle, delta } = data, points = particle.ribbonPoints, offsets = particle.ribbonOffsets, bounds = particle.ribbonBounds;
        if (!points?.length || !offsets || !bounds) {
            return;
        }
        const dt = Math.min(fixedDuration, Math.max(delta.value / engine.millisecondsToSeconds, minDelta)), head = getHead(particle), previousHead = getPreviousHead(particle), velocityInherit = getVelocityInherit(particle), followsParticleMotion = particle.options.move.enable, oscillationSpeed = getOscillationSpeed(particle);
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
                firstPointObj.position = engine.Vector.create(head.x, head.y);
                firstPointObj.velocity = engine.Vector.origin;
                firstPointObj.force = engine.Vector.origin;
            }
            for (let i = firstPoint; i < points.length; i++) {
                const point = points[i];
                if (!point) {
                    continue;
                }
                const offset = i * dist;
                point.position = engine.Vector.create(head.x + Math.cos(trailAngle) * offset, head.y + Math.sin(trailAngle) * offset);
                point.velocity = engine.Vector.origin;
                point.force = engine.Vector.origin;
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
        first.position = engine.Vector.create(head.x, head.y);
        const dX = previousHead.x - head.x, dY = previousHead.y - head.y, movement = Math.sqrt(dX * dX + dY * dY), velocityFactor = Math.min((movement / dt) * velocityInherit, maxVelocityInherit);
        particle.ribbonPreviousHead = engine.Vector.create(head.x, head.y);
        particle.ribbonPreviousPosition = engine.Vector.create(particle.position.x, particle.position.y);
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
        return engine.Vector.create((a.x + b.x) * engine.half, (a.y + b.y) * engine.half);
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
            const frontHsl = engine.getHslFromAnimation(particle.fillColor);
            if (frontHsl) {
                const altered = engine.alterHsl(frontHsl, engine.AlterType.darken, engine.getRangeValue(shapeData.darken.value));
                backFill = engine.getStyleFromHsl(altered, hdr, undefined, peakNits, mode);
            }
        }
        else if (shapeData?.enlighten?.enable) {
            const frontHsl = engine.getHslFromAnimation(particle.fillColor);
            if (frontHsl) {
                const altered = engine.alterHsl(frontHsl, engine.AlterType.enlighten, engine.getRangeValue(shapeData.enlighten.value));
                backFill = engine.getStyleFromHsl(altered, hdr, undefined, peakNits, mode);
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
        const currentOffset = engine.Vector.origin, nextOffset = engine.Vector.origin, currentBase = engine.Vector.origin, nextBase = engine.Vector.origin, currentSide = engine.Vector.origin, nextSide = engine.Vector.origin;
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

    const defaultSides = 12, defaultRibbonCount = 30, sidesMultiplier = 2, insideMargin = 0;
    function prepareRibbonParticle(particle, width, height) {
        setRibbonBounds(particle, width, height);
        ensureRibbonState(particle);
    }
    function getRibbonCountConfig(particle) {
        return particle.shapeData?.count ?? defaultRibbonCount;
    }
    function ensureRibbonState(particle) {
        const points = particle.ribbonPoints, countConfig = getRibbonCountConfig(particle);
        if (!points?.length || points.length !== particle.ribbonPointsCount || particle.ribbonCountConfig !== countConfig) {
            createRibbonState(particle);
        }
    }
    function isInsideByDirection(data, minX, maxX, minY, maxY, margin) {
        const { canvasSize, direction } = data;
        if (direction === engine.OutModeDirection.bottom) {
            return minY <= canvasSize.height + margin;
        }
        if (direction === engine.OutModeDirection.left) {
            return maxX >= -margin;
        }
        if (direction === engine.OutModeDirection.right) {
            return minX <= canvasSize.width + margin;
        }
        if (direction === engine.OutModeDirection.top) {
            return maxY >= -margin;
        }
        return maxX >= -margin && maxY >= -margin && minX <= canvasSize.width + margin && minY <= canvasSize.height + margin;
    }
    function isInsideOnBounce(data) {
        const { canvasSize, direction, particle, radius } = data, collisionPosition = particle.getPosition();
        switch (direction) {
            case engine.OutModeDirection.bottom:
                return collisionPosition.y + radius < canvasSize.height;
            case engine.OutModeDirection.left:
                return collisionPosition.x - radius > 0;
            case engine.OutModeDirection.right:
                return collisionPosition.x + radius < canvasSize.width;
            case engine.OutModeDirection.top:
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
            updateRibbon(data);
            drawRibbon(data, this.#container.hdr, this.#container.peakNits, this.#container.hdrMode);
        }
        getSidesCount(particle) {
            const pointsLen = particle.ribbonPoints?.length;
            if (!pointsLen) {
                return defaultSides;
            }
            return Math.max(defaultSides, pointsLen * sidesMultiplier);
        }
        isInsideCanvas(data) {
            const { outMode, particle, radius } = data, points = particle.ribbonPoints, offsets = particle.ribbonOffsets, position = particle.position, strictBounds = outMode === engine.OutMode.destroy || outMode === engine.OutMode.out, scaledOffsetLen = (offsets?.length ?? engine.minRadius) * radius, headRadius = Math.max(radius, scaledOffsetLen);
            if (outMode === engine.OutMode.bounce || outMode === engine.OutMode.split) {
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
                : engine.minRadius, margin = Math.max(headRadius, particle.ribbonParticleDist ?? engine.minRadius) + oscAmp;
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

    async function loadRibbonShape(engine) {
        engine.checkVersion("4.6.0");
        await engine.pluginManager.register(e => {
            e.pluginManager.addShape(["ribbon"], (container) => Promise.resolve(new RibbonDrawer(container)));
        });
    }

    const globalObject = globalThis;
    globalObject.__tsParticlesInternals = globalObject.__tsParticlesInternals ?? {};
    globalObject.loadRibbonShape = loadRibbonShape;

    exports.loadRibbonShape = loadRibbonShape;

})(g.__tsParticlesInternals.shapes.ribbon = g.__tsParticlesInternals.shapes.ribbon || {}, g.__tsParticlesInternals.engine);
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : self);

Object.assign(globalThis.window || globalThis, { loadRibbonShape: (globalThis.__tsParticlesInternals.shapes.ribbon || {}).loadRibbonShape });
