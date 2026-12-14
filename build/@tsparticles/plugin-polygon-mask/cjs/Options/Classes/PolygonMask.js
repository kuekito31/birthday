"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolygonMask = void 0;
const engine_1 = require("@tsparticles/engine");
const PolygonMaskDraw_js_1 = require("./PolygonMaskDraw.js");
const PolygonMaskInline_js_1 = require("./PolygonMaskInline.js");
const PolygonMaskLocalSvg_js_1 = require("./PolygonMaskLocalSvg.js");
const PolygonMaskMove_js_1 = require("./PolygonMaskMove.js");
const PolygonMaskType_js_1 = require("../../Enums/PolygonMaskType.js");
class PolygonMask {
    data;
    draw;
    enable = false;
    inline = new PolygonMaskInline_js_1.PolygonMaskInline();
    move = new PolygonMaskMove_js_1.PolygonMaskMove();
    position;
    scale = 1;
    type = PolygonMaskType_js_1.PolygonMaskType.none;
    url;
    constructor(pluginManager) {
        this.draw = new PolygonMaskDraw_js_1.PolygonMaskDraw(pluginManager);
    }
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        this.draw.load(data.draw);
        this.inline.load(data.inline);
        this.move.load(data.move);
        (0, engine_1.loadProperty)(this, "scale", data.scale);
        (0, engine_1.loadProperty)(this, "type", data.type);
        if (data.enable !== undefined) {
            this.enable = data.enable;
        }
        else {
            this.enable = this.type !== PolygonMaskType_js_1.PolygonMaskType.none;
        }
        (0, engine_1.loadProperty)(this, "url", data.url);
        if (data.data !== undefined) {
            if ((0, engine_1.isString)(data.data)) {
                this.data = data.data;
            }
            else {
                this.data = new PolygonMaskLocalSvg_js_1.PolygonMaskLocalSvg();
                this.data.load(data.data);
            }
        }
        if (data.position !== undefined) {
            this.position = (0, engine_1.deepExtend)({}, data.position);
        }
    }
}
exports.PolygonMask = PolygonMask;
