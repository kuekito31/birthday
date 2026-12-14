"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmittersPathShape = void 0;
const engine_1 = require("@tsparticles/engine");
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const utils_js_1 = require("./utils.js");
const ErrorCodes_js_1 = require("./ErrorCodes.js");
class EmittersPathShape extends plugin_emitters_1.EmitterShapeBase {
    checkContext;
    path;
    points;
    constructor(container, position, size, fill, options) {
        super(position, size, fill, options);
        const ctx = (0, engine_1.safeDocument)().createElement("canvas").getContext("2d", container.canvas.render.settings);
        if (!ctx) {
            throw new Error((0, engine_1.getErrorMessage)(ErrorCodes_js_1.ErrorCodes.emittersPathNo2dContext));
        }
        this.checkContext = ctx;
        this.points = options.points;
        const pathData = this.points, path = new Path2D(), offset = {
            x: position.x - size.width * engine_1.half,
            y: position.y - size.height * engine_1.half,
        };
        for (const [index, point] of pathData.entries()) {
            const coords = {
                x: offset.x + (point.x * size.width) / engine_1.percentDenominator,
                y: offset.y + (point.y * size.height) / engine_1.percentDenominator,
            };
            if (!index) {
                path.moveTo(coords.x, coords.y);
            }
            else {
                path.lineTo(coords.x, coords.y);
            }
        }
        const firstIndex = 0, firstPathData = pathData.length ? pathData[firstIndex] : null;
        if (!firstPathData) {
            throw new Error((0, engine_1.getErrorMessage)(ErrorCodes_js_1.ErrorCodes.emittersPathNoPathData));
        }
        const coords = {
            x: offset.x + (firstPathData.x * size.width) / engine_1.percentDenominator,
            y: offset.y + (firstPathData.y * size.height) / engine_1.percentDenominator,
        };
        path.lineTo(coords.x, coords.y);
        this.path = path;
    }
    draw(context) {
        const position = this.position, size = this.size, pathData = this.points, offset = {
            x: position.x - size.width * engine_1.half,
            y: position.y - size.height * engine_1.half,
        };
        for (const [index, point] of pathData.entries()) {
            const coords = {
                x: offset.x + (point.x * size.width) / engine_1.percentDenominator,
                y: offset.y + (point.y * size.height) / engine_1.percentDenominator,
            };
            if (!index) {
                context.moveTo(coords.x, coords.y);
            }
            else {
                context.lineTo(coords.x, coords.y);
            }
        }
        context.closePath();
    }
    async init() {
    }
    randomPosition() {
        const ctx = this.checkContext, position = this.position, size = this.size, fill = this.fill, path = this.path, res = fill
            ? (0, utils_js_1.generateRandomPointWithinPath)(ctx, path, position, size)
            : (0, utils_js_1.generateRandomPointOnPathPerimeter)(ctx, path, position, size);
        return res ? { position: res } : null;
    }
    resize(position, size) {
        super.resize(position, size);
        const pathData = this.points, path = new Path2D(), offset = {
            x: position.x - size.width * engine_1.half,
            y: position.y - size.height * engine_1.half,
        };
        for (const [index, point] of pathData.entries()) {
            const coords = {
                x: offset.x + (point.x * size.width) / engine_1.percentDenominator,
                y: offset.y + (point.y * size.height) / engine_1.percentDenominator,
            };
            if (!index) {
                path.moveTo(coords.x, coords.y);
            }
            else {
                path.lineTo(coords.x, coords.y);
            }
        }
        const firstIndex = 0, firstPathData = pathData.length ? pathData[firstIndex] : null;
        if (!firstPathData) {
            throw new Error((0, engine_1.getErrorMessage)(ErrorCodes_js_1.ErrorCodes.emittersPathNoPathData));
        }
        const coords = {
            x: offset.x + (firstPathData.x * size.width) / engine_1.percentDenominator,
            y: offset.y + (firstPathData.y * size.height) / engine_1.percentDenominator,
        };
        path.lineTo(coords.x, coords.y);
        this.path = path;
    }
}
exports.EmittersPathShape = EmittersPathShape;
