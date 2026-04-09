// POKEMON IMAGE DATABASE
// Links to official Pokemon artwork from PokeAPI
const pokeImg = {
    "Marowak": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/105.png",
    "Sandslash": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/28.png",
    "Dugtrio": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/51.png",
    "Rhydon": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/112.png",
    "Greninja": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
    "Gyarados": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png",
    "Blastoise": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png",
    "Feraligatr": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/160.png",
    "Infernape": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
    "Charizard": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
    "Arcanine": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/59.png",
    "Typhlosion": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/157.png",
    "Gengar": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
    "Golem": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/76.png",
    "Alakazam": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png",
    "Machamp": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/68.png",
    "Dragonite": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png",
    "Snorlax": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png",
    "Tyranitar": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png"
};

// PLAYER POKEMON DATA
// Each Pokemon has: name, type, base HP, three attacks, and damage ranges for each attack
const allPokemon = [
    { name: "Marowak", type: "Ground", hp: 132, attacks: ["Bone Club", "Bonemerang", "Earthquake"], dmg: [[16,26],[18,30],[20,32]] },
    { name: "Sandslash", type: "Ground", hp: 126, attacks: ["Slash", "Sandstorm", "Dig"], dmg: [[15,24],[12,22],[17,28]] },
    { name: "Dugtrio", type: "Ground", hp: 114, attacks: ["Magnitude", "Sucker Punch", "Earth Power"], dmg: [[14,24],[16,26],[18,30]] },
    { name: "Rhydon", type: "Ground", hp: 150, attacks: ["Rock Blast", "Drill Run", "Hammer Arm"], dmg: [[18,28],[20,32],[22,34]] },
    { name: "Greninja", type: "Water", hp: 130, attacks: ["Water Shuriken", "Night Slash", "Hydro Pump"], dmg: [[17,28],[16,26],[22,34]] },
    { name: "Gyarados", type: "Water", hp: 150, attacks: ["Aqua Tail", "Dragon Rage", "Waterfall"], dmg: [[18,28],[14,28],[20,32]] },
    { name: "Blastoise", type: "Water", hp: 144, attacks: ["Hydro Cannon", "Flash Cannon", "Skull Bash"], dmg: [[20,30],[16,26],[18,28]] },
    { name: "Feraligatr", type: "Water", hp: 138, attacks: ["Ice Fang", "Crunch", "Aqua Jet"], dmg: [[18,28],[20,30],[14,24]] },
    { name: "Infernape", type: "Fire", hp: 125, attacks: ["Flare Blitz", "Mach Punch", "Close Combat"], dmg: [[20,32],[16,24],[22,34]] },
    { name: "Charizard", type: "Fire", hp: 134, attacks: ["Flamethrower", "Air Slash", "Dragon Claw"], dmg: [[18,30],[16,28],[20,32]] },
    { name: "Arcanine", type: "Fire", hp: 138, attacks: ["Extreme Speed", "Fire Fang", "Flame Thrower"], dmg: [[18,28],[16,26],[20,30]] },
    { name: "Typhlosion", type: "Fire", hp: 136, attacks: ["Eruption", "Flame Wheel", "Thunder Punch"], dmg: [[22,36],[14,24],[18,28]] },
    { name: "Gengar", type: "Ghost", hp: 120, attacks: ["Shadow Ball", "Sludge Bomb", "Dream Eater"], dmg: [[20,32],[18,28],[22,36]] }
];

// OPPONENT POKEMON POOL
// Opponents are randomly selected from this list (3 per battle)
const opponentPool = [
    { name: "Golem", hp: 115, attacks: ["Rock Slide", "Earthquake", "Heavy Slam"], dmg: [[14,22],[16,24],[12,20]] },
    { name: "Alakazam", hp: 95, attacks: ["Psychic", "Shadow Ball", "Energy Ball"], dmg: [[16,24],[14,22],[18,26]] },
    { name: "Machamp", hp: 110, attacks: ["Dynamic Punch", "Cross Chop", "Knock Off"], dmg: [[18,26],[16,24],[14,22]] },
    { name: "Dragonite", hp: 120, attacks: ["Outrage", "Hurricane", "Thunder Punch"], dmg: [[18,28],[16,24],[14,24]] },
    { name: "Snorlax", hp: 135, attacks: ["Body Slam", "Heavy Slam", "Crunch"], dmg: [[16,24],[20,28],[12,20]] },
    { name: "Tyranitar", hp: 125, attacks: ["Crunch", "Stone Edge", "Earthquake"], dmg: [[18,26],[20,30],[16,24]] }
];

// HELPER FUNCTION
// Returns a random integer between min and max (inclusive)
function rand(min, max) { return Math.floor(Math.random() * (max - min + 1) + min); }

// POKEMON CLASS
// Represents a Pokemon with HP, attacks, and methods
class Poke {
    constructor(data) {
        this.name = data.name;
        this.maxHp = data.hp;
        this.hp = data.hp;
        this.attacks = data.attacks;
        this.dmg = data.dmg;
        this.img = pokeImg[data.name];
    }
    // Heal the Pokemon up to max HP, returns amount healed
    heal(amt) {
        let newHp = this.hp + amt;
        if (newHp > this.maxHp) newHp = this.maxHp;
        let healed = newHp - this.hp;
        this.hp = newHp;
        return healed;
    }
    // Reduce HP by damage, cannot go below 0
    takeDmg(d) { this.hp = Math.max(0, this.hp - d); }
    // Check if Pokemon is still alive
    isAlive() { return this.hp > 0; }
}

// GLOBAL VARIABLES
let myTeam = [];          // Player's 3 Pokemon
let enemyTeam = [];       // Opponent's 3 Pokemon
let activeMy = 0;         // Index of currently active player Pokemon
let activeEnemy = 0;      // Index of currently active opponent Pokemon
let battleNum = 1;        // Current battle (1, 2, or 3)
let waitingAction = true; // Whether we are waiting for player to choose an action
let waitingSwitch = false; // Whether we are waiting for player to switch after a faint
let gameActive = true;     // Whether the game is still ongoing
let selectedPokemon = [];  // Indices of Pokemon chosen by player in selection screen

// DOM ELEMENTS
const selectScreen = document.getElementById('selectScreen');
const battleScreen = document.getElementById('battleScreen');
const pokemonOptions = document.getElementById('pokemonOptions');
const startBtn = document.getElementById('startBtn');
const battleNumSpan = document.getElementById('battleNum');
const stageLabel = document.getElementById('stageLabel');
const resetBtn = document.getElementById('resetBtn');
const playerName = document.getElementById('playerName');
const playerImg = document.getElementById('playerImg');
const playerHpFill = document.getElementById('playerHpFill');
const playerHpSpan = document.getElementById('playerHp');
const playerMaxHpSpan = document.getElementById('playerMaxHp');
const oppName = document.getElementById('oppName');
const oppImg = document.getElementById('oppImg');
const oppHpFill = document.getElementById('oppHpFill');
const oppHpSpan = document.getElementById('oppHp');
const oppMaxHpSpan = document.getElementById('oppMaxHp');
const teamListDiv = document.getElementById('teamList');
const switchMsgDiv = document.getElementById('switchMsg');
const logDiv = document.getElementById('log');
const atk1Btn = document.getElementById('atk1');
const atk2Btn = document.getElementById('atk2');
const atk3Btn = document.getElementById('atk3');
const healBtn = document.getElementById('healBtn');

// LOG FUNCTION
// Adds a message to the battle log (white for normal, light red for errors)
function addLog(msg, isErr = false) {
    let p = document.createElement('p');
    p.textContent = msg;
    p.style.color = isErr ? '#ffaa88' : '#ffffff';
    logDiv.appendChild(p);
    logDiv.scrollTop = logDiv.scrollHeight;
}

// UPDATE UI
// Updates all UI elements: HP bars, attack buttons, team badges
function updateUI() {
    // Update player's active Pokemon display
    let my = myTeam[activeMy];
    if (my) {
        playerName.innerText = my.name;
        playerImg.src = my.img;
        let percent = (my.hp / my.maxHp) * 100;
        playerHpFill.style.width = percent + "%";
        playerHpSpan.innerText = my.hp;
        playerMaxHpSpan.innerText = my.maxHp;
        // Update attack buttons with attack names and damage ranges
        atk1Btn.innerHTML = `${my.attacks[0]}<br><small>${my.dmg[0][0]}-${my.dmg[0][1]} DMG</small>`;
        atk2Btn.innerHTML = `${my.attacks[1]}<br><small>${my.dmg[1][0]}-${my.dmg[1][1]} DMG</small>`;
        atk3Btn.innerHTML = `${my.attacks[2]}<br><small>${my.dmg[2][0]}-${my.dmg[2][1]} DMG</small>`;
    }
    // Update opponent's active Pokemon display
    let opp = enemyTeam[activeEnemy];
    if (opp) {
        oppName.innerText = opp.name;
        oppImg.src = opp.img;
        let percent = (opp.hp / opp.maxHp) * 100;
        oppHpFill.style.width = percent + "%";
        oppHpSpan.innerText = opp.hp;
        oppMaxHpSpan.innerText = opp.maxHp;
    }

    // Update team badges (shows all 3 player Pokemon)
    teamListDiv.innerHTML = '';
    for (let i = 0; i < myTeam.length; i++) {
        let p = myTeam[i];
        let badge = document.createElement('div');
        badge.className = 'team-badge';
        if (i === activeMy) badge.classList.add('active');
        if (!p.isAlive()) badge.classList.add('fainted');
        badge.innerHTML = `<img src="${p.img}"><div><b>${p.name}</b><br>❤️ ${p.hp}/${p.maxHp}</div>`;
        // If waiting for a switch after a faint, make alive badges clickable
        if (p.isAlive() && waitingSwitch) {
            badge.style.cursor = 'pointer';
            badge.onclick = () => {
                if (i !== activeMy && p.isAlive()) {
                    activeMy = i;
                    waitingSwitch = false;
                    switchMsgDiv.style.display = 'none';
                    waitingAction = true;
                    enableButtons(true);
                    addLog(`You send out ${p.name}!`);
                    updateUI();
                } else {
                    addLog("Can't choose that one", true);
                }
            };
        } else {
            badge.onclick = null;
        }
        teamListDiv.appendChild(badge);
    }
}

// ENABLE/DISABLE ACTION BUTTONS
function enableButtons(enable) {
    atk1Btn.disabled = !enable;
    atk2Btn.disabled = !enable;
    atk3Btn.disabled = !enable;
    healBtn.disabled = !enable;
}

// GENERATE OPPONENT TEAM
// Randomly picks 3 unique Pokemon from the opponent pool
function genEnemyTeam() {
    let shuffled = [...opponentPool];
    for (let i = shuffled.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    enemyTeam = shuffled.slice(0, 3).map(data => new Poke(data));
    activeEnemy = 0;
}

// SWITCH OPPONENT IF FAINTED
// If current opponent is dead, send out the next one
function switchEnemy() {
    if (!enemyTeam[activeEnemy].isAlive()) {
        let next = activeEnemy + 1;
        while (next < enemyTeam.length && !enemyTeam[next].isAlive()) next++;
        if (next < enemyTeam.length) {
            activeEnemy = next;
            addLog(`Opponent sends out ${enemyTeam[activeEnemy].name}!`);
            updateUI();
            return true;
        }
        return false;
    }
    return true;
}

// CHECK BATTLE END
// Checks if player or opponent team is completely defeated.
// Handles victory, next battle, or loss.
function checkBattleEnd() {
    // Player team wiped out -> loss
    if (!myTeam.some(p => p.isAlive())) {
        addLog("Your whole team fainted! You lose.", true);
        gameActive = false;
        enableButtons(false);
        setTimeout(() => {
            if (confirm("You lost! Restart championship?")) {
                resetToSelect();
            }
        }, 100);
        return true;
    }
    // Opponent team wiped out -> win current battle
    if (!enemyTeam.some(p => p.isAlive())) {
        addLog(`Victory! Battle ${battleNum}/3 won!`);
        if (battleNum === 3) {
            // Won all 3 battles -> champion
            addLog("🎉 YOU ARE THE CHAMPION! 🎉");
            gameActive = false;
            enableButtons(false);
            setTimeout(() => {
                if (confirm("Congratulations! Start a new championship?")) {
                    resetToSelect();
                }
            }, 100);
            return true;
        } else {
            // Move to next battle: heal player team fully, generate new opponent team
            for (let p of myTeam) p.hp = p.maxHp;
            battleNum++;
            battleNumSpan.innerText = `Battle ${battleNum}/3`;
            if (battleNum === 2) stageLabel.innerText = "Semi-Final";
            else if (battleNum === 3) stageLabel.innerText = "Final";
            genEnemyTeam();
            activeMy = 0;
            activeEnemy = 0;
            waitingAction = true;
            waitingSwitch = false;
            switchMsgDiv.style.display = 'none';
            updateUI();
            addLog(`Battle ${battleNum} begins! New opponent team.`);
            enableButtons(true);
            return true;
        }
    }
    return false;
}

// PROCESS PLAYER ACTION
// Handles attack or heal, then opponent's turn
function doAction(attackIndex, isHeal) {
    if (!gameActive || !waitingAction || waitingSwitch) return;
    waitingAction = false;
    enableButtons(false);

    let player = myTeam[activeMy];
    let enemy = enemyTeam[activeEnemy];

    // PLAYER TURN
    let msg = "";
    if (isHeal) {
        let healed = player.heal(30);
        msg = `${player.name} heals ${healed} HP!`;
    } else {
        let dmg = rand(player.dmg[attackIndex][0], player.dmg[attackIndex][1]);
        let dodge = Math.random() < 0.2; // 20% dodge chance
        if (dodge) {
            msg = `${enemy.name} dodged the attack!`;
        } else {
            enemy.takeDmg(dmg);
            msg = `${player.name} uses ${player.attacks[attackIndex]} and deals ${dmg} damage!`;
        }
    }
    addLog(msg);
    updateUI();

    // Check if enemy fainted from player's attack
    if (!enemy.isAlive()) {
        addLog(`${enemy.name} fainted!`);
        let enemyHasMore = switchEnemy();
        updateUI();
        if (!enemyHasMore) {
            if (checkBattleEnd()) return;
            waitingAction = true;
            enableButtons(true);
            return;
        }
    }
    if (checkBattleEnd()) return;

    // OPPONENT TURN (only if player still alive)
    let currentEnemy = enemyTeam[activeEnemy];
    let currentPlayer = myTeam[activeMy];
    if (currentEnemy && currentEnemy.isAlive() && currentPlayer && currentPlayer.isAlive()) {
        let move = Math.floor(Math.random() * 4); // 0-2 = attacks, 3 = heal
        let oppMsg = "";
        if (move === 3) {
            let healed = currentEnemy.heal(30);
            oppMsg = `${currentEnemy.name} heals ${healed} HP!`;
        } else {
            let dmg = rand(currentEnemy.dmg[move][0], currentEnemy.dmg[move][1]);
            let dodge = Math.random() < 0.2;
            if (dodge) {
                oppMsg = `${currentPlayer.name} dodged the attack!`;
            } else {
                currentPlayer.takeDmg(dmg);
                oppMsg = `${currentEnemy.name} uses ${currentEnemy.attacks[move]} and deals ${dmg} damage!`;
            }
        }
        addLog(oppMsg);
        updateUI();

        // If player fainted, check if there are more Pokemon to switch to
        if (!currentPlayer.isAlive()) {
            addLog(`${currentPlayer.name} fainted!`, true);
            let anyAlive = myTeam.some(p => p.isAlive() && p !== currentPlayer);
            if (anyAlive) {
                waitingSwitch = true;
                switchMsgDiv.style.display = 'block';
                enableButtons(false);
                addLog("Select a new Pokemon from your team.");
                updateUI();
                return; // Wait for player to click a badge
            } else {
                if (checkBattleEnd()) return;
            }
        }
    }
    if (checkBattleEnd()) return;
    // Re-enable actions for next round
    waitingAction = true;
    enableButtons(true);
    updateUI();
}

// RESET TO SELECTION SCREEN
function resetToSelect() {
    myTeam = [];
    enemyTeam = [];
    activeMy = 0;
    activeEnemy = 0;
    battleNum = 1;
    waitingAction = true;
    waitingSwitch = false;
    gameActive = true;
    selectedPokemon = [];
    battleNumSpan.innerText = "Battle 1/3";
    stageLabel.innerText = "Qualifier";
    battleScreen.style.display = "none";
    selectScreen.style.display = "block";
    renderSelection();
}

// START THE GAME
// Called when player clicks "ENTER THE ARENA"
function startGame() {
    if (selectedPokemon.length !== 3) {
        alert("Pick exactly 3 Pokemon!");
        return;
    }
    // Create player's team from selected indices
    myTeam = [];
    for (let idx of selectedPokemon) {
        myTeam.push(new Poke(allPokemon[idx]));
    }
    battleNum = 1;
    battleNumSpan.innerText = "Battle 1/3";
    stageLabel.innerText = "Qualifier";
    genEnemyTeam();
    activeMy = 0;
    activeEnemy = 0;
    waitingAction = true;
    waitingSwitch = false;
    gameActive = true;
    selectScreen.style.display = "none";
    battleScreen.style.display = "block";
    updateUI();
    addLog("🏆 CHAMPIONSHIP START! Your team: " + myTeam.map(p=>p.name).join(", "));
    addLog("⚔️ BATTLE 1 begins! Opponent team approaches.");
    enableButtons(true);
}

// RENDER SELECTION SCREEN
// Displays all available Pokemon as clickable cards
function renderSelection() {
    pokemonOptions.innerHTML = '';
    for (let i = 0; i < allPokemon.length; i++) {
        let p = allPokemon[i];
        let card = document.createElement('div');
        card.className = 'pokemon-card';
        if (selectedPokemon.includes(i)) card.classList.add('selected');
        card.innerHTML = `<img src="${pokeImg[p.name]}"><h3>${p.name}</h3><p>${p.type}</p><p>❤️ ${p.hp} HP</p>`;
        card.onclick = () => {
            if (selectedPokemon.includes(i)) {
                selectedPokemon = selectedPokemon.filter(idx => idx !== i);
            } else {
                if (selectedPokemon.length < 3) selectedPokemon.push(i);
                else alert("Max 3 pokemon");
            }
            renderSelection();
        };
        pokemonOptions.appendChild(card);
    }
}

// EVENT LISTENERS
startBtn.onclick = startGame;
resetBtn.onclick = () => {
    if (confirm("Restart championship?")) resetToSelect();
};
atk1Btn.onclick = () => { if (waitingAction && !waitingSwitch && gameActive) doAction(0, false); };
atk2Btn.onclick = () => { if (waitingAction && !waitingSwitch && gameActive) doAction(1, false); };
atk3Btn.onclick = () => { if (waitingAction && !waitingSwitch && gameActive) doAction(2, false); };
healBtn.onclick = () => { if (waitingAction && !waitingSwitch && gameActive) doAction(null, true); };

// INITIAL RENDER
renderSelection();