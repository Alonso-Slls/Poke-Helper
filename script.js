// Global variables
let pokemonData = new Map();
let typeChart = {};
let userTeam = [];
let enemyTeam = [];

// Pokemon names for autocomplete
let pokemonNames = [];
let allItems = [];
let allAbilities = [];
let allMoves = [];

// Current Pokemon-specific data for autocomplete
let currentPokemonAbilities = [];
let currentPokemonMoves = [];

// Banned moves in Pokemon Emerald Rogue
const bannedMoves = ['toxic', 'scald'];

// Potentially broken strategies
const brokenStrategies = [
    {
        name: "Infinite Stat-Boost Looping",
        moves: ["swords-dance", "dragon-dance", "nasty-plot", "calm-mind"],
        items: ["focus-sash", "lum-berry"],
        description: "Using stat-boosting moves repeatedly with infinite-use items like Focus Sash.",
        why_broken: "Held items do not deplete in Emerald Rogue, enabling reliable setup even with risky strategies.",
        alternatives: [
            "Use Pokémon with priority moves (Aqua Jet, Mach Punch, Grassy Glide)",
            "Leverage status conditions (paralysis, burn) to disrupt setup",
            "Employ Taunt or Magic Coat to prevent stat-boosting",
            "Use revenge killers with Choice Scarf"
        ]
    },
    {
        name: "Infinite Healing Abuse",
        items: ["sitrus-berry", "leftovers", "lum-berry"],
        description: "Exploiting infinite-use berries and healing items for endless recovery.",
        why_broken: "Berries and most held items are infinite in Emerald Rogue, trivializing healing and status curing.",
        alternatives: [
            "Use strategic over reliability - prefer Leftovers for steady healing",
            "Focus on offensive pressure to overwhelm healing",
            "Use Taunt to prevent healing moves",
            "Apply status conditions that can't be easily cured"
        ]
    }
];

// Type effectiveness chart
const typeEffectiveness = {
    "normal": { "fighting": 2, "ghost": 0 },
    "fire": { "fire": 0.5, "water": 2, "grass": 0.5, "ice": 0.5, "ground": 2, "bug": 0.5, "rock": 2, "steel": 0.5, "fairy": 0.5 },
    "water": { "fire": 0.5, "water": 0.5, "electric": 2, "grass": 2, "ice": 0.5, "steel": 0.5 },
    "electric": { "water": 0.5, "electric": 0.5, "ground": 2, "flying": 0.5, "steel": 0.5 },
    "grass": { "fire": 2, "water": 0.5, "electric": 0.5, "grass": 0.5, "ice": 2, "poison": 2, "ground": 0.5, "flying": 2, "bug": 2, "rock": 0.5 },
    "ice": { "fire": 2, "water": 0.5, "ice": 0.5, "fighting": 2, "rock": 2, "steel": 2 },
    "fighting": { "normal": 0.5, "ice": 0.5, "poison": 0.5, "psychic": 2, "bug": 0.5, "rock": 0.5, "ghost": 0, "dark": 0.5, "steel": 0.5, "fairy": 2 },
    "poison": { "grass": 0.5, "fighting": 0.5, "poison": 0.5, "ground": 2, "psychic": 2, "bug": 0.5, "rock": 0.5, "ghost": 0.5, "steel": 0, "fairy": 0.5 },
    "ground": { "fire": 0.5, "electric": 0, "grass": 2, "ice": 2, "poison": 0.5, "flying": 0, "rock": 0.5 },
    "flying": { "electric": 2, "grass": 0.5, "ice": 2, "ground": 0, "bug": 0.5, "rock": 2, "steel": 0.5 },
    "psychic": { "fighting": 0.5, "poison": 0.5, "psychic": 0.5, "bug": 2, "ghost": 2, "dark": 2, "steel": 0.5 },
    "bug": { "fire": 2, "grass": 0.5, "ice": 0.5, "fighting": 0.5, "poison": 0.5, "ground": 0.5, "flying": 2, "psychic": 0.5, "rock": 2, "ghost": 0.5, "dark": 0.5, "steel": 0.5 },
    "rock": { "normal": 0.5, "fire": 0.5, "water": 2, "grass": 2, "ice": 0.5, "fighting": 2, "poison": 0.5, "ground": 2, "flying": 0.5, "bug": 0.5, "steel": 2 },
    "ghost": { "normal": 0, "poison": 0.5, "bug": 0.5, "ghost": 2, "dark": 2, "steel": 0.5 },
    "dragon": { "fire": 0.5, "water": 0.5, "electric": 0.5, "grass": 0.5, "ice": 2, "dragon": 2, "dark": 0.5, "steel": 0.5, "fairy": 2 },
    "dark": { "fighting": 2, "psychic": 0, "bug": 2, "ghost": 0.5, "dark": 0.5, "steel": 0.5, "fairy": 2 },
    "steel": { "normal": 0.5, "fire": 2, "grass": 0.5, "ice": 0.5, "fighting": 2, "poison": 0, "ground": 2, "flying": 0.5, "psychic": 0.5, "bug": 0.5, "rock": 0.5, "dragon": 0.5, "steel": 0.5, "fairy": 0.5 },
    "fairy": { "fire": 0.5, "fighting": 0.5, "poison": 2, "bug": 0.5, "dragon": 0, "dark": 0.5, "steel": 2 }
};

// Initialize the app
async function init() {
    await loadPokemonNames();
    await loadItemsData();
    await loadAbilitiesData();
    await loadMovesData();
    populateDataLists();
}

// Load Pokemon names for autocomplete
async function loadPokemonNames() {
    try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1000');
        const data = await response.json();
        pokemonNames = data.results.map(pokemon => 
            pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
        );
    } catch (error) {
        console.error('Error loading Pokemon names:', error);
    }
}

// Load items data
async function loadItemsData() {
    try {
        const response = await fetch('https://pokeapi.co/api/v2/item?limit=2000');
        const data = await response.json();
        allItems = data.results.map(item => 
            item.name.split('-').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ')
        ).sort();
    } catch (error) {
        console.error('Error loading items:', error);
        // Fallback common items
        allItems = [
            'Life Orb', 'Choice Scarf', 'Choice Band', 'Choice Specs', 'Leftovers',
            'Focus Sash', 'Focus Band', 'Assault Vest', 'Heavy Duty Boots',
            'Lum Berry', 'Sitrus Berry', 'Oran Berry', 'Rocky Helmet',
            'Mental Herb', 'Power Herb', 'White Herb', 'Terrain Extender',
            'Electric Seed', 'Grassy Seed', 'Misty Seed', 'Psychic Seed'
        ];
    }
}

// Load abilities data
async function loadAbilitiesData() {
    try {
        const response = await fetch('https://pokeapi.co/api/v2/ability?limit=500');
        const data = await response.json();
        allAbilities = data.results.map(ability => 
            ability.name.split('-').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ')
        ).sort();
    } catch (error) {
        console.error('Error loading abilities:', error);
        // Fallback common abilities
        allAbilities = [
            'Intimidate', 'Levitate', 'Pressure', 'Sturdy', 'Multiscale',
            'Magic Guard', 'Technician', 'Adaptability', 'Huge Power',
            'Pure Power', 'Speed Boost', 'Drought', 'Drizzle', 'Sand Stream'
        ];
    }
}

// Load moves data
async function loadMovesData() {
    try {
        const response = await fetch('https://pokeapi.co/api/v2/move?limit=1000');
        const data = await response.json();
        allMoves = data.results.map(move => 
            move.name.split('-').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ')
        ).sort();
    } catch (error) {
        console.error('Error loading moves:', error);
        // Fallback common moves
        allMoves = [
            'Earthquake', 'Stealth Rock', 'Swords Dance', 'Dragon Dance',
            'Nasty Plot', 'Calm Mind', 'Taunt', 'Will O Wisp', 'Thunder Wave',
            'Substitute', 'Protect', 'Recover', 'Roost', 'Rest', 'Sleep Talk'
        ];
    }
}

// Populate all datalists
function populateDataLists() {
    populatePokemonDatalist();
    populateItemsDatalist();
    populateAbilitiesDatalist();
    populateMovesDatalist();
}

// Populate datalist with Pokemon names
function populatePokemonDatalist() {
    const datalist = document.getElementById('pokemon-datalist');
    datalist.innerHTML = '';
    pokemonNames.forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        datalist.appendChild(option);
    });
}

// Populate datalist with items
function populateItemsDatalist() {
    const datalist = document.getElementById('items-datalist');
    datalist.innerHTML = '';
    allItems.forEach(item => {
        const option = document.createElement('option');
        option.value = item;
        datalist.appendChild(option);
    });
}

// Populate datalist with abilities
function populateAbilitiesDatalist() {
    const datalist = document.getElementById('abilities-datalist');
    datalist.innerHTML = '';
    allAbilities.forEach(ability => {
        const option = document.createElement('option');
        option.value = ability;
        datalist.appendChild(option);
    });
}

// Populate datalist with moves
function populateMovesDatalist() {
    const datalist = document.getElementById('moves-datalist');
    datalist.innerHTML = '';
    allMoves.forEach(move => {
        const option = document.createElement('option');
        option.value = move;
        datalist.appendChild(option);
    });
}

// Update autocomplete based on selected Pokemon
async function updateAutoComplete(pokemonInput) {
    const pokemonName = pokemonInput.value.trim();
    if (!pokemonName) return;

    try {
        const pokemonData = await getPokemonData(pokemonName);
        if (pokemonData) {
            updatePokemonSpecificAutoComplete(pokemonInput, pokemonData);
        }
    } catch (error) {
        console.error('Error updating autocomplete:', error);
    }
}

// Update autocomplete for Pokemon-specific data
function updatePokemonSpecificAutoComplete(pokemonInput, pokemonData) {
    const container = pokemonInput.closest('.pokemon-input');
    const abilityInput = container.querySelector('.pokemon-ability');
    const movesInput = container.querySelector('.pokemon-moves');

    // Update abilities datalist with Pokemon's specific abilities
    updateAbilitiesForPokemon(pokemonData.abilities);
    
    // Update moves datalist with Pokemon's learnable moves
    updateMovesForPokemon(pokemonData.moves);
    
    // Add visual feedback
    container.style.borderColor = '#28a745';
    setTimeout(() => {
        container.style.borderColor = '#dee2e6';
    }, 1000);
}

// Update abilities datalist for specific Pokemon
function updateAbilitiesForPokemon(pokemonAbilities) {
    const datalist = document.getElementById('abilities-datalist');
    
    // Clear current options
    datalist.innerHTML = '';
    
    // Add Pokemon's specific abilities first
    pokemonAbilities.forEach(ability => {
        const option = document.createElement('option');
        option.value = ability.charAt(0).toUpperCase() + ability.slice(1).replace('-', ' ');
        datalist.appendChild(option);
    });
    
    // Add separator
    const separator = document.createElement('option');
    separator.value = '--- Other Abilities ---';
    separator.disabled = true;
    datalist.appendChild(separator);
    
    // Add all other abilities
    allAbilities.forEach(ability => {
        if (!pokemonAbilities.includes(ability.toLowerCase().replace(' ', '-'))) {
            const option = document.createElement('option');
            option.value = ability;
            datalist.appendChild(option);
        }
    });
}

// Update moves datalist for specific Pokemon
function updateMovesForPokemon(pokemonMoves) {
    const datalist = document.getElementById('moves-datalist');
    
    // Clear current options
    datalist.innerHTML = '';
    
    // Add Pokemon's learnable moves first (limited to first 100 for performance)
    const limitedMoves = pokemonMoves.slice(0, 100);
    limitedMoves.forEach(move => {
        const option = document.createElement('option');
        option.value = move.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
        datalist.appendChild(option);
    });
    
    // Add separator if there are many moves
    if (pokemonMoves.length > 100) {
        const separator = document.createElement('option');
        separator.value = '--- Common Moves ---';
        separator.disabled = true;
        datalist.appendChild(separator);
        
        // Add common competitive moves
        const commonMoves = [
            'Earthquake', 'Stealth Rock', 'Swords Dance', 'Dragon Dance',
            'Nasty Plot', 'Calm Mind', 'Taunt', 'Will O Wisp', 'Thunder Wave',
            'Substitute', 'Protect', 'Recover', 'Roost', 'Rest', 'Sleep Talk',
            'U Turn', 'Volt Switch', 'Rapid Spin', 'Defog', 'Toxic Spikes'
        ];
        
        commonMoves.forEach(move => {
            const option = document.createElement('option');
            option.value = move;
            datalist.appendChild(option);
        });
    }
}

// Add a new Pokemon input
function addPokemon(containerId) {
    const container = document.getElementById(containerId);
    const pokemonInput = document.createElement('div');
    pokemonInput.className = 'pokemon-input';
    
    const isUserTeam = containerId.includes('user');
    const movePlaceholderPrefix = isUserTeam ? 'Move' : 'Known/Suspected Move';
    
    pokemonInput.innerHTML = `
        <input type="text" class="pokemon-name" placeholder="Pokémon Name" list="pokemon-datalist" onchange="updateAutoComplete(this)">
        <input type="number" class="pokemon-level" placeholder="Level" min="1" max="100" value="50">
        <input type="text" class="pokemon-item" placeholder="${isUserTeam ? 'Held Item (optional)' : 'Suspected Item'}" list="items-datalist">
        <input type="text" class="pokemon-ability" placeholder="${isUserTeam ? 'Ability (optional)' : 'Suspected Ability'}" list="abilities-datalist">
        <div class="moves-container">
            <input type="text" class="pokemon-move" placeholder="${movePlaceholderPrefix} 1 ${isUserTeam ? '(optional)' : ''}" list="moves-datalist">
            <input type="text" class="pokemon-move" placeholder="${movePlaceholderPrefix} 2 ${isUserTeam ? '(optional)' : ''}" list="moves-datalist">
            <input type="text" class="pokemon-move" placeholder="${movePlaceholderPrefix} 3 ${isUserTeam ? '(optional)' : ''}" list="moves-datalist">
            <input type="text" class="pokemon-move" placeholder="${movePlaceholderPrefix} 4 ${isUserTeam ? '(optional)' : ''}" list="moves-datalist">
        </div>
        <button class="remove-pokemon" onclick="removePokemon(this)">Remove</button>
    `;
    container.appendChild(pokemonInput);
}

// Remove a Pokemon input
function removePokemon(button) {
    button.parentElement.remove();
}

// Get Pokemon data from PokeAPI
async function getPokemonData(name) {
    const lowerName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    if (pokemonData.has(lowerName)) {
        return pokemonData.get(lowerName);
    }

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${lowerName}`);
        if (!response.ok) throw new Error('Pokemon not found');
        
        const pokemon = await response.json();
        
        // Get species data for additional info
        const speciesResponse = await fetch(pokemon.species.url);
        const species = await speciesResponse.json();
        
        const data = {
            name: pokemon.name,
            types: pokemon.types.map(type => type.type.name),
            stats: {
                hp: pokemon.stats[0].base_stat,
                attack: pokemon.stats[1].base_stat,
                defense: pokemon.stats[2].base_stat,
                spAttack: pokemon.stats[3].base_stat,
                spDefense: pokemon.stats[4].base_stat,
                speed: pokemon.stats[5].base_stat
            },
            abilities: pokemon.abilities.map(ability => ability.ability.name),
            moves: pokemon.moves.map(move => move.move.name),
            height: pokemon.height,
            weight: pokemon.weight
        };
        
        pokemonData.set(lowerName, data);
        return data;
    } catch (error) {
        console.error(`Error fetching data for ${name}:`, error);
        return null;
    }
}

// Calculate type effectiveness
function getTypeEffectiveness(attackingType, defendingTypes) {
    let effectiveness = 1;
    
    defendingTypes.forEach(defendingType => {
        if (typeEffectiveness[attackingType] && typeEffectiveness[attackingType][defendingType] !== undefined) {
            effectiveness *= typeEffectiveness[attackingType][defendingType];
        }
    });
    
    return effectiveness;
}

// Parse team input
function parseTeamInput(containerId) {
    const container = document.getElementById(containerId);
    const pokemonInputs = container.querySelectorAll('.pokemon-input');
    const team = [];
    
    pokemonInputs.forEach(input => {
        const name = input.querySelector('.pokemon-name').value.trim();
        if (name) {
            const level = parseInt(input.querySelector('.pokemon-level').value) || 50;
            const item = input.querySelector('.pokemon-item').value.trim();
            const ability = input.querySelector('.pokemon-ability').value.trim();
            
            // Get all 4 moves
            const moveInputs = input.querySelectorAll('.pokemon-move');
            const moves = [];
            moveInputs.forEach(moveInput => {
                const move = moveInput.value.trim();
                if (move) {
                    moves.push(move.toLowerCase().replace(/\s+/g, '-'));
                }
            });
            
            team.push({
                name: name.toLowerCase(),
                level,
                item: item.toLowerCase(),
                ability: ability.toLowerCase(),
                moves
            });
        }
    });
    
    return team;
}

// Analyze teams and generate recommendations
async function analyzeTeams() {
    const loading = document.getElementById('loading');
    const results = document.getElementById('results');
    const analyzeBtn = document.getElementById('analyze-btn');
    
    // Show loading
    loading.classList.remove('hidden');
    results.classList.add('hidden');
    analyzeBtn.disabled = true;
    
    try {
        // Parse input teams
        userTeam = parseTeamInput('user-team-container');
        enemyTeam = parseTeamInput('enemy-team-container');
        
        if (userTeam.length === 0 || enemyTeam.length === 0) {
            alert('Please add at least one Pokémon to both teams.');
            return;
        }
        
        // Fetch Pokemon data
        const allPokemon = [...userTeam, ...enemyTeam];
        for (const pokemon of allPokemon) {
            pokemon.data = await getPokemonData(pokemon.name);
        }
        
        // Generate recommendations
        const recommendations = generateRecommendations();
        
        // Display results
        displayResults(recommendations);
        
        // Show results
        results.classList.remove('hidden');
        
    } catch (error) {
        console.error('Error analyzing teams:', error);
        alert('An error occurred while analyzing teams. Please try again.');
    } finally {
        // Hide loading
        loading.classList.add('hidden');
        analyzeBtn.disabled = false;
    }
}

// Generate recommendations based on analysis
function generateRecommendations() {
    const recommendedPokemon = recommendPokemon();
    const suggestedMoves = suggestMoves();
    const recommendedItems = recommendItems();
    const brokenStrategiesFound = identifyBrokenStrategies();
    
    return {
        recommendedPokemon,
        suggestedMoves,
        recommendedItems,
        brokenStrategiesFound
    };
}

// Recommend Pokemon from user team
function recommendPokemon() {
    const recommendations = [];
    
    userTeam.forEach(userPokemon => {
        if (!userPokemon.data) return;
        
        let score = 0;
        let reasons = [];
        
        enemyTeam.forEach(enemyPokemon => {
            if (!enemyPokemon.data) return;
            
            // Check type advantages
            userPokemon.data.types.forEach(userType => {
                const effectiveness = getTypeEffectiveness(userType, enemyPokemon.data.types);
                if (effectiveness > 1) {
                    score += effectiveness;
                    reasons.push(`Super effective (${effectiveness}x) against ${enemyPokemon.name} (${enemyPokemon.data.types.join('/')})`);
                }
            });
            
            // Check defensive advantages
            enemyPokemon.data.types.forEach(enemyType => {
                const effectiveness = getTypeEffectiveness(enemyType, userPokemon.data.types);
                if (effectiveness < 1) {
                    score += (1 - effectiveness);
                    reasons.push(`Resists ${enemyType} attacks from ${enemyPokemon.name} (${effectiveness}x damage)`);
                }
            });
        });
        
        if (score > 0) {
            recommendations.push({
                name: userPokemon.name,
                data: userPokemon.data,
                score,
                reasons
            });
        }
    });
    
    return recommendations.sort((a, b) => b.score - a.score).slice(0, 6);
}

// Suggest moves for recommended Pokemon
function suggestMoves() {
    const movesSuggestions = {};
    
    userTeam.forEach(userPokemon => {
        if (!userPokemon.data) return;
        
        const suggestions = [];
        
        // Priority moves
        const priorityMoves = userPokemon.data.moves.filter(move => 
            ['aqua-jet', 'mach-punch', 'bullet-punch', 'grassy-glide', 'extreme-speed'].includes(move)
        );
        
        // STAB moves
        const stabMoves = userPokemon.data.moves.filter(move => {
            // This is simplified - in a real implementation, you'd fetch move data
            return userPokemon.data.types.some(type => move.includes(type));
        });
        
        // Status moves
        const statusMoves = userPokemon.data.moves.filter(move => 
            ['taunt', 'will-o-wisp', 'thunder-wave', 'toxic-spikes', 'stealth-rock'].includes(move)
        );
        
        // Setup moves (but warn about broken strategies)
        const setupMoves = userPokemon.data.moves.filter(move => 
            ['swords-dance', 'dragon-dance', 'nasty-plot', 'calm-mind', 'bulk-up'].includes(move)
        );
        
        suggestions.push(...priorityMoves.slice(0, 2));
        suggestions.push(...stabMoves.slice(0, 2));
        suggestions.push(...statusMoves.slice(0, 1));
        suggestions.push(...setupMoves.slice(0, 1));
        
        if (suggestions.length > 0) {
            movesSuggestions[userPokemon.name] = suggestions.slice(0, 4);
        }
    });
    
    return movesSuggestions;
}

// Recommend items
function recommendItems() {
    const itemRecommendations = {};
    
    userTeam.forEach(userPokemon => {
        if (!userPokemon.data) return;
        
        const stats = userPokemon.data.stats;
        let recommendation = '';
        
        // High attack stat
        if (stats.attack > stats.spAttack) {
            if (stats.speed > 100) {
                recommendation = 'Life Orb (for increased damage output)';
            } else {
                recommendation = 'Choice Scarf (for speed control) or Choice Band (for power)';
            }
        }
        // High special attack
        else if (stats.spAttack > stats.attack) {
            recommendation = 'Choice Specs (for special power) or Life Orb';
        }
        // Bulky Pokemon
        else if (stats.hp + stats.defense + stats.spDefense > 400) {
            recommendation = 'Leftovers (for recovery) or Assault Vest (for special bulk)';
        }
        // Balanced
        else {
            recommendation = 'Life Orb or Leftovers depending on role';
        }
        
        // Add warning for potentially broken items
        if (userPokemon.moves.some(move => ['swords-dance', 'dragon-dance'].includes(move))) {
            recommendation += ' ⚠️ AVOID Focus Sash for infinite setup loops';
        }
        
        itemRecommendations[userPokemon.name] = recommendation;
    });
    
    return itemRecommendations;
}

// Identify broken strategies
function identifyBrokenStrategies() {
    const foundStrategies = [];
    
    brokenStrategies.forEach(strategy => {
        let found = false;
        let affectedPokemon = [];
        
        userTeam.forEach(pokemon => {
            if (!pokemon.data) return;
            
            // Check for setup moves
            if (strategy.moves) {
                const hasSetupMove = strategy.moves.some(move => 
                    pokemon.moves.includes(move) || pokemon.data.moves.includes(move)
                );
                
                // Check for problematic items
                if (strategy.items && hasSetupMove) {
                    const hasProblematicItem = strategy.items.some(item => 
                        pokemon.item.includes(item.replace('-', ''))
                    );
                    
                    if (hasProblematicItem) {
                        found = true;
                        affectedPokemon.push(pokemon.name);
                    }
                }
            }
            
            // Check for healing abuse
            if (strategy.name.includes('Healing') && strategy.items) {
                const hasHealingItem = strategy.items.some(item => 
                    pokemon.item.includes(item.replace('-', ''))
                );
                
                if (hasHealingItem) {
                    found = true;
                    affectedPokemon.push(pokemon.name);
                }
            }
        });
        
        if (found) {
            foundStrategies.push({
                ...strategy,
                affectedPokemon
            });
        }
    });
    
    return foundStrategies;
}

// Display results
function displayResults(recommendations) {
    displayRecommendedPokemon(recommendations.recommendedPokemon);
    displaySuggestedMoves(recommendations.suggestedMoves);
    displayRecommendedItems(recommendations.recommendedItems);
    displayBrokenStrategies(recommendations.brokenStrategiesFound);
}

// Display recommended Pokemon
function displayRecommendedPokemon(recommendations) {
    const container = document.querySelector('#recommended-pokemon .recommendation-content');
    container.innerHTML = '';
    
    if (recommendations.length === 0) {
        container.innerHTML = '<p>No specific type advantages found. Consider team balance and coverage.</p>';
        return;
    }
    
    recommendations.forEach(rec => {
        const div = document.createElement('div');
        div.className = 'pokemon-recommendation';
        div.innerHTML = `
            <h4>${rec.name.charAt(0).toUpperCase() + rec.name.slice(1)} (${rec.data.types.join('/')})</h4>
            <p><strong>Score:</strong> ${rec.score.toFixed(1)}</p>
            <p><strong>Reasons:</strong></p>
            <ul>
                ${rec.reasons.map(reason => `<li>${reason}</li>`).join('')}
            </ul>
        `;
        container.appendChild(div);
    });
}

// Display suggested moves
function displaySuggestedMoves(movesSuggestions) {
    const container = document.querySelector('#suggested-moves .recommendation-content');
    container.innerHTML = '';
    
    if (Object.keys(movesSuggestions).length === 0) {
        container.innerHTML = '<p>No specific move suggestions available. Consider STAB moves and coverage options.</p>';
        return;
    }
    
    Object.entries(movesSuggestions).forEach(([pokemon, moves]) => {
        const div = document.createElement('div');
        div.className = 'pokemon-recommendation';
        div.innerHTML = `
            <h4>${pokemon.charAt(0).toUpperCase() + pokemon.slice(1)}</h4>
            <p><strong>Suggested moves:</strong> ${moves.join(', ')}</p>
        `;
        container.appendChild(div);
    });
}

// Display recommended items
function displayRecommendedItems(itemRecommendations) {
    const container = document.querySelector('#recommended-items .recommendation-content');
    container.innerHTML = '';
    
    if (Object.keys(itemRecommendations).length === 0) {
        container.innerHTML = '<p>No specific item recommendations available.</p>';
        return;
    }
    
    Object.entries(itemRecommendations).forEach(([pokemon, item]) => {
        const div = document.createElement('div');
        div.className = 'pokemon-recommendation';
        div.innerHTML = `
            <h4>${pokemon.charAt(0).toUpperCase() + pokemon.slice(1)}</h4>
            <p>${item}</p>
        `;
        container.appendChild(div);
    });
}

// Display broken strategies
function displayBrokenStrategies(strategies) {
    const container = document.querySelector('#broken-strategies .warning-content');
    container.innerHTML = '';
    
    if (strategies.length === 0) {
        container.innerHTML = '<p style="color: #28a745;">✅ No potentially broken strategies detected in your team.</p>';
        return;
    }
    
    strategies.forEach(strategy => {
        const div = document.createElement('div');
        div.className = 'warning-item';
        div.innerHTML = `
            <h4>⚠️ ${strategy.name}</h4>
            <p><strong>Affected Pokémon:</strong> ${strategy.affectedPokemon.join(', ')}</p>
            <p><strong>Description:</strong> ${strategy.description}</p>
            <p><strong>Why it's problematic:</strong> ${strategy.why_broken}</p>
            <div class="alternatives">
                <h5>Suggested Alternatives:</h5>
                <ul>
                    ${strategy.alternatives.map(alt => `<li>${alt}</li>`).join('')}
                </ul>
            </div>
        `;
        container.appendChild(div);
    });
}

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', init);
