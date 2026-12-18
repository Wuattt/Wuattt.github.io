'use strict'
import { startRendering } from './rendering/renderer.js';
import {gameReady} from "./loading.js";




const init = async () => {
    await gameReady;
    startRendering();
}

init();

