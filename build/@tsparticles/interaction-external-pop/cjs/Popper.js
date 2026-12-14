"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Popper = void 0;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const engine_1 = require("@tsparticles/engine");
const popMode = "pop";
class Popper extends plugin_interactivity_1.ExternalInteractorBase {
    handleClickMode;
    maxDistance = 0;
    constructor(container) {
        super(container);
        this.handleClickMode = (mode, interactivityData) => {
            const container = this.container;
            if (mode !== popMode) {
                return;
            }
            const clickPos = interactivityData.mouse.clickPosition;
            if (!clickPos) {
                return;
            }
            const poppedParticles = container.particles.grid.queryCircle(clickPos, container.retina.pixelRatio);
            if (!poppedParticles.length) {
                return;
            }
            for (const particle of poppedParticles) {
                particle.destroy();
            }
        };
    }
    clear() {
    }
    init() {
    }
    interact() {
    }
    isEnabled(interactivityData, particle) {
        const container = this.container, options = container.actualOptions, mouse = interactivityData.mouse, events = (particle?.interactivity ?? options.interactivity)?.events;
        return !!events && mouse.clicking && mouse.inside && !!mouse.position && (0, engine_1.isInArray)(popMode, events.onClick.mode);
    }
    reset() {
    }
}
exports.Popper = Popper;
