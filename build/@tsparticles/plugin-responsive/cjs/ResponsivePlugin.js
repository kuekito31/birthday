"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponsivePlugin = void 0;
const Responsive_js_1 = require("./Options/Classes/Responsive.js");
const ResponsiveMode_js_1 = require("./ResponsiveMode.js");
class ResponsivePlugin {
    id = "responsive";
    async getPlugin(container) {
        const { ResponsivePluginInstance } = await import("./ResponsivePluginInstance.js");
        return new ResponsivePluginInstance(container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        const setResponsive = (width, pxRatio, defaultOptions) => {
            options.load(defaultOptions);
            const logicalWidth = width / pxRatio, widthMap = {
                [ResponsiveMode_js_1.ResponsiveMode.screen]: screen.availWidth,
                [ResponsiveMode_js_1.ResponsiveMode.window]: innerWidth,
                [ResponsiveMode_js_1.ResponsiveMode.canvas]: logicalWidth,
            }, responsiveOptions = options.responsive?.find(t => t.maxWidth > widthMap[t.mode]);
            options.load(responsiveOptions?.options);
            return responsiveOptions?.maxWidth;
        };
        options.setResponsive = setResponsive;
        options.responsive ??= [];
        if (source?.responsive !== undefined) {
            for (const responsive of source.responsive) {
                const optResponsive = new Responsive_js_1.Responsive();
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
exports.ResponsivePlugin = ResponsivePlugin;
