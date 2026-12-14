"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolygonMaskPlugin = void 0;
const PolygonMask_js_1 = require("./Options/Classes/PolygonMask.js");
const PolygonMaskType_js_1 = require("./Enums/PolygonMaskType.js");
class PolygonMaskPlugin {
    id = "polygon-mask";
    #pluginManager;
    constructor(pluginManager) {
        this.#pluginManager = pluginManager;
    }
    async getPlugin(container) {
        const { PolygonMaskInstance } = await import("./PolygonMaskInstance.js");
        return new PolygonMaskInstance(this.#pluginManager, container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        let polygonOptions = options.polygon;
        if (polygonOptions?.load === undefined) {
            options.polygon = polygonOptions = new PolygonMask_js_1.PolygonMask(this.#pluginManager);
        }
        polygonOptions.load(source?.polygon);
    }
    needsPlugin(options) {
        return (options?.polygon?.enable ??
            (options?.polygon?.type !== undefined && options.polygon.type !== PolygonMaskType_js_1.PolygonMaskType.none));
    }
}
exports.PolygonMaskPlugin = PolygonMaskPlugin;
