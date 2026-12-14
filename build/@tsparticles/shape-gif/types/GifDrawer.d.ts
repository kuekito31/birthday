import { type Container, type IShapeDrawData, type IShapeDrawer } from "@tsparticles/engine";
import type { GifParticle } from "./types.js";
export declare class GifDrawer implements IShapeDrawer<GifParticle> {
    #private;
    constructor(container: Container);
    destroy(): void;
    draw(data: IShapeDrawData<GifParticle>): void;
    loadShape(particle: GifParticle): void;
    particleDestroy(particle: GifParticle): void;
    particleInit(container: Container, particle: GifParticle): void;
}
