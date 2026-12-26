const itemCatalog = [
    { id: 'ruby-potion', name: 'Ruby potion', category: 'Potions', image: 'vampire_items/ruby-potion.svg' },
    { id: 'moon-potion', name: 'Moon potion', category: 'Potions', image: 'vampire_items/moon-potion.svg' },
    { id: 'emerald-phial', name: 'Emerald phial', category: 'Potions', image: 'vampire_items/emerald-phial.svg' },
    { id: 'batwing-tonic', name: 'Batwing tonic', category: 'Potions', image: 'vampire_items/batwing-tonic.svg' },
    { id: 'violet-elixir', name: 'Violet elixir', category: 'Potions', image: 'vampire_items/violet-elixir.svg' },
    { id: 'blood-orange-cordial', name: 'Blood-orange cordial', category: 'Potions', image: 'vampire_items/blood-orange-cordial.svg' },
    { id: 'bat-blood-drop', name: 'Bat blood drop', category: 'Potions', image: 'vampire_items/bat-blood-drop.svg' },
    { id: 'crystal-ampoule', name: 'Crystal ampoule', category: 'Potions', image: 'vampire_items/crystal-ampoule.svg' },
    { id: 'widows-brew', name: "Widow's brew", category: 'Potions', image: 'vampire_items/widows-brew.svg' },
    { id: 'silver-mirror', name: 'Silver mirror', category: 'Relics', image: 'vampire_items/silver-mirror.svg' },
    { id: 'moon-key', name: 'Moon key', category: 'Relics', image: 'vampire_items/moon-key.svg' },
    { id: 'garnet-ring', name: 'Garnet ring', category: 'Relics', image: 'vampire_items/garnet-ring.svg' },
    { id: 'obsidian-orb', name: 'Obsidian orb', category: 'Relics', image: 'vampire_items/obsidian-orb.svg' },
    { id: 'silver-bell', name: 'Silver bell', category: 'Relics', image: 'vampire_items/silver-bell.svg' },
    { id: 'haunted-pocket-watch', name: 'Haunted pocket watch', category: 'Relics', image: 'vampire_items/haunted-pocket-watch.svg' },
    { id: 'onyx-signet', name: 'Onyx signet', category: 'Relics', image: 'vampire_items/onyx-signet.svg' },
    { id: 'thorned-chalice', name: 'Thorned chalice', category: 'Relics', image: 'vampire_items/thorned-chalice.svg' },
    { id: 'ravens-feather', name: "Raven's feather", category: 'Relics', image: 'vampire_items/ravens-feather.svg' },
    { id: 'spellbook', name: 'Spellbook', category: 'Books', image: 'vampire_items/spellbook.svg' },
    { id: 'scroll', name: 'Scroll', category: 'Books', image: 'vampire_items/scroll.svg' },
    { id: 'little-grimoire', name: 'Little grimoire', category: 'Books', image: 'vampire_items/little-grimoire.svg' },
    { id: 'beast-bestiary', name: 'Beast bestiary', category: 'Books', image: 'vampire_items/beast-bestiary.svg' },
    { id: 'cursed-journal', name: 'Cursed journal', category: 'Books', image: 'vampire_items/cursed-journal.svg' },
    { id: 'midnight-atlas', name: 'Midnight atlas', category: 'Books', image: 'vampire_items/midnight-atlas.svg' },
    { id: 'bone-script', name: 'Bone script', category: 'Books', image: 'vampire_items/bone-script.svg' },
    { id: 'red-rose', name: 'Red rose', category: 'Botanicals', image: 'vampire_items/red-rose.svg' },
    { id: 'moon-mushroom', name: 'Moon mushroom', category: 'Botanicals', image: 'vampire_items/moon-mushroom.svg' },
    { id: 'mandrake', name: 'Mandrake root', category: 'Botanicals', image: 'vampire_items/mandrake.svg' },
    { id: 'wolfsbane', name: 'Wolfsbane', category: 'Botanicals', image: 'vampire_items/wolfsbane.svg' },
    { id: 'nightshade', name: 'Nightshade', category: 'Botanicals', image: 'vampire_items/nightshade.svg' },
    { id: 'ghost-orchid', name: 'Ghost orchid', category: 'Botanicals', image: 'vampire_items/ghost-orchid.svg' },
    { id: 'black-thorn', name: 'Black thorn', category: 'Botanicals', image: 'vampire_items/black-thorn.svg' },
    { id: 'bloodstone-brooch', name: 'Bloodstone brooch', category: 'Jewelry', image: 'vampire_items/bloodstone-brooch.svg' },
    { id: 'mourning-locket', name: 'Mourning locket', category: 'Jewelry', image: 'vampire_items/mourning-locket.svg' },
    { id: 'black-pearl', name: 'Black pearl', category: 'Jewelry', image: 'vampire_items/black-pearl.svg' },
    { id: 'batwing-cameo', name: 'Batwing cameo', category: 'Jewelry', image: 'vampire_items/batwing-cameo.svg' },
    { id: 'crimson-tiara', name: 'Crimson tiara', category: 'Jewelry', image: 'vampire_items/crimson-tiara.svg' },
    { id: 'ghost-cat', name: 'Ghost cat', category: 'Familiars', image: 'vampire_items/ghost-cat.svg' },
    { id: 'moon-bat', name: 'Moon bat', category: 'Familiars', image: 'vampire_items/moon-bat.svg' },
    { id: 'raven-familiar', name: 'Raven familiar', category: 'Familiars', image: 'vampire_items/raven-familiar.svg' },
    { id: 'bone-spider', name: 'Bone spider', category: 'Familiars', image: 'vampire_items/bone-spider.svg' },
    { id: 'phantom-moth', name: 'Phantom moth', category: 'Familiars', image: 'vampire_items/phantom-moth.svg' },
    { id: 'haunted-doll', name: 'Haunted doll', category: 'Curiosities', image: 'vampire_items/haunted-doll.svg' },
    { id: 'spirit-hourglass', name: 'Spirit hourglass', category: 'Curiosities', image: 'vampire_items/spirit-hourglass.svg' },
    { id: 'crystal-skull', name: 'Crystal skull', category: 'Curiosities', image: 'vampire_items/crystal-skull.svg' },
    { id: 'silver-mask', name: 'Silver mask', category: 'Curiosities', image: 'vampire_items/silver-mask.svg' },
    { id: 'music-box', name: 'Music box', category: 'Curiosities', image: 'vampire_items/music-box.svg' }
];

const categories = ['Potions', 'Relics', 'Books', 'Botanicals', 'Jewelry', 'Familiars', 'Curiosities'];
const BOX_CAPACITY = 3;
const categoryBoxQueue = [];
const categoryBoxCounts = categories.map((category) => ({
    category,
    count: Math.ceil(itemCatalog.filter((item) => item.category === category).length / BOX_CAPACITY)
}));
for (let index = categoryBoxCounts.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [categoryBoxCounts[index], categoryBoxCounts[randomIndex]] = [categoryBoxCounts[randomIndex], categoryBoxCounts[index]];
}
const boxRounds = Math.max(...categoryBoxCounts.map((entry) => entry.count));
for (let round = 0; round < boxRounds; round += 1) {
    categoryBoxCounts.forEach((entry) => {
        if (entry.count > round) categoryBoxQueue.push(entry.category);
    });
}
const roomElement = document.querySelector('.room');
const categoryBoxesElement = document.getElementById('categoryBoxes');
const findingsElement = document.getElementById('findings');
const bufferElement = document.getElementById('buffer');
const bufferPopup = document.getElementById('bufferPopup');
const statusElement = document.getElementById('gameStatus');
const scoreElement = document.getElementById('score');
const totalItemsElement = document.getElementById('totalItems');
const winMessage = document.getElementById('winMessage');
const resultEyebrowElement = document.getElementById('resultEyebrow');
const resultTitleElement = document.getElementById('resultTitle');
const resultTextElement = document.getElementById('resultText');
const restartButton = document.getElementById('restartButton');
const buffer = Array(5).fill(null);
const boxes = Array.from({ length: 3 }, () => ({ category: categoryBoxQueue.shift(), filled: 0 }));
let score = 0;
let gameEnded = false;
let isResolvingBox = false;
let stageItems = [...itemCatalog].sort(() => Math.random() - 0.5);
let scatteredPositions = [];
let previousRoomWidth = 0;
let previousRoomHeight = 0;
let bufferPopupTimer;

function getItem(itemId) {
    return itemCatalog.find((item) => item.id === itemId);
}

function getRemainingItemCount(category) {
    const onBoard = stageItems.filter((item) => item?.category === category).length;
    const buffered = buffer.filter((itemId) => itemId && getItem(itemId).category === category).length;
    return onBoard + buffered;
}

function getBoxCapacity(box) {
    return Math.min(BOX_CAPACITY, box.filled + getRemainingItemCount(box.category));
}

function nextAvailableCategory(previousCategory) {
    const activeCategories = new Set(boxes.map((box) => box.category));
    const nextIndex = categoryBoxQueue.findIndex((category) => category !== previousCategory && !activeCategories.has(category));
    if (nextIndex === -1) return null;
    return categoryBoxQueue.splice(nextIndex, 1)[0];
}

totalItemsElement.textContent = String(itemCatalog.length);

function showBufferPopup(itemName, category) {
    clearTimeout(bufferPopupTimer);
    bufferPopup.textContent = `Stored in buffer: ${itemName} (${category})`;
    bufferPopup.hidden = false;
    bufferPopup.classList.remove('is-visible');
    void bufferPopup.offsetWidth;
    bufferPopup.classList.add('is-visible');
    bufferPopupTimer = setTimeout(() => {
        bufferPopup.classList.remove('is-visible');
        bufferPopup.hidden = true;
    }, 1700);
}

function createScatteredPositions(width, height) {
    const baseSize = Math.max(36, Math.min(58, width * 0.05));
    const minLeft = 4;
    const minTop = 4;
    const placed = [];

    stageItems.forEach((item) => {
        if (!item) {
            placed.push(null);
            return;
        }

        let size = baseSize * (0.75 + Math.random() * 0.3);
        const artScale = 0.55 + Math.random() * 0.25;
        let position;
        while (!position) {
            const maxLeft = width - size - 4;
            const maxTop = Math.max(minTop, height * 0.848 - size - 6);
            for (const gap of [4, 1, 0]) {
                for (let attempt = 0; attempt < 1200; attempt += 1) {
                    const candidate = {
                        left: minLeft + Math.random() * (maxLeft - minLeft),
                        top: minTop + Math.random() * (maxTop - minTop),
                        size,
                        artSize: size * artScale
                    };
                    const overlaps = placed.some((other) => other &&
                        candidate.left < other.left + other.size + gap &&
                        candidate.left + candidate.size + gap > other.left &&
                        candidate.top < other.top + other.size + gap &&
                        candidate.top + candidate.size + gap > other.top);
                    if (!overlaps) {
                        position = candidate;
                        break;
                    }
                }
                if (position) break;
            }
            if (!position) size = Math.max(20, size - 2);
        }
        placed.push(position);
    });

    return placed.map((position) => position && ({
        left: `${position.left / width * 100}%`,
        top: `${position.top / height * 100}%`,
        size: `${position.size}px`,
        artSize: `${position.artSize}px`
    }));
}

function renderCategories() {
    categoryBoxesElement.replaceChildren();

    boxes.forEach((box, index) => {
        const capacity = getBoxCapacity(box);
        const boxElement = document.createElement('div');
        boxElement.className = 'category-box';
        boxElement.setAttribute('role', 'group');
        boxElement.setAttribute('aria-label', `${box.category} box, ${box.filled} of ${capacity} items sorted`);
        boxElement.innerHTML = `<span class="category-name">${box.category}</span><span class="category-progress"><span class="progress-dots" aria-hidden="true">${Array.from({ length: capacity }, (_, dot) => `<i class="${dot < box.filled ? 'filled' : ''}"></i>`).join('')}</span>${box.filled}/${capacity}</span>`;
        categoryBoxesElement.append(boxElement);
    });
}

function renderBuffer() {
    bufferElement.replaceChildren();

    buffer.forEach((itemId, index) => {
        const slot = document.createElement('div');
        slot.className = 'buffer-slot';
        slot.setAttribute('role', 'img');
        slot.setAttribute('aria-label', itemId ? `Buffer slot ${index + 1}: ${getItem(itemId).name}, waiting for a matching box` : `Buffer slot ${index + 1}: empty`);
        if (itemId) {
            const image = document.createElement('img');
            image.src = getItem(itemId).image;
            image.alt = '';
            slot.append(image);
        }
        bufferElement.append(slot);
    });
}

function removeFromBuffer(index) {
    buffer.splice(index, 1);
    buffer.push(null);
    renderBuffer();
}

function placeFindings() {
    const roomBounds = roomElement.getBoundingClientRect();
    if (roomBounds.width !== previousRoomWidth || roomBounds.height !== previousRoomHeight) {
        scatteredPositions = createScatteredPositions(roomBounds.width, roomBounds.height);
        previousRoomWidth = roomBounds.width;
        previousRoomHeight = roomBounds.height;
    }

    stageItems.forEach((item, index) => {
        const position = scatteredPositions[index];
        let button = findingsElement.children[index];
        if (!button) {
            button = document.createElement('button');
            button.className = 'item';
            button.type = 'button';
            const image = document.createElement('img');
            image.alt = '';
            button.append(image);
            button.addEventListener('click', () => findItem(stageItems[index].id, index));
            findingsElement.append(button);
        }

        button.hidden = !item || !position;
        button.disabled = gameEnded || isResolvingBox || !item || (buffer.every(Boolean) && !boxes.some((box) => box.category === item.category));
        if (!item || !position) return;

        button.style.left = position.left;
        button.style.top = position.top;
        button.style.width = position.size;
        button.style.setProperty('--art-size', position.artSize);
        button.setAttribute('aria-label', `Find ${item.name}`);
        button.title = `Find ${item.name}`;
        const image = button.querySelector('img');
        if (image.dataset.itemId !== item.id) {
            image.src = item.image;
            image.dataset.itemId = item.id;
        }
    });
}

function waitForBoxAnimation(element) {
    return new Promise((resolve) => {
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            clearTimeout(fallback);
            resolve();
        };
        element.addEventListener('animationend', finish, { once: true });
        const fallback = setTimeout(finish, 700);
    });
}

async function completeBox(boxIndex, category) {
    renderCategories();
    const boxElement = categoryBoxesElement.children[boxIndex];
    if (boxElement) {
        boxElement.classList.add('is-completing');
        await waitForBoxAnimation(boxElement);
    }

    boxes.splice(boxIndex, 1);
    const nextCategory = nextAvailableCategory(category);
    if (nextCategory) boxes.push({ category: nextCategory, filled: 0 });
    renderCategories();
}

async function findItem(itemId, stageIndex) {
    if (gameEnded || isResolvingBox) return;

    const item = getItem(itemId);
    const boxIndex = boxes.findIndex((box) => box.category === item.category);
    const emptySlot = buffer.indexOf(null);
    if (boxIndex === -1 && emptySlot === -1) {
        statusElement.textContent = 'The buffer is full. Wait for a matching box to open.';
        return;
    }

    stageItems[stageIndex] = null;

    if (boxIndex === -1) {
        buffer[emptySlot] = itemId;
        showBufferPopup(item.name, item.category);
        statusElement.textContent = buffer.every(Boolean)
            ? `${item.name} saved. The buffer is full. You lose!`
            : `${item.name} has no open box yet, so it is waiting in the buffer.`;
        if (buffer.every(Boolean)) {
            gameEnded = true;
            winMessage.classList.add('loss');
            resultEyebrowElement.hidden = true;
            resultTitleElement.textContent = 'Buffer full!';
            resultTextElement.textContent = 'There is no room for another find. Start over and try a new sorting plan.';
        }
    } else {
        const completedBox = sortIntoBox(itemId, boxIndex);
        let bufferedCount = 0;
        let boxReappeared = false;
        if (completedBox) {
            isResolvingBox = true;
            placeFindings();
            await completeBox(boxIndex, completedBox);
            bufferedCount = await sortBufferedMatches();
            boxReappeared = boxes.some((box) => box.category === completedBox);
            isResolvingBox = false;
        }
        statusElement.textContent = completedBox
            ? `${item.name} sorted. ${completedBox} box full.${boxReappeared ? ` Another ${completedBox} box appears.` : ''}${bufferedCount ? ` ${bufferedCount} buffered find${bufferedCount === 1 ? '' : 's'} sorted automatically.` : ''}`
            : `${item.name} sorted automatically into ${item.category} (${boxes[boxIndex].filled}/${getBoxCapacity(boxes[boxIndex])}).`;
    }

    renderBuffer();
    renderCategories();
    placeFindings();

    if (score === itemCatalog.length) {
        gameEnded = true;
        winMessage.classList.remove('loss');
        resultEyebrowElement.hidden = false;
        resultEyebrowElement.textContent = 'A job well done';
        resultTitleElement.textContent = 'Study sorted!';
        resultTextElement.textContent = 'Every last curiosity is back in its place.';
        statusElement.textContent = 'Every item is sorted. You win!';
    }

    if (gameEnded) {
        placeFindings();
        winMessage.hidden = false;
        restartButton.focus();
    }
}

function sortIntoBox(itemId, boxIndex) {
    const box = boxes[boxIndex];
    box.filled += 1;
    score += 1;
    scoreElement.textContent = String(score);

    if (box.filled >= getBoxCapacity(box)) {
        return box.category;
    }

    return null;
}

async function sortBufferedMatches() {
    let sortedCount = 0;
    let advancedBox;

    do {
        advancedBox = false;
        for (let index = 0; index < buffer.length; index += 1) {
            if (!buffer[index]) continue;

            const item = getItem(buffer[index]);
            const boxIndex = boxes.findIndex((box) => box.category === item.category);
            if (boxIndex === -1) continue;

            const itemId = buffer[index];
            removeFromBuffer(index);
            sortedCount += 1;
            const completedCategory = sortIntoBox(itemId, boxIndex);
            if (completedCategory) {
                await completeBox(boxIndex, completedCategory);
                advancedBox = true;
                break;
            }
        }
    } while (advancedBox);

    return sortedCount;
}

renderCategories();
renderBuffer();
placeFindings();
window.addEventListener('resize', placeFindings);
restartButton.addEventListener('click', () => window.location.reload());