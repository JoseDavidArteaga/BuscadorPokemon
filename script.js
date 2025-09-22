const pokemonInput = document.getElementById('pokemon-input');
const searchBtn = document.getElementById('search-btn');
const pokemonInfo = document.getElementById('pokemon-info');

searchBtn.addEventListener('click', () => {
    const pokemonName = pokemonInput.value.toLowerCase().trim();
    if (pokemonName === '') {
        alert('Por favor, ingresa un nombre o ID de Pokémon.');
        return;
    }
    fetchPokemon(pokemonName);
});

async function fetchPokemon(name) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!response.ok) {
            throw new Error('Pokémon no encontrado.');
        }
        const data = await response.json();
        displayPokemon(data);
    } catch (error) {
        pokemonInfo.innerHTML = `<p class="error">${error.message}</p>`;
    }
}

function displayPokemon(pokemon) {
    const types = pokemon.types.map(typeInfo => typeInfo.type.name).join(', ');
    const abilities = pokemon.abilities.map(abilityInfo => abilityInfo.ability.name).join(', ');
    const stats = pokemon.stats.map(statInfo => `<li>${statInfo.stat.name}: ${statInfo.base_stat}</li>`).join('');

    pokemonInfo.innerHTML = `
        <h2>${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        <p><strong>ID:</strong> #${pokemon.id}</p>
        <p><strong>Tipos:</strong> ${types}</p>
        <p><strong>Habilidades:</strong> ${abilities}</p>
        <h3>Estadísticas Base</h3>
        <ul>
            ${stats}
        </ul>
    `;
}