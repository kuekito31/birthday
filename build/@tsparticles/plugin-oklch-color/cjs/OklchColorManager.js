"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OklchColorManager = void 0;
const engine_1 = require("@tsparticles/engine");
const utils_js_1 = require("./utils.js");
const oklchRegex = /oklch\(\s*(\d+(?:\.\d+)?)(%?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)(°)?(?:\s*\/\s*(0|1|0?\.\d+|\d{1,3}%))?\s*\)/i;
class OklchColorManager {
    accepts(input) {
        return input.startsWith("oklch");
    }
    handleColor(color) {
        const colorValue = color.value, oklchColor = colorValue.oklch ?? color.value;
        if (!("l" in oklchColor) || !("c" in oklchColor) || !("h" in oklchColor)) {
            return;
        }
        return (0, utils_js_1.oklchToRgb)(oklchColor);
    }
    handleRangeColor(color) {
        const colorValue = color.value, oklchColor = colorValue.oklch ?? color.value;
        if (!("l" in oklchColor) || !("c" in oklchColor) || !("h" in oklchColor)) {
            return;
        }
        return (0, utils_js_1.oklchToRgb)({
            l: (0, engine_1.getRangeValue)(oklchColor.l),
            c: (0, engine_1.getRangeValue)(oklchColor.c),
            h: (0, engine_1.getRangeValue)(oklchColor.h),
        });
    }
    parseString(input) {
        if (!this.accepts(input)) {
            return;
        }
        const result = oklchRegex.exec(input), indexes = {
            l: 1,
            lPercent: 2,
            c: 3,
            h: 4,
            a: 6,
        };
        if (!result) {
            return undefined;
        }
        const rawL = Number.parseFloat(result[indexes.l] ?? "0");
        if (result[indexes.lPercent]) {
            if (rawL < engine_1.none || rawL > engine_1.percentDenominator) {
                return undefined;
            }
        }
        else {
            if (rawL < engine_1.none || rawL > engine_1.identity) {
                return undefined;
            }
        }
        return (0, utils_js_1.oklchaToRgba)({
            a: result[indexes.a] ? (0, engine_1.parseAlpha)(result[indexes.a]) : engine_1.defaultAlpha,
            c: Number.parseFloat(result[indexes.c] ?? "0"),
            h: Number.parseFloat(result[indexes.h] ?? "0"),
            l: rawL * (result[indexes.lPercent] ? engine_1.identity : engine_1.percentDenominator),
        });
    }
}
exports.OklchColorManager = OklchColorManager;
