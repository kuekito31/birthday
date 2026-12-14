"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LabColorManager = void 0;
const engine_1 = require("@tsparticles/engine");
const utils_js_1 = require("./utils.js");
const labRegex = /lab\(\s*(\d+(\.\d+)?)%\s+(\d+(\.\d+)?)\s+(\d+(\.\d+)?)(?:\s*\/\s*(0|1|0?\.\d+|\d{1,3}%))?\s*\)/i;
class LabColorManager {
    accepts(input) {
        return input.startsWith("lab");
    }
    handleColor(color) {
        const colorValue = color.value, labColor = colorValue.lab ?? color.value;
        if (!("l" in labColor) || !("aAxis" in labColor) || !("bAxis" in labColor)) {
            return;
        }
        return (0, utils_js_1.labToRgb)(labColor);
    }
    handleRangeColor(color) {
        const colorValue = color.value, labColor = colorValue.lab ?? color.value;
        if (!("l" in labColor) || !("aAxis" in labColor) || !("bAxis" in labColor)) {
            return;
        }
        return (0, utils_js_1.labToRgb)({
            l: (0, engine_1.getRangeValue)(labColor.l),
            aAxis: (0, engine_1.getRangeValue)(labColor.aAxis),
            bAxis: (0, engine_1.getRangeValue)(labColor.bAxis),
        });
    }
    parseString(input) {
        if (!this.accepts(input)) {
            return;
        }
        const result = labRegex.exec(input), indexes = {
            l: 1,
            aAxis: 3,
            bAxis: 5,
            a: 7,
        };
        return result
            ? (0, utils_js_1.labaToRgba)({
                a: result[indexes.a] ? (0, engine_1.parseAlpha)(result[indexes.a]) : engine_1.defaultAlpha,
                aAxis: Number.parseFloat(result[indexes.aAxis] ?? "0"),
                bAxis: Number.parseFloat(result[indexes.bAxis] ?? "0"),
                l: Number.parseFloat(result[indexes.l] ?? "0"),
            })
            : undefined;
    }
}
exports.LabColorManager = LabColorManager;
