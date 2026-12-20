import {EffectTemplate} from "./EffectTemplate.js";
import {effectsDelete} from "../../gamestate_variables.js";

export class SpawnExplosionEffect extends EffectTemplate {
    constructor(x, y) {
        super(x, y);
        this.sprite.src = '/Images/Sprites/explosion/frame1.png';
        setTimeout(() => {
            this.sprite.src = '/Images/Sprites/explosion/frame2.png';
        }, 500);
        setTimeout(() => {
            this.sprite.src = '/Images/Sprites/explosion/frame3.png';
        }, 1000);
        setTimeout(() => {
            this.sprite.src = '/Images/Sprites/explosion/frame4.png';
        }, 1500);
        setTimeout(() => {
            this.sprite.src = '/Images/Sprites/explosion/frame5.png';
        }, 2000);
        setTimeout(() => {
            this.sprite.src = '/Images/Sprites/explosion/frame6.png';
        }, 2500);setTimeout(() => {
            effectsDelete(this.id);
        }, 3000);
    }
}
