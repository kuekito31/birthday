"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HsvColorManager = void 0;
const engine_1 = require("@tsparticles/engine");
const utils_js_1 = require("./utils.js");
const hsvRegex = /hsva?\(\s*(\d+)°\s*[\s,]\s*(\d+)%\s*[\s,]\s*(\d+)%\s*([\s,]\s*(0|1|0?\.\d+|(\d{1,3})%)\s*)?\)/i;
class HsvColorManager {
    accepts(input) {
        return input.startsWith("hsv");
    }
    handleColor(color) {
        const colorValue = color.value, hsvColor = colorValue.hsv ?? color.value;
        if (!("h" in hsvColor) || !("s" in hsvColor) || !("v" in hsvColor)) {
            return;
        }
        return (0, utils_js_1.hsvToRgb)(hsvColor);
    }
    handleRangeColor(color) {
        const colorValue = color.value, hsvColor = colorValue.hsv ?? color.value;
        if (!("h" in hsvColor) || !("s" in hsvColor) || !("v" in hsvColor)) {
            return;
        }
        return (0, utils_js_1.hsvToRgb)({
            h: (0, engine_1.getRangeValue)(hsvColor.h),
            s: (0, engine_1.getRangeValue)(hsvColor.s),
            v: (0, engine_1.getRangeValue)(hsvColor.v),
        });
    }
    parseString(input) {
        if (!this.accepts(input)) {
            return;
        }
        const result = hsvRegex.exec(input), fullLength = 4, indexes = {
            h: 1,
            s: 2,
            v: 3,
            a: 5,
        }, radix = 10;
        return result
            ? (0, utils_js_1.hsvaToRgba)({
                a: result.length > fullLength ? (0, engine_1.parseAlpha)(result[indexes.a]) : engine_1.defaultAlpha,
                h: parseInt(result[indexes.h] ?? "0", radix),
                s: parseInt(result[indexes.s] ?? "0", radix),
                v: parseInt(result[indexes.v] ?? "0", radix),
            })
            : undefined;
    }
}
exports.HsvColorManager = HsvColorManager;
