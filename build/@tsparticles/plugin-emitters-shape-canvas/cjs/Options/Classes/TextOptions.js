"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextOptions = void 0;
const engine_1 = require("@tsparticles/engine");
const TextFontOptions_js_1 = require("./TextFontOptions.js");
const TextLinesOptions_js_1 = require("./TextLinesOptions.js");
class TextOptions {
    color = "#000000";
    font = new TextFontOptions_js_1.TextFontOptions();
    lines = new TextLinesOptions_js_1.TextLinesOptions();
    text = "";
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.color !== undefined) {
            this.color = data.color;
        }
        this.font.load(data.font);
        this.lines.load(data.lines);
        if (data.text !== undefined) {
            this.text = data.text;
        }
    }
}
exports.TextOptions = TextOptions;
