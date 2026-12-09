let entities = new Map;

export function entitiesAdd (iteratedEntity) {
    let foundEntity = entitiesFind(iteratedEntity.id);
    if (foundEntity) {
        for (const property in iteratedEntity) {
            foundEntity[property] = iteratedEntity[property];
        }
    } else {
        entities.set(iteratedEntity.id, iteratedEntity);
    }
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
export function cruiserStateSet (cruiserId, property, value) {
    return entitiesFind(cruiserId)[property] = value;
}

let controlledEntity = null;
export function controlledEntitySet (entity) {controlledEntity = entity;}
export const controlledEntityGet = () => controlledEntity;