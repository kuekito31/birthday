import { loadAll } from "./index.js";
import { tsParticles } from "@tsparticles/engine";
const globalObject = globalThis;
globalObject.loadAll = loadAll;
globalObject.tsParticles = tsParticles;
export { loadAll } from "./index.js";
export * from "@tsparticles/engine";
