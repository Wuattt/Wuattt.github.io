import {Cruiser__Part} from "./cruiser__part.js";

export class Shield extends Cruiser__Part {
    constructor(cruiser) {
        super(cruiser.x, cruiser.y, cruiser.deg, 70, cruiser, 'shield');
    }
    updateCoordinates() {
        this.x = this.cruiser.x;
        this.y = this.cruiser.y;
    }
    tryRestore() {
        this.cruiser.isShieldUp = this.cruiser.shieldEnergyStored > this.cruiser.shieldCapacity * 0.2;
        if (this.cruiser.isShieldUp) {
            this.size = 70;
        }
    }
    tryTurnOff() {
        this.cruiser.isShieldUp = this.cruiser.shieldEnergyStored > this.cruiser.shieldCapacity * 0.2;
        if (!this.cruiser.isShieldUp) {
            this.size = 1;
        }
    }
}