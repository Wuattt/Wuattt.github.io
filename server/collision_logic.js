'use strict'

import {entitiesListGet} from "./global_variables.js";

export const checkAllCollisions = () => {
    let entities = Array.from(entitiesListGet());
    let firstEntity = null;
    let secondEntity = null;
    while (entities.length > 0) {
        firstEntity = entities.pop();
        if (entities.length === 0) {break;}
        for (secondEntity of entities) {
            checkCollision(firstEntity, secondEntity);
        }
    }
}
let debugCount = 0;
function checkCollision (firstEntity, secondEntity) {
    let distance = Math.sqrt(Math.pow(firstEntity.x - secondEntity.x, 2) + Math.pow(firstEntity.y - secondEntity.y, 2));
    if ((firstEntity.cruiser !== secondEntity.cruiser)
        && (firstEntity !== secondEntity)
        && (distance < firstEntity.size + secondEntity.size))
    {
        firstEntity.collide(secondEntity);
        secondEntity.collide(firstEntity);
        console.log(debugCount++ + ' ' + firstEntity.name + ' and ' + secondEntity.name + ' collided!');
    }
}