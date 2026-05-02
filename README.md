# RecipeFinder

## Project Description
RecipeFinder is a modern, responsive React application built to help users discover and explore delicious recipes from around the world. It provides a dynamic and intuitive user interface with features like searching for recipes by name, viewing detailed cooking instructions and ingredients, and discovering a random "Recipe of the Day". 

This project demonstrates core React concepts including:
- **Component structure and reuse**: Extensively using reusable UI elements like `RecipeCard`, `Navbar`, and `Loader`.
- **Asynchronous fetching**: Handling API requests with the Fetch API and displaying loading/error states gracefully.
- **Controlled components**: Managing form inputs for search functionality.
- **State management**: Utilizing React hooks (`useState`, `useEffect`) to manage application state.
- **UI design and navigation**: Using React Router for seamless single-page application navigation and Vanilla CSS for a premium dark-mode aesthetic.

## Setup Instructions
To run this project locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone <your-github-repo-url>
   ```
2. Navigate into the project directory:
   ```bash
   cd recipe-finder
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

## API Used and Endpoints
This project uses **The MealDB API**, a free, public API that provides a vast database of culinary recipes.

### Endpoints Used:
- **Search Recipe by Name**: 
  `https://www.themealdb.com/api/json/v1/1/search.php?s={query}`
  Used to fetch search results when the user submits a query.
- **Lookup Full Recipe Details by ID**: 
  `https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}`
  Used to fetch detailed instructions, ingredients, and measures for a specific recipe.
- **Lookup a Single Random Meal**: 
  `https://www.themealdb.com/api/json/v1/1/random.php`
  Used on the Home page to feature a random "Recipe of the Day".

## Challenges and Known Bugs
- **Challenge - Data Formatting**: The MealDB API returns ingredients and measures as separate, numbered keys (e.g., `strIngredient1`, `strMeasure1` up to 20). Parsing this into a clean, iterable array for rendering required custom logic in the `RecipeDetails` component.
- **Challenge - Asynchronous State Management**: Properly handling loading states, error states, and empty result sets during network requests required careful orchestration of `useState` and `useEffect`.
- **Known Bug - YouTube Embeds**: Some recipes in the database do not have a valid YouTube link (`strYoutube`), or they have a format that cannot be directly embedded without transformation. The app currently attempts to replace `watch?v=` with `embed/` to render iframes, which works for most but may fail on edge cases.
- **Known Bug - Empty State on Random Recipe**: Very rarely, the API might timeout or fail to return a random recipe. The app displays an error banner when this occurs, but it doesn't automatically retry the fetch.
