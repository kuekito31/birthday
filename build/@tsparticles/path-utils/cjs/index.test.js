"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const SegmentType_js_1 = require("./SegmentType.js");
const Utils_js_1 = require("./Utils.js");
const vitest_1 = require("vitest");
function mockContext() {
    const calls = [];
    return {
        calls,
        arc: (...args) => {
            calls.push(["arc", ...args]);
        },
        bezierCurveTo: (...args) => {
            calls.push(["bezierCurveTo", ...args]);
        },
        ellipse: (...args) => {
            calls.push(["ellipse", ...args]);
        },
        lineTo: (...args) => {
            calls.push(["lineTo", ...args]);
        },
        moveTo: (...args) => {
            calls.push(["moveTo", ...args]);
        },
        quadraticCurveTo: (...args) => {
            calls.push(["quadraticCurveTo", ...args]);
        },
    };
}
(0, vitest_1.describe)("path-utils", () => {
    (0, vitest_1.it)("draws move/line segments scaled by radius", () => {
        const context = mockContext();
        (0, Utils_js_1.drawPath)(context, 2, {
            half: false,
            segments: [
                { type: SegmentType_js_1.SegmentType.move, values: [{ x: 1, y: 0 }] },
                { type: SegmentType_js_1.SegmentType.line, values: [{ x: 0, y: 1 }] },
            ],
        });
        (0, vitest_1.expect)(context.calls).to.deep.equal([
            ["moveTo", 2, 0],
            ["moveTo", 2, 0],
            ["lineTo", 0, 2],
        ]);
    });
    (0, vitest_1.it)("draws bezier and quadratic curves using all control points", () => {
        const context = mockContext();
        (0, Utils_js_1.drawPath)(context, 1, {
            half: false,
            segments: [
                {
                    type: SegmentType_js_1.SegmentType.bezier,
                    values: [
                        { x: 0, y: 0 },
                        { x: 1, y: 0 },
                        { x: 1, y: 1 },
                        { x: 0, y: 1 },
                    ],
                },
                {
                    type: SegmentType_js_1.SegmentType.quadratic,
                    values: [
                        { x: 0, y: 0 },
                        { x: 1, y: 1 },
                        { x: 2, y: 2 },
                    ],
                },
            ],
        });
        (0, vitest_1.expect)(context.calls[0]).to.deep.equal(["moveTo", 0, 0]);
        (0, vitest_1.expect)(context.calls[1]).to.deep.equal(["bezierCurveTo", 1, 0, 1, 1, 0, 1]);
        (0, vitest_1.expect)(context.calls[2]).to.deep.equal(["quadraticCurveTo", 1, 1, 2, 2]);
    });
    (0, vitest_1.it)("mirrors half paths across the y axis", () => {
        const context = mockContext();
        (0, Utils_js_1.drawPath)(context, 2, {
            half: true,
            segments: [
                { type: SegmentType_js_1.SegmentType.move, values: [{ x: 1, y: 0 }] },
                { type: SegmentType_js_1.SegmentType.line, values: [{ x: 2, y: 1 }] },
            ],
        });
        (0, vitest_1.expect)(context.calls).to.deep.equal([
            ["moveTo", 2, 0],
            ["moveTo", 2, 0],
            ["lineTo", 4, 2],
            ["lineTo", -4, 2],
        ]);
    });
});
