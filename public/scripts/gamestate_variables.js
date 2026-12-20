const entities = new Map;
export const effects = new Map;
let lastCreatedEntity = null;
let controlledEntity = null;
let effectsIdCounter = 0;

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
export function entitiesDelete (id) {
    return entities.delete(id);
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

export function controlledEntitySet (entity) {controlledEntity = entity;}
export const controlledEntityGet = () => controlledEntity;

export function effectsAdd (iteratedEffect) {
    let foundEffect = effectsFind(iteratedEffect.id);
    if (foundEffect) {
        for (const property in iteratedEffect) {
            foundEffect[property] = iteratedEffect[property];
        }
    } else {
        effects.set(iteratedEffect.id, iteratedEffect);
    }
    return foundEffect;
}
export function effectsDelete (id) {
    return effects.delete(id);
}
export function effectsGet () {
    return effects.values();
}
export function effectsFind (id) {
    return effects.get(id);
}

export function effectsIdCounterAdd () {
    ++effectsIdCounter;
}
export function effectsIdCounterGet () {
    return effectsIdCounter;
}