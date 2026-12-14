"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GridPathGenerator = void 0;
const engine_1 = require("@tsparticles/engine");
const dirs = [
    engine_1.Vector.create(engine_1.identity, engine_1.originPoint.y),
    engine_1.Vector.create(engine_1.originPoint.x, engine_1.identity),
    engine_1.Vector.create(-engine_1.identity, engine_1.originPoint.y),
    engine_1.Vector.create(engine_1.originPoint.x, -engine_1.identity),
], opposite = [2, 3, 0, 1], minLength = 0;
class GridPathGenerator {
    options;
    #container;
    #res;
    constructor(container) {
        this.#container = container;
        this.#res = engine_1.Vector.origin;
        this.options = {
            cellSize: 40,
            graph: undefined,
            autoMaze: false,
        };
    }
    generate(p) {
        const size = this.options.cellSize;
        p.grid ??= {
            direction: Math.trunc((0, engine_1.getRandom)() * dirs.length),
            speed: p.velocity.length,
            cellPosition: {
                x: Math.floor(p.position.x / size),
                y: Math.floor(p.position.y / size),
            },
        };
        const grid = p.grid, c = {
            x: Math.floor(p.position.x / size),
            y: Math.floor(p.position.y / size),
        };
        if (c.x !== grid.cellPosition.x || c.y !== grid.cellPosition.y) {
            grid.cellPosition.x = c.x;
            grid.cellPosition.y = c.y;
            const key = `${c.x},${c.y}`, allowed = this.options.graph?.[key];
            if (allowed && allowed.length > minLength) {
                grid.direction = allowed[Math.trunc((0, engine_1.getRandom)() * allowed.length)];
            }
            else if (!this.options.graph) {
                const turn = Math.trunc((0, engine_1.getRandom)() * 3) - 1;
                grid.direction = (grid.direction + turn + 4) % dirs.length;
            }
        }
        p.velocity.x = 0;
        p.velocity.y = 0;
        const d = dirs[grid.direction];
        this.#res.x = d.x * grid.speed;
        this.#res.y = d.y * grid.speed;
        return this.#res;
    }
    init() {
        const source = this.#container.actualOptions.particles.move.path.options;
        this.options.cellSize = source["cellSize"] ?? this.options.cellSize;
        this.options.autoMaze = source["autoMaze"] ?? this.options.autoMaze;
        this.options.graph = source["graph"];
        if (this.options.autoMaze) {
            const canvas = this.#container.canvas.size, cellSize = this.options.cellSize, size = {
                width: Math.ceil(canvas.width / cellSize),
                height: Math.ceil(canvas.height / cellSize),
            };
            this.options.graph = this.#generateMazeGraph(size);
        }
    }
    reset(p) {
        delete p.grid;
    }
    update() {
    }
    #generateMazeGraph({ height, width }) {
        const graph = {}, visited = [];
        for (let y = 0; y < height; y++) {
            visited[y] = [];
        }
        const stack = [{ x: engine_1.originPoint.x, y: engine_1.originPoint.y }];
        while (stack.length > 0) {
            const { x, y } = stack[stack.length - 1];
            if (!visited[y][x]) {
                visited[y][x] = true;
            }
            const dirsOrder = [0, 1, 2, 3].sort(() => (0, engine_1.getRandom)() - 0.5);
            let moved = false;
            for (const d of dirsOrder) {
                const n = {
                    x: x + (d === 0 ? 1 : d === 2 ? -1 : 0),
                    y: y + (d === 1 ? 1 : d === 3 ? -1 : 0),
                };
                if (n.x < 0 || n.y < 0 || n.x >= width || n.y >= height) {
                    continue;
                }
                if (!visited[n.y][n.x]) {
                    const key = `${x},${y}`, nKey = `${n.x},${n.y}`;
                    graph[key] ??= [];
                    graph[nKey] ??= [];
                    graph[key].push(d);
                    graph[nKey].push(opposite[d]);
                    stack.push(n);
                    moved = true;
                    break;
                }
            }
            if (!moved) {
                stack.pop();
            }
        }
        return graph;
    }
}
exports.GridPathGenerator = GridPathGenerator;
