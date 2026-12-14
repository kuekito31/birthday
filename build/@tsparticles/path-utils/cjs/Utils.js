"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawPath = drawPath;
const SegmentType_js_1 = require("./SegmentType.js");
const engine_1 = require("@tsparticles/engine");
const firstIndex = 0, index2 = 1, index3 = 2, index4 = 3;
function drawPath(ctx, radius, path) {
    const firstSegment = path.segments[firstIndex];
    if (!firstSegment) {
        return;
    }
    const firstValue = firstSegment.values[firstIndex];
    if (!firstValue) {
        return;
    }
    ctx.moveTo(firstValue.x * radius, firstValue.y * radius);
    for (const segment of path.segments) {
        const value = segment.values[firstIndex];
        if (!value) {
            continue;
        }
        const segmentValue2 = segment.values[index2], segmentValue3 = segment.values[index3], segmentValue4 = segment.values[index4];
        switch (segment.type) {
            case SegmentType_js_1.SegmentType.move:
                ctx.moveTo(value.x * radius, value.y * radius);
                break;
            case SegmentType_js_1.SegmentType.line:
                ctx.lineTo(value.x * radius, value.y * radius);
                break;
            case SegmentType_js_1.SegmentType.bezier:
                if (!segmentValue2 || !segmentValue3 || !segmentValue4) {
                    continue;
                }
                ctx.bezierCurveTo(segmentValue2.x * radius, segmentValue2.y * radius, segmentValue3.x * radius, segmentValue3.y * radius, segmentValue4.x * radius, segmentValue4.y * radius);
                break;
            case SegmentType_js_1.SegmentType.quadratic:
                if (!segmentValue2 || !segmentValue3) {
                    continue;
                }
                ctx.quadraticCurveTo(segmentValue2.x * radius, segmentValue2.y * radius, segmentValue3.x * radius, segmentValue3.y * radius);
                break;
            case SegmentType_js_1.SegmentType.arc:
                if (!segmentValue2 || !segmentValue3) {
                    continue;
                }
                ctx.arc(value.x * radius, value.y * radius, segmentValue2.x * radius, segmentValue3.x, segmentValue3.y);
                break;
            case SegmentType_js_1.SegmentType.ellipse:
                if (!segmentValue2 || !segmentValue3 || !segmentValue4) {
                    continue;
                }
                ctx.ellipse(value.x * radius, value.y * radius, segmentValue2.x * radius, segmentValue2.y * radius, segmentValue3.x, segmentValue4.x, segmentValue4.y);
                break;
        }
    }
    if (!path.half) {
        return;
    }
    const minLength = 0;
    for (let i = path.segments.length - engine_1.lengthOffset; i >= minLength; i--) {
        const segment = path.segments[i];
        if (!segment) {
            continue;
        }
        const value = segment.values[firstIndex], index2 = 1, index3 = 2, segmentValue2 = segment.values[index2], segmentValue3 = segment.values[index3];
        switch (segment.type) {
            case SegmentType_js_1.SegmentType.line:
                if (!value) {
                    break;
                }
                ctx.lineTo(value.x * -radius, value.y * radius);
                break;
            case SegmentType_js_1.SegmentType.bezier:
                if (!value || !segmentValue2 || !segmentValue3) {
                    break;
                }
                ctx.bezierCurveTo(-segmentValue3.x * radius, segmentValue3.y * radius, -segmentValue2.x * radius, segmentValue2.y * radius, -value.x * radius, value.y * radius);
                break;
            case SegmentType_js_1.SegmentType.quadratic:
                if (!segmentValue2 || !segmentValue3) {
                    break;
                }
                ctx.quadraticCurveTo(-segmentValue2.x * radius, segmentValue2.y * radius, -segmentValue3.x * radius, segmentValue3.y * radius);
                break;
            case SegmentType_js_1.SegmentType.arc:
            case SegmentType_js_1.SegmentType.ellipse:
            default:
                break;
        }
    }
}
