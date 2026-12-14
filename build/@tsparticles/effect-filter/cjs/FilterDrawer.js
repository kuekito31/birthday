"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilterDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
class FilterDrawer {
    drawAfter(data) {
        const { context } = data;
        context.restore();
    }
    drawBefore(data) {
        const { context, particle } = data;
        context.save();
        const blurValue = typeof particle.filterBlur === "number" ? `${particle.filterBlur}px` : particle.filterBlur, brightnessValue = particle.filterBrightness, contrastValue = particle.filterContrast, dropShadowValue = particle.filterDropShadow, grayscaleValue = particle.filterGrayscale, hueRotateValue = typeof particle.filterHueRotate === "number" ? `${particle.filterHueRotate}deg` : particle.filterHueRotate, invertValue = particle.filterInvert, opacityValue = particle.filterOpacity, saturateValue = particle.filterSaturate, sepiaValue = particle.filterSepia, urlValue = particle.filterUrl, blurString = blurValue ? `blur(${blurValue})` : "", brightnessString = (0, engine_1.isNull)(brightnessValue) ? "" : `brightness(${brightnessValue})`, contrastString = (0, engine_1.isNull)(contrastValue) ? "" : `contrast(${contrastValue})`, dropShadowString = dropShadowValue ? `drop-shadow(${dropShadowValue})` : "", grayscaleString = (0, engine_1.isNull)(grayscaleValue) ? "" : `grayscale(${grayscaleValue})`, hueRotateString = (0, engine_1.isNull)(hueRotateValue) ? "" : `hue-rotate(${hueRotateValue})`, invertString = (0, engine_1.isNull)(invertValue) ? "" : `invert(${invertValue})`, opacityString = (0, engine_1.isNull)(opacityValue) ? "" : `opacity(${opacityValue})`, saturateString = (0, engine_1.isNull)(saturateValue) ? "" : `saturate(${saturateValue})`, sepiaString = (0, engine_1.isNull)(sepiaValue) ? "" : `sepia(${sepiaValue})`, urlString = urlValue ? `url(${urlValue})` : "";
        context.filter =
            `${blurString} ${brightnessString} ${contrastString} ${dropShadowString} ${grayscaleString} ${hueRotateString} ${invertString} ${opacityString} ${saturateString} ${sepiaString} ${urlString}`.trim();
    }
    particleInit(_container, particle) {
        const effectData = particle.effectData;
        if (!effectData) {
            return;
        }
        particle.filterBlur = effectData.blur;
        particle.filterBrightness = effectData.brightness;
        particle.filterContrast = effectData.contrast;
        particle.filterDropShadow = effectData.dropShadow;
        particle.filterGrayscale = effectData.grayscale;
        particle.filterHueRotate = effectData.hueRotate;
        particle.filterInvert = effectData.invert;
        particle.filterOpacity = effectData.opacity;
        particle.filterSaturate = effectData.saturate;
        particle.filterSepia = effectData.sepia;
        particle.filterUrl = effectData.url;
    }
}
exports.FilterDrawer = FilterDrawer;
