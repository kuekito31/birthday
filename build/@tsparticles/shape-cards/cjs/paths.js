"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paths = exports.spade = exports.heart = exports.diamond = exports.club = void 0;
const path_utils_1 = require("@tsparticles/path-utils");
const engine_1 = require("@tsparticles/engine");
const SuitType_js_1 = require("./SuitType.js");
const eighth = engine_1.quarter * engine_1.half, n = engine_1.half, halfN = n * engine_1.half, oppositeN = -n, oppositeHalfN = -halfN, eighthN = n * eighth, threeQuarterN = n * engine_1.threeQuarter;
exports.club = {
    half: true,
    segments: [
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: engine_1.empty, y: oppositeN },
                { x: engine_1.empty, y: oppositeN },
                { x: halfN, y: oppositeN },
                { x: halfN, y: oppositeHalfN },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: halfN, y: oppositeHalfN },
                { x: halfN, y: oppositeHalfN },
                { x: n, y: oppositeHalfN },
                { x: n, y: engine_1.empty },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: n, y: engine_1.empty },
                { x: n, y: engine_1.empty },
                { x: n, y: halfN },
                { x: halfN, y: halfN },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: halfN, y: halfN },
                { x: halfN, y: halfN },
                { x: eighthN, y: halfN },
                { x: eighthN, y: eighthN },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: eighthN, y: eighthN },
                { x: eighthN, y: halfN },
                { x: halfN, y: n },
                { x: halfN, y: n },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: halfN, y: n },
                { x: halfN, y: n },
                { x: engine_1.empty, y: n },
                { x: engine_1.empty, y: n },
            ],
        },
    ],
};
exports.diamond = {
    half: true,
    segments: [
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: engine_1.empty, y: n },
                { x: engine_1.empty, y: n },
                { x: threeQuarterN, y: engine_1.empty },
                { x: threeQuarterN, y: engine_1.empty },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: threeQuarterN, y: engine_1.empty },
                { x: threeQuarterN, y: engine_1.empty },
                { x: engine_1.empty, y: oppositeN },
                { x: engine_1.empty, y: oppositeN },
            ],
        },
    ],
};
exports.heart = {
    half: true,
    segments: [
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: engine_1.empty, y: n },
                { x: engine_1.empty, y: n },
                { x: n, y: engine_1.empty },
                { x: n, y: oppositeHalfN },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: n, y: oppositeHalfN },
                { x: n, y: oppositeHalfN },
                { x: n, y: oppositeN },
                { x: halfN, y: oppositeN },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: halfN, y: oppositeN },
                { x: halfN, y: oppositeN },
                { x: engine_1.empty, y: oppositeN },
                { x: engine_1.empty, y: oppositeHalfN },
            ],
        },
    ],
};
exports.spade = {
    half: true,
    segments: [
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: engine_1.empty, y: oppositeN },
                { x: engine_1.empty, y: oppositeN },
                { x: n, y: oppositeHalfN },
                { x: n, y: engine_1.empty },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: n, y: engine_1.empty },
                { x: n, y: engine_1.empty },
                { x: n, y: halfN },
                { x: halfN, y: halfN },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: halfN, y: halfN },
                { x: halfN, y: halfN },
                { x: eighthN, y: halfN },
                { x: eighthN, y: eighthN },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: eighthN, y: eighthN },
                { x: eighthN, y: halfN },
                { x: halfN, y: n },
                { x: halfN, y: n },
            ],
        },
        {
            type: path_utils_1.SegmentType.bezier,
            values: [
                { x: halfN, y: n },
                { x: halfN, y: n },
                { x: engine_1.empty, y: n },
                { x: engine_1.empty, y: n },
            ],
        },
    ],
};
exports.paths = {
    [SuitType_js_1.SuitType.hearts]: exports.heart,
    [SuitType_js_1.SuitType.diamonds]: exports.diamond,
    [SuitType_js_1.SuitType.clubs]: exports.club,
    [SuitType_js_1.SuitType.spades]: exports.spade,
};
