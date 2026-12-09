let entities = new Map;

export function entitiesSet (entity) {
    return entities.set(entity.id, entity);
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