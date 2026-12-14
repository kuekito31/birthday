"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeDefault = void 0;
const engine_1 = require("@tsparticles/engine");
const ThemeMode_js_1 = require("../../ThemeMode.js");
class ThemeDefault {
    auto = false;
    mode = ThemeMode_js_1.ThemeMode.any;
    value = false;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "auto", data.auto);
        (0, engine_1.loadProperty)(this, "mode", data.mode);
        (0, engine_1.loadProperty)(this, "value", data.value);
    }
}
exports.ThemeDefault = ThemeDefault;
