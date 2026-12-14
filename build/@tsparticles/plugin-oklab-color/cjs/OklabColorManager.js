"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OklabColorManager = void 0;
const engine_1 = require("@tsparticles/engine");
const utils_js_1 = require("./utils.js");
const oklabRegex = /oklab\(\s*(\d+(?:\.\d+)?)(%?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)(?:\s*\/\s*(0|1|0?\.\d+|\d{1,3}%))?\s*\)/i;
class OklabColorManager {
    accepts(input) {
        return input.startsWith("oklab");
    }
    handleColor(color) {
        const colorValue = color.value, oklabColor = colorValue.oklab ?? color.value;
        if (!("l" in oklabColor) || !("aAxis" in oklabColor) || !("bAxis" in oklabColor)) {
            return;
        }
        return (0, utils_js_1.oklabToRgb)(oklabColor);
    }
    handleRangeColor(color) {
        const colorValue = color.value, oklabColor = colorValue.oklab ?? color.value;
        if (!("l" in oklabColor) || !("aAxis" in oklabColor) || !("bAxis" in oklabColor)) {
            return;
        }
        return (0, utils_js_1.oklabToRgb)({
            l: (0, engine_1.getRangeValue)(oklabColor.l),
            aAxis: (0, engine_1.getRangeValue)(oklabColor.aAxis),
            bAxis: (0, engine_1.getRangeValue)(oklabColor.bAxis),
        });
    }
    parseString(input) {
        if (!this.accepts(input)) {
            return;
        }
        const result = oklabRegex.exec(input), indexes = {
            l: 1,
            lPercent: 2,
            aAxis: 3,
            bAxis: 4,
            a: 5,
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
        return (0, utils_js_1.oklabaToRgba)({
            a: result[indexes.a] ? (0, engine_1.parseAlpha)(result[indexes.a]) : engine_1.defaultAlpha,
            l: rawL * (result[indexes.lPercent] ? engine_1.identity : engine_1.percentDenominator),
            aAxis: Number.parseFloat(result[indexes.aAxis] ?? "0"),
            bAxis: Number.parseFloat(result[indexes.bAxis] ?? "0"),
        });
    }
}
exports.OklabColorManager = OklabColorManager;
