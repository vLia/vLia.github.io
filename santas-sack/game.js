const canvas = document.getElementById('gameCanvas');
const context = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const missesElement = document.getElementById('misses');
const messageElement = document.getElementById('gameMessage');
const messageTitle = document.getElementById('messageTitle');
const messageText = document.getElementById('messageText');
const restartButton = document.getElementById('restartButton');

const gifts = [];
const heldKeys = new Set();
const giftColors = ['#d84d43', '#e4b84f', '#4b8c68', '#6488b8', '#d98956'];
let width = 0;
let height = 0;
let sackX = 0;
let score = 0;
let misses = 0;
let spawnTimer = 0;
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
    gifts.push({
        x: Math.random() * Math.max(1, width - giftWidth) + giftWidth / 2,
        y: -size,
        width: giftWidth,
        height: size,
        speed: 115 + Math.random() * 150 + Math.min(score * 2, 100),
        color: giftColors[Math.floor(Math.random() * giftColors.length)],
        phase: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.2
    });
}

function drawBackground(delta = 0) {
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#142f37');
    sky.addColorStop(0.72, '#31504a');
    sky.addColorStop(1, '#d8e2d2');
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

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
    context.rotate(Math.sin(gift.phase) * 0.12);
    context.fillStyle = 'rgba(0, 0, 0, 0.2)';
    context.fillRect(-gift.width / 2 + 3, -gift.height / 2 + 4, gift.width, gift.height);
    context.fillStyle = gift.color;
    context.fillRect(-gift.width / 2, -gift.height / 2, gift.width, gift.height);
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

function drawSack() {
    const sackY = height - 42;
    const sackWidth = Math.max(80, Math.min(118, width * 0.14));
    context.save();
    context.translate(sackX, sackY);
    context.fillStyle = 'rgba(8, 22, 16, 0.25)';
    context.beginPath();
    context.ellipse(0, 7, sackWidth * 0.58, 12, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#b83f39';
    context.beginPath();
    context.moveTo(-sackWidth * 0.42, -31);
    context.quadraticCurveTo(-sackWidth * 0.62, -6, -sackWidth * 0.33, 0);
    context.quadraticCurveTo(0, 13, sackWidth * 0.33, 0);
    context.quadraticCurveTo(sackWidth * 0.62, -6, sackWidth * 0.42, -31);
    context.quadraticCurveTo(0, -21, -sackWidth * 0.42, -31);
    context.fill();
    context.fillStyle = '#e6bc61';
    context.beginPath();
    context.ellipse(0, -31, sackWidth * 0.43, 9, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#8b342e';
    context.beginPath();
    context.ellipse(0, -31, sackWidth * 0.29, 5, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#f1d27a';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-sackWidth * 0.16, -12);
    context.quadraticCurveTo(0, -19, sackWidth * 0.16, -12);
    context.stroke();
    context.restore();
    return { x: sackX, y: sackY - 26, width: sackWidth * 0.83 };
}

function draw(delta = 0) {
    if (!width || !height) return;
    drawBackground(delta);
    for (const gift of gifts) drawGift(gift);
    drawSack();
}

function update(delta) {
    const sackSpeed = 520;
    if (heldKeys.has('ArrowLeft') || heldKeys.has('a')) sackX -= sackSpeed * delta;
    if (heldKeys.has('ArrowRight') || heldKeys.has('d')) sackX += sackSpeed * delta;
    sackX = Math.max(48, Math.min(width - 48, sackX));

    spawnTimer += delta;
    const spawnEvery = Math.max(0.34, 0.9 - score * 0.008);
    if (spawnTimer >= spawnEvery) {
        spawnTimer = 0;
        spawnGift();
    }

    const sackY = height - 68;
    const sackWidth = Math.max(66, Math.min(98, width * 0.115));
    for (let index = gifts.length - 1; index >= 0; index--) {
        const gift = gifts[index];
        gift.y += gift.speed * delta;
        gift.phase += gift.spin * delta;
        const overlapsSack = gift.y + gift.height / 2 >= sackY - 6
            && gift.y - gift.height / 2 <= sackY + 10
            && Math.abs(gift.x - sackX) < (sackWidth + gift.width) / 2;

        if (overlapsSack) {
            gifts.splice(index, 1);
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
    score = 0;
    misses = 0;
    spawnTimer = 0;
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