'use strict'
import { timerElem } from './DOM_variables.js';

export const updateTimer = (serverTime) => {
    let timeHours = () => (serverTime / 3600) < 10 ? `0${Math.floor(serverTime / 3600)}` : Math.floor(serverTime / 3600);
    let timeMinutes = () => (serverTime / 60 % 60) < 10 ? `0${Math.floor(serverTime / 60 % 60)}` : Math.floor(serverTime / 60 % 60);
    let timeSeconds = () => (serverTime % 60) < 10 ? `0${serverTime % 60}` : serverTime % 60;
    timerElem.innerHTML = `${timeHours()}:${timeMinutes()}:${timeSeconds()}`
}
