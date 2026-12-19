//here should be network optimization
import { socket } from './multiplayer.js';
import {
    ENTITY_TYPE,
    BYTES_PER_ENTITY,
    BYTES_PER_CRUISER_ENERGY,
    BYTES_PER_CRUISER_SETUP
} from '../../shared/network_protocol.js'
import {applyCruisersState, applyCruisersSetup, setEntities} from './sync.js'
import {markFirstStateReceived} from "./loading.js";

const TYPE_NAMES = Object.fromEntries(
    Object.entries(ENTITY_TYPE).map(([name, id]) => [id, name.toLowerCase()])
);

const unpackEntitiesState = (buffer) => {
    const view = new DataView(buffer);
    const count = view.getUint16(0);
    const entities = [];
    let offset = 2;

    for (let i = 0; i < count; i++) {
        entities.push({
            id: view.getUint32(offset),
            type: TYPE_NAMES[view.getUint8(offset + 4)],
            x: view.getFloat32(offset + 5),
            y: view.getFloat32(offset + 9),
            deg: view.getFloat16(offset + 13) / 100,
            health: view.getUint16(offset + 15)
        });
        offset += BYTES_PER_ENTITY;
    }
    return entities;
}

const unpackCruisersState = (buffer) => {
    const view = new DataView(buffer);
    const count = view.getUint16(0);
    const cruisers = [];
    let offset = 2;

    for (let i = 0; i < count; i++) {
        cruisers.push({
            id: view.getUint32(offset),
            shield: view.getUint32(offset + 4),
            lasersEnergyStored: view.getUint32(offset + 8),
            energy: view.getUint32(offset + 12)
        });
        offset += BYTES_PER_CRUISER_ENERGY;
    }
    return cruisers;
}

const unpackCruisersSetup = (buffer) => {
    const view = new DataView(buffer);
    const count = view.getUint16(0);
    const cruisers = [];
    let offset = 2;

    for (let i = 0; i < count; i++) {
        cruisers.push({
            id: view.getUint32(offset),
            shieldEnergyAllocated: view.getUint16(offset + 4),
            shieldEnergyDraw: view.getUint16(offset + 6),
            shieldEnergyMax: view.getUint32(offset + 8),
            lasersEnergyAllocated: view.getUint16(offset + 12),
            lasersEnergyDraw: view.getUint16(offset + 14),
            engineEnergyAllocated: view.getUint16(offset + 16),
            engineEnergyDraw: view.getUint16(offset + 18),
            speed: view.getUint16(offset + 20),
            generatorStrength: view.getUint16(offset + 22),
            isSpeedBoostOn: view.getUint8(offset + 24),
        });
        offset += BYTES_PER_CRUISER_SETUP;
    }
    return cruisers;
}

let isFirstTime = true;
socket.on('updateServerState', (entities) => {
    setEntities(unpackEntitiesState(entities));
});
socket.on('updateCruiserEnergy', (cruisersState) => {
    applyCruisersState(unpackCruisersState(cruisersState));
    if (isFirstTime) {
        markFirstStateReceived();
        isFirstTime = false;
    }
});
socket.on('updateCruiserSetup', (cruisersSetup) => {
    applyCruisersSetup(unpackCruisersSetup(cruisersSetup));
});
socket.on('updateCruiserSetupResponse', (cruisersSetup) => {
    applyCruisersSetup(unpackCruisersSetup(cruisersSetup));
});