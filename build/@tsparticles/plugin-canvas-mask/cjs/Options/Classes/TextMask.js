"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextMask = void 0;
const engine_1 = require("@tsparticles/engine");
const FontTextMask_js_1 = require("./FontTextMask.js");
const TextMaskLine_js_1 = require("./TextMaskLine.js");
class TextMask {
    color = "#000000";
    fill = true;
    font = new FontTextMask_js_1.FontTextMask();
    lines = new TextMaskLine_js_1.TextMaskLine();
    text = "";
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "color", data.color);
        (0, engine_1.loadProperty)(this, "fill", data.fill);
        this.font.load(data.font);
        this.lines.load(data.lines);
        (0, engine_1.loadProperty)(this, "text", data.text);
    }
}
exports.TextMask = TextMask;
