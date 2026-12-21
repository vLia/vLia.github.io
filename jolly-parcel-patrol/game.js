const canvas = document.getElementById('gameCanvas');
const context = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const missesElement = document.getElementById('misses');
const messageElement = document.getElementById('gameMessage');
const messageTitle = document.getElementById('messageTitle');
const messageText = document.getElementById('messageText');
const restartButton = document.getElementById('restartButton');

const gifts = [];
const particles = [];
const heldKeys = new Set();
const giftColors = ['#d84d43', '#e4b84f', '#4b8c68', '#6488b8', '#d98956'];
const SACK_SPEED = 520;
const REACTION_BUFFER = 1;
const SACK_MOUTH_OFFSET = 52;
let width = 0;
let height = 0;
let sackX = 0;
let score = 0;
let misses = 0;
let spawnTimer = 0;
let elapsedSeconds = 0;
let previousTime = 0;
let playing = true;
let snowflakes = [];

function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    sackX = Math.max(50, Math.min(width - 50, sackX || width / 2));
    snowflakes = Array.from({ length: Math.round(width / 12) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.7 + 0.5,
        drift: Math.random() * 8 + 4
    }));
    draw();
}

function spawnGift() {
    const size = 27 + Math.random() * 34;
    const giftWidth = size * (0.78 + Math.random() * 0.48);
    const x = Math.random() * Math.max(1, width - giftWidth) + giftWidth / 2;
    const difficulty = Math.min(elapsedSeconds / 60, 1);
    const reactionBuffer = Math.max(0.55, REACTION_BUFFER - difficulty * 0.45);
    const mouthY = height - 42 - SACK_MOUTH_OFFSET;
    const catchDistance = mouthY - 5 + size / 2;
    const timeToReach = Math.abs(x - sackX) / SACK_SPEED + reactionBuffer;
    const maxCatchableSpeed = catchDistance / timeToReach;
    const speed = 105 + Math.random() * 100 + difficulty * 110;
    gifts.push({
        x,
        y: -size,
        width: giftWidth,
        height: size,
        speed: Math.min(speed, maxCatchableSpeed),
        color: giftColors[Math.floor(Math.random() * giftColors.length)],
        phase: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 2.4
    });
}

function burstParticles(x, y) {
    const colors = ['#ffe69a', '#fff5dc', '#73d6b7', '#ef8572'];
    for (let index = 0; index < 16; index++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 45 + Math.random() * 135;
        const lifetime = 0.45 + Math.random() * 0.4;
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 35,
            life: lifetime,
            lifetime,
            size: 2 + Math.random() * 3,
            rotation: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 8,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function drawBackground(delta = 0) {
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#142f37');
    sky.addColorStop(0.72, '#31504a');
    sky.addColorStop(1, '#d8e2d2');
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    const auroraShift = Math.sin(elapsedSeconds * 0.18) * height * 0.025;
    context.save();
    context.globalCompositeOperation = 'screen';
    context.globalAlpha = 0.2;
    context.lineCap = 'round';
    context.strokeStyle = '#57d0ad';
    context.lineWidth = Math.max(15, height * 0.09);
    context.shadowColor = '#63e5bd';
    context.shadowBlur = 24;
    context.beginPath();
    context.moveTo(-width * 0.1, height * 0.2);
    context.bezierCurveTo(width * 0.2, height * 0.02, width * 0.38, height * 0.28 + auroraShift, width * 0.62, height * 0.13);
    context.bezierCurveTo(width * 0.82, height * 0.02 - auroraShift, width * 0.96, height * 0.23, width * 1.1, height * 0.1);
    context.stroke();
    context.restore();

    const moonX = width * 0.79;
    const moonY = height * 0.2;
    const moonRadius = Math.max(12, Math.min(23, height * 0.055));
    const moonGlow = context.createRadialGradient(moonX, moonY, moonRadius * 0.3, moonX, moonY, moonRadius * 3.2);
    moonGlow.addColorStop(0, 'rgba(255, 232, 171, 0.25)');
    moonGlow.addColorStop(1, 'rgba(255, 232, 171, 0)');
    context.fillStyle = moonGlow;
    context.beginPath();
    context.arc(moonX, moonY, moonRadius * 3.2, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#f5e8bd';
    context.beginPath();
    context.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = 'rgba(255, 246, 220, 0.78)';
    for (const flake of snowflakes) {
        flake.y += flake.drift * delta;
        if (flake.y > height) {
            flake.y = -2;
            flake.x = Math.random() * width;
        }
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
    }

    context.fillStyle = '#203b32';
    context.beginPath();
    context.moveTo(0, height * 0.72);
    context.lineTo(width * 0.22, height * 0.46);
    context.lineTo(width * 0.42, height * 0.72);
    context.lineTo(width * 0.67, height * 0.43);
    context.lineTo(width, height * 0.74);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.fill();

    context.fillStyle = 'rgba(231, 238, 219, 0.78)';
    context.beginPath();
    context.moveTo(0, height * 0.83);
    context.quadraticCurveTo(width * 0.24, height * 0.74, width * 0.48, height * 0.84);
    context.quadraticCurveTo(width * 0.76, height * 0.94, width, height * 0.79);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.fill();
}

function drawGift(gift) {
    context.save();
    context.translate(gift.x, gift.y);
    context.rotate(gift.phase + Math.sin(gift.phase * 0.7) * 0.08);
    context.fillStyle = 'rgba(0, 0, 0, 0.2)';
    context.fillRect(-gift.width / 2 + 3, -gift.height / 2 + 4, gift.width, gift.height);
    context.shadowColor = gift.color;
    context.shadowBlur = 13;
    context.fillStyle = gift.color;
    context.fillRect(-gift.width / 2, -gift.height / 2, gift.width, gift.height);
    context.shadowBlur = 0;
    context.strokeStyle = 'rgba(255, 245, 220, 0.45)';
    context.lineWidth = 1.5;
    context.strokeRect(-gift.width / 2 + 1, -gift.height / 2 + 1, gift.width - 2, gift.height - 2);
    context.fillStyle = '#f4d276';
    context.fillRect(-gift.width * 0.09, -gift.height / 2, gift.width * 0.18, gift.height);
    context.fillRect(-gift.width / 2, -gift.height * 0.1, gift.width, gift.height * 0.2);
    context.strokeStyle = '#f4d276';
    context.lineWidth = Math.max(2, gift.width * 0.06);
    context.beginPath();
    context.ellipse(-gift.width * 0.12, -gift.height / 2 - 2, gift.width * 0.12, gift.height * 0.09, -0.5, 0, Math.PI * 2);
    context.ellipse(gift.width * 0.12, -gift.height / 2 - 2, gift.width * 0.12, gift.height * 0.09, 0.5, 0, Math.PI * 2);
    context.stroke();
    context.restore();
}

function drawParticles() {
    for (const particle of particles) {
        context.save();
        context.globalAlpha = Math.max(0, particle.life / particle.lifetime);
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);
        context.fillStyle = particle.color;
        context.shadowColor = particle.color;
        context.shadowBlur = 8;
        context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
        context.restore();
    }
}

function drawSack() {
    const sackY = height - 42;
    const sackWidth = Math.max(76, Math.min(108, width * 0.12));
    context.save();
    context.translate(sackX, sackY);
    context.fillStyle = 'rgba(8, 22, 16, 0.25)';
    context.beginPath();
    context.ellipse(-sackWidth * 0.02, 6, sackWidth * 0.43, 6, 0, 0, Math.PI * 2);
    context.fill();

    const cloth = context.createLinearGradient(-sackWidth * 0.55, -34, sackWidth * 0.45, -2);
    cloth.addColorStop(0, '#87332f');
    cloth.addColorStop(0.46, '#ad463c');
    cloth.addColorStop(1, '#913630');
    context.fillStyle = cloth;
    context.beginPath();
    context.moveTo(-sackWidth * 0.19, -64);
    context.quadraticCurveTo(-sackWidth * 0.29, -59, -sackWidth * 0.33, -52);
    context.quadraticCurveTo(-sackWidth * 0.53, -46, -sackWidth * 0.57, -32);
    context.quadraticCurveTo(-sackWidth * 0.66, -17, -sackWidth * 0.55, -7);
    context.quadraticCurveTo(-sackWidth * 0.48, 2, -sackWidth * 0.27, 0);
    context.quadraticCurveTo(-sackWidth * 0.08, 7, sackWidth * 0.13, 1);
    context.quadraticCurveTo(sackWidth * 0.42, 5, sackWidth * 0.51, -5);
    context.quadraticCurveTo(sackWidth * 0.62, -16, sackWidth * 0.53, -28);
    context.quadraticCurveTo(sackWidth * 0.48, -43, sackWidth * 0.29, -47);
    context.quadraticCurveTo(sackWidth * 0.08, -51, sackWidth * 0.02, -57);
    context.quadraticCurveTo(-sackWidth * 0.06, -67, -sackWidth * 0.19, -64);
    context.fill();

    context.fillStyle = '#572824';
    context.beginPath();
    context.moveTo(-sackWidth * 0.35, -51);
    context.quadraticCurveTo(-sackWidth * 0.08, -60, sackWidth * 0.36, -46);
    context.quadraticCurveTo(sackWidth * 0.08, -42, -sackWidth * 0.35, -51);
    context.fill();

    context.strokeStyle = '#d1735e';
    context.lineWidth = 2.8;
    context.beginPath();
    context.moveTo(-sackWidth * 0.35, -51);
    context.quadraticCurveTo(-sackWidth * 0.08, -46, sackWidth * 0.36, -46);
    context.stroke();

    context.strokeStyle = 'rgba(66, 24, 27, 0.5)';
    context.lineWidth = 2.2;
    context.beginPath();
    context.moveTo(-sackWidth * 0.34, -48);
    context.quadraticCurveTo(-sackWidth * 0.5, -29, -sackWidth * 0.37, -11);
    context.moveTo(-sackWidth * 0.11, -47);
    context.quadraticCurveTo(-sackWidth * 0.25, -27, -sackWidth * 0.1, -5);
    context.moveTo(sackWidth * 0.2, -45);
    context.quadraticCurveTo(sackWidth * 0.4, -27, sackWidth * 0.31, -9);
    context.stroke();

    context.strokeStyle = 'rgba(235, 144, 105, 0.48)';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-sackWidth * 0.45, -24);
    context.quadraticCurveTo(-sackWidth * 0.18, -19, sackWidth * 0.08, -25);
    context.quadraticCurveTo(sackWidth * 0.29, -29, sackWidth * 0.46, -21);
    context.stroke();

    context.strokeStyle = '#d7b969';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-sackWidth * 0.36, -51);
    context.quadraticCurveTo(-sackWidth * 0.43, -47, -sackWidth * 0.33, -43);
    context.stroke();
    context.restore();
    return { x: sackX, y: sackY - 26, width: sackWidth * 0.83 };
}

function draw(delta = 0) {
    if (!width || !height) return;
    drawBackground(delta);
    for (const gift of gifts) drawGift(gift);
    drawSack();
    drawParticles();
}

function update(delta) {
    elapsedSeconds += delta;
    for (let index = particles.length - 1; index >= 0; index--) {
        const particle = particles[index];
        particle.life -= delta;
        if (particle.life <= 0) {
            particles.splice(index, 1);
            continue;
        }
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vy += 190 * delta;
        particle.rotation += particle.spin * delta;
    }

    if (heldKeys.has('ArrowLeft') || heldKeys.has('a')) sackX -= SACK_SPEED * delta;
    if (heldKeys.has('ArrowRight') || heldKeys.has('d')) sackX += SACK_SPEED * delta;
    sackX = Math.max(48, Math.min(width - 48, sackX));

    const spawnEvery = Math.max(0.34, 0.9 - score * 0.008);
    if (gifts.length === 0) {
        spawnTimer += delta;
        if (spawnTimer >= spawnEvery) {
            spawnTimer = 0;
            spawnGift();
        }
    }

    const sackY = height - 42 - SACK_MOUTH_OFFSET;
    const sackWidth = Math.max(52, Math.min(76, width * 0.078));
    for (let index = gifts.length - 1; index >= 0; index--) {
        const gift = gifts[index];
        gift.y += gift.speed * delta;
        gift.phase += gift.spin * delta;
        const overlapsSack = gift.y + gift.height / 2 >= sackY - 5
            && gift.y - gift.height / 2 <= sackY + 8
            && Math.abs(gift.x - sackX) < (sackWidth + gift.width) / 2;

        if (overlapsSack) {
            gifts.splice(index, 1);
            burstParticles(gift.x, sackY);
            score += 1;
            scoreElement.textContent = score;
        } else if (gift.y - gift.height / 2 > height) {
            gifts.splice(index, 1);
            misses += 1;
            missesElement.textContent = misses;
            if (misses >= 5) {
                endGame();
                break;
            }
        }
    }
}

function frame(time) {
    const delta = Math.min((time - previousTime) / 1000 || 0, 0.04);
    previousTime = time;
    if (playing) update(delta);
    draw(delta);
    requestAnimationFrame(frame);
}

function endGame() {
    playing = false;
    messageTitle.textContent = score > 0 ? 'Nice catching!' : 'The sleigh needs you!';
    messageText.textContent = `You saved ${score} ${score === 1 ? 'gift' : 'gifts'}.`;
    messageElement.hidden = false;
    restartButton.focus();
}

function restartGame() {
    gifts.length = 0;
    particles.length = 0;
    score = 0;
    misses = 0;
    spawnTimer = 0;
    elapsedSeconds = 0;
    scoreElement.textContent = '0';
    missesElement.textContent = '0';
    messageElement.hidden = true;
    playing = true;
    previousTime = performance.now();
    canvas.focus({ preventScroll: true });
}

function moveSackToPointer(event) {
    const bounds = canvas.getBoundingClientRect();
    sackX = (event.clientX - bounds.left) * (width / bounds.width);
    sackX = Math.max(48, Math.min(width - 48, sackX));
}

window.addEventListener('keydown', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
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
canvas.addEventListener('pointermove', moveSackToPointer);
canvas.addEventListener('pointerdown', moveSackToPointer);
restartButton.addEventListener('click', restartGame);
window.addEventListener('resize', resizeCanvas);

resizeCanvas();
requestAnimationFrame(frame);