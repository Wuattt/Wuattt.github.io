import { entitiesSet, entitiesDelete, entitiesGet } from './gamestate_variables.js'

export const applyServerState = (state) => {
    for (const entity of state) {
            entitiesSet(entity);
        }
}