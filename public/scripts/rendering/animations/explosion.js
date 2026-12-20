export function spawnExplosionEffect (x, y) {
    setTimeout(() => {
        this.sprite.src = './Images/Sprites/explosion/Sprites/frame1.png';
    }, 100);
    setTimeout(() => {
        this.sprite.src = './Images/Sprites/explosion/Sprites/frame2.png';
    }, 500);
    setTimeout(() => {
        this.sprite.src = './Images/Sprites/explosion/Sprites/frame3.png';
    }, 1000);
    setTimeout(() => {
        this.sprite.src = './Images/Sprites/explosion/Sprites/frame4.png';
    }, 1500);
    setTimeout(() => {
        this.sprite.src = './Images/Sprites/explosion/Sprites/frame5.png';
    }, 2000);
    setTimeout(() => {
        this.sprite.src = './Images/Sprites/explosion/Sprites/frame6.png';
    }, 2500);
}
