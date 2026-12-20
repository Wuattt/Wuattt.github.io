'use strict'
let playersIdCounter = 0;
export const damageTypes = [
    {name: 'laser', shieldModifier: 4, hullModifier: 1},
    {name: 'impact', shieldModifier: 1, hullModifier: 1},
];
let entitiesList = new Set;
let cruiserPartsList = new Set;
let entityIdCounter = 0;


export function playersIdCounterAdd () {
    return playersIdCounter++;
}
export function playersIdCounterGet () {
    return playersIdCounter;
}

let players = new Map;
export function playersAdd (playerSocket) {
    let newPlayerId = playersIdCounterGet();
    players.set(newPlayerId, playerSocket);
    return playersIdCounterAdd();
}
export function playersDelete (playerId) {
    players.delete(playerId);
}
export function playersGet () {
    return players.values();
}
export function playersObjectGet () {
    return players;
}

export function entitiesListAdd (entity) {
    entitiesList.add(entity);
}
export function entitiesListDelete (entity) {
    entitiesList.delete(entity);
}
export function entitiesListGet () {
    return entitiesList;
}

export function cruisersGet () {
    return Array.from(entitiesListGet()).filter(entity => entity.type === 'cruiser');
}

export function cruiserPartsListAdd (entity) {
    cruiserPartsList.add(entity);
}
export function cruiserPartsListDelete (entity) {
    cruiserPartsList.delete(entity);
}
export function cruiserPartsListGet () {
    return cruiserPartsList;
}

export function entityIdCounterAdd () {
    ++entityIdCounter;
}
export function entityIdCounterGet () {
    return entityIdCounter;
}

