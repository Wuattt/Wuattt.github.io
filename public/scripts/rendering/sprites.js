export const SPRITES = {
    cruiser: loadSprite('/Images/Sprites/battlecruiser.png'),
    laser: loadSprite('/Images/Sprites/laser.png'),
    laser_mirrored: loadSprite('/Images/Sprites/laser-mirrored.png'),
    thruster_booster: loadSprite('/Images/Sprites/thruster-booster.png'),
    thruster_main: loadSprite('/Images/Sprites/thruster-main.png'),
    shield: loadSprite('/Images/Sprites/shield.png'),
    effect: loadSprite('/Images/Sprites/missing-sprite.png'),
}
export const VISUALS = {
    cruiser: {width: 81, height: 118},
    laser: {width: 80, height: 80},
    thruster_booster: {width: 80, height: 80},
    thruster_main: {width: 80, height: 80},
    shield: {width: 150, height: 150},
    effect: {width: 100, height: 100}
}

function loadSprite(src) {
    const img = new Image();
    img.src = src;
    return img;
}
