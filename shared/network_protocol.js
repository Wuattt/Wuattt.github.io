export const ENTITY_TYPE = {
    CRUISER: 0,
    CRUISER_PART: 1,
    LASER: 2,
    ASTEROID: 3,
    ROCKET: 4
}

// 16 bytes * 60 tics = 960 bytes/sec
export const BYTES_PER_ENTITY =
    4 + // id (Uint32)
    1 + // type (Uint8)
    4 + // x (Float32)
    4 + // y (Float32)
    2 + // deg (Float16)
    1;  // hp (Uint8)

// 16 bytes/sec
export const BYTES_PER_CRUISER_ENERGY =
    4 + // id (Uint32)
    4 + // shieldEnergyStored (Uint32)
    4 + // lasersEnergyStored (Uint32)
    4;  // energy (Uint32)

// 20 bytes/sec
export const BYTES_PER_CRUISER_SETUP =
    4 + // id (Uint32)
    2 + // shieldEnergyAllocated (Uint16)
    2 + // shieldEnergyDraw (Uint16)
    4 + // shieldEnergyMax (Uint32)
    2 + // lasersEnergyAllocated (Uint16)
    2 + // lasersEnergyDraw (Uint16)
    2 + // engineEnergyAllocated (Uint16)
    2 + // engineEnergyDraw (Uint16)
    2 + // speed (Uint16)
    2 + // generatorStrength (Uint16)
    1;  // isSpeedBoostOn (Uint8) I know it's an overkill for a boolean, but it's simpler code