//work in progress
import { TICK_INTERVAL, inRad } from '../../../shared/constants.js';
import {
    mapCtx,
    map,
    hull,
    shield,
    engine_speed,
    lasers_setup,
    shield_setup,
    shield_draw,
    lasers, engine_setup, lasers_draw, engine_draw, capacitor, energy_generation, generator
} from '../DOM_variables.js'
import {entitiesGet, controlledEntityGet, entitiesFind} from '../gamestate_variables.js'
import { SPRITES, ENTITY_VISUALS } from './sprites.js'
import {gameReady} from "../loading.js";

function clearMap () {
    mapCtx.clearRect(0, 0, map.width, map.height);
}
let controlledEntity = null;


const updateStatus = () => {
    if (controlledEntity) {
        console.log('dragon energy: ' + controlledEntity.energy);
        hull.innerHTML = `Hull: ${controlledEntity.health}`;
        shield.innerHTML = `Shield: ${controlledEntity.shieldEnergyStored} GW`;
        /*
        shield_setup.innerHTML = `Shield setup: ${controlledEntity.shieldEnergyAllocated} GW/s`;
        shield_draw.innerHTML = `Shield draw: ${controlledEntity.shieldEnergyDraw} GW/s`;
        */
        lasers.innerHTML = `Lasers: ${controlledEntity.lasersEnergyStored} GW`;
        /*
        lasers_setup.innerHTML = `Lasers setup: ${controlledEntity.lasersEnergyAllocated} GW/s`;
        lasers_draw.innerHTML = `Lasers draw: ${controlledEntity.lasersEnergyDraw} GW/s`;
        engine_speed.innerHTML = `Speed: ${controlledEntity.speed} km/s`;
        engine_setup.innerHTML = `Engine setup: ${controlledEntity.engineEnergyAllocated} GW/s`;
        engine_draw.innerHTML = `Engine draw: ${controlledEntity.engineEnergyDraw} GW/s`;
        */
        capacitor.innerHTML = `Capacitor: ${controlledEntity.energy} GW`;
        /*
        generator.innerHTML = `Generator: ${controlledEntity.generatorStrength} GW/s`;
        energy_generation.innerHTML = `Energy generation: ${controlledEntity.generatorStrength - controlledEntity.lasersEnergyDraw - controlledEntity.shieldEnergyDraw - controlledEntity.engineEnergyDraw} GW/s`;
    */
    }

}

const render = (entity) => {
    const sprite = SPRITES[entity.type];
    const visual = ENTITY_VISUALS[entity.type];
    if (!sprite || !visual) return;

    mapCtx.save();
    mapCtx.translate(entity.x, entity.y);
    mapCtx.rotate(inRad(entity.deg));
    mapCtx.drawImage(sprite, -visual.width / 2, -visual.height / 2, visual.width, visual.height);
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
        console.log(controlledEntity);
        entitiesGet().forEach((entity) => {
            render(entity);
        })
        updateStatus();
    }, TICK_INTERVAL);
}
