import type { Container, Engine, IContainerPlugin, IPlugin, RecursivePartial } from "@tsparticles/engine";
import type { ISoundsOptions, SoundsOptions } from "./types.js";
export declare class SoundsPlugin implements IPlugin {
    #private;
    readonly id = "sounds";
    constructor(engine: Engine);
    getPlugin(container: Container): Promise<IContainerPlugin>;
    loadOptions(_container: Container, options: SoundsOptions, source?: RecursivePartial<ISoundsOptions>): void;
    needsPlugin(options?: RecursivePartial<ISoundsOptions>): boolean;
}
