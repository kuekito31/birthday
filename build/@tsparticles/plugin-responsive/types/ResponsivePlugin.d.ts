import type { Container, IContainerPlugin, IPlugin, RecursivePartial } from "@tsparticles/engine";
import type { IResponsiveOptions, ResponsiveContainer, ResponsiveOptions } from "./types.js";
export declare class ResponsivePlugin implements IPlugin {
    readonly id = "responsive";
    getPlugin(container: ResponsiveContainer): Promise<IContainerPlugin>;
    loadOptions(_container: Container, options: ResponsiveOptions, source?: RecursivePartial<IResponsiveOptions>): void;
    needsPlugin(options?: RecursivePartial<IResponsiveOptions>): boolean;
}
