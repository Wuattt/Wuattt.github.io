export const SPRITES = {
    cruiser: loadSprite('/Images/Sprites/battlecruiser.png'),
    laser: loadSprite('/Images/Sprites/laser.png'),
    thruster_min_speed: loadSprite('/Images/Sprites/thruster_min_speed.png'),
    thruster_max_speed: loadSprite('/Images/Sprites/thruster_max_speed.png'),
}
export const VISUALS = {
    cruiser: {width: 81, height: 118},
    laser: {width: 80, height: 80},
    thruster_min_speed: {width: 80, height: 80},
    thruster_max_speed: {width: 80, height: 80}
}

function loadSprite(src) {
    const img = new Image();
    img.src = src;
    return img;
}
