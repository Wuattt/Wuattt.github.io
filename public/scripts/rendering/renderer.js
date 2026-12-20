//work in progress
import {TICK_INTERVAL, inRad, MAX_SPEED} from '../../../shared/constants.js';
import {
    mapCtx,
    map,
    hull,
    shield,
    engine_speed,
    lasers_setup,
    shield_setup,
    shield_draw,
    lasers, engine_setup, lasers_draw, engine_draw, capacitor, energy_balance, generator, debug
} from '../DOM_variables.js'
import {entitiesGet, controlledEntityGet, entitiesFind, lastCreatedEntityGet} from '../gamestate_variables.js'
import { SPRITES, VISUALS } from './sprites.js'
import {gameReady} from "../loading.js";

function clearMap () {
    mapCtx.clearRect(0, 0, map.width, map.height);
}
let controlledEntity = null;
let sprite = null;
let visual = null;
let beingRendered = null;
let lastCreatedEntity = null;

const updateStatus = () => {
    if (controlledEntity) {
        hull.innerHTML = `Hull: ${controlledEntity.health}`;
        shield.innerHTML = `Shield: ${controlledEntity.shieldEnergyStored} GW`;
        shield_setup.innerHTML = `Shield setup: ${controlledEntity.shieldEnergyAllocated} GW/s`;
        shield_draw.innerHTML = `Shield draw: ${controlledEntity.shieldEnergyDraw} GW/s`;
        lasers.innerHTML = `Lasers: ${controlledEntity.lasersEnergyStored} GW`;
        lasers_setup.innerHTML = `Lasers setup: ${controlledEntity.lasersEnergyAllocated} GW/s`;
        lasers_draw.innerHTML = `Lasers draw: ${controlledEntity.lasersEnergyDraw} GW/s`;
        engine_speed.innerHTML = `Speed: ${controlledEntity.speed} km/s`;
        engine_setup.innerHTML = `Engine setup: ${controlledEntity.engineEnergyAllocated} GW/s`;
        engine_draw.innerHTML = `Engine draw: ${controlledEntity.engineEnergyDraw} GW/s`;
        capacitor.innerHTML = `Capacitor: ${controlledEntity.energy} GW`;
        generator.innerHTML = `Generator: ${controlledEntity.generatorStrength} GW/s`;
        energy_balance.innerHTML = `Energy balance: ${controlledEntity.generatorStrength - controlledEntity.lasersEnergyDraw - controlledEntity.shieldEnergyDraw - controlledEntity.engineEnergyDraw} GW/s`;

        lastCreatedEntity = lastCreatedEntityGet();
        if (lastCreatedEntity) {
            debug.innerHTML = `
            Type: ${lastCreatedEntity.type}
            <br>
            Deg: ${lastCreatedEntity.deg}
            <br>
            Cruiser HP: ${entitiesFind(1).health}`;
        }
    }

}

const render = (entity, offsetX, offsetY) => {
    sprite = SPRITES[entity.type];
    visual = VISUALS[entity.type];
    if (!sprite || !visual) return;

    /*mapCtx.beginPath();
    mapCtx.strokeStyle = 'red';
    mapCtx.arc(entity.x, entity.y, 30, 0, 2 * Math.PI);
    mapCtx.closePath();
    mapCtx.stroke();
    mapCtx.strokeStyle = 'black';*/

    mapCtx.save();
    mapCtx.translate(entity.x, entity.y);
    mapCtx.rotate(inRad(entity.deg));
    switch(entity.type) {
        case 'cruiser':
            mapCtx.drawImage(sprite, -visual.width / 2, -visual.height / 2, visual.width, visual.height);
            if (entity.speed > 0) {
                let height;
                let width;
                if(entity.isSpeedBoostOn === 1) {
                    beingRendered = 'thruster_booster';
                    sprite = SPRITES[beingRendered];
                    visual = VISUALS[beingRendered];
                    height = visual.height * (entity.speed * 2 / MAX_SPEED);
                    width = visual.width + visual.width * entity.speed * 2 / MAX_SPEED;
                    mapCtx.drawImage(sprite, -width / 2, VISUALS['cruiser'].height / 2 - (height * 0.2), width, height);
                }
                beingRendered = 'thruster_main';
                sprite = SPRITES[beingRendered];
                visual = VISUALS[beingRendered];
                height = visual.height * (entity.speed / MAX_SPEED) * 0.75;
                width = visual.width - visual.width * entity.speed / (MAX_SPEED * 2);
                mapCtx.globalAlpha = entity.speed / MAX_SPEED;
                mapCtx.drawImage(sprite, -width / 2, VISUALS['cruiser'].height / 2 - (height * 0.2), width, height);
                mapCtx.globalAlpha = 1;
            }
            beingRendered = 'shield';
            const isShieldUp = entity.shieldEnergyStored > entity.shieldEnergyAllocated * 1000 * 0.2;
            if (isShieldUp) {
                sprite = SPRITES[beingRendered];
                visual = VISUALS[beingRendered];
                mapCtx.globalAlpha = entity.shieldEnergyStored / entity.shieldEnergyMax;
                mapCtx.drawImage(sprite, -visual.width / 2, -visual.height / 2, visual.width, visual.height);
                mapCtx.globalAlpha = 1;
            }
            break;
        case 'laser':
            if (Math.random() >= 0.5) {
                sprite = SPRITES['laser_mirrored'];
            }
            mapCtx.drawImage(sprite, -visual.width / 2, -visual.height / 2, visual.width, visual.height);
            break;
        default:
            mapCtx.drawImage(sprite, -visual.width / 2, -visual.height / 2, visual.width, visual.height);
            break;
    }
    mapCtx.restore();
    /* mapCtx.beginPath();
    mapCtx.arc(entity.x, entity.y, 3, 0, 2 * Math.PI); // exact coordinates for testing
    mapCtx.closePath();
    mapCtx.stroke();
    mapCtx.strokeStyle = 'white'; */
}

export const startRendering = async () => {
    await gameReady;
    setInterval(() => {
        clearMap();
        controlledEntity = entitiesFind(controlledEntityGet().id);
        entitiesGet().forEach((entity) => {
            render(entity);
        })
        updateStatus();
    }, TICK_INTERVAL);
}
