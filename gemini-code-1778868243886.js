const gameGrid = document.getElementById('gameGrid');
const searchBar = document.getElementById('searchBar');
let allGames = [];

// 1. Fetch data from JSON
fetch('games.json')
    .then(response => response.json())
    .then(data => {
        allGames = data;
        displayGames(allGames);
    })
    .catch(err => console.error("Error loading games:", err));

// 2. Function to render games to the page
function displayGames(games) {
    gameGrid.innerHTML = ''; // Clear current grid
    
    games.forEach(game => {
        const card = document.createElement('a');
        card.href = game.url;
        card.className = 'game-card';
        
        card.innerHTML = `
            <img src="${game.thumbnail}" alt="${game.title}">
            <h3>${game.title}</h3>
        `;
        
        gameGrid.appendChild(card);
    });
}

// 3. Search functionality
searchBar.addEventListener('keyup', (e) => {
    const searchString = e.target.value.toLowerCase();
    const filteredGames = allGames.filter(game => {
        return game.title.toLowerCase().includes(searchString);
    });
    displayGames(filteredGames);
});