(function(g){g.__tsParticlesInternals=g.__tsParticlesInternals||{};g.__tsParticlesInternals.bundles=g.__tsParticlesInternals.bundles||{};g.__tsParticlesInternals.effects=g.__tsParticlesInternals.effects||{};g.__tsParticlesInternals.engine=g.__tsParticlesInternals.engine||{};g.__tsParticlesInternals.interactions=g.__tsParticlesInternals.interactions||{};g.__tsParticlesInternals.palettes=g.__tsParticlesInternals.palettes||{};g.__tsParticlesInternals.paths=g.__tsParticlesInternals.paths||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins.emittersShapes=g.__tsParticlesInternals.plugins.emittersShapes||{};g.__tsParticlesInternals.presets=g.__tsParticlesInternals.presets||{};g.__tsParticlesInternals.shapes=g.__tsParticlesInternals.shapes||{};g.__tsParticlesInternals.updaters=g.__tsParticlesInternals.updaters||{};g.__tsParticlesInternals.utils=g.__tsParticlesInternals.utils||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas.utils=g.__tsParticlesInternals.canvas.utils||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path.utils=g.__tsParticlesInternals.path.utils||{};var __tsProxyFactory=typeof Proxy!=="undefined"?function(obj){return new Proxy(obj,{get:function(target,key){if(!(key in target)){target[key]={};}return target[key];}});}:function(obj){return obj;};g.__tsParticlesInternals.bundles=__tsProxyFactory(g.__tsParticlesInternals.bundles);g.__tsParticlesInternals.effects=__tsProxyFactory(g.__tsParticlesInternals.effects);g.__tsParticlesInternals.interactions=__tsProxyFactory(g.__tsParticlesInternals.interactions);g.__tsParticlesInternals.palettes=__tsProxyFactory(g.__tsParticlesInternals.palettes);g.__tsParticlesInternals.paths=__tsProxyFactory(g.__tsParticlesInternals.paths);g.__tsParticlesInternals.plugins=__tsProxyFactory(g.__tsParticlesInternals.plugins);g.__tsParticlesInternals.plugins.emittersShapes=__tsProxyFactory(g.__tsParticlesInternals.plugins.emittersShapes);g.__tsParticlesInternals.presets=__tsProxyFactory(g.__tsParticlesInternals.presets);g.__tsParticlesInternals.shapes=__tsProxyFactory(g.__tsParticlesInternals.shapes);g.__tsParticlesInternals.updaters=__tsProxyFactory(g.__tsParticlesInternals.updaters);g.__tsParticlesInternals.utils=__tsProxyFactory(g.__tsParticlesInternals.utils);g.__tsParticlesInternals.canvas=__tsProxyFactory(g.__tsParticlesInternals.canvas);g.__tsParticlesInternals.path=__tsProxyFactory(g.__tsParticlesInternals.path);})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
(function (g) {
/* Plugin v4.6.0 */
g.__tsParticlesInternals = g.__tsParticlesInternals || {};
g.__tsParticlesInternals.plugins = g.__tsParticlesInternals.plugins || {};
(function (exports, engine) {
    'use strict';

    class BackgroundMaskCover {
        color;
        draw;
        element;
        image;
        opacity = 1;
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            if (data.color !== undefined) {
                this.color = engine.OptionsColor.create(this.color, data.color);
            }
            engine.loadProperty(this, "draw", data.draw);
            engine.loadProperty(this, "element", data.element);
            engine.loadProperty(this, "image", data.image);
            engine.loadProperty(this, "opacity", data.opacity);
        }
    }

    class BackgroundMask {
        composite = "destination-out";
        cover = new BackgroundMaskCover();
        enable = false;
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            engine.loadProperty(this, "composite", data.composite);
            if (data.cover !== undefined) {
                const cover = data.cover, color = (engine.isString(data.cover) ? { color: data.cover } : data.cover);
                this.cover.load(cover.color !== undefined ||
                    cover.draw !== undefined ||
                    cover.element !== undefined ||
                    cover.image !== undefined
                    ? cover
                    : { color: color });
            }
            engine.loadProperty(this, "enable", data.enable);
        }
    }

    class BackgroundMaskPlugin {
        id = "background-mask";
        #pluginManager;
        constructor(pluginManager) {
            this.#pluginManager = pluginManager;
        }
        async getPlugin(container) {
            const { BackgroundMaskPluginInstance } = await Promise.resolve().then(function () { return BackgroundMaskPluginInstance$1; });
            return new BackgroundMaskPluginInstance(this.#pluginManager, container);
        }
        loadOptions(_container, options, source) {
            if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
                return;
            }
            let backgroundMaskOptions = options.backgroundMask;
            if (!backgroundMaskOptions?.load) {
                options.backgroundMask = backgroundMaskOptions = new BackgroundMask();
            }
            backgroundMaskOptions.load(source?.backgroundMask);
        }
        needsPlugin(options) {
            return !!options?.backgroundMask?.enable;
        }
    }

    async function loadBackgroundMaskPlugin(engine) {
        engine.checkVersion("4.6.0");
        await engine.pluginManager.register(e => {
            e.pluginManager.addPlugin(new BackgroundMaskPlugin(e.pluginManager));
        });
    }

    const globalObject = globalThis;
    globalObject.__tsParticlesInternals = globalObject.__tsParticlesInternals ?? {};
    globalObject.loadBackgroundMaskPlugin = loadBackgroundMaskPlugin;

    class BackgroundMaskPluginInstance {
        layer = engine.DrawLayer.BackgroundMask;
        #container;
        #coverColorStyle;
        #coverImage;
        #defaultCompositeValue;
        #maskElement;
        #maskWarnings = new Set();
        #pluginManager;
        constructor(pluginManager, container) {
            this.#pluginManager = pluginManager;
            this.#container = container;
        }
        canvasClear() {
            const backgroundMask = this.#container.actualOptions.backgroundMask;
            if (!backgroundMask?.enable) {
                return false;
            }
            this.#container.canvas.render.canvasClear();
            return true;
        }
        canvasPaint() {
            const { backgroundMask } = this.#container.actualOptions;
            if (!backgroundMask?.enable) {
                return false;
            }
            const canvas = this.#container.canvas, cover = backgroundMask.cover;
            let dynamicUsed = false;
            const maskElement = this.#maskElement;
            if (maskElement) {
                dynamicUsed = true;
                canvas.render.draw(ctx => {
                    const previousAlpha = ctx.globalAlpha;
                    ctx.globalAlpha = cover.opacity;
                    try {
                        ctx.drawImage(maskElement, engine.originPoint.x, engine.originPoint.y, canvas.size.width, canvas.size.height);
                    }
                    catch {
                        this.#maskWarnOnce("mask-element-draw-error", "Error drawing background mask cover element onto canvas");
                    }
                    ctx.globalAlpha = previousAlpha;
                });
            }
            if (cover.draw) {
                dynamicUsed = true;
                const drawFn = cover.draw;
                canvas.render.draw(ctx => {
                    try {
                        drawFn(ctx, { value: 0, factor: 1 });
                    }
                    catch {
                        this.#maskWarnOnce("mask-draw-error", "Error in mask cover.draw callback");
                    }
                });
            }
            if (!dynamicUsed) {
                if (this.#coverImage) {
                    canvas.render.paintImage(this.#coverImage.image, this.#coverImage.opacity);
                }
                else {
                    canvas.render.paintBase(this.#coverColorStyle);
                }
            }
            return true;
        }
        destroy() {
            this.#maskElement = null;
            this.#maskWarnings.clear();
        }
        drawSettingsCleanup(context) {
            if (!this.#defaultCompositeValue) {
                return;
            }
            context.globalCompositeOperation = this.#defaultCompositeValue;
        }
        drawSettingsSetup(context) {
            const previousComposite = context.globalCompositeOperation, backgroundMask = this.#container.actualOptions.backgroundMask;
            this.#defaultCompositeValue = previousComposite;
            context.globalCompositeOperation = backgroundMask?.enable ? backgroundMask.composite : previousComposite;
        }
        async init() {
            this.#maskWarnings.clear();
            await this.#initCover();
            this.#resolveMaskElement();
        }
        #initCover = async () => {
            const options = this.#container.actualOptions, cover = options.backgroundMask?.cover, color = cover?.color;
            if (color) {
                const coverRgb = engine.rangeColorToRgb(this.#pluginManager, color);
                if (coverRgb) {
                    const coverColor = {
                        ...coverRgb,
                        a: cover.opacity,
                    };
                    this.#coverColorStyle = engine.getStyleFromRgb(coverColor, this.#container.hdr, coverColor.a, this.#container.peakNits, this.#container.hdrMode);
                }
            }
            else if (cover?.image) {
                const coverImage = cover.image;
                await new Promise((resolve, reject) => {
                    const img = engine.safeDocument().createElement("img");
                    img.addEventListener("load", () => {
                        this.#coverImage = {
                            image: img,
                            opacity: cover.opacity,
                        };
                        resolve();
                    });
                    img.addEventListener("error", () => {
                        reject(new Error("Error loading image"));
                    });
                    img.src = coverImage;
                });
            }
        };
        #isSupportedMaskElement = (element) => (typeof HTMLCanvasElement !== "undefined" && element instanceof HTMLCanvasElement) ||
            (typeof OffscreenCanvas !== "undefined" && element instanceof OffscreenCanvas) ||
            (typeof HTMLVideoElement !== "undefined" && element instanceof HTMLVideoElement) ||
            (typeof HTMLImageElement !== "undefined" && element instanceof HTMLImageElement);
        #maskWarnOnce = (key, message) => {
            if (this.#maskWarnings.has(key)) {
                return;
            }
            this.#maskWarnings.add(key);
            engine.getLogger().warning(`[tsParticles BackgroundMask] ${message}`);
        };
        #resolveMaskElement = () => {
            const cover = this.#container.actualOptions.backgroundMask?.cover;
            this.#maskElement = null;
            if (!cover?.element) {
                return;
            }
            if (typeof cover.element === "string") {
                if (typeof document !== "undefined") {
                    let node;
                    try {
                        node = document.querySelector(cover.element);
                    }
                    catch {
                        this.#maskWarnOnce("mask-element-invalid-selector", `Mask cover element selector "${cover.element}" is invalid`);
                        return;
                    }
                    if (node && this.#isSupportedMaskElement(node)) {
                        this.#maskElement = node;
                    }
                    else if (node) {
                        this.#maskWarnOnce("mask-element-not-supported", `Mask cover element "${cover.element}" matched a non-drawable element (expected canvas, video, or img)`);
                    }
                    else {
                        this.#maskWarnOnce("mask-element-not-found", `Mask cover element selector "${cover.element}" not found in the DOM`);
                    }
                }
            }
            else if (this.#isSupportedMaskElement(cover.element)) {
                this.#maskElement = cover.element;
            }
        };
    }

    var BackgroundMaskPluginInstance$1 = /*#__PURE__*/Object.freeze({
        __proto__: null,
        BackgroundMaskPluginInstance: BackgroundMaskPluginInstance
    });

    exports.loadBackgroundMaskPlugin = loadBackgroundMaskPlugin;

})(g.__tsParticlesInternals.plugins.backgroundMask = g.__tsParticlesInternals.plugins.backgroundMask || {}, g.__tsParticlesInternals.engine);
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : self);

Object.assign(globalThis.window || globalThis, { loadBackgroundMaskPlugin: (globalThis.__tsParticlesInternals.plugins.backgroundMask || {}).loadBackgroundMaskPlugin });
