"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.zoomOutFactor = exports.zoomInFactor = exports.zoomGestureFactor = exports.touchPointsCount = exports.touchPointIndexSecond = exports.touchPointIndexFirst = exports.touchCenterDivisor = exports.minZoom = exports.maxZoom = exports.initialTouchDistance = exports.Zoom = void 0;
exports.loadZoomPlugin = loadZoomPlugin;
var Zoom_js_1 = require("./Options/Classes/Zoom.js");
Object.defineProperty(exports, "Zoom", { enumerable: true, get: function () { return Zoom_js_1.Zoom; } });
var Constants_js_1 = require("./Utils/Constants.js");
Object.defineProperty(exports, "initialTouchDistance", { enumerable: true, get: function () { return Constants_js_1.initialTouchDistance; } });
Object.defineProperty(exports, "maxZoom", { enumerable: true, get: function () { return Constants_js_1.maxZoom; } });
Object.defineProperty(exports, "minZoom", { enumerable: true, get: function () { return Constants_js_1.minZoom; } });
Object.defineProperty(exports, "touchCenterDivisor", { enumerable: true, get: function () { return Constants_js_1.touchCenterDivisor; } });
Object.defineProperty(exports, "touchPointIndexFirst", { enumerable: true, get: function () { return Constants_js_1.touchPointIndexFirst; } });
Object.defineProperty(exports, "touchPointIndexSecond", { enumerable: true, get: function () { return Constants_js_1.touchPointIndexSecond; } });
Object.defineProperty(exports, "touchPointsCount", { enumerable: true, get: function () { return Constants_js_1.touchPointsCount; } });
Object.defineProperty(exports, "zoomGestureFactor", { enumerable: true, get: function () { return Constants_js_1.zoomGestureFactor; } });
Object.defineProperty(exports, "zoomInFactor", { enumerable: true, get: function () { return Constants_js_1.zoomInFactor; } });
Object.defineProperty(exports, "zoomOutFactor", { enumerable: true, get: function () { return Constants_js_1.zoomOutFactor; } });
async function loadZoomPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ZoomPlugin } = await import("./ZoomPlugin.js");
        e.pluginManager.addPlugin(new ZoomPlugin());
    });
}
