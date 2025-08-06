# Pokémon Emerald Rogue Helper App

An interactive web application designed to help players make strategic decisions in **Pokémon Emerald Rogue**, providing team analysis, recommendations, and identifying potentially broken strategies.

## Features

### 🔍 **Team Analysis**
- Input your team and enemy team compositions
- Get strategic recommendations based on type coverage and resistances
- Real-time data fetching from PokeAPI

### 📋 **Strategic Recommendations**
1. **Recommended Pokémon to Use** - Suggests which Pokémon from your team are most effective against the enemy
2. **Suggested Moves** - Proposes optimal movesets including STAB, coverage, and utility moves
3. **Recommended Items** - Item suggestions with warnings about infinite-use item abuse
4. **Broken Strategy Detection** - Identifies and warns about potentially overpowered strategies

### ⚠️ **Built-in Safety Features**
- Warns against infinite stat-boost loops (Sword Dance + Focus Sash)
- Flags potentially broken item combinations
- Suggests balanced alternatives to overpowered strategies

## How to Use

### 1. **Setup Your Team**
- Enter your Pokémon names (autocomplete available)
- Set levels (default: 50)
- Add held items and abilities (optional)
- Include known moves (comma-separated, optional)

### 2. **Input Enemy Team**
- Enter enemy Pokémon names
- Add suspected items and abilities
- List known or suspected moves

### 3. **Analyze**
- Click "Analyze Teams" to get recommendations
- Review strategic suggestions and warnings
- Implement balanced strategies based on recommendations

## Key Strategic Insights

### 🚫 **Broken Strategies to Avoid**
- **Infinite Stat-Boost Looping**: Using Sword Dance/Dragon Dance with Focus Sash
- **Infinite Healing Abuse**: Exploiting infinite-use berries for endless recovery

### ✅ **Recommended Alternatives**
- Use priority moves (Aqua Jet, Mach Punch, Grassy Glide)
- Employ status conditions (paralysis, burn)
- Utilize Taunt to prevent setup
- Focus on balanced team coverage

## Technical Details

### **Data Sources**
- **PokeAPI**: Real-time Pokémon data (stats, types, moves, abilities)
- **Built-in Database**: Emerald Rogue specific modifications (banned moves, infinite items)

### **Supported Features**
- All Pokémon from generations 1-9
- Modern battle mechanics (Tera, Dynamax awareness)
- Type effectiveness calculations
- Move and item recommendations

## File Structure

```
Poke-helper/
├── index.html          # Main application interface
├── styles.css          # Styling and responsive design
├── script.js           # Core logic and PokeAPI integration
├── README.md           # This documentation
├── pokehelper.txt      # Original research and requirements
└── Pokemon - Emerald Version (USA, Europe) (patched).gba
```

## Running the App

### **Option 1: Local Development**
1. Open `index.html` in any modern web browser
2. Ensure internet connection for PokeAPI access
3. Start adding your team compositions

### **Option 2: Live Server (Recommended)**
1. Install a local server (Python: `python -m http.server` or Node: `npx serve`)
2. Navigate to the served address
3. Enjoy faster loading and better caching

## Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- 📱 Mobile responsive design

## Known Limitations

1. **Move Data**: Some move details are simplified (power, accuracy, effects)
2. **Emerald Rogue Specifics**: Not all v2.0 changes are fully implemented
3. **AI Predictions**: Enemy team analysis relies on user input accuracy

## Future Enhancements

- [ ] Complete move database with power/accuracy
- [ ] Team builder with optimal suggestions
- [ ] Export/import team configurations
- [ ] Advanced AI opponent prediction
- [ ] Tournament mode support

## Contributing

This app is based on the comprehensive research document (`pokehelper.txt`) analyzing Pokémon Emerald Rogue v2.0 mechanics and strategies.

---

**Data provided by [PokeAPI](https://pokeapi.co) | Based on Pokémon Emerald Rogue v2.0**
