import { entitiesSet, entitiesDelete, entitiesGet, cruiserStateSet } from './gamestate_variables.js'

export const applyServerState = (state) => {
    for (const entity of state) {
        entitiesSet(entity);
    }
}
export const applyCruisersState = (state) => {
    for (const cruiser of state) {
        cruiserStateSet(cruiser.id, 'shieldEnergyStored', cruiser.shield);
        cruiserStateSet(cruiser.id, 'lasersEnergyStored', cruiser.lasersEnergyStored);
        cruiserStateSet(cruiser.id, 'energy', cruiser.energy);
    }
}