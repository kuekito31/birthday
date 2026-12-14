"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolygonMaskDrawStroke = void 0;
const engine_1 = require("@tsparticles/engine");
class PolygonMaskDrawStroke {
    color = new engine_1.OptionsColor();
    opacity = 1;
    width = 0.5;
    #pluginManager;
    constructor(pluginManager) {
        this.#pluginManager = pluginManager;
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.color = engine_1.OptionsColor.create(this.color, data.color);
        if ((0, engine_1.isString)(this.color.value)) {
            this.opacity = (0, engine_1.stringToAlpha)(this.#pluginManager, this.color.value) ?? this.opacity;
        }
        (0, engine_1.loadProperty)(this, "opacity", data.opacity);
        (0, engine_1.loadProperty)(this, "width", data.width);
    }
}
exports.PolygonMaskDrawStroke = PolygonMaskDrawStroke;
