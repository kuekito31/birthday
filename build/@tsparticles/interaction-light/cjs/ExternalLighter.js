"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExternalLighter = void 0;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const engine_1 = require("@tsparticles/engine");
const Utils_js_1 = require("./Utils.js");
const Light_js_1 = require("./Options/Classes/Light.js");
class ExternalLighter extends plugin_interactivity_1.ExternalInteractorBase {
    maxDistance = 0;
    #pluginManager;
    constructor(pluginManager, container) {
        super(container);
        this.#pluginManager = pluginManager;
    }
    clear() {
    }
    init() {
    }
    interact(interactivityData) {
        const container = this.container, options = container.actualOptions, interactivity = interactivityData;
        if (!options.interactivity?.events.onHover.enable || interactivity.status !== "pointermove") {
            return;
        }
        const mousePos = interactivity.mouse.position;
        if (!mousePos) {
            return;
        }
        container.canvas.render.draw(ctx => {
            (0, Utils_js_1.drawLight)(container, ctx, mousePos);
        });
    }
    isEnabled(interactivityData, particle) {
        const container = this.container, mouse = interactivityData.mouse, interactivity = particle?.interactivity ?? container.actualOptions.interactivity, events = interactivity?.events;
        if (!(events?.onHover.enable && mouse.position)) {
            return false;
        }
        const res = (0, engine_1.isInArray)(Utils_js_1.lightMode, events.onHover.mode);
        if (res && interactivity?.modes.light) {
            const lightGradient = interactivity.modes.light.area.gradient;
            container.canvas.mouseLight = {
                start: (0, engine_1.rangeColorToRgb)(this.#pluginManager, lightGradient.start),
                stop: (0, engine_1.rangeColorToRgb)(this.#pluginManager, lightGradient.stop),
            };
        }
        return res;
    }
    loadModeOptions(options, ...sources) {
        (0, engine_1.loadOptionProperty)(options, "light", Light_js_1.Light, ...sources);
    }
    reset() {
    }
}
exports.ExternalLighter = ExternalLighter;
