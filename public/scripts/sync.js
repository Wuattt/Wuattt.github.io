import { entitiesAdd, entitiesDelete, entitiesGet, cruiserStateSet } from './gamestate_variables.js'

export const setEntities = (state) => {
    for (const entity of state) {
        entitiesAdd(entity);
    }
}
export const applyCruisersState = (state) => {
    for (const cruiser of state) {
        cruiserStateSet(cruiser.id, 'shieldEnergyStored', cruiser.shield);
        cruiserStateSet(cruiser.id, 'lasersEnergyStored', cruiser.lasersEnergyStored);
        cruiserStateSet(cruiser.id, 'energy', cruiser.energy);
    }
}
export const applyCruisersSetup = (state) => {
    for (const cruiser of state) {
        cruiserStateSet(cruiser.id, 'shieldEnergyAllocated', cruiser.shieldEnergyAllocated);
        cruiserStateSet(cruiser.id, 'shieldEnergyDraw', cruiser.shieldEnergyDraw);
        cruiserStateSet(cruiser.id, 'shieldEnergyMax', cruiser.shieldEnergyMax);
        cruiserStateSet(cruiser.id, 'lasersEnergyAllocated', cruiser.lasersEnergyAllocated);
        cruiserStateSet(cruiser.id, 'lasersEnergyDraw', cruiser.lasersEnergyDraw);
        cruiserStateSet(cruiser.id, 'engineEnergyAllocated', cruiser.engineEnergyAllocated);
        cruiserStateSet(cruiser.id, 'engineEnergyDraw', cruiser.engineEnergyDraw);
        cruiserStateSet(cruiser.id, 'speed', cruiser.speed);
        cruiserStateSet(cruiser.id, 'generatorStrength', cruiser.generatorStrength);
        cruiserStateSet(cruiser.id, 'isSpeedBoostOn', cruiser.isSpeedBoostOn);
    }
}