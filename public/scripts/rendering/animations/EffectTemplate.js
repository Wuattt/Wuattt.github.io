import {effectsIdCounterAdd, effectsIdCounterGet} from "../../gamestate_variables.js";

export class EffectTemplate {
    constructor(x, y) {
        effectsIdCounterAdd()
        this.id = effectsIdCounterGet();
        this.x = x;
        this.y = y;
        this.type = 'effect';
        this.sprite = new Image()
        this.sprite.src = '/Images/Sprites/missing-sprite.png';
    }
}