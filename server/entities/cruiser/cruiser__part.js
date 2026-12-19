import { Entity } from '../entity.js'
import { cruiserPartsListAdd } from '../../global_variables.js'
import {Shield} from "./shield.js";

export class Cruiser__Part extends Entity {
    constructor(x = 0, y = 0, deg = 0, size = 1, cruiser, cruiserPart) {
        super(cruiser.x, cruiser.y, cruiser.deg);
        this.name = cruiserPart;
        this.size = size;
        this.type = 'cruiser_part';
        cruiserPartsListAdd(this);
        this.cruiser = cruiser;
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
            if (this.cruiser.throttle > 0) {
                this.cruiser.throttle = Math.round((this.cruiser.throttle - 0.1 + Number.EPSILON) * 100) / 100;
            } else {
                this.cruiser.throttle = 0;
            }
            this.cruiser.updateSpeed();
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
        /* mapCtx.strokeStyle = 'red';
        mapCtx.beginPath();
        // mapCtx.arc(this.x, this.y, this.size - 2, 0, 2 * Math.PI);
        mapCtx.closePath();
        mapCtx.stroke();
        mapCtx.strokeStyle = 'white'; */
    }
}