'use strict'
import { entityIdCounterGet, entityIdCounterAdd, entitiesListAdd } from '../global_variables.js'
import { inDeg, inRad, sleep, normalizeDeg } from '../../shared/constants.js';


export class Entity {
    constructor(x = 0, y = 0, deg = 0) {
        entityIdCounterAdd();
        this.x = x;
        this.y = y;
        this.deg = deg;
        this.baseSpeed = 0;
        this.speed = this.baseSpeed;
        //TODO: move speed stuff to cruiser.js
        this.acceleration = 0;
        this.rotationSpeed = 1;
        this.momentumAlong = this.baseSpeed * 0;
        this.momentumAcross = this.baseSpeed * 0;
        this.momentumRotation = this.rotationSpeed * 0;
        this.id = entityIdCounterGet();
        entitiesListAdd(this);
        // this.sprite = new Image();
        // this.sprite.src = './Images/Sprites/missing-sprite.png';
        this.isCruiser = false;
        this.maxHealth = 100000;
        this.health = 100000;
        this.isDead = false;
    }
    updateCoordinates () {
        // this exists only for cruisers' parts updating coordinates
    }
    collide () {

    }
    tryKill() {
        if (this.health <= 0) {
            this.kill();
        }
    }
    kill () {
        
    }
    generateEnergy () {
        
    }
    /* render () {
        mapCtx.save();
        mapCtx.rotate(inRad(this.deg));
        mapCtx.drawImage(this.sprite, this.x * (Math.round(((Math.cos(inRad(this.deg) + Number.EPSILON) * 1000))) / 1000) + this.y * (Math.round(((Math.sin(inRad(this.deg) + Number.EPSILON) * 1000))) / 1000) - (this.width / 2), this.x * (Math.round(((Math.cos(inRad(this.deg) + Math.PI / 2 + Number.EPSILON) * 1000))) / 1000) + this.y * (Math.round(((Math.cos(inRad(this.deg) + Number.EPSILON) * 1000))) / 1000) - this.height / 2, this.width, this.height);
        // rotate() rotates canvas instead of sprite image, so need to account for that when drawing.
        mapCtx.restore();
        mapCtx.beginPath();
        // mapCtx.arc(this.x, this.y, 3, 0, 2 * Math.PI); // exact coordinates for testing
        mapCtx.closePath();
        mapCtx.stroke();
        this.renderHealth();
        this.renderEnergy();
        mapCtx.strokeStyle = 'white';
        if (this.renderThrusters) {
            this.renderThrusters();
            }
        } */
    /* renderHealth () {
        if (this.health <= 0) {
            this.health = 0;
        } else if (this.health > this.maxHealth * 0.5) {
            mapCtx.fillStyle = 'green';
        } else if (this.health > this.maxHealth * 0.25) {
            mapCtx.fillStyle = 'yellow';
        } else {
            mapCtx.fillStyle = 'red';
        }
        mapCtx.fillRect(this.x - 30, this.y + 15, 60 * (this.health / this.maxHealth), 10);
    } */
    /* renderEnergy  () {
        mapCtx.fillStyle = 'blue';
        mapCtx.fillRect(this.x - 30, this.y + 25, 60 * (this.energy / this.maxEnergy), 10);
    } */
    async strafeLeft () {
        while (true) {
           if (this.momentumAcross >= 0) {
                break
            } 
            this.x += this.speed * (Math.round(((Math.cos(inRad(this.deg) - Math.PI + Number.EPSILON) * 1000))) / 1000);
            this.y += this.speed * (Math.round(((Math.sin(inRad(this.deg) - Math.PI + Number.EPSILON) * 1000))) / 1000);
            await sleep (10);
        };
    }
    async strafeRight () {
        while (true) {
           if (this.momentumAcross <= 0) {
                break
            } 
            this.x -= this.speed * (Math.round(((Math.cos(inRad(this.deg) - Math.PI + Number.EPSILON) * 1000))) / 1000);
            this.y -= this.speed * (Math.round(((Math.sin(inRad(this.deg) - Math.PI + Number.EPSILON) * 1000))) / 1000);
            await sleep (10);
        };
    }
    async moveForwardLoop () {
        let xWithDelta = null;
        let yWithDelta = null;
        while (true) {
            xWithDelta = this.x + this.speed * (Math.round(((Math.cos(inRad(this.deg) - Math.PI / 2 + Number.EPSILON) * 1000))) / 1000);
            yWithDelta = this.y + this.speed * (Math.round(((Math.sin(inRad(this.deg) - Math.PI / 2 + Number.EPSILON) * 1000))) / 1000);

            if (xWithDelta < 0) { // this section is for going out of bounds. Should be changed to fit maps.
                // TODO: Replace magic numbers for map width and height variables.
                this.x = 1200;
            } else if (xWithDelta > 1200) {
                this.x = 0;
            } else {
                this.x = xWithDelta;
            }

            if (yWithDelta < 0) {
                this.y = 600;
            } else if (yWithDelta > 600) {
                this.y = 0;
            } else {
                this.y = yWithDelta;
            }

            await sleep(10);
        }
    }
    async decelerate () { // not used for now, reserved for smaller ships. maybe will delete later, because moveForwardLoop() can do the same function with negative speed.
        while (true) {
            if (this.momentumAlong >= 0) {
                break
            }
            this.x -= this.speed * (Math.round(((Math.cos(inRad(this.deg) - Math.PI / 2 + Number.EPSILON) * 1000))) / 1000);
            this.y -= this.speed * (Math.round(((Math.sin(inRad(this.deg) - Math.PI / 2 + Number.EPSILON) * 1000))) / 1000);
            await sleep(10);
        }
        
    }
    async rotateLeft () {
        while (true) {
            if (this.momentumRotation >= 0) {
                break
            }
            this.deg = normalizeDeg(this.deg - this.rotationSpeed);
            await sleep (10);
        }
    }
    async rotateRight () {
        while (true) {
            if (this.momentumRotation <= 0) {
                break
            }
            this.deg = normalizeDeg(this.deg + this.rotationSpeed)
            await sleep (10);
        }
    }
}