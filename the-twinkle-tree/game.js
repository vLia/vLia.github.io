const bulbsElement = document.getElementById('bulbs');
const roundElement = document.getElementById('round');
const roundLabel = document.getElementById('roundLabel');
const triesElement = document.getElementById('tries');
const promptElement = document.getElementById('prompt');
const statusElement = document.getElementById('status');
const progressElement = document.getElementById('progress');
const startButton = document.getElementById('startButton');
const treeElement = document.querySelector('.tree');

const bulbStyles = [
    { x: 50, y: 20, shape: 'star', color: '#f5cb59' },
    { x: 39, y: 32, shape: 'round', color: '#e85d55' },
    { x: 61, y: 33, shape: 'oval', color: '#5dc4c1' },
    { x: 30, y: 44, shape: 'diamond', color: '#d88ae0' },
    { x: 49, y: 43, shape: 'drop', color: '#f2a94f' },
    { x: 70, y: 46, shape: 'round', color: '#8dbb5d' },
    { x: 22, y: 57, shape: 'oval', color: '#62a8e8' },
    { x: 39, y: 57, shape: 'star', color: '#ec6976' },
    { x: 59, y: 58, shape: 'diamond', color: '#f0d261' },
    { x: 78, y: 60, shape: 'drop', color: '#62c7a2' },
    { x: 31, y: 72, shape: 'round', color: '#e28d54' },
    { x: 50, y: 73, shape: 'oval', color: '#a995ed' },
    { x: 69, y: 73, shape: 'star', color: '#ef6b58' },
    { x: 42, y: 85, shape: 'drop', color: '#58b8bd' },
    { x: 59, y: 85, shape: 'diamond', color: '#f4c35d' }
];

let bulbs = [];
let sequence = [];
let round = 1;
let mistakes = 0;
let inputIndex = 0;
let canPlay = false;
let runId = 0;

function createBulbs() {
    bulbsElement.replaceChildren();
    bulbs = bulbStyles.map((style, index) => {
        const bulb = document.createElement('button');
        bulb.type = 'button';
        bulb.className = `bulb bulb--${style.shape}`;
        bulb.style.left = `${style.x}%`;
        bulb.style.top = `${style.y}%`;
        bulb.style.setProperty('--bulb-color', style.color);
        bulb.style.setProperty('--twinkle-delay', `${index * -0.37}s`);
        bulb.setAttribute('aria-label', `${style.shape} ${style.color.replace('#', '')} tree light ${index + 1}`);
        bulb.disabled = true;
        bulb.addEventListener('click', () => selectBulb(index));
        bulbsElement.append(bulb);
        return bulb;
    });
}

function delay(milliseconds) {
    return new Promise(resolve => window.setTimeout(resolve, milliseconds));
}

function setStatus(prompt, status) {
    promptElement.textContent = prompt;
    statusElement.textContent = status;
}

function updateStats() {
    roundElement.textContent = round;
    roundLabel.textContent = round;
    triesElement.textContent = 3 - mistakes;
}

function setBulbsEnabled(enabled) {
    bulbs.forEach(bulb => { bulb.disabled = !enabled; });
}

function chooseNextLight() {
    let next = Math.floor(Math.random() * bulbs.length);
    if (bulbs.length > 1 && sequence.length && sequence[sequence.length - 1] === next) {
        next = (next + 1 + Math.floor(Math.random() * (bulbs.length - 1))) % bulbs.length;
    }
    sequence.push(next);
}

async function showSequence() {
    const currentRun = ++runId;
    canPlay = false;
    setBulbsEnabled(false);
    progressElement.style.width = '0%';
    setStatus('Watch the lights', `Remember ${sequence.length} ${sequence.length === 1 ? 'light' : 'lights'} in order.`);
    await delay(550);

    for (const index of sequence) {
        if (currentRun !== runId) return;
        bulbs[index].classList.add('is-lit');
        await delay(600);
        bulbs[index].classList.remove('is-lit');
        await delay(260);
    }

    if (currentRun !== runId) return;
    inputIndex = 0;
    canPlay = true;
    setBulbsEnabled(true);
    setStatus('Your turn', 'Repeat the pattern on the tree.');
}

function beginRound() {
    chooseNextLight();
    mistakes = 0;
    updateStats();
    showSequence();
}

function selectBulb(index) {
    if (!canPlay) return;
    canPlay = false;
    setBulbsEnabled(false);
    bulbs[index].classList.add('is-lit');
    window.setTimeout(() => bulbs[index].classList.remove('is-lit'), 220);

    if (index !== sequence[inputIndex]) {
        mistakes++;
        updateStats();
        treeElement.classList.add('tree--mistake');
        bulbs[index].classList.add('is-wrong');
        window.setTimeout(() => {
            treeElement.classList.remove('tree--mistake');
            bulbs[index].classList.remove('is-wrong');
        }, 420);
        progressElement.style.width = `${(inputIndex / sequence.length) * 100}%`;
        if (mistakes >= 3) {
            runId++;
            setStatus('The tree goes dark', `You reached round ${round}. Give it another go?`);
            startButton.hidden = false;
            return;
        }
        setStatus('Not quite', `Watch once more. ${3 - mistakes} ${3 - mistakes === 1 ? 'try' : 'tries'} left.`);
        window.setTimeout(showSequence, 650);
        return;
    }

    inputIndex++;
    progressElement.style.width = `${(inputIndex / sequence.length) * 100}%`;
    if (inputIndex === sequence.length) {
        treeElement.classList.add('tree--celebrate');
        window.setTimeout(() => treeElement.classList.remove('tree--celebrate'), 700);
        round++;
        updateStats();
        setStatus('Lovely memory!', 'One more light is joining the pattern...');
        window.setTimeout(beginRound, 900);
        return;
    }

    canPlay = true;
    setBulbsEnabled(true);
}

function restartGame() {
    runId++;
    sequence = [];
    round = 1;
    mistakes = 0;
    startButton.hidden = true;
    updateStats();
    progressElement.style.width = '0%';
    beginRound();
}

createBulbs();
startButton.addEventListener('click', restartGame);
restartGame();