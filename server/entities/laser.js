'use strict'
import { Entity } from './entity.js'
import {entitiesListGet, entitiesListDelete, damageTypes} from '../global_variables.js';
import { Shield } from "./cruiser/shield.js";

export class Laser extends Entity {
    constructor(x = 0, y = 0, deg = 0, cruiser) {
        super(x, y, deg);
        this.name = 'Laser';
        this.type = 'laser';
        this.width = 80;
        this.height = 80;
        this.baseSpeed = 8;
        this.speed = this.baseSpeed;
        this.momentumAlong = this.baseSpeed *  this.speed;
        this.life = 2000;
        this.health = 0;
        this.energy = 0;
        this.size = 1;
        this.cruiser = cruiser;
        this.moveForwardLoop();
        setTimeout(() => {
            this.kill();
        }, this.life);
    };
    collide (collidingEntity) {
        this.dealDamage(collidingEntity, 1000, 'laser');
        this.kill();
    }
}