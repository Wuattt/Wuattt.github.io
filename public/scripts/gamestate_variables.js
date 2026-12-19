let entities = new Map;
let lastCreatedEntity = null;

export function entitiesAdd (iteratedEntity) {
    let foundEntity = entitiesFind(iteratedEntity.id);
    if (foundEntity) {
        for (const property in iteratedEntity) {
            foundEntity[property] = iteratedEntity[property];
        }
    } else {
        entities.set(iteratedEntity.id, iteratedEntity);
    }
    lastCreatedEntitySet(iteratedEntity.id);
    return foundEntity;
}
export function entitiesDelete (entity) {
    return entities.delete(entity.id);
}
export function entitiesGet () {
    return entities.values();
}
export function entitiesFind (id) {
    return entities.get(id);
}
export function lastCreatedEntitySet (id) {
    return lastCreatedEntity = entitiesFind(id);
}
export function lastCreatedEntityGet () {
    return lastCreatedEntity;
}
export function cruiserStateSet (cruiserId, property, value) {
    return entitiesFind(cruiserId)[property] = value;
}

let controlledEntity = null;
export function controlledEntitySet (entity) {controlledEntity = entity;}
export const controlledEntityGet = () => controlledEntity;