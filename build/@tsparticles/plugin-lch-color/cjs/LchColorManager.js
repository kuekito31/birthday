"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LchColorManager = void 0;
const engine_1 = require("@tsparticles/engine");
const utils_js_1 = require("./utils.js");
const lchRegex = /lch\(\s*(\d+(\.\d+)?)%\s+(\d+(\.\d+)?)\s+(\d+(\.\d+)?)(?:\s*\/\s*(0|1|0?\.\d+|\d{1,3}%))?\s*\)/i;
class LchColorManager {
    accepts(input) {
        return input.startsWith("lch");
    }
    handleColor(color) {
        const colorValue = color.value, lchColor = colorValue.lch ?? color.value;
        if (!("l" in lchColor) || !("c" in lchColor) || !("h" in lchColor)) {
            return;
        }
        return (0, utils_js_1.lchToRgb)(lchColor);
    }
    handleRangeColor(color) {
        const colorValue = color.value, lchColor = colorValue.lch ?? color.value;
        if (!("l" in lchColor) || !("c" in lchColor) || !("h" in lchColor)) {
            return;
        }
        return (0, utils_js_1.lchToRgb)({
            l: (0, engine_1.getRangeValue)(lchColor.l),
            c: (0, engine_1.getRangeValue)(lchColor.c),
            h: (0, engine_1.getRangeValue)(lchColor.h),
        });
    }
    parseString(input) {
        if (!this.accepts(input)) {
            return;
        }
        const result = lchRegex.exec(input), indexes = {
            l: 1,
            c: 3,
            h: 5,
            a: 7,
        };
        return result
            ? (0, utils_js_1.lchaToRgba)({
                a: result[indexes.a] ? (0, engine_1.parseAlpha)(result[indexes.a]) : engine_1.defaultAlpha,
                c: Number.parseFloat(result[indexes.c] ?? "0"),
                h: Number.parseFloat(result[indexes.h] ?? "0"),
                l: Number.parseFloat(result[indexes.l] ?? "0"),
            })
            : undefined;
    }
}
exports.LchColorManager = LchColorManager;
