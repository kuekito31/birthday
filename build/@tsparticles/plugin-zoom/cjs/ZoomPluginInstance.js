"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoomPluginInstance = void 0;
const engine_1 = require("@tsparticles/engine");
const ZoomEventListeners_js_1 = require("./ZoomEventListeners.js");
class ZoomPluginInstance {
    layer = engine_1.DrawLayer.CanvasSetup;
    #container;
    #listeners;
    constructor(container) {
        this.#container = container;
        this.#listeners = new ZoomEventListeners_js_1.ZoomEventListeners(container);
    }
    destroy() {
        this.#listeners.removeListeners();
    }
    drawParticleTransform(data) {
        const container = this.#container, canvas = container.canvas, zoom = canvas.zoom;
        if (zoom === engine_1.defaultZoom) {
            return;
        }
        const center = canvas.getZoomCenter(), { context, position, transformData } = data, zoomedX = center.x + (position.x - center.x) * zoom, zoomedY = center.y + (position.y - center.y) * zoom;
        data.drawScale = zoom;
        data.drawRadius = data.radius * zoom;
        data.drawPosition = { x: zoomedX, y: zoomedY };
        context.setTransform(transformData.a * zoom, transformData.b * zoom, transformData.c * zoom, transformData.d * zoom, zoomedX, zoomedY);
    }
    drawSettingsCleanup(context) {
        const zoom = this.#container.canvas.zoom;
        if (zoom === engine_1.defaultZoom) {
            return;
        }
        context.restore();
    }
    drawSettingsSetup(context) {
        const zoom = this.#container.canvas.zoom;
        if (zoom === engine_1.defaultZoom) {
            return;
        }
        context.save();
        const { x: centerX, y: centerY } = this.#container.canvas.getZoomCenter();
        context.translate(centerX, centerY);
        context.scale(zoom, zoom);
        context.translate(-centerX, -centerY);
    }
    start() {
        this.#listeners.addListeners();
        return Promise.resolve();
    }
    stop() {
        this.#listeners.removeListeners();
    }
}
exports.ZoomPluginInstance = ZoomPluginInstance;
