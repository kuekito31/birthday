import { type IContainerPlugin, type IOptionsColor, type Particle } from "@tsparticles/engine";
import type { InfectableContainer, InfectableParticle } from "./Types.js";
export declare class InfectionPluginInstance implements IContainerPlugin {
    #private;
    constructor(container: InfectableContainer);
    particleFillColor(particle: InfectableParticle): string | IOptionsColor | undefined;
    particlesSetup(): void;
    particleStrokeColor(particle: Particle): string | IOptionsColor | undefined;
}
