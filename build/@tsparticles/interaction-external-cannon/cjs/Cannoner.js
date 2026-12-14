"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cannoner = void 0;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const engine_1 = require("@tsparticles/engine");
const Cannon_js_1 = require("./Options/Classes/Cannon.js");
var CannonState;
(function (CannonState) {
    CannonState[CannonState["idle"] = 0] = "idle";
    CannonState[CannonState["aiming"] = 1] = "aiming";
    CannonState[CannonState["fired"] = 2] = "fired";
})(CannonState || (CannonState = {}));
const cannonMode = "cannon", minAngle = 0, powerRadiusMin = 4, powerRadiusMaxDenominator = 20, powerRadiusMaxFactor = engine_1.identity / powerRadiusMaxDenominator, minTapsLength = 2, piDeg = 180, minDistance = 0;
function angleRad(x0, y0, x1, y1) {
    return Math.atan2(y1 - y0, x1 - x0);
}
class Cannoner extends plugin_interactivity_1.ExternalInteractorBase {
    maxDistance = 0;
    #data;
    #gesture = {
        origin: engine_1.Vector.origin,
        current: engine_1.Vector.origin,
        active: false,
    };
    #lastDownPosition = undefined;
    #state = CannonState.idle;
    constructor(container) {
        super(container);
    }
    clear(_particle, _delta) {
    }
    init() {
        const options = this.container.actualOptions.interactivity?.modes.cannon ?? new Cannon_js_1.Cannon();
        this.#data = {
            spread: (0, engine_1.degToRad)(options.spread),
            maxDragDistance: options.maxDragDistance,
            velocityFactor: options.velocityFactor,
            particleFactor: options.particleFactor,
            minParticles: options.minParticles,
            maxParticles: options.maxParticles,
            drawVector: options.drawVector,
            vectorColor: options.vectorColor,
        };
    }
    interact(interactivityData, _delta) {
        const mouse = interactivityData.mouse, mousePos = mouse.position, clicking = mouse.clicking, downPos = mouse.downPosition;
        if (clicking && downPos && downPos !== this.#lastDownPosition && this.#state === CannonState.idle) {
            this.#lastDownPosition = downPos;
            this.#gesture = {
                origin: { x: downPos.x, y: downPos.y },
                current: { x: downPos.x, y: downPos.y },
                active: true,
            };
            this.#state = CannonState.aiming;
        }
        if (this.#state === CannonState.aiming && mousePos) {
            this.#gesture.current = { x: mousePos.x, y: mousePos.y };
            this.#drawVector();
        }
        if (!clicking && this.#state === CannonState.aiming) {
            this.#gesture.active = false;
            this.#fire();
            this.#state = CannonState.idle;
        }
    }
    isEnabled(interactivityData) {
        const container = this.container, events = container.actualOptions.interactivity?.events;
        if (!events?.onClick.enable) {
            return false;
        }
        const modes = events.onClick.mode, modeEnabled = Array.isArray(modes) ? modes.includes(cannonMode) : modes === cannonMode;
        if (!modeEnabled) {
            return false;
        }
        return this.#state !== CannonState.idle || interactivityData.mouse.clicking;
    }
    loadModeOptions(options, ...sources) {
        (0, engine_1.loadOptionProperty)(options, "cannon", Cannon_js_1.Cannon, ...sources);
    }
    reset(_interactivityData, _particle) {
    }
    #drawVector() {
        this.container.canvas.render.draw(ctx => {
            const opts = this.#data;
            if (!opts) {
                return;
            }
            const { origin, current } = this.#gesture, pxRatio = this.container.retina.pixelRatio, dragDist = (0, engine_1.getDistance)(origin, current), clampedDist = opts.maxDragDistance > engine_1.none ? Math.min(dragDist, opts.maxDragDistance * pxRatio) : dragDist, clampRatio = dragDist > minDistance ? clampedDist / dragDist : minDistance, clampedX = origin.x + (current.x - origin.x) * clampRatio, clampedY = origin.y + (current.y - origin.y) * clampRatio;
            ctx.save();
            ctx.strokeStyle = opts.vectorColor;
            ctx.lineWidth = engine_1.double * pxRatio;
            ctx.beginPath();
            ctx.moveTo(origin.x, origin.y);
            ctx.lineTo(clampedX, clampedY);
            ctx.stroke();
            const radius = Math.max(powerRadiusMin, clampedDist * powerRadiusMaxFactor) * pxRatio;
            ctx.beginPath();
            ctx.arc(origin.x, origin.y, radius, minAngle, engine_1.doublePI);
            ctx.strokeStyle = opts.vectorColor;
            ctx.lineWidth = engine_1.double * pxRatio;
            ctx.stroke();
            ctx.restore();
        });
    }
    #fire() {
        const opts = this.#data;
        if (!opts) {
            return;
        }
        const { origin, current } = this.#gesture, pxRatio = this.container.retina.pixelRatio, dist = (0, engine_1.getDistance)(origin, current), dragLength = opts.maxDragDistance > engine_1.none ? Math.min(dist, opts.maxDragDistance * pxRatio) : dist;
        if (dragLength < minTapsLength) {
            return;
        }
        const pxRatioFactor = engine_1.identity / pxRatio, launchAngle = angleRad(current.x, current.y, origin.x, origin.y), velocity = dragLength * pxRatioFactor * opts.velocityFactor, count = Math.min(opts.maxParticles, Math.max(opts.minParticles, Math.round(dragLength * opts.particleFactor))), toDeg = piDeg / Math.PI;
        for (let i = 0; i < count; i++) {
            const spreadAngle = launchAngle + (0, engine_1.getRandomInRange)(-opts.spread, opts.spread), speed = (0, engine_1.getRandomInRange)(velocity * engine_1.quarter, velocity);
            this.container.particles.addParticle(origin, {
                move: {
                    enable: true,
                    speed,
                    direction: spreadAngle * toDeg,
                },
            });
        }
    }
}
exports.Cannoner = Cannoner;
