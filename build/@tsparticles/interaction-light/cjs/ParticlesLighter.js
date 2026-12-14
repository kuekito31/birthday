"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParticlesLighter = void 0;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const engine_1 = require("@tsparticles/engine");
const Utils_js_1 = require("./Utils.js");
class ParticlesLighter extends plugin_interactivity_1.ParticlesInteractorBase {
    maxDistance;
    #pluginManager;
    constructor(pluginManager, container) {
        super(container);
        this.#pluginManager = pluginManager;
        this.maxDistance = 0;
    }
    clear() {
    }
    init() {
    }
    interact(particle, interactivityData) {
        const container = this.container, options = container.actualOptions;
        if (!options.interactivity?.events.onHover.enable || interactivityData.status !== "pointermove") {
            return;
        }
        const mousePos = interactivityData.mouse.position;
        if (!mousePos) {
            return;
        }
        container.canvas.render.draw(ctx => {
            (0, Utils_js_1.drawParticleShadow)(container, ctx, particle, mousePos);
        });
    }
    isEnabled(particle, interactivityData) {
        const interactivity = particle.interactivity, mouse = interactivityData.mouse, events = interactivity.events;
        if (!(events.onHover.enable && mouse.position)) {
            return false;
        }
        const res = (0, engine_1.isInArray)(Utils_js_1.lightMode, events.onHover.mode);
        if (res && interactivity.modes.light) {
            const shadowOptions = interactivity.modes.light.shadow;
            particle.lightShadow = (0, engine_1.rangeColorToRgb)(this.#pluginManager, shadowOptions.color);
        }
        return res;
    }
    reset() {
    }
}
exports.ParticlesLighter = ParticlesLighter;
