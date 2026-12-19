//work in progress
import {TICK_INTERVAL, UPDATE_INTERVAL} from "../shared/constants.js";
import {cruisersGet, entitiesListGet} from "./global_variables.js";
import {checkAllCollisions} from "./collision_logic.js";
import {entitiesGet} from "../public/scripts/gamestate_variables.js";


let collisionsInterval = null;
let updateInterval = null;




const update = () => {
    cruisersGet().forEach((cruiser) => {
        if (cruiser && !cruiser.isDead) {
            cruiser.generateEnergy();
        }
    })
}

export const SET_TICK_INTERVAL = () => {
    collisionsInterval ? clearInterval(timeloop) : 0;
    updateInterval ? clearInterval(timeloop) : 0;
    collisionsInterval = setInterval(() => {
        checkAllCollisions();
    }, (TICK_INTERVAL));
    updateInterval = setInterval(() => {
        update();
    }, (1000));
}
