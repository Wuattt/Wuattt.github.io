'use strict'
import { timerElem } from './DOM_variables.js';
import {socket} from "./multiplayer.js";

let roundTime = null;
export function startRoundTimer () {
    socket.emit('timeRequest');
}
socket.on('timeResponse', (serverTime) => {
    roundTime = serverTime;
    updateTimer();
    countOneSecond();
});
const updateTimer = () => {
    let timeHours = () => (roundTime / 3600) < 10 ? `0${Math.floor(roundTime / 3600)}` : Math.floor(roundTime / 3600);
    let timeMinutes = () => (roundTime / 60 % 60) < 10 ? `0${Math.floor(roundTime / 60 % 60)}` : Math.floor(roundTime / 60 % 60);
    let timeSeconds = () => (roundTime % 60) < 10 ? `0${roundTime % 60}` : roundTime % 60;
    timerElem.innerHTML = `${timeHours()}:${timeMinutes()}:${timeSeconds()}`
}

export const countOneSecond = () => setInterval(() => {
    roundTime = roundTime;
    roundTime++;
    updateTimer();
}, 1000)