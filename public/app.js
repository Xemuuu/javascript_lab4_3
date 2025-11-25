const API_URL = 'http://localhost:3000/jokebook';

const getCategoriesBtn = document.getElementById('getCategoriesBtn');
const getRandomJokeBtn = document.getElementById('getRandomJokeBtn');
const categoriesContainer = document.getElementById('categoriesContainer');
const jokeDisplay = document.getElementById('jokeDisplay');

// Fetch categories
getCategoriesBtn.addEventListener('click', async () => {
    try {
        const response = await fetch(`${API_URL}/categories`);
        if (!response.ok) throw new Error('Failed to fetch categories');
        const categories = await response.json();
        displayCategories(categories);
    } catch (error) {
        console.error('Error:', error);
        categoriesContainer.innerHTML = '<p style="color: red;">Błąd pobierania kategorii</p>';
    }
});

function displayCategories(categories) {
    categoriesContainer.innerHTML = '';
    if (categories.length === 0) {
        categoriesContainer.innerHTML = '<p>Brak kategorii</p>';
        return;
    }
    
    categories.forEach(category => {
        const tag = document.createElement('span');
        tag.className = 'category-tag';
        tag.textContent = category;
        categoriesContainer.appendChild(tag);
    });
}

// Fetch random joke
getRandomJokeBtn.addEventListener('click', async () => {
    try {
        const catResponse = await fetch(`${API_URL}/categories`);
        if (!catResponse.ok) throw new Error('Failed to fetch categories for random selection');
        const categories = await catResponse.json();
        
        if (categories.length === 0) {
            jokeDisplay.innerHTML = '<p>Brak kategorii do wyboru żartu.</p>';
            return;
        }

        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        
        const jokeResponse = await fetch(`${API_URL}/joke/${randomCategory}`);
        if (!jokeResponse.ok) throw new Error('Failed to fetch joke');
        const joke = await jokeResponse.json();
        
        displayJoke(joke);
    } catch (error) {
        console.error('Error:', error);
        jokeDisplay.innerHTML = '<p style="color: red;">Błąd pobierania żartu</p>';
    }
});

function displayJoke(joke) {
    jokeDisplay.innerHTML = `
        <div class="joke-text">${joke.joke}</div>
        <div class="joke-response">${joke.response}</div>
    `;
}
