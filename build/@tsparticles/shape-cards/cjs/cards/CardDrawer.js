"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CardDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const utils_js_1 = require("../utils.js");
class CardDrawer {
    #container;
    constructor(container) {
        this.#container = container;
    }
    draw(data) {
        const { context, particle, opacity, radius } = data;
        if (!particle.cardData) {
            return;
        }
        const defaultOpacity = context.globalAlpha, container = this.#container;
        context.globalAlpha = opacity;
        (0, utils_js_1.drawRoundedCard)(context, radius, particle.cardData, container.hdr, particle.isShowingBack(), container.canvas.render.settings, container.peakNits, container.hdrMode);
        context.globalAlpha = defaultOpacity;
    }
    particleInit(_container, particle) {
        const shape = particle.shapeData;
        if (!shape) {
            return;
        }
        particle.cardData = (0, engine_1.deepExtend)({}, shape);
    }
}
exports.CardDrawer = CardDrawer;
