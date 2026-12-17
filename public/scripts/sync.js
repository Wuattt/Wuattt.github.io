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
export const applyCruiserSetup = (state) => {

}