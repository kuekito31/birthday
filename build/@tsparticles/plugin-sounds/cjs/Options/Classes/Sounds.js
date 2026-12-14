"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sounds = void 0;
const engine_1 = require("@tsparticles/engine");
const SoundsEvent_js_1 = require("./SoundsEvent.js");
const SoundsIcons_js_1 = require("./SoundsIcons.js");
const SoundsVolume_js_1 = require("./SoundsVolume.js");
class Sounds {
    autoPlay = true;
    enable = false;
    events = [];
    icons = new SoundsIcons_js_1.SoundsIcons();
    volume = new SoundsVolume_js_1.SoundsVolume();
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "autoPlay", data.autoPlay);
        (0, engine_1.loadProperty)(this, "enable", data.enable);
        if (data.events !== undefined) {
            this.events = data.events.map(t => {
                const event = new SoundsEvent_js_1.SoundsEvent();
                event.load(t);
                return event;
            });
        }
        this.icons.load(data.icons);
        if (data.volume !== undefined) {
            this.volume.load(data.volume);
        }
    }
}
exports.Sounds = Sounds;
