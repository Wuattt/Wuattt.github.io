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
        if (this.cruiser.shieldEnergyStored > this.cruiser.shieldCapacity * 0.2) {
            this.size = 70;
            this.cruiser.isShieldUp = true;
        } else {
            this.cruiser.isShieldUp = false;
        }
    }
    tryTurnOff() {
        if (this.cruiser.shieldEnergyStored <= 0) {
            this.cruiser.shieldEnergyStored = 0;
            this.size = 4;
            this.cruiser.isShieldUp = false;
        } else {
            this.cruiser.isShieldUp = true;
        }
    }
}