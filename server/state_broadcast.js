//work in progress
import {BROADCAST_INTERVAL, CRUISER_BROADCAST_INTERVAL} from '../shared/constants.js';
import { io } from './server.js'
import {ENTITY_TYPE, BYTES_PER_ENTITY, BYTES_PER_CRUISER} from '../shared/network_protocol.js'
import {cruisersGet, entitiesListGet} from './global_variables.js';

let entitiesTimeloop = null;
let cruisersTimeloop = null;

export const SET_BROADCAST_INTERVAL = () => {
    entitiesTimeloop ? clearInterval(entitiesTimeloop) : 0;
    cruisersTimeloop ? clearInterval(cruisersTimeloop) : 0;
    io.on('connection', (socket) => {
        entitiesTimeloop = setInterval(() => {
            socket.emit('updateEntitiesState', packEntitiesState(Array.from(entitiesListGet())));
        }, (BROADCAST_INTERVAL));
    });
    io.on('connection', (socket) => {
        cruisersTimeloop = setInterval(() => {
            socket.emit('updateCruisersState', packCruiserState(cruisersGet()));
        }, (CRUISER_BROADCAST_INTERVAL));
    });
}

const packEntitiesState = (entities) => {
    const buffer = new ArrayBuffer(2 + entities.length * BYTES_PER_ENTITY); // 2 bytes for entities counter. It's not required and can be removed to improve network. Then you would need to derive amount of entities from amount of bytes like this: bytes / 16.
    const view = new DataView(buffer);

    view.setUint16(0, entities.length);
    let offset = 2;
    for (const entity of entities) {
        view.setUint32(offset, entity.id); offset += 4;
        view.setUint8(offset, ENTITY_TYPE[entity.type.toUpperCase()]); offset += 1;
        view.setFloat32(offset, entity.x); offset += 4;
        view.setFloat32(offset, entity.y); offset += 4;
        view.setUint16(offset, Math.round(entity.deg * 100)); offset += 2;
        view.setUint8(offset, Math.round(entity.health)); offset += 1;
    }
    return buffer;
}
//I want to broadcast every 0.5 seconds:
//shields, lasers, capacitor,
const packCruiserState = (cruisers) => {
    const buffer = new ArrayBuffer(2 + cruisers.length * BYTES_PER_CRUISER);
    const view = new DataView(buffer);

    view.setUint16(0, cruisers.length);
    let offset = 2;
    for (const cruiser of cruisers) {
        view.setUint32(offset, cruiser.id); offset += 4;
        view.setUint32(offset, cruiser.shieldEnergyStored); offset += 4;
        view.setUint32(offset, cruiser.lasersEnergyStored); offset += 4;
        view.setUint32(offset, cruiser.energy); offset += 4;
    }
    return buffer;
}
//I want to broadcast once and then after every change.
// draw, setup, generator, energy generation, speed,