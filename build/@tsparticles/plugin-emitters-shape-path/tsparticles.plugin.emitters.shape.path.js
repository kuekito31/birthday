(function(g){g.__tsParticlesInternals=g.__tsParticlesInternals||{};g.__tsParticlesInternals.bundles=g.__tsParticlesInternals.bundles||{};g.__tsParticlesInternals.effects=g.__tsParticlesInternals.effects||{};g.__tsParticlesInternals.engine=g.__tsParticlesInternals.engine||{};g.__tsParticlesInternals.interactions=g.__tsParticlesInternals.interactions||{};g.__tsParticlesInternals.palettes=g.__tsParticlesInternals.palettes||{};g.__tsParticlesInternals.paths=g.__tsParticlesInternals.paths||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins.emittersShapes=g.__tsParticlesInternals.plugins.emittersShapes||{};g.__tsParticlesInternals.presets=g.__tsParticlesInternals.presets||{};g.__tsParticlesInternals.shapes=g.__tsParticlesInternals.shapes||{};g.__tsParticlesInternals.updaters=g.__tsParticlesInternals.updaters||{};g.__tsParticlesInternals.utils=g.__tsParticlesInternals.utils||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas.utils=g.__tsParticlesInternals.canvas.utils||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path.utils=g.__tsParticlesInternals.path.utils||{};var __tsProxyFactory=typeof Proxy!=="undefined"?function(obj){return new Proxy(obj,{get:function(target,key){if(!(key in target)){target[key]={};}return target[key];}});}:function(obj){return obj;};g.__tsParticlesInternals.bundles=__tsProxyFactory(g.__tsParticlesInternals.bundles);g.__tsParticlesInternals.effects=__tsProxyFactory(g.__tsParticlesInternals.effects);g.__tsParticlesInternals.interactions=__tsProxyFactory(g.__tsParticlesInternals.interactions);g.__tsParticlesInternals.palettes=__tsProxyFactory(g.__tsParticlesInternals.palettes);g.__tsParticlesInternals.paths=__tsProxyFactory(g.__tsParticlesInternals.paths);g.__tsParticlesInternals.plugins=__tsProxyFactory(g.__tsParticlesInternals.plugins);g.__tsParticlesInternals.plugins.emittersShapes=__tsProxyFactory(g.__tsParticlesInternals.plugins.emittersShapes);g.__tsParticlesInternals.presets=__tsProxyFactory(g.__tsParticlesInternals.presets);g.__tsParticlesInternals.shapes=__tsProxyFactory(g.__tsParticlesInternals.shapes);g.__tsParticlesInternals.updaters=__tsProxyFactory(g.__tsParticlesInternals.updaters);g.__tsParticlesInternals.utils=__tsProxyFactory(g.__tsParticlesInternals.utils);g.__tsParticlesInternals.canvas=__tsProxyFactory(g.__tsParticlesInternals.canvas);g.__tsParticlesInternals.path=__tsProxyFactory(g.__tsParticlesInternals.path);})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
(function (g) {
/* Emitters Shape v4.6.0 */
g.__tsParticlesInternals = g.__tsParticlesInternals || {};
g.__tsParticlesInternals.plugins = g.__tsParticlesInternals.plugins || {};
g.__tsParticlesInternals.plugins.emittersShapes = g.__tsParticlesInternals.plugins.emittersShapes || {};
(function (exports, pluginEmitters, engine) {
    'use strict';

    const maxAttempts = 100;
    function generateRandomPointWithinPath(ctx, path, center, size) {
        let randomPoint = null;
        for (let attempts = 0; attempts < maxAttempts; attempts++) {
            const tmpPoint = {
                x: center.x + engine.getRandom() * size.width - size.width * engine.half,
                y: center.y + engine.getRandom() * size.height - size.height * engine.half,
            };
            if (ctx.isPointInPath(path, tmpPoint.x, tmpPoint.y)) {
                randomPoint = tmpPoint;
                break;
            }
        }
        return randomPoint;
    }
    function generateRandomPointOnPathPerimeter(ctx, path, center, size) {
        let randomPoint = null;
        for (let attempts = 0; attempts < maxAttempts; attempts++) {
            const tmpPoint = {
                x: center.x + engine.getRandom() * size.width - size.width * engine.half,
                y: center.y + engine.getRandom() * size.height - size.height * engine.half,
            };
            if (ctx.isPointInStroke(path, tmpPoint.x, tmpPoint.y)) {
                randomPoint = tmpPoint;
                break;
            }
        }
        return randomPoint;
    }

    const ErrorCodes = {
        emittersPathNo2dContext: "TSP-3102",
        emittersPathNoPathData: "TSP-3103",
    };

    class EmittersPathShape extends pluginEmitters.EmitterShapeBase {
        checkContext;
        path;
        points;
        constructor(container, position, size, fill, options) {
            super(position, size, fill, options);
            const ctx = engine.safeDocument().createElement("canvas").getContext("2d", container.canvas.render.settings);
            if (!ctx) {
                throw new Error(engine.getErrorMessage(ErrorCodes.emittersPathNo2dContext));
            }
            this.checkContext = ctx;
            this.points = options.points;
            const pathData = this.points, path = new Path2D(), offset = {
                x: position.x - size.width * engine.half,
                y: position.y - size.height * engine.half,
            };
            for (const [index, point] of pathData.entries()) {
                const coords = {
                    x: offset.x + (point.x * size.width) / engine.percentDenominator,
                    y: offset.y + (point.y * size.height) / engine.percentDenominator,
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
                throw new Error(engine.getErrorMessage(ErrorCodes.emittersPathNoPathData));
            }
            const coords = {
                x: offset.x + (firstPathData.x * size.width) / engine.percentDenominator,
                y: offset.y + (firstPathData.y * size.height) / engine.percentDenominator,
            };
            path.lineTo(coords.x, coords.y);
            this.path = path;
        }
        draw(context) {
            const position = this.position, size = this.size, pathData = this.points, offset = {
                x: position.x - size.width * engine.half,
                y: position.y - size.height * engine.half,
            };
            for (const [index, point] of pathData.entries()) {
                const coords = {
                    x: offset.x + (point.x * size.width) / engine.percentDenominator,
                    y: offset.y + (point.y * size.height) / engine.percentDenominator,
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
                x: position.x - size.width * engine.half,
                y: position.y - size.height * engine.half,
            };
            for (const [index, point] of pathData.entries()) {
                const coords = {
                    x: offset.x + (point.x * size.width) / engine.percentDenominator,
                    y: offset.y + (point.y * size.height) / engine.percentDenominator,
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
                throw new Error(engine.getErrorMessage(ErrorCodes.emittersPathNoPathData));
            }
            const coords = {
                x: offset.x + (firstPathData.x * size.width) / engine.percentDenominator,
                y: offset.y + (firstPathData.y * size.height) / engine.percentDenominator,
            };
            path.lineTo(coords.x, coords.y);
            this.path = path;
        }
    }

    const defaultPosition = { x: 50, y: 50 };
    class EmittersPathShapeOptions {
        points = [];
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            if (data.points !== undefined) {
                this.points = data.points.map(t => ({ x: t.x ?? defaultPosition.x, y: t.y ?? defaultPosition.y }));
            }
        }
    }

    class EmittersPathShapeGenerator {
        generate(container, position, size, fill, options) {
            const shapeOptions = new EmittersPathShapeOptions();
            shapeOptions.load(options);
            return new EmittersPathShape(container, position, size, fill, shapeOptions);
        }
    }

    const ErrorMessages = {
        [ErrorCodes.emittersPathNo2dContext]: "No 2d context available",
        [ErrorCodes.emittersPathNoPathData]: "No path data available",
    };

    async function loadEmittersShapePath(engine$1) {
        engine$1.checkVersion("4.6.0");
        if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
            engine.addErrorMessages(ErrorMessages);
        }
        await engine$1.pluginManager.register((e) => {
            pluginEmitters.ensureEmittersPluginLoaded(e);
            e.pluginManager.addEmitterShapeGenerator?.("path", new EmittersPathShapeGenerator());
        });
    }

    const globalObject = globalThis;
    globalObject.__tsParticlesInternals = globalObject.__tsParticlesInternals ?? {};
    globalObject.loadEmittersShapePath = loadEmittersShapePath;

    exports.loadEmittersShapePath = loadEmittersShapePath;

})(g.__tsParticlesInternals.plugins.emittersShapes.path = g.__tsParticlesInternals.plugins.emittersShapes.path || {}, g.__tsParticlesInternals.plugins.emitters, g.__tsParticlesInternals.engine);
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : self);

Object.assign(globalThis.window || globalThis, { loadEmittersShapePath: (globalThis.__tsParticlesInternals.plugins.emittersShapes.path || {}).loadEmittersShapePath });
