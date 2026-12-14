"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurvesPathGenerator = void 0;
const engine_1 = require("@tsparticles/engine");
const Curves_js_1 = require("./Curves.js");
const defaultOptions = {
    rndFunc: null,
    period: 100,
    nbHarmonics: 2,
    attenHarmonics: 0.8,
    lowValue: -0.03,
    highValue: 0.03,
};
function randomVelocity() {
    const offset = 0.8, factor = 0.6;
    return (0, engine_1.getRandom)() * factor + offset;
}
class CurvesPathGenerator {
    options;
    #container;
    constructor(container) {
        this.#container = container;
        this.options = (0, engine_1.deepExtend)({}, defaultOptions);
    }
    generate(particle) {
        if (!particle.pathGen) {
            const options = this.options;
            particle.pathGen = (0, Curves_js_1.CurvesPathGen)(options.rndFunc, options.period, options.nbHarmonics, options.attenHarmonics, options.lowValue, options.highValue);
        }
        if (particle.curveVelocity) {
            particle.curveVelocity.length += 0.01;
            particle.curveVelocity.angle = (particle.curveVelocity.angle + particle.pathGen()) % engine_1.doublePI;
        }
        else {
            particle.curveVelocity = engine_1.Vector.origin;
            particle.curveVelocity.length = randomVelocity();
            particle.curveVelocity.angle = (0, engine_1.getRandom)() * engine_1.doublePI;
        }
        particle.velocity.x = 0;
        particle.velocity.y = 0;
        return particle.curveVelocity;
    }
    init() {
        const sourceOptions = this.#container.actualOptions.particles.move.path.options;
        if ((0, engine_1.isFunction)(sourceOptions["rndFunc"])) {
            this.options.rndFunc = sourceOptions["rndFunc"];
        }
        else if ((0, engine_1.isString)(sourceOptions["rndFunc"])) {
            this.options.rndFunc =
                globalThis[sourceOptions["rndFunc"]] ??
                    this.options.rndFunc;
        }
        this.options.period = sourceOptions["period"] ?? this.options.period;
        this.options.nbHarmonics = sourceOptions["nbHarmonics"] ?? this.options.nbHarmonics;
        this.options.attenHarmonics =
            sourceOptions["attenHarmonics"] ?? this.options.attenHarmonics;
        this.options.lowValue = sourceOptions["lowValue"] ?? this.options.lowValue;
        this.options.highValue = sourceOptions["highValue"] ?? this.options.highValue;
    }
    reset(particle) {
        delete particle.pathGen;
        delete particle.curveVelocity;
    }
    update() {
    }
}
exports.CurvesPathGenerator = CurvesPathGenerator;
