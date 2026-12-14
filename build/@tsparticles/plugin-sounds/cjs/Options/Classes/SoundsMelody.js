"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoundsMelody = void 0;
const engine_1 = require("@tsparticles/engine");
const SoundsNote_js_1 = require("./SoundsNote.js");
class SoundsMelody {
    loop = false;
    melodies = [];
    notes = [];
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        (0, engine_1.loadProperty)(this, "loop", data.loop);
        if (data.melodies !== undefined) {
            this.melodies = data.melodies.map(s => {
                const tmp = new SoundsMelody();
                tmp.load(s);
                return tmp;
            });
        }
        if (data.notes !== undefined) {
            this.notes = data.notes.map(s => {
                const tmp = new SoundsNote_js_1.SoundsNote();
                tmp.load(s);
                return tmp;
            });
        }
    }
}
exports.SoundsMelody = SoundsMelody;
