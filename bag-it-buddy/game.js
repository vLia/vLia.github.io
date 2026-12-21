const canvas = document.getElementById('gameCanvas');
const context = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const bagCountElement = document.getElementById('bagCount');
const missesElement = document.getElementById('misses');
const messageElement = document.getElementById('gameMessage');
const messageTitle = document.getElementById('messageTitle');
const messageText = document.getElementById('messageText');
const restartButton = document.getElementById('restartButton');
const bagPrompt = document.getElementById('bagPrompt');
const tieBagButton = document.getElementById('tieBagButton');

const poops = [];
const particles = [];
const heldKeys = new Set();
const BAG_SPEED = 540;
const BAG_CAPACITY = 10;
const TOSS_DURATION = 0.8;
let width = 0;
let height = 0;
let bagX = 0;
let dogX = 0;
let dogTargetX = 0;
let dogFacing = 1;
let dogState = 'walk';
let squatTimer = 0;
let poopTimer = 0;
let poopsToDrop = 0;
let score = 0;
let bagCount = 0;
let misses = 0;
let elapsedSeconds = 0;
let previousTime = 0;
let playing = true;
let isThrowing = false;
let throwProgress = 0;
let throwStartX = 0;
let trashLidOpen = 0;
let trashLidTimer = 0;

function chooseDogSpot() {
    const margin = Math.min(115, Math.max(70, width * 0.15));
    const side = Math.random() < 0.5 ? -1 : 1;
    dogTargetX = Math.max(margin, Math.min(width - margin, dogX + side * (width * (0.28 + Math.random() * 0.42))));
}

function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    dogX = dogX || width * 0.2;
    dogX = Math.max(70, Math.min(width - 70, dogX));
    if (dogTargetX) {
        const margin = Math.min(115, Math.max(70, width * 0.15));
        dogTargetX = Math.max(margin, Math.min(width - margin, dogTargetX));
    }
    if (!dogTargetX) chooseDogSpot();
    bagX = Math.max(48, Math.min(width - 48, bagX || width / 2));
    draw();
}

function makePoop() {
    if (bagCount >= BAG_CAPACITY || isThrowing) return;
    const dogY = height * 0.3;
    const size = Math.max(10, Math.min(16, width * 0.018));
    poops.push({
        x: dogX - dogFacing * 32,
        y: dogY + 23,
        size,
        speed: 170 + Math.random() * 50 + Math.min(score * 2, 100),
        rotation: (Math.random() - 0.5) * 0.45
    });
}

function burstParticles(x, y, colors) {
    for (let index = 0; index < 12; index++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 105;
        const lifetime = 0.35 + Math.random() * 0.35;
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 28,
            life: lifetime,
            lifetime,
            size: 2 + Math.random() * 3,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function drawCloud(x, y, scale) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = 'rgba(255, 255, 255, 0.64)';
    context.beginPath();
    context.arc(0, 8, 24, 0, Math.PI * 2);
    context.arc(25, 0, 31, 0, Math.PI * 2);
    context.arc(57, 9, 22, 0, Math.PI * 2);
    context.rect(-1, 8, 59, 22);
    context.fill();
    context.restore();
}

function hillSurfaceY(x) {
    const progress = x / width;
    return height * (0.37 + Math.sin(progress * Math.PI * 2 + 0.4) * 0.06 + Math.sin(progress * Math.PI * 4) * 0.025);
}

function drawBackground() {
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#9edbc8');
    sky.addColorStop(0.65, '#d7efcf');
    sky.addColorStop(1, '#96c987');
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    context.fillStyle = 'rgba(255, 231, 153, 0.72)';
    context.beginPath();
    context.arc(width * 0.8, height * 0.16, Math.max(25, height * 0.065), 0, Math.PI * 2);
    context.fill();
    drawCloud(width * 0.19, height * 0.18, 0.78);
    drawCloud(width * 0.53, height * 0.12, 0.54);

    context.fillStyle = '#72b887';
    context.beginPath();
    context.moveTo(0, hillSurfaceY(0));
    for (let point = 1; point <= 64; point++) {
        const x = width * point / 64;
        context.lineTo(x, hillSurfaceY(x));
    }
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.fill();

    context.fillStyle = '#579b70';
    context.beginPath();
    context.moveTo(0, height * 0.62);
    context.quadraticCurveTo(width * 0.25, height * 0.5, width * 0.48, height * 0.62);
    context.quadraticCurveTo(width * 0.75, height * 0.73, width, height * 0.57);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.fill();

    const pathY = height * 0.77;
    context.fillStyle = '#e8d7a8';
    context.beginPath();
    context.moveTo(0, pathY + 22);
    context.quadraticCurveTo(width * 0.45, pathY - 28, width, pathY + 14);
    context.lineTo(width, height * 0.93);
    context.quadraticCurveTo(width * 0.42, height * 0.88, 0, height * 0.97);
    context.closePath();
    context.fill();

    for (let index = 0; index < 9; index++) {
        const flowerX = (index + 0.5) * width / 9;
        const flowerY = height * (0.65 + (index % 2) * 0.1);
        context.fillStyle = index % 2 ? '#f6df82' : '#f5f2e7';
        context.beginPath();
        context.arc(flowerX, flowerY, 4, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = '#d78b51';
        context.beginPath();
        context.arc(flowerX, flowerY, 1.5, 0, Math.PI * 2);
        context.fill();
    }
}

function drawTrashCan() {
    const trashX = width - 48;
    const trashY = height - 5;
    context.save();
    context.translate(trashX, trashY);
    context.fillStyle = 'rgba(36, 74, 54, 0.2)';
    context.beginPath();
    context.ellipse(0, 3, 32, 7, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#54816b';
    context.strokeStyle = '#365c4b';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-25, -54);
    context.lineTo(25, -54);
    context.lineTo(20, 0);
    context.quadraticCurveTo(0, 7, -20, 0);
    context.closePath();
    context.fill();
    context.stroke();

    if (trashLidOpen > 0.01) {
        context.fillStyle = '#274438';
        context.beginPath();
        context.ellipse(0, -54, 24, 4, 0, 0, Math.PI * 2);
        context.fill();
    }

    context.save();
    context.translate(-30, -63);
    context.rotate(-trashLidOpen * 1.05);
    context.fillStyle = '#6e9a80';
    context.fillRect(0, 0, 60, 9);
    context.fillRect(22, -6, 16, 6);
    context.strokeStyle = '#365c4b';
    context.lineWidth = 2;
    context.strokeRect(0, 0, 60, 9);
    context.strokeRect(22, -6, 16, 6);
    context.restore();
    context.strokeStyle = 'rgba(39, 72, 54, 0.58)';
    context.lineWidth = 3;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(-13, -48);
    context.quadraticCurveTo(-12, -27, -10, -9);
    context.moveTo(0, -52);
    context.quadraticCurveTo(-1, -28, 0, -8);
    context.moveTo(13, -48);
    context.quadraticCurveTo(12, -27, 10, -9);
    context.stroke();

    context.strokeStyle = 'rgba(185, 218, 191, 0.52)';
    context.lineWidth = 1.4;
    context.beginPath();
    context.moveTo(-10, -46);
    context.quadraticCurveTo(-9, -27, -7, -11);
    context.moveTo(3, -50);
    context.quadraticCurveTo(2, -28, 3, -10);
    context.moveTo(16, -46);
    context.quadraticCurveTo(15, -27, 13, -11);
    context.stroke();
    context.restore();
}

function drawDog() {
    const dogY = hillSurfaceY(dogX) - 42 + (dogState === 'walk' ? Math.sin(elapsedSeconds * 11) * 3 : 7);
    const gait = dogState === 'walk' ? Math.sin(elapsedSeconds * 11) : 0;
    const tailWag = dogState === 'walk' ? Math.sin(elapsedSeconds * 9) * 7 : 0;
    context.save();
    context.translate(dogX, dogY);
    context.scale(dogFacing, 1);

    context.fillStyle = 'rgba(38, 67, 47, 0.2)';
    context.beginPath();
    context.ellipse(0, 43, 48, 8, 0, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = '#a96743';
    context.lineWidth = 9;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(-34, 1);
    context.quadraticCurveTo(-48, -4 - tailWag * 0.4, -48 + tailWag * 0.25, -17 - tailWag);
    context.stroke();

    context.strokeStyle = '#80513a';
    context.lineWidth = 8;
    context.beginPath();
    context.moveTo(-22, 14);
    context.lineTo(-25 - gait * 5, 32);
    context.lineTo(-18 - gait * 5, 35);
    context.moveTo(17, 13);
    context.lineTo(22 + gait * 5, 31);
    context.lineTo(30 + gait * 5, 34);
    context.stroke();

    context.fillStyle = '#c98252';
    context.beginPath();
    context.moveTo(-38, 8);
    context.quadraticCurveTo(-39, -13, -20, -20);
    context.quadraticCurveTo(-2, -28, 17, -17);
    context.quadraticCurveTo(32, -10, 32, 8);
    context.quadraticCurveTo(30, 25, 13, 25);
    context.lineTo(-23, 24);
    context.quadraticCurveTo(-38, 22, -38, 8);
    context.fill();

    context.fillStyle = '#9b603f';
    context.beginPath();
    context.ellipse(-21, -6, 14, 12, -0.35, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#e8b77c';
    context.beginPath();
    context.ellipse(-3, 15, 21, 8, 0.04, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = '#80513a';
    context.lineWidth = 8;
    context.beginPath();
    if (dogState === 'squat') {
        context.moveTo(-21, 16);
        context.lineTo(-29, 28);
        context.lineTo(-16, 33);
        context.moveTo(18, 15);
        context.lineTo(26, 28);
        context.lineTo(37, 31);
    } else {
        context.moveTo(-20, 15);
        context.lineTo(-20 + gait * 6, 32);
        context.lineTo(-13 + gait * 6, 34);
        context.moveTo(17, 14);
        context.lineTo(17 - gait * 6, 31);
        context.lineTo(25 - gait * 6, 34);
    }
    context.stroke();

    context.fillStyle = '#c98252';
    context.beginPath();
    context.moveTo(8, -15);
    context.quadraticCurveTo(11, -34, 29, -35);
    context.quadraticCurveTo(47, -34, 51, -19);
    context.quadraticCurveTo(55, -10, 49, -4);
    context.quadraticCurveTo(37, 3, 21, -5);
    context.quadraticCurveTo(10, -7, 8, -15);
    context.fill();

    context.fillStyle = '#80513a';
    context.beginPath();
    context.ellipse(23, -28, 7, 14, -0.38, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = '#f0d0a1';
    context.beginPath();
    context.ellipse(47, -10, 12, 8, -0.08, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#292522';
    context.beginPath();
    context.ellipse(57, -13, 5, 3.8, -0.12, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = 'rgba(255, 255, 255, 0.62)';
    context.beginPath();
    context.ellipse(58, -14.2, 1.2, 0.7, -0.12, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#3e332e';
    context.beginPath();
    context.arc(38, -22, 3, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#fff4dc';
    context.beginPath();
    context.arc(39, -23, 1, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = '#3e332e';
    context.lineWidth = 1.8;
    context.beginPath();
    context.moveTo(51, -7);
    context.quadraticCurveTo(47, -1, 42, -4);
    context.stroke();

    if (dogState === 'walk') {
        context.fillStyle = '#c76f70';
        context.beginPath();
        context.ellipse(50, -1, 3.5, 5, -0.25, 0, Math.PI * 2);
        context.fill();
    }

    context.strokeStyle = '#428779';
    context.lineWidth = 7;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(9, -23);
    context.quadraticCurveTo(12, -14, 19, -6);
    context.quadraticCurveTo(23, -2, 25, -1);
    context.stroke();
    context.strokeStyle = 'rgba(196, 232, 210, 0.7)';
    context.lineWidth = 1.4;
    context.beginPath();
    context.moveTo(8, -25);
    context.quadraticCurveTo(11, -15, 18, -7);
    context.quadraticCurveTo(22, -3, 24, -2);
    context.stroke();
    context.fillStyle = '#f0c66c';
    context.beginPath();
    context.moveTo(30, -5);
    context.lineTo(36, -1);
    context.lineTo(30, 7);
    context.lineTo(25, -1);
    context.closePath();
    context.fill();
    context.restore();
}

function drawPoop(poop) {
    context.save();
    context.translate(poop.x, poop.y);
    context.rotate(poop.rotation);
    context.fillStyle = 'rgba(66, 45, 30, 0.18)';
    context.beginPath();
    context.ellipse(2, 4, poop.size * 0.75, poop.size * 0.47, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#805137';
    context.beginPath();
    context.moveTo(-poop.size * 0.72, poop.size * 0.38);
    context.quadraticCurveTo(-poop.size * 0.92, -poop.size * 0.18, -poop.size * 0.46, -poop.size * 0.28);
    context.quadraticCurveTo(-poop.size * 0.42, -poop.size * 0.82, 0, -poop.size * 0.61);
    context.quadraticCurveTo(poop.size * 0.18, -poop.size * 0.95, poop.size * 0.4, -poop.size * 0.52);
    context.quadraticCurveTo(poop.size * 0.9, -poop.size * 0.14, poop.size * 0.68, poop.size * 0.38);
    context.closePath();
    context.fill();
    context.fillStyle = '#d6a36e';
    context.beginPath();
    context.arc(-poop.size * 0.17, -poop.size * 0.28, Math.max(1.3, poop.size * 0.09), 0, Math.PI * 2);
    context.fill();
    context.restore();
}

function drawBag() {
    const bagY = height - 50;
    const bagWidth = Math.max(68, Math.min(92, width * 0.105));
    context.save();
    context.translate(bagX, bagY);
    context.fillStyle = 'rgba(36, 74, 54, 0.2)';
    context.beginPath();
    context.ellipse(0, 10, bagWidth * 0.46, 7, 0, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = '#252a28';
    context.lineWidth = Math.max(4, bagWidth * 0.07);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(-bagWidth * 0.35, -34);
    context.quadraticCurveTo(-bagWidth * 0.49, -55, -bagWidth * 0.31, -59);
    context.quadraticCurveTo(-bagWidth * 0.18, -57, -bagWidth * 0.22, -37);
    context.moveTo(bagWidth * 0.35, -34);
    context.quadraticCurveTo(bagWidth * 0.49, -55, bagWidth * 0.31, -59);
    context.quadraticCurveTo(bagWidth * 0.18, -57, bagWidth * 0.22, -37);
    context.stroke();

    const plastic = context.createLinearGradient(0, -40, 0, 8);
    plastic.addColorStop(0, '#343937');
    plastic.addColorStop(0.45, '#202523');
    plastic.addColorStop(1, '#121615');
    context.fillStyle = plastic;
    context.strokeStyle = '#111513';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-bagWidth * 0.44, -33);
    context.lineTo(-bagWidth * 0.37, -5);
    context.quadraticCurveTo(-bagWidth * 0.32, 8, 0, 8);
    context.quadraticCurveTo(bagWidth * 0.32, 8, bagWidth * 0.37, -5);
    context.lineTo(bagWidth * 0.44, -33);
    context.quadraticCurveTo(bagWidth * 0.46, -39, bagWidth * 0.34, -36);
    context.lineTo(bagWidth * 0.16, -32);
    context.lineTo(0, -36);
    context.lineTo(-bagWidth * 0.15, -32);
    context.lineTo(-bagWidth * 0.34, -36);
    context.closePath();
    context.fill();
    context.stroke();

    context.strokeStyle = 'rgba(190, 201, 193, 0.26)';
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(-bagWidth * 0.27, -28);
    context.quadraticCurveTo(-bagWidth * 0.18, -16, -bagWidth * 0.24, -6);
    context.moveTo(bagWidth * 0.26, -28);
    context.quadraticCurveTo(bagWidth * 0.17, -16, bagWidth * 0.22, -6);
    context.moveTo(-bagWidth * 0.08, -29);
    context.quadraticCurveTo(-bagWidth * 0.02, -17, -bagWidth * 0.08, -9);
    context.stroke();

    context.fillStyle = '#090c0b';
    context.beginPath();
    context.ellipse(0, -34, bagWidth * 0.4, 4.5, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#515855';
    context.lineWidth = 1.5;
    context.beginPath();
    context.ellipse(0, -34, bagWidth * 0.4, 4.5, 0, Math.PI, Math.PI * 2);
    context.stroke();
    context.restore();
    return { y: bagY - 31, width: bagWidth * 0.78 };
}

function drawTossedBag() {
    const progress = Math.min(throwProgress, 1);
    const trashX = width - 48;
    const x = throwStartX + (trashX - throwStartX) * progress;
    const startY = height - 50;
    const endY = height - 57;
    const y = startY + (endY - startY) * progress - Math.sin(progress * Math.PI) * height * 0.18;
    context.save();
    context.translate(x, y);
    context.rotate(progress * Math.PI * 2);
    context.fillStyle = '#202523';
    context.strokeStyle = '#59615d';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-13, -7);
    context.lineTo(-10, 10);
    context.quadraticCurveTo(0, 15, 10, 10);
    context.lineTo(13, -7);
    context.lineTo(7, -10);
    context.lineTo(0, -7);
    context.lineTo(-7, -10);
    context.closePath();
    context.fill();
    context.stroke();
    context.strokeStyle = '#303634';
    context.lineWidth = 2.5;
    context.beginPath();
    context.moveTo(-7, -8);
    context.quadraticCurveTo(-11, -16, -5, -17);
    context.moveTo(7, -8);
    context.quadraticCurveTo(11, -16, 5, -17);
    context.stroke();
    context.fillStyle = '#101412';
    context.beginPath();
    context.arc(0, -9, 3, 0, Math.PI * 2);
    context.fill();
    context.restore();
}

function drawParticles() {
    for (const particle of particles) {
        context.save();
        context.globalAlpha = Math.max(0, particle.life / particle.lifetime);
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
        context.restore();
    }
}

function draw() {
    if (!width || !height) return;
    drawBackground();
    drawTrashCan();
    drawDog();
    for (const poop of poops) drawPoop(poop);
    if (isThrowing) drawTossedBag();
    else drawBag();
    drawParticles();
}

function updateBagStatus() {
    bagCountElement.textContent = bagCount;
    bagPrompt.hidden = bagCount < BAG_CAPACITY || isThrowing;
}

function tossBag() {
    if (!playing || isThrowing || bagCount < BAG_CAPACITY) return;
    isThrowing = true;
    throwProgress = 0;
    throwStartX = bagX;
    trashLidTimer = Math.max(trashLidTimer, TOSS_DURATION + 0.3);
    updateBagStatus();
}

function update(delta) {
    elapsedSeconds += delta;
    trashLidTimer = Math.max(0, trashLidTimer - delta);
    for (let index = particles.length - 1; index >= 0; index--) {
        const particle = particles[index];
        particle.life -= delta;
        if (particle.life <= 0) {
            particles.splice(index, 1);
            continue;
        }
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vy += 120 * delta;
    }

    if (!isThrowing) {
        if (heldKeys.has('ArrowLeft') || heldKeys.has('a')) bagX -= BAG_SPEED * delta;
        if (heldKeys.has('ArrowRight') || heldKeys.has('d')) bagX += BAG_SPEED * delta;
        bagX = Math.max(48, Math.min(width - 48, bagX));
    }

    if (isThrowing) {
        throwProgress += delta / TOSS_DURATION;
        if (throwProgress >= 1) {
            isThrowing = false;
            bagCount = 0;
            updateBagStatus();
        }
    }

    if (dogState === 'walk') {
        const distance = dogTargetX - dogX;
        if (Math.abs(distance) < 3) {
            dogX = dogTargetX;
            dogFacing = Math.random() < 0.5 ? -1 : 1;
            dogState = 'squat';
            squatTimer = 1.5 + Math.random() * 0.8;
            poopTimer = 0.2;
            poopsToDrop = Math.min(2 + Math.floor(Math.random() * 3), BAG_CAPACITY - bagCount);
        } else {
            dogFacing = Math.sign(distance);
            dogX += dogFacing * Math.min(Math.abs(distance), (105 + Math.min(score * 1.2, 55)) * delta);
        }
    } else {
        squatTimer -= delta;
        poopTimer -= delta;
        if (poopsToDrop > 0 && poopTimer <= 0) {
            makePoop();
            poopsToDrop -= 1;
            poopTimer = 0.32;
        }
        if (squatTimer <= 0) {
            dogState = 'walk';
            chooseDogSpot();
        }
    }

    const bag = { y: height - 81, width: Math.max(52, Math.min(72, width * 0.082)) };
    const trashCanX = width - 48;
    const trashCanTop = height - 59;
    for (let index = poops.length - 1; index >= 0; index--) {
        const poop = poops[index];
        poop.y += poop.speed * delta;
        const overTrashCan = Math.abs(poop.x - trashCanX) < 23;
        if (overTrashCan && poop.y < trashCanTop && poop.y + poop.size >= trashCanTop - 42) {
            trashLidTimer = 0.5;
        }
        const fellInTrash = overTrashCan
            && poop.y + poop.size * 0.4 >= trashCanTop
            && poop.y < height;
        const caught = bagCount < BAG_CAPACITY && !isThrowing
            && poop.y + poop.size * 0.4 >= bag.y - 2
            && poop.y - poop.size * 0.4 <= bag.y + 8
            && Math.abs(poop.x - bagX) < (bag.width + poop.size) / 2;

        if (fellInTrash) {
            poops.splice(index, 1);
            trashLidTimer = 0.55;
            burstParticles(poop.x, trashCanTop, ['#8bb892', '#d8cc8d', '#6e9a80']);
        } else if (caught) {
            poops.splice(index, 1);
            burstParticles(poop.x, bag.y, ['#f4d276', '#fff4cf', '#75a87d', '#dd8d68']);
            score += 1;
            bagCount += 1;
            if (bagCount >= BAG_CAPACITY) poopsToDrop = 0;
            scoreElement.textContent = score;
            updateBagStatus();
        } else if (poop.y - poop.size > height) {
            poops.splice(index, 1);
            misses += 1;
            missesElement.textContent = misses;
            if (misses >= 5) {
                endGame();
                break;
            }
        }
    }
    const lidTarget = trashLidTimer > 0 ? 1 : 0;
    trashLidOpen += (lidTarget - trashLidOpen) * Math.min(1, delta * 12);
}

function frame(time) {
    const delta = Math.min((time - previousTime) / 1000 || 0, 0.04);
    previousTime = time;
    if (playing) update(delta);
    draw();
    requestAnimationFrame(frame);
}

function endGame() {
    playing = false;
    messageTitle.textContent = score > 0 ? 'Good work, human!' : 'Rough walkies!';
    messageText.textContent = `You bagged ${score} ${score === 1 ? 'poop' : 'poops'}.`;
    messageElement.hidden = false;
    restartButton.focus();
}

function restartGame() {
    poops.length = 0;
    particles.length = 0;
    score = 0;
    bagCount = 0;
    misses = 0;
    elapsedSeconds = 0;
    bagX = width / 2;
    dogX = width * 0.2;
    dogFacing = 1;
    dogState = 'walk';
    dogTargetX = 0;
    chooseDogSpot();
    scoreElement.textContent = '0';
    bagCountElement.textContent = '0';
    missesElement.textContent = '0';
    isThrowing = false;
    throwProgress = 0;
    messageElement.hidden = true;
    updateBagStatus();
    playing = true;
    previousTime = performance.now();
    canvas.focus({ preventScroll: true });
}

function moveBagToPointer(event) {
    const bounds = canvas.getBoundingClientRect();
    bagX = (event.clientX - bounds.left) * (width / bounds.width);
    bagX = Math.max(48, Math.min(width - 48, bagX));
}

window.addEventListener('keydown', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (event.code === 'Space') {
        event.preventDefault();
        tossBag();
        return;
    }
    if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(key)) {
        event.preventDefault();
        heldKeys.add(key);
    }
});

window.addEventListener('keyup', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    heldKeys.delete(key);
});

window.addEventListener('blur', () => heldKeys.clear());
canvas.addEventListener('pointermove', moveBagToPointer);
canvas.addEventListener('pointerdown', moveBagToPointer);
restartButton.addEventListener('click', restartGame);
tieBagButton.addEventListener('click', tossBag);
window.addEventListener('resize', resizeCanvas);

resizeCanvas();
requestAnimationFrame(frame);