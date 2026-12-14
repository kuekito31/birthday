(function(g){g.__tsParticlesInternals=g.__tsParticlesInternals||{};g.__tsParticlesInternals.bundles=g.__tsParticlesInternals.bundles||{};g.__tsParticlesInternals.effects=g.__tsParticlesInternals.effects||{};g.__tsParticlesInternals.engine=g.__tsParticlesInternals.engine||{};g.__tsParticlesInternals.interactions=g.__tsParticlesInternals.interactions||{};g.__tsParticlesInternals.palettes=g.__tsParticlesInternals.palettes||{};g.__tsParticlesInternals.paths=g.__tsParticlesInternals.paths||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins.emittersShapes=g.__tsParticlesInternals.plugins.emittersShapes||{};g.__tsParticlesInternals.presets=g.__tsParticlesInternals.presets||{};g.__tsParticlesInternals.shapes=g.__tsParticlesInternals.shapes||{};g.__tsParticlesInternals.updaters=g.__tsParticlesInternals.updaters||{};g.__tsParticlesInternals.utils=g.__tsParticlesInternals.utils||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas.utils=g.__tsParticlesInternals.canvas.utils||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path.utils=g.__tsParticlesInternals.path.utils||{};var __tsProxyFactory=typeof Proxy!=="undefined"?function(obj){return new Proxy(obj,{get:function(target,key){if(!(key in target)){target[key]={};}return target[key];}});}:function(obj){return obj;};g.__tsParticlesInternals.bundles=__tsProxyFactory(g.__tsParticlesInternals.bundles);g.__tsParticlesInternals.effects=__tsProxyFactory(g.__tsParticlesInternals.effects);g.__tsParticlesInternals.interactions=__tsProxyFactory(g.__tsParticlesInternals.interactions);g.__tsParticlesInternals.palettes=__tsProxyFactory(g.__tsParticlesInternals.palettes);g.__tsParticlesInternals.paths=__tsProxyFactory(g.__tsParticlesInternals.paths);g.__tsParticlesInternals.plugins=__tsProxyFactory(g.__tsParticlesInternals.plugins);g.__tsParticlesInternals.plugins.emittersShapes=__tsProxyFactory(g.__tsParticlesInternals.plugins.emittersShapes);g.__tsParticlesInternals.presets=__tsProxyFactory(g.__tsParticlesInternals.presets);g.__tsParticlesInternals.shapes=__tsProxyFactory(g.__tsParticlesInternals.shapes);g.__tsParticlesInternals.updaters=__tsProxyFactory(g.__tsParticlesInternals.updaters);g.__tsParticlesInternals.utils=__tsProxyFactory(g.__tsParticlesInternals.utils);g.__tsParticlesInternals.canvas=__tsProxyFactory(g.__tsParticlesInternals.canvas);g.__tsParticlesInternals.path=__tsProxyFactory(g.__tsParticlesInternals.path);})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
(function (g) {
/* Plugin v4.6.0 */
g.__tsParticlesInternals = g.__tsParticlesInternals || {};
g.__tsParticlesInternals.plugins = g.__tsParticlesInternals.plugins || {};
(function (exports, engine) {
    'use strict';

    var ResponsiveMode;
    (function (ResponsiveMode) {
        ResponsiveMode["screen"] = "screen";
        ResponsiveMode["window"] = "window";
        ResponsiveMode["canvas"] = "canvas";
    })(ResponsiveMode || (ResponsiveMode = {}));

    const preserveElementReference = (source, destination) => {
        if (typeof source !== "object" || source === null || typeof destination !== "object" || destination === null) {
            return;
        }
        const element = source.element;
        if (element !== undefined && typeof element !== "string") {
            destination.element = element;
        }
    };
    class Responsive {
        maxWidth = Infinity;
        mode = ResponsiveMode.canvas;
        options = {};
        load(data) {
            if (engine.isNull(data)) {
                return;
            }
            if (!engine.isNull(data.maxWidth)) {
                this.maxWidth = data.maxWidth;
            }
            if (!engine.isNull(data.mode)) {
                if (data.mode === ResponsiveMode.screen) {
                    this.mode = ResponsiveMode.screen;
                }
                else {
                    this.mode = ResponsiveMode.canvas;
                }
            }
            if (!engine.isNull(data.options)) {
                const options = engine.deepExtend({}, data.options), sourceBackgroundMask = data.options["backgroundMask"], copiedBackgroundMask = options["backgroundMask"];
                preserveElementReference(data.options.background, options.background);
                preserveElementReference(sourceBackgroundMask?.cover, copiedBackgroundMask?.cover);
                this.options = options;
            }
        }
    }

    class ResponsivePlugin {
        id = "responsive";
        async getPlugin(container) {
            const { ResponsivePluginInstance } = await Promise.resolve().then(function () { return ResponsivePluginInstance$1; });
            return new ResponsivePluginInstance(container);
        }
        loadOptions(_container, options, source) {
            if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
                return;
            }
            const setResponsive = (width, pxRatio, defaultOptions) => {
                options.load(defaultOptions);
                const logicalWidth = width / pxRatio, widthMap = {
                    [ResponsiveMode.screen]: screen.availWidth,
                    [ResponsiveMode.window]: innerWidth,
                    [ResponsiveMode.canvas]: logicalWidth,
                }, responsiveOptions = options.responsive?.find(t => t.maxWidth > widthMap[t.mode]);
                options.load(responsiveOptions?.options);
                return responsiveOptions?.maxWidth;
            };
            options.setResponsive = setResponsive;
            options.responsive ??= [];
            if (source?.responsive !== undefined) {
                for (const responsive of source.responsive) {
                    const optResponsive = new Responsive();
                    if (responsive) {
                        optResponsive.load(responsive);
                    }
                    options.responsive.push(optResponsive);
                }
            }
            options.responsive.sort((a, b) => a.maxWidth - b.maxWidth);
        }
        needsPlugin(options) {
            return !!options?.responsive?.length;
        }
    }

    async function loadResponsivePlugin(engine) {
        engine.checkVersion("4.6.0");
        await engine.pluginManager.register(e => {
            e.pluginManager.addPlugin(new ResponsivePlugin());
        });
    }

    const globalObject = globalThis;
    globalObject.__tsParticlesInternals = globalObject.__tsParticlesInternals ?? {};
    globalObject.loadResponsivePlugin = loadResponsivePlugin;

    class ResponsivePluginInstance {
        #container;
        constructor(container) {
            this.#container = container;
        }
        updateActualOptions() {
            const container = this.#container;
            container.actualOptions.responsive = [];
            const newMaxWidth = container.actualOptions.setResponsive?.(container.canvas.size.width, container.retina.pixelRatio, container.options);
            if (container.responsiveMaxWidth === newMaxWidth) {
                return false;
            }
            container.responsiveMaxWidth = newMaxWidth;
            return true;
        }
    }

    var ResponsivePluginInstance$1 = /*#__PURE__*/Object.freeze({
        __proto__: null,
        ResponsivePluginInstance: ResponsivePluginInstance
    });

    exports.loadResponsivePlugin = loadResponsivePlugin;

})(g.__tsParticlesInternals.plugins.responsive = g.__tsParticlesInternals.plugins.responsive || {}, g.__tsParticlesInternals.engine);
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : self);

Object.assign(globalThis.window || globalThis, { loadResponsivePlugin: (globalThis.__tsParticlesInternals.plugins.responsive || {}).loadResponsivePlugin });
