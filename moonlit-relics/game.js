const itemCatalog = [
    { id: 'silver-mirror', name: 'Silver mirror', category: 'Relics', image: 'vampire-items/relics/silver-mirror.png' },
    { id: 'moon-key', name: 'Moon key', category: 'Relics', image: 'vampire-items/relics/moon-key.png' },
    { id: 'obsidian-orb', name: 'Obsidian orb', category: 'Relics', image: 'vampire-items/relics/obsidian-orb.png' },
    { id: 'silver-bell', name: 'Silver bell', category: 'Relics', image: 'vampire-items/relics/silver-bell.png' },
    { id: 'thorned-chalice', name: 'Thorned chalice', category: 'Relics', image: 'vampire-items/relics/thorned-chalice.png' },
    { id: 'haunted-pocket-watch', name: 'Haunted pocket watch', category: 'Relics', image: 'vampire-items/relics/pocket-watch.png' },
    { id: 'bloodstone-brooch', name: 'Bloodstone brooch', category: 'Jewelry', image: 'vampire-items/jewelry/bloodstone-brooch.png' },
    { id: 'mourning-locket', name: 'Mourning locket', category: 'Jewelry', image: 'vampire-items/jewelry/mourning-locket.png' },
    { id: 'black-pearl', name: 'Black pearl', category: 'Jewelry', image: 'vampire-items/jewelry/black-pearl.png' },
    { id: 'batwing-cameo', name: 'Batwing cameo', category: 'Jewelry', image: 'vampire-items/jewelry/batwing-cameo.png' },
    { id: 'crimson-tiara', name: 'Crimson tiara', category: 'Jewelry', image: 'vampire-items/jewelry/crimson-tiara.png' },
    { id: 'garnet-ring', name: 'Garnet ring', category: 'Jewelry', image: 'vampire-items/jewelry/garnet-ring.png' },
    { id: 'spellbook', name: 'Spellbook', category: 'Tomes & Curios', image: 'vampire-items/tomes-and-curios/spellbook.png' },
    { id: 'scroll', name: 'Scroll', category: 'Tomes & Curios', image: 'vampire-items/tomes-and-curios/scroll.png' },
    { id: 'midnight-atlas', name: 'Midnight atlas', category: 'Tomes & Curios', image: 'vampire-items/tomes-and-curios/midnight-atlas.png' },
    { id: 'spirit-hourglass', name: 'Spirit hourglass', category: 'Tomes & Curios', image: 'vampire-items/tomes-and-curios/spirit-hourglass.png' },
    { id: 'crystal-skull', name: 'Crystal skull', category: 'Tomes & Curios', image: 'vampire-items/tomes-and-curios/crystal-skull.png' },
    { id: 'silver-mask', name: 'Silver mask', category: 'Tomes & Curios', image: 'vampire-items/tomes-and-curios/silver-mask.png' },
    { id: 'red-rose', name: 'Red rose', category: 'Botanicals', image: 'vampire-items/botanicals/red-rose.png' },
    { id: 'moon-mushroom', name: 'Moon mushroom', category: 'Botanicals', image: 'vampire-items/botanicals/moon-mushroom.png' },
    { id: 'mandrake-root', name: 'Mandrake root', category: 'Botanicals', image: 'vampire-items/botanicals/mandrake-root.png' },
    { id: 'wolfsbane', name: 'Wolfsbane', category: 'Botanicals', image: 'vampire-items/botanicals/wolfsbane.png' },
    { id: 'ghost-orchid', name: 'Ghost orchid', category: 'Botanicals', image: 'vampire-items/botanicals/ghost-orchid.png' },
    { id: 'black-thorn', name: 'Black thorn', category: 'Botanicals', image: 'vampire-items/botanicals/black-thorn.png' },
    { id: 'ghost-cat', name: 'Ghost cat', category: 'Familiars', image: 'vampire-items/familiars/ghost-cat.png' },
    { id: 'moon-bat', name: 'Moon bat', category: 'Familiars', image: 'vampire-items/familiars/moon-bat.png' },
    { id: 'raven-familiar', name: 'Raven familiar', category: 'Familiars', image: 'vampire-items/familiars/raven.png' },
    { id: 'bone-spider', name: 'Bone spider', category: 'Familiars', image: 'vampire-items/familiars/bone-spider.png' },
    { id: 'phantom-moth', name: 'Phantom moth', category: 'Familiars', image: 'vampire-items/familiars/phantom-moth.png' },
    { id: 'ravens-feather', name: "Raven's feather", category: 'Familiars', image: 'vampire-items/familiars/ravens-feather.png' }
];

const itemStories = {
    'silver-mirror': 'It reflects every face in the room except its owner. At midnight, a second reflection appears and points toward a forgotten doorway.',
    'moon-key': 'The key turns only beneath moonlight, opening a door absent by day. No one remembers what lies beyond, though fresh footprints lead back each morning.',
    'obsidian-orb': 'A stormy eye drifts beneath its polished black glass. It shows the manor as it looked a hundred years ago, with one extra window burning red.',
    'silver-bell': 'Its silent ring wakes one spirit each midnight. The spirit stays only long enough to whisper the name of someone who has not arrived yet.',
    'thorned-chalice': 'A rose thorn winds around a cup that never empties. The dark wine inside tastes different to every guest, and remembers each one afterward.',
    'haunted-pocket-watch': 'Its hands count backward whenever someone speaks the Count\'s name. When they reach twelve, the watch ticks once from inside its closed case.',
    'bloodstone-brooch': 'The red stone warms whenever a storm gathers over the manor. Its first owner wore it through a night of thunder and never cast a shadow again.',
    'mourning-locket': 'Inside is a portrait that changes whenever the moon is full. The painted figure grows older each month, though the locket itself is centuries old.',
    'black-pearl': 'It was found in a coffin sealed beneath the shore. When held to the ear, the pearl carries the hush of waves from a shore no map records.',
    'batwing-cameo': 'The tiny carved bat faces east just before sunrise. Its silver edge bears a message so small it can only be read by someone wearing mourning gloves.',
    'crimson-tiara': 'Its dark jewels once crowned the queen of a vanished court. The jewels still glitter whenever someone nearby makes a promise they cannot keep.',
    'garnet-ring': 'A faint heartbeat can be heard inside the garnet. It grows louder near the portrait gallery, then falls quiet when the Count enters.',
    spellbook: 'Its newest chapter writes itself whenever the house falls silent. The final page is always blank until someone asks the book a question aloud.',
    scroll: 'The ink reveals a different passage by candlelight. Each version describes a visitor arriving at the manor, though none remembers the journey.',
    'midnight-atlas': 'Every map leads to the manor, no matter where it begins. A tiny silver mark moves across its pages whenever someone gets lost nearby.',
    'spirit-hourglass': 'The pale sand rises whenever a ghost enters the room. Turn it over, and a quiet voice counts down from a number nobody can hear clearly.',
    'crystal-skull': 'Moonlight passing through it casts the shadow of a living face. The shadow smiles a moment before its owner does.',
    'silver-mask': 'It remembers every masquerade and every secret whispered there. Its lining is stitched with invitations addressed to people not yet born.',
    'red-rose': 'This rose blooms only in rooms where someone is dreaming. Its velvet petals fold shut whenever the dreamer begins to wake.',
    'moon-mushroom': 'Its silver cap glows brightest when a secret is nearby. Leave it beside a locked diary, and faint blue spores trace the hidden keyhole.',
    'mandrake-root': 'It hums a lullaby that no sleeping person can hear. The tune is said to guide lost guests safely through the manor\'s moving corridors.',
    wolfsbane: 'Its purple petals turn toward the sound of distant howling. The gardener planted it to keep something out, but never wrote down what.',
    'ghost-orchid': 'The pale flower appears only in the corner of a mirror. Look directly at it and it vanishes, leaving the scent of rain on stone.',
    'black-thorn': 'A single thorn points toward the nearest hidden passage. Its stem grew through the wall of a room that has been locked for generations.',
    'ghost-cat': 'It leaves warm pawprints but never disturbs the dust. At night it curls beside an empty chair, purring at someone nobody else can see.',
    'moon-bat': 'It sleeps by day and follows the moon through locked windows. Its tiny wings carry scraps of silver thread from a curtain no one owns.',
    'raven-familiar': 'It knows the way home from places that do not exist. The raven returns with a new black feather whenever the manor changes its halls.',
    'bone-spider': 'It spins a silver web wherever a lost memory was buried. In the morning, the web holds a tiny scene from someone\'s forgotten past.',
    'phantom-moth': 'Its wings carry the scent of candles long since extinguished. It circles only portraits whose painted eyes have begun to move.',
    'ravens-feather': 'It writes one word in the air before vanishing at dawn. The word is always the name of a room that has not been built yet.'
};

const ITEMS_PER_GAME = 5;

function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled;
}

const sessionItems = shuffle(itemCatalog).slice(0, ITEMS_PER_GAME);
const roomElement = document.querySelector('.room');
const findingsElement = document.getElementById('findings');
const bufferElement = document.getElementById('buffer');
const bufferPopup = document.getElementById('bufferPopup');
const statusElement = document.getElementById('gameStatus');
const totalItemsElement = document.getElementById('totalItems');
const startScreen = document.getElementById('startScreen');
const startButton = document.getElementById('startButton');
const collectionList = document.getElementById('collectionList');
const collectionCount = document.getElementById('collectionCount');
const collectionEmpty = document.getElementById('collectionEmpty');
const winMessage = document.getElementById('winMessage');
const resultTitleElement = document.getElementById('resultTitle');
const resultTextElement = document.getElementById('resultText');
const restartButton = document.getElementById('restartButton');
const buffer = Array(ITEMS_PER_GAME).fill(null);
const collectedItems = [];
let score = 0;
let gameStarted = false;
let gameEnded = false;
let stageItems = shuffle(sessionItems);
let scatteredPositions = [];
let previousRoomWidth = 0;
let previousRoomHeight = 0;
let bufferPopupTimer;

function getItem(itemId) {
    return itemCatalog.find((item) => item.id === itemId);
}

totalItemsElement.textContent = String(sessionItems.length);

function showBufferPopup(itemName, category) {
    clearTimeout(bufferPopupTimer);
    bufferPopup.textContent = `Collected: ${itemName} (${category})`;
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

function renderBuffer() {
    bufferElement.replaceChildren();

    buffer.forEach((itemId, index) => {
        const slot = document.createElement('div');
        slot.className = 'buffer-slot';
        slot.setAttribute('role', 'img');
        slot.setAttribute('aria-label', itemId ? `Collection slot ${index + 1}: ${getItem(itemId).name}` : `Collection slot ${index + 1}: empty`);
        if (itemId) {
            const image = document.createElement('img');
            image.src = getItem(itemId).image;
            image.alt = '';
            slot.append(image);
        }
        bufferElement.append(slot);
    });
}

function renderCollection() {
    collectionList.replaceChildren();
    collectedItems.forEach((item) => {
        const entry = document.createElement('li');
        entry.className = 'collection-entry';

        const image = document.createElement('img');
        image.src = item.image;
        image.alt = item.name;

        const story = document.createElement('div');
        story.className = 'collection-story';
        story.innerHTML = `<span class="collection-category">${item.category}</span><h3>${item.name}</h3><p>${itemStories[item.id]}</p>`;

        entry.append(image, story);
        collectionList.append(entry);
    });
    collectionCount.textContent = `${collectedItems.length}/${sessionItems.length}`;
    collectionEmpty.hidden = collectedItems.length > 0;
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
        button.disabled = !gameStarted || gameEnded || !item;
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

function findItem(itemId, stageIndex) {
    if (!gameStarted || gameEnded) return;

    const item = getItem(itemId);
    const emptySlot = buffer.indexOf(null);
    if (emptySlot === -1) return;

    stageItems[stageIndex] = null;
    buffer[emptySlot] = itemId;
    collectedItems.push(item);
    score += 1;
    showBufferPopup(item.name, item.category);
    statusElement.textContent = `${item.name} collected.`;

    renderBuffer();
    renderCollection();
    placeFindings();

    if (score === sessionItems.length) {
        gameEnded = true;
        winMessage.classList.remove('loss');
        resultTitleElement.textContent = 'All five relics found!';
        resultTextElement.textContent = 'Every hidden item and its story are safely in your journal.';
        statusElement.textContent = 'All five items found. You win!';
    }

    if (gameEnded) {
        placeFindings();
        winMessage.hidden = false;
        restartButton.focus();
    }
}

startButton.addEventListener('click', () => {
    gameStarted = true;
    startScreen.hidden = true;
    statusElement.textContent = `Find all ${sessionItems.length} items hidden in the study.`;
    placeFindings();
});

renderBuffer();
renderCollection();
placeFindings();
startButton.focus();
window.addEventListener('resize', placeFindings);
restartButton.addEventListener('click', () => window.location.reload());