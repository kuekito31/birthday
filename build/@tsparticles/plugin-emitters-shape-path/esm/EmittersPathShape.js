import { getErrorMessage, half, percentDenominator, safeDocument, } from "@tsparticles/engine";
import { EmitterShapeBase } from "@tsparticles/plugin-emitters";
import { generateRandomPointOnPathPerimeter, generateRandomPointWithinPath } from "./utils.js";
import { ErrorCodes } from "./ErrorCodes.js";
export class EmittersPathShape extends EmitterShapeBase {
    checkContext;
    path;
    points;
    constructor(container, position, size, fill, options) {
        super(position, size, fill, options);
        const ctx = safeDocument().createElement("canvas").getContext("2d", container.canvas.render.settings);
        if (!ctx) {
            throw new Error(getErrorMessage(ErrorCodes.emittersPathNo2dContext));
        }
        this.checkContext = ctx;
        this.points = options.points;
        const pathData = this.points, path = new Path2D(), offset = {
            x: position.x - size.width * half,
            y: position.y - size.height * half,
        };
        for (const [index, point] of pathData.entries()) {
            const coords = {
                x: offset.x + (point.x * size.width) / percentDenominator,
                y: offset.y + (point.y * size.height) / percentDenominator,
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
            throw new Error(getErrorMessage(ErrorCodes.emittersPathNoPathData));
        }
        const coords = {
            x: offset.x + (firstPathData.x * size.width) / percentDenominator,
            y: offset.y + (firstPathData.y * size.height) / percentDenominator,
        };
        path.lineTo(coords.x, coords.y);
        this.path = path;
    }
    draw(context) {
        const position = this.position, size = this.size, pathData = this.points, offset = {
            x: position.x - size.width * half,
            y: position.y - size.height * half,
        };
        for (const [index, point] of pathData.entries()) {
            const coords = {
                x: offset.x + (point.x * size.width) / percentDenominator,
                y: offset.y + (point.y * size.height) / percentDenominator,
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
            ? generateRandomPointWithinPath(ctx, path, position, size)
            : generateRandomPointOnPathPerimeter(ctx, path, position, size);
        return res ? { position: res } : null;
    }
    resize(position, size) {
        super.resize(position, size);
        const pathData = this.points, path = new Path2D(), offset = {
            x: position.x - size.width * half,
            y: position.y - size.height * half,
        };
        for (const [index, point] of pathData.entries()) {
            const coords = {
                x: offset.x + (point.x * size.width) / percentDenominator,
                y: offset.y + (point.y * size.height) / percentDenominator,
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
            throw new Error(getErrorMessage(ErrorCodes.emittersPathNoPathData));
        }
        const coords = {
            x: offset.x + (firstPathData.x * size.width) / percentDenominator,
            y: offset.y + (firstPathData.y * size.height) / percentDenominator,
        };
        path.lineTo(coords.x, coords.y);
        this.path = path;
    }
}
