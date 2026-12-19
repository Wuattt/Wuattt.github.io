import { Cruiser__Part } from './cruiser__part.js'
import {inRad} from "../../../shared/constants.js";

export class Cruiser__Bow extends Cruiser__Part {
    constructor(cruiser) {
        super(cruiser.x, cruiser.y, cruiser.deg, 13, cruiser, 'bow');
    }
    updateCoordinates() {
        this.x = this.cruiser.x - this.cruiser.height / 2.65 * (Math.round(((Math.cos(inRad(this.cruiser.deg) + Math.PI / 2 + Number.EPSILON) * 1000))) / 1000);
        this.y = this.cruiser.y - this.cruiser.height / 2.65 * (Math.round(((Math.sin(inRad(this.cruiser.deg) + Math.PI / 2 + Number.EPSILON) * 1000))) / 1000);
    }
}