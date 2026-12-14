"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawRoundedCard = drawRoundedCard;
const engine_1 = require("@tsparticles/engine");
const SuitType_js_1 = require("./SuitType.js");
const path_utils_1 = require("@tsparticles/path-utils");
const paths_js_1 = require("./paths.js");
const cardWidthRatio = (engine_1.double * engine_1.double) / engine_1.triple, cardHeightRatio = engine_1.double, cornerRadiusRatio = 0.2, cornerFontRatio = 0.4, cornerSuitRatio = 0.3, centerSuitRatio = 0.7, cornerPaddingRatio = 0.2, textHorizontalOffsetRatio = 0.25, minAngle = 0, suitEdgeBufferFactor = 0.1, fixedCacheKey = 2, cardsCache = new Map(), redSuitColor = { r: 215, g: 20, b: 20 }, blackSuitColor = { r: 18, g: 18, b: 18 };
function drawRoundedCard(ctx, radius, cardData, hdr, flipped, canvasSettings, peakNits, mode) {
    if (flipped) {
        drawRoundedCardBack(ctx, radius);
    }
    else {
        const cacheKey = getCacheKey(radius, hdr, cardData, peakNits, mode), cardWidth = radius * cardWidthRatio, cardHeight = radius * cardHeightRatio, halfWidth = cardWidth * engine_1.half, halfHeight = cardHeight * engine_1.half;
        let cachedData = cardsCache.get(cacheKey);
        if (!cachedData) {
            const cacheCanvas = new OffscreenCanvas(cardWidth, cardHeight), cacheCtx = cacheCanvas.getContext("2d", canvasSettings);
            if (cacheCtx) {
                cacheCtx.translate(halfWidth, halfHeight);
                drawRoundedCardFront(cacheCtx, radius, cardData, hdr, peakNits, mode);
                cachedData = cacheCanvas instanceof HTMLCanvasElement ? cacheCanvas : cacheCanvas.transferToImageBitmap();
                cardsCache.set(cacheKey, cachedData);
            }
        }
        if (cachedData) {
            ctx.drawImage(cachedData, -halfWidth, -halfHeight, cardWidth, cardHeight);
        }
        else {
            drawRoundedCardFront(ctx, radius, cardData, hdr, peakNits, mode);
        }
    }
}
function getCacheKey(radius, hdr, cardData, peakNits, mode) {
    return `${radius.toFixed(fixedCacheKey)}-${hdr ? "hdr" : "sdr"}-${peakNits !== undefined ? peakNits.toFixed(fixedCacheKey) : "default"}-${mode ?? "default"}-${cardData.suit}-${cardData.value}`;
}
function drawRoundedCardBack(ctx, radius) {
    drawCardBody(ctx, radius);
}
function drawRoundedCardFront(ctx, radius, cardData, hdr, peakNits, mode) {
    const { suit, value } = cardData, cardWidth = radius * cardWidthRatio, cardHeight = radius * cardHeightRatio, halfWidth = cardWidth * engine_1.half, halfHeight = cardHeight * engine_1.half, cornerPadding = radius * cornerPaddingRatio, cornerFontSize = radius * cornerFontRatio, cornerSuitSize = radius * cornerSuitRatio, centerSuitSize = radius * centerSuitRatio, textOffset = radius * textHorizontalOffsetRatio, suitEdgeBuffer = radius * suitEdgeBufferFactor, isRed = suit === SuitType_js_1.SuitType.hearts || suit === SuitType_js_1.SuitType.diamonds, color = isRed
        ? (0, engine_1.getStyleFromRgb)(redSuitColor, hdr, undefined, peakNits, mode)
        : (0, engine_1.getStyleFromRgb)(blackSuitColor, hdr, undefined, peakNits, mode);
    ctx.save();
    drawCardBody(ctx, radius);
    ctx.fillStyle = (0, engine_1.getStyleFromRgb)({ r: 255, g: 255, b: 255 }, hdr, undefined, peakNits, mode);
    ctx.fill();
    ctx.strokeStyle = (0, engine_1.getStyleFromRgb)({ r: 0, g: 0, b: 0 }, hdr, undefined, peakNits, mode);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = `bold ${cornerFontSize.toString()}px Arial, serif`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const topLeftX = -halfWidth + cornerPadding + suitEdgeBuffer, topLeftY = -halfHeight + cornerPadding + cornerFontSize * engine_1.half;
    ctx.save();
    ctx.translate(topLeftX, topLeftY);
    ctx.beginPath();
    (0, path_utils_1.drawPath)(ctx, cornerSuitSize, paths_js_1.paths[suit]);
    ctx.fill();
    ctx.restore();
    ctx.fillText(value, topLeftX + textOffset, topLeftY);
    ctx.save();
    ctx.translate(halfWidth - cornerPadding - suitEdgeBuffer, halfHeight - cornerPadding - cornerFontSize * engine_1.half);
    ctx.rotate(Math.PI);
    ctx.save();
    ctx.beginPath();
    (0, path_utils_1.drawPath)(ctx, cornerSuitSize, paths_js_1.paths[suit]);
    ctx.fill();
    ctx.restore();
    ctx.fillText(value, engine_1.originPoint.x + textOffset, engine_1.originPoint.y);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    (0, path_utils_1.drawPath)(ctx, centerSuitSize, paths_js_1.paths[suit]);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(engine_1.originPoint.x, engine_1.originPoint.y, engine_1.minRadius, minAngle, engine_1.doublePI, false);
    ctx.closePath();
    ctx.restore();
}
function drawCardBody(ctx, radius) {
    const cardWidth = radius * cardWidthRatio, cardHeight = radius * cardHeightRatio, halfWidth = cardWidth * engine_1.half, halfHeight = cardHeight * engine_1.half, cornerRadius = radius * cornerRadiusRatio;
    ctx.beginPath();
    ctx.moveTo(-halfWidth + cornerRadius, -halfHeight);
    ctx.lineTo(halfWidth - cornerRadius, -halfHeight);
    ctx.quadraticCurveTo(halfWidth, -halfHeight, halfWidth, -halfHeight + cornerRadius);
    ctx.lineTo(halfWidth, halfHeight - cornerRadius);
    ctx.quadraticCurveTo(halfWidth, halfHeight, halfWidth - cornerRadius, halfHeight);
    ctx.lineTo(-halfWidth + cornerRadius, halfHeight);
    ctx.quadraticCurveTo(-halfWidth, halfHeight, -halfWidth, halfHeight - cornerRadius);
    ctx.lineTo(-halfWidth, -halfHeight + cornerRadius);
    ctx.quadraticCurveTo(-halfWidth, -halfHeight, -halfWidth + cornerRadius, -halfHeight);
    ctx.closePath();
}
