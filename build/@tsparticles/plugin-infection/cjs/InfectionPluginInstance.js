"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfectionPluginInstance = void 0;
const engine_1 = require("@tsparticles/engine");
const Infecter_js_1 = require("./Infecter.js");
const minStage = 0;
class InfectionPluginInstance {
    #container;
    constructor(container) {
        this.#container = container;
        this.#container.infecter = new Infecter_js_1.Infecter(this.#container);
    }
    particleFillColor(particle) {
        const options = this.#container.actualOptions;
        if (!particle.infection || !options.infection) {
            return;
        }
        const infectionStage = particle.infection.stage, infection = options.infection, infectionStages = infection.stages;
        return infectionStage === undefined ? undefined : infectionStages[infectionStage]?.color;
    }
    particlesSetup() {
        const options = this.#container.actualOptions;
        if (!options.infection) {
            return;
        }
        for (let i = 0; i < options.infection.infections; i++) {
            const notInfected = this.#container.particles.filter(p => {
                const infP = p;
                infP.infection ??= {};
                return infP.infection.stage === undefined;
            }), infected = (0, engine_1.itemFromArray)(notInfected);
            if (!infected) {
                continue;
            }
            this.#container.infecter?.startInfection(infected, minStage);
        }
    }
    particleStrokeColor(particle) {
        return this.particleFillColor(particle);
    }
}
exports.InfectionPluginInstance = InfectionPluginInstance;
