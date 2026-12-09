'use strict'
import { startRendering } from './rendering/renderer.js';
import {gameReady} from "./loading.js";
import { startRoundTimer } from './clock.js'




const init = async () => {
    await gameReady;
    startRendering();
    startRoundTimer();
}

init();

