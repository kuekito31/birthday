"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GifDrawer = void 0;
const engine_1 = require("@tsparticles/engine");
const Utils_js_1 = require("./GifUtils/Utils.js");
const gifShape = "gif", gifsShape = "gifs";
class GifDrawer {
    #container;
    #failedGifs;
    #gifCache;
    #loadingGifs;
    constructor(container) {
        this.#container = container;
        this.#gifCache = new Map();
        this.#failedGifs = new Set();
        this.#loadingGifs = new Set();
    }
    destroy() {
        this.#gifCache.clear();
        this.#failedGifs.clear();
        this.#loadingGifs.clear();
    }
    draw(data) {
        const { context, opacity } = data;
        if (!data.particle.gifData) {
            return;
        }
        context.globalAlpha = opacity;
        (0, Utils_js_1.drawGif)(data, this.#container.canvas.render.settings);
        context.globalAlpha = 1;
    }
    loadShape(particle) {
        const shapeData = particle.shapeData;
        if (!shapeData?.src) {
            return;
        }
        const src = shapeData.src;
        if (this.#gifCache.has(src) || this.#loadingGifs.has(src)) {
            return;
        }
        this.#loadingGifs.add(src);
        this.#failedGifs.delete(src);
        void (0, Utils_js_1.decodeGIF)(src, { colorSpace: "srgb" })
            .then(gifData => {
            this.#gifCache.set(src, gifData);
            this.#resumeWaitingParticles(src, gifData);
        })
            .catch((error) => {
            this.#failedGifs.add(src);
            (0, engine_1.getLogger)().error(`Error decoding GIF "${src}"`, error);
        })
            .finally(() => {
            this.#loadingGifs.delete(src);
        });
    }
    particleDestroy(particle) {
        delete particle.gifCanvas;
        delete particle.gifCanvasContext;
        delete particle.gifCanvasFrame;
        delete particle.gifPreviousCanvas;
        delete particle.gifData;
        delete particle.gifFrame;
        delete particle.gifLoopCount;
        delete particle.gifTime;
    }
    particleInit(container, particle) {
        const shapeData = particle.shapeData;
        if (!shapeData?.src) {
            return;
        }
        const src = shapeData.src, gifData = this.#gifCache.get(src);
        if (!gifData) {
            if (this.#failedGifs.has(src) || container.destroyed || particle.destroyed) {
                return;
            }
            setTimeout(() => {
                const currentShapeData = particle.shapeData;
                if (container.destroyed ||
                    particle.destroyed ||
                    (particle.shape !== gifShape && particle.shape !== gifsShape) ||
                    currentShapeData?.src !== src) {
                    return;
                }
                this.particleInit(container, particle);
            });
            return;
        }
        this.#applyGifData(particle, shapeData, gifData);
    }
    #applyGifData(particle, shapeData, gifData) {
        particle.gifData = gifData;
        particle.gifFrame = 0;
        particle.gifTime = 0;
        delete particle.gifCanvasFrame;
        delete particle.gifPreviousCanvas;
        particle.gifLoopCount = (0, Utils_js_1.getGIFLoopAmount)(gifData);
        if (particle.gifLoopCount === 0) {
            particle.gifLoopCount = Number.POSITIVE_INFINITY;
        }
        if (shapeData.loopCount !== undefined) {
            particle.gifLoopCount = shapeData.loopCount;
        }
    }
    #resumeWaitingParticles(src, gifData) {
        const container = this.#container;
        if (container.destroyed) {
            return;
        }
        const waitingParticles = container.particles.filter(particle => {
            const shape = particle.shape;
            return (!particle.gifData &&
                (shape === gifShape || shape === gifsShape) &&
                particle.shapeData?.src === src);
        });
        for (const particle of waitingParticles) {
            const waitingParticle = particle, shapeData = waitingParticle.shapeData;
            if (!shapeData || waitingParticle.destroyed) {
                continue;
            }
            this.#applyGifData(waitingParticle, shapeData, gifData);
        }
    }
}
exports.GifDrawer = GifDrawer;
