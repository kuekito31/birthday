"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShadowDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const defaultShadowBlur = 0, defaultShadowOffsetValue = 0;
class ShadowDrawer {
    #container;
    #pluginManager;
    constructor(pluginManager, container) {
        this.#pluginManager = pluginManager;
        this.#container = container;
    }
    drawAfter(data) {
        const { context } = data;
        context.restore();
    }
    drawBefore(data) {
        const { particle, context } = data, container = this.#container, shadowParticle = particle, shadowColor = shadowParticle.shadowColor, shadowOffset = shadowParticle.shadowOffset;
        if (!shadowColor) {
            return;
        }
        context.save();
        context.shadowBlur = shadowParticle.shadowBlur ?? defaultShadowBlur;
        context.shadowColor = (0, engine_1.getStyleFromRgb)(shadowColor, container.hdr, undefined, container.peakNits, container.hdrMode);
        context.shadowOffsetX = shadowOffset?.x ?? defaultShadowOffsetValue;
        context.shadowOffsetY = shadowOffset?.y ?? defaultShadowOffsetValue;
    }
    particleInit(_container, particle) {
        const effectData = particle.effectData, shadowColor = engine_1.OptionsColor.create(new engine_1.OptionsColor(), effectData?.color);
        particle.shadowColor = (0, engine_1.rangeColorToRgb)(this.#pluginManager, shadowColor);
        particle.shadowBlur = effectData?.blur ?? defaultShadowBlur;
        particle.shadowOffset = effectData?.offset ?? engine_1.originPoint;
    }
}
exports.ShadowDrawer = ShadowDrawer;
