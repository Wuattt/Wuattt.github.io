//work in progress
const TICK_RATE = 60;

export const MAP_HEIGHT = 600;
export const MAP_WIDTH = 1200;

export const TICK_INTERVAL = 1000 / TICK_RATE;
export const UPDATE_INTERVAL = 1000;
export const BROADCAST_INTERVAL = 1000 / TICK_RATE;
export const CRUISER_BROADCAST_INTERVAL = 500;

export const MAX_SPEED = 10;

export const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
}


export const inRad = (degrees) => {
    return (degrees * Math.PI) / 180;
}
export const inDeg = (rad) => {
    return (rad / Math.PI) * 180;
}
export const normalizeDeg = (deg) => {
    return ((deg % 360) + 360) % 360;
}