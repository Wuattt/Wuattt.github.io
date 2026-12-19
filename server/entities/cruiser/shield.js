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
        }
    }
    tryTurnOff() {
        if (this.cruiser.shieldEnergyStored <= 0) {
            this.cruiser.shieldEnergyStored = 0;
            this.size = 4;
        }
    }
    collide(collidingEntity) {
        if (collidingEntity.type === 'cruiser_part') {
            if (collidingEntity instanceof Shield) {
                collidingEntity.cruiser.shieldEnergyStored -= 1000;
                collidingEntity.tryTurnOff();
            } else {
                collidingEntity.cruiser.health--;
                collidingEntity.cruiser.tryKill();
            }
            if (this.cruiser.x > collidingEntity.cruiser.x) {
                this.cruiser.x++;
            } else {
                this.cruiser.x--;
            }
            if (this.cruiser.y > collidingEntity.cruiser.y) {
                this.cruiser.y++;
            } else {
                this.cruiser.y--;
            }
        }
    }
}