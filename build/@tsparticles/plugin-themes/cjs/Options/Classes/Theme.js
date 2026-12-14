"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Theme = void 0;
const engine_1 = require("@tsparticles/engine");
const ThemeDefault_js_1 = require("./ThemeDefault.js");
const preserveElementReference = (source, destination) => {
    if (typeof source !== "object" || source === null || typeof destination !== "object" || destination === null) {
        return;
    }
    const element = source.element;
    if (element !== undefined && typeof element !== "string") {
        destination.element = element;
    }
};
class Theme {
    default = new ThemeDefault_js_1.ThemeDefault();
    name = "";
    options;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "name", data.name);
        this.default.load(data.default);
        if (data.options !== undefined) {
            const options = (0, engine_1.deepExtend)({}, data.options), sourceBackgroundMask = data.options["backgroundMask"], copiedBackgroundMask = options["backgroundMask"];
            preserveElementReference(data.options.background, options.background);
            preserveElementReference(sourceBackgroundMask?.cover, copiedBackgroundMask?.cover);
            this.options = options;
        }
    }
}
exports.Theme = Theme;
