"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoomEventListeners = void 0;
const engine_1 = require("@tsparticles/engine");
const Constants_js_1 = require("./Utils/Constants.js");
class ZoomEventListeners {
    #container;
    #gestureScale;
    #handlers;
    #touchDistance;
    constructor(container) {
        this.#container = container;
        this.#gestureScale = engine_1.defaultZoom;
        this.#touchDistance = Constants_js_1.initialTouchDistance;
        this.#handlers = {
            gestureStart: (e) => {
                this.#handleGestureStart(e);
            },
            gestureChange: (e) => {
                this.#handleGestureChange(e);
            },
            gestureEnd: (e) => {
                this.#handleGestureEnd(e);
            },
            wheel: (e) => {
                this.#handleMouseWheel(e);
            },
            touchMove: (e) => {
                this.#handleTouchZoom(e);
            },
            touchEnd: () => {
                this.#handleTouchEnd();
            },
        };
    }
    addListeners() {
        this.#manageListeners(true);
    }
    removeListeners() {
        this.#manageListeners(false);
    }
    #handleGestureChange(event) {
        const container = this.#container, canvas = container.canvas, canvasEl = canvas.domElement;
        if (!canvasEl) {
            return;
        }
        const zoomOptions = container.actualOptions.zoom;
        if (!zoomOptions?.enable) {
            return;
        }
        if (!this.#isEventInsideCanvas(event, canvasEl)) {
            return;
        }
        event.preventDefault();
        const gestureEvent = event, baseZoom = engine_1.defaultZoom, gestureFactor = Constants_js_1.zoomGestureFactor, scale = gestureEvent.scale ?? baseZoom;
        if (scale === this.#gestureScale) {
            return;
        }
        const scaleDelta = scale / this.#gestureScale, adjustedScale = baseZoom + (scaleDelta - baseZoom) * gestureFactor, currentZoom = canvas.zoom, newZoom = Math.max(zoomOptions.min, Math.min(currentZoom * adjustedScale, zoomOptions.max)), rect = canvasEl.getBoundingClientRect(), clientX = gestureEvent.clientX ?? rect.left + rect.width / Constants_js_1.touchCenterDivisor, clientY = gestureEvent.clientY ?? rect.top + rect.height / Constants_js_1.touchCenterDivisor, pixelRatio = this.#container.retina.pixelRatio, centerX = (clientX - rect.left) * pixelRatio, centerY = (clientY - rect.top) * pixelRatio;
        canvas.setZoom(newZoom, { x: centerX, y: centerY });
        this.#gestureScale = scale;
    }
    #handleGestureEnd(event) {
        const container = this.#container, canvas = container.canvas, canvasEl = canvas.domElement;
        if (!canvasEl) {
            return;
        }
        const zoomOptions = container.actualOptions.zoom;
        if (!zoomOptions?.enable) {
            return;
        }
        if (!this.#isEventInsideCanvas(event, canvasEl)) {
            return;
        }
        event.preventDefault();
        this.#gestureScale = engine_1.defaultZoom;
    }
    #handleGestureStart(event) {
        const container = this.#container, canvas = container.canvas, canvasEl = canvas.domElement;
        if (!canvasEl) {
            return;
        }
        const zoomOptions = container.actualOptions.zoom;
        if (!zoomOptions?.enable) {
            return;
        }
        if (!this.#isEventInsideCanvas(event, canvasEl)) {
            return;
        }
        event.preventDefault();
        this.#gestureScale = engine_1.defaultZoom;
    }
    #handleMouseWheel(event) {
        if (!event.ctrlKey && !event.metaKey) {
            return;
        }
        const container = this.#container, zoomOptions = container.actualOptions.zoom, canvas = container.canvas, canvasEl = canvas.domElement;
        if (!canvasEl) {
            return;
        }
        if (!zoomOptions?.enable) {
            return;
        }
        if (!this.#isEventInsideCanvas(event, canvasEl)) {
            return;
        }
        event.preventDefault();
        const zoomFactor = event.deltaY > Constants_js_1.initialTouchDistance ? Constants_js_1.zoomOutFactor : Constants_js_1.zoomInFactor, currentZoom = canvas.zoom, newZoom = Math.max(zoomOptions.min, Math.min(currentZoom * zoomFactor, zoomOptions.max)), rect = canvasEl.getBoundingClientRect(), pixelRatio = this.#container.retina.pixelRatio, mouseX = (event.clientX - rect.left) * pixelRatio, mouseY = (event.clientY - rect.top) * pixelRatio;
        canvas.setZoom(newZoom, { x: mouseX, y: mouseY });
    }
    #handleTouchEnd() {
        this.#touchDistance = Constants_js_1.initialTouchDistance;
    }
    #handleTouchZoom(event) {
        if (event.touches.length !== Constants_js_1.touchPointsCount) {
            return;
        }
        event.preventDefault();
        const touch1 = event.touches[Constants_js_1.touchPointIndexFirst], touch2 = event.touches[Constants_js_1.touchPointIndexSecond];
        if (!touch1 || !touch2) {
            return;
        }
        const distance = (0, engine_1.hypot)(touch1.clientX - touch2.clientX, touch1.clientY - touch2.clientY);
        if (this.#touchDistance === Constants_js_1.initialTouchDistance) {
            this.#touchDistance = distance;
            return;
        }
        const container = this.#container, zoomOptions = container.actualOptions.zoom, canvas = container.canvas, canvasEl = canvas.domElement;
        if (!canvasEl) {
            return;
        }
        if (!zoomOptions?.enable) {
            return;
        }
        if (!this.#isEventInsideCanvas(event, canvasEl)) {
            return;
        }
        const scale = distance / this.#touchDistance, baseZoom = engine_1.defaultZoom, gestureFactor = Constants_js_1.zoomGestureFactor, adjustedScale = baseZoom + (scale - baseZoom) * gestureFactor, currentZoom = canvas.zoom, newZoom = Math.max(zoomOptions.min, Math.min(currentZoom * adjustedScale, zoomOptions.max)), rect = canvasEl.getBoundingClientRect(), pixelRatio = this.#container.retina.pixelRatio, centerX = ((touch1.clientX + touch2.clientX) / Constants_js_1.touchCenterDivisor - rect.left) * pixelRatio, centerY = ((touch1.clientY + touch2.clientY) / Constants_js_1.touchCenterDivisor - rect.top) * pixelRatio;
        canvas.setZoom(newZoom, { x: centerX, y: centerY });
        this.#touchDistance = distance;
    }
    #isEventInsideCanvas(event, canvasEl) {
        if (event.target === canvasEl) {
            return true;
        }
        const eventWithPath = event, path = eventWithPath.composedPath();
        if (path.includes(canvasEl)) {
            return true;
        }
        const { clientX, clientY } = eventWithPath;
        if (typeof clientX === "number" && typeof clientY === "number") {
            const rect = canvasEl.getBoundingClientRect();
            return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
        }
        return false;
    }
    #manageListeners(add) {
        const handlers = this.#handlers, canvas = this.#container.canvas.domElement, options = this.#container.actualOptions, doc = (0, engine_1.safeDocument)();
        if (!canvas) {
            return;
        }
        if (add && !options.zoom?.enable) {
            return;
        }
        const listenerOptions = { passive: false }, captureOptions = { capture: true, passive: false };
        (0, engine_1.manageListener)(doc, "gesturestart", handlers.gestureStart, add, captureOptions);
        (0, engine_1.manageListener)(doc, "gesturechange", handlers.gestureChange, add, captureOptions);
        (0, engine_1.manageListener)(doc, "gestureend", handlers.gestureEnd, add, captureOptions);
        (0, engine_1.manageListener)(doc, "wheel", handlers.wheel, add, captureOptions);
        (0, engine_1.manageListener)(canvas, "gesturestart", handlers.gestureStart, add, listenerOptions);
        (0, engine_1.manageListener)(canvas, "gesturechange", handlers.gestureChange, add, listenerOptions);
        (0, engine_1.manageListener)(canvas, "gestureend", handlers.gestureEnd, add, listenerOptions);
        (0, engine_1.manageListener)(canvas, "wheel", handlers.wheel, add, listenerOptions);
        (0, engine_1.manageListener)(canvas, "touchmove", handlers.touchMove, add, listenerOptions);
        (0, engine_1.manageListener)(canvas, "touchend", handlers.touchEnd, add, listenerOptions);
        (0, engine_1.manageListener)(canvas, "touchcancel", handlers.touchEnd, add, listenerOptions);
    }
}
exports.ZoomEventListeners = ZoomEventListeners;
