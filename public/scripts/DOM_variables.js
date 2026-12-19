'use strict'

import {MAP_HEIGHT, MAP_WIDTH} from "../../shared/constants.js";

export const map = document.createElement('canvas');
export const mapCtx = map.getContext('2d');
map.width = MAP_WIDTH;
map.height = MAP_HEIGHT;
export const GAME_ZONE = document.getElementById('game-zone');
GAME_ZONE.appendChild(map);

export let status = document.getElementById('status');
export let hull = document.getElementById('hull');
export let shield = document.getElementById('shield');
export let shield_setup = document.getElementById('shield_setup');
export let shield_draw = document.getElementById('shield_draw');
export let lasers = document.getElementById('lasers');
export let lasers_setup = document.getElementById('lasers_setup');
export let lasers_draw = document.getElementById('lasers_draw');
export let engine_speed = document.getElementById('engine_speed');
export let engine_setup = document.getElementById('engine_setup');
export let engine_draw = document.getElementById('engine_draw');
export let generator = document.getElementById('generator');
export let capacitor = document.getElementById('capacitor');
export let energy_balance = document.getElementById('energy_balance');

export let control_panel = document.getElementById('control-panel');

export let gameConsole = document.getElementById('console');
export let form = document.getElementById('console-form');
export let input = document.getElementById('console-input');

export const timerElem = document.getElementById('round-time');

export const debug = document.getElementById('debug');