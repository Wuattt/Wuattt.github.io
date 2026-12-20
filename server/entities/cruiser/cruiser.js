'use strict'
import { Laser } from '../laser.js'
import { Entity } from '../entity.js'
import { inDeg, inRad, sleep } from '../../../shared/constants.js';
import {
    cruiserPartsListGet,
    cruiserPartsListAdd,
    cruiserPartsListDelete,
    entitiesListDelete
} from '../../global_variables.js';
import {Shield} from "./shield.js";
import {Cruiser__Bow} from "./Bow.js";
import {Cruiser__leftBow} from "./LeftBow.js";
import {Cruiser__rightBow} from "./RightBow.js";
import {Cruiser__Deck} from "./Deck.js";
import {Cruiser__Aft} from "./Aft.js";
import {Cruiser__LeftWing} from "./LeftWing.js";
import {Cruiser__RightWing} from "./RightWing.js";


export class Battlecruiser extends Entity {
    constructor(x = 0, y = 0, deg = 0) {
        super(x, y, deg);
        this.name = 'Battlecruiser';
        this.type = 'cruiser';
        this.cruiser = this;
        this.player = null;
        this.width = 81;
        this.height = 118;
        this.bow = new Cruiser__Bow(this);
        this.leftBow = new Cruiser__leftBow(this);
        this.rightBow = new Cruiser__rightBow(this);
        this.deck = new Cruiser__Deck(this);
        this.aft = new Cruiser__Aft(this);
        this.leftWing = new Cruiser__LeftWing(this);
        this.rightWing = new Cruiser__RightWing(this);
        this.shield = new Shield(this);
        this.maxHealth = 10000;
        this.health = 10000;
        this.maxEnergy = 300000;
        this.energy = 10000;
        this.shieldEnergyStored = 25000;
        this.shieldEnergyAllocated = 100;
        this.shieldEnergyDraw = 5;
        this.shieldCapacity = this.shieldEnergyAllocated * 1000;
        this.shieldEnergyMax = 150000;
        this.isShieldUp = this.shieldEnergyStored > this.shieldCapacity * 0.2;
        this.lasersEnergyStored = 15000;
        this.lasersEnergyMax = 20000;
        this.lasersEnergyAllocated = 5;
        this.lasersEnergyDraw = 5;
        this.engineEnergyAllocated = 5;
        this.engineEnergyMax = 100;
        this.engineEnergyDraw = 5;
        this.utilitiesEnergyAllocated = 0;
        this.utilitiesEnergyDraw = 0;
        this.generatorStrength = 300;
        this.baseSpeed = 1;
        this.isSpeedBoostOn = 0;
        this.speedTechLimit = 100;
        this.speedBoost = (this.speedTechLimit * (this.engineEnergyAllocated / this.engineEnergyMax));
        this.speed = this.throttle * ((this.speedTechLimit * (this.engineEnergyAllocated / this.engineEnergyMax)) + (this.isSpeedBoostOn * this.speedBoost));
        this.maxSpeed = this.speedTechLimit * (this.engineEnergyAllocated / this.engineEnergyMax);
        const cruiserParts = [this.shield, this.bow, this.leftBow, this.rightBow, this.deck, this.aft, this.leftWing, this.rightWing];
        this.moveForwardLoop(cruiserParts);
        this.rotateLoop();
    }
    generateEnergy() {
        let generatedEnergy = this.generatorStrength;
        if (this.lasersEnergyStored < this.lasersEnergyMax) {
            this.lasersEnergyDraw = this.lasersEnergyAllocated;
            this.lasersEnergyStored += this.lasersEnergyDraw;
        } else {
            this.lasersEnergyStored = this.lasersEnergyMax;
            this.lasersEnergyDraw = 0;
        }
        if (this.shieldEnergyStored < this.shieldCapacity) {
            this.shieldEnergyDraw = this.shieldEnergyAllocated;
            this.shieldEnergyStored += this.shieldEnergyDraw;
            if (this.shieldEnergyStored > this.shieldCapacity) {
                this.shieldEnergyStored = this.shieldCapacity;
            }
        } else if (this.shieldEnergyStored > this.shieldCapacity) {
            let shieldEnergySurplus = Math.ceil((this.shieldEnergyStored - this.shieldCapacity) / 100, 0);
            this.shieldEnergyStored -= shieldEnergySurplus;
            this.shieldEnergyDraw = -shieldEnergySurplus * 0.75;
        } else {
            this.shieldEnergyStored = this.shieldCapacity;
            this.shieldEnergyDraw = this.shieldEnergyAllocated / 4;
            generatedEnergy += this.shieldEnergyDraw;
        }
        this.shield.tryRestore();
        if (this.engineEnergyAllocated > 0) {
            this.engineEnergyDraw = this.engineEnergyAllocated * this.throttle + (this.speedBoost * this.isSpeedBoostOn);
        } else {
            this.engineEnergyDraw = 0;
        }
        generatedEnergy -= this.lasersEnergyDraw + this.shieldEnergyDraw + this.engineEnergyDraw;
        this.energy += generatedEnergy;
        if (this.energy > this.maxEnergy) {
            this.energy = this.maxEnergy;
        }
        if (this.energy < 0) {
            this.shortCircuit();
        }
    }
    shortCircuit() {
        this.energy = 0;
        this.shieldEnergyAllocated = 0;
        this.lasersEnergyAllocated = 0;
        this.engineEnergyAllocated = 0;
        this.speed = this.baseSpeed * this.speedBoost * (this.engineEnergyAllocated / 100);
    }
    updateSpeed() {
        this.maxSpeed = this.speedTechLimit * (this.engineEnergyAllocated / this.engineEnergyMax);
        this.speedBoost = this.speedTechLimit * (this.engineEnergyAllocated / this.engineEnergyMax);
        this.speed = this.throttle * ((this.speedTechLimit * (this.engineEnergyAllocated / this.engineEnergyMax)) + (this.isSpeedBoostOn * this.speedBoost));
    }
    boostSpeed() {
        if (this.energy != undefined && this.energy > 0) {
            this.speed = this.throttle * ((this.speedTechLimit * (this.engineEnergyAllocated / this.engineEnergyMax)) + (this.isSpeedBoostOn * (this.speedBoost)))
        } else {
            return;
        }
    }

    shootLaser(targetX, targetY) {
        if (this.lasersEnergyStored < 200) {
            return;
        }
        this.lasersEnergyStored -= 200;
        let distance = (Math.sqrt(Math.pow(targetX - this.x, 2) + Math.pow(targetY - this.y, 2)));
        let degree = inDeg(Math.PI / 2 + Math.asin((targetY - this.y) / distance));
        if (targetX - this.x < 0) {
            degree = -degree;
        }
        new Laser(this.x, this.y, degree, this);
    }
    killEffects() {
        if (this.isDead) {
            return;
        }
        this.isSpeedBoostOn = 0;
        this.isDead = true;
        this.energy = 0;
        /* setTimeout(() => {
            this.sprite.src = './Images/Sprites/explosion-sprites/Explosions pack/explosion-1-g/Sprites/frame1.png';
        }, 100);
        setTimeout(() => {
            this.sprite.src = './Images/Sprites/explosion-sprites/Explosions pack/explosion-1-g/Sprites/frame2.png';
        }, 500);
        setTimeout(() => {
            this.sprite.src = './Images/Sprites/explosion-sprites/Explosions pack/explosion-1-g/Sprites/frame3.png';
        }, 1000);
        setTimeout(() => {
            this.sprite.src = './Images/Sprites/explosion-sprites/Explosions pack/explosion-1-g/Sprites/frame4.png';
        }, 1500);
        setTimeout(() => {
            this.sprite.src = './Images/Sprites/explosion-sprites/Explosions pack/explosion-1-g/Sprites/frame5.png';
        }, 2000);
        setTimeout(() => {
            this.sprite.src = './Images/Sprites/explosion-sprites/Explosions pack/explosion-1-g/Sprites/frame6.png';
        }, 2500); */
        setTimeout(() => {
            // this.sprite.src = './Images/Sprites/empty.png';
            entitiesListDelete(this.bow);
            entitiesListDelete(this.leftBow);
            entitiesListDelete(this.rightBow);
            entitiesListDelete(this.deck);
            entitiesListDelete(this.aft);
            entitiesListDelete(this.leftWing);
            entitiesListDelete(this.rightWing);
            entitiesListDelete(this.shield);
        }, 3000);
        /*if (getControlledEntity === this) {
            controlledEntity = null;
        }*/
    }
}
