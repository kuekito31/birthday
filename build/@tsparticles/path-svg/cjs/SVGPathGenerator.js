"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SVGPathGenerator = exports.SVGPathDirection = void 0;
const engine_1 = require("@tsparticles/engine");
const createSVGPaths_js_1 = require("./createSVGPaths.js");
const loadSVGFromString_js_1 = require("./loadSVGFromString.js");
var SVGPathDirection;
(function (SVGPathDirection) {
    SVGPathDirection[SVGPathDirection["normal"] = 0] = "normal";
    SVGPathDirection[SVGPathDirection["reverse"] = 1] = "reverse";
})(SVGPathDirection || (exports.SVGPathDirection = SVGPathDirection = {}));
const minStep = 0, minWidth = 0, minScale = 1;
class SVGPathGenerator {
    #container;
    #offset;
    #paths;
    #ready;
    #requestId;
    #res;
    #reverse;
    #scale;
    #size;
    #width;
    constructor(container) {
        this.#container = container;
        this.#paths = [];
        this.#ready = false;
        this.#reverse = false;
        this.#size = { width: 0, height: 0 };
        this.#scale = 1;
        this.#offset = { x: 0, y: 0, mode: engine_1.PixelMode.percent };
        this.#width = 0;
        this.#requestId = 0;
        this.#res = engine_1.Vector.origin;
    }
    generate(particle, delta) {
        if (!this.#ready) {
            this.#res.x = 0;
            this.#res.y = 0;
            return this.#res;
        }
        const container = this.#container, pxRatio = container.retina.pixelRatio;
        particle.svgDirection ??= (0, engine_1.getRandom)() > engine_1.half ? SVGPathDirection.normal : SVGPathDirection.reverse;
        particle.svgPathIndex ??= Math.floor((0, engine_1.getRandom)() * this.#paths.length);
        particle.svgSpeed ??= particle.velocity.mult(particle.retina.moveSpeed * engine_1.half).length;
        particle.svgStep ??= (0, engine_1.randomInRangeValue)({ min: 0, max: this.#paths[particle.svgPathIndex].length }) * pxRatio;
        particle.svgOffset ??= {
            width: (0, engine_1.randomInRangeValue)({ min: -this.#width * engine_1.half, max: this.#width * engine_1.half }) * pxRatio,
            height: (0, engine_1.randomInRangeValue)({ min: -this.#width * engine_1.half, max: this.#width * engine_1.half }) * pxRatio,
        };
        particle.svgInitialPosition ??= particle.position.copy();
        particle.velocity.x = 0;
        particle.velocity.y = 0;
        if (particle.svgDirection === SVGPathDirection.normal) {
            particle.svgStep += particle.svgSpeed * delta.factor;
        }
        else {
            particle.svgStep -= particle.svgSpeed * delta.factor;
        }
        let path = this.#paths[particle.svgPathIndex];
        const pathLength = path.length, indexOffset = 1;
        if (particle.svgStep >= pathLength) {
            particle.svgPathIndex = particle.svgPathIndex + indexOffset;
            if (particle.svgPathIndex >= this.#paths.length) {
                if (this.#reverse) {
                    particle.svgPathIndex = this.#paths.length - indexOffset;
                    particle.svgDirection = SVGPathDirection.reverse;
                }
                else {
                    particle.svgPathIndex = 0;
                    particle.svgStep = 0;
                }
            }
        }
        else if (particle.svgStep <= minStep) {
            particle.svgPathIndex = particle.svgPathIndex - indexOffset;
            if (particle.svgPathIndex < engine_1.minIndex) {
                if (this.#reverse) {
                    particle.svgPathIndex = 0;
                    particle.svgDirection = SVGPathDirection.normal;
                }
                else {
                    particle.svgPathIndex = this.#paths.length - indexOffset;
                    path = this.#paths[particle.svgPathIndex];
                    particle.svgStep = path.length;
                }
            }
        }
        path = this.#paths[particle.svgPathIndex];
        const pathElement = path.element, pos = pathElement.getPointAtLength(particle.svgStep), canvasSize = this.#container.canvas.size, offset = (0, engine_1.getPosition)(this.#offset, canvasSize), scale = this.#scale * pxRatio;
        particle.position.x =
            (pos.x - this.#size.width * engine_1.half) * scale + particle.svgInitialPosition.x + offset.x + particle.svgOffset.width;
        particle.position.y =
            (pos.y - this.#size.height * engine_1.half) * scale + particle.svgInitialPosition.y + offset.y + particle.svgOffset.height;
        this.#res.x = 0;
        this.#res.y = 0;
        return this.#res;
    }
    init() {
        const options = this.#container.actualOptions.particles.move.path.options, position = options.position ?? this.#offset;
        this.#reverse = options.reverse ?? this.#reverse;
        this.#scale = options.scale ?? minScale;
        this.#offset.x = position.x;
        this.#offset.y = position.y;
        this.#offset.mode = position.mode;
        this.#width = options.width ?? minWidth;
        const requestId = ++this.#requestId;
        this.#paths = [];
        this.#ready = false;
        if (options.url && !options.path) {
            const url = options.url;
            void (async () => {
                try {
                    const response = await fetch(url);
                    if (!response.ok) {
                        throw new Error(`Failed to load SVG path from ${url}: ${response.status} ${response.statusText}`);
                    }
                    const data = await response.text(), { paths, size } = (0, loadSVGFromString_js_1.loadSVGFromString)(data);
                    if (requestId !== this.#requestId) {
                        return;
                    }
                    this.#paths = paths;
                    this.#ready = paths.some(path => path.length > 0);
                    this.#size.width = size.width;
                    this.#size.height = size.height;
                }
                catch (error) {
                    if (requestId === this.#requestId) {
                        (0, engine_1.getLogger)().error("error loading SVG path", error);
                    }
                }
            })();
        }
        else if (options.path) {
            const path = options.path;
            this.#paths = (0, createSVGPaths_js_1.createSVGPaths)(options.path.data);
            this.#ready = this.#paths.some(path => path.length > 0);
            this.#size.height = path.size.height;
            this.#size.width = path.size.width;
        }
    }
    reset() {
    }
    update() {
    }
}
exports.SVGPathGenerator = SVGPathGenerator;
