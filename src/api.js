const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Fetch recipes by search query
 * @param {string} query 
 * @returns {Promise<Array>} Array of meals or empty array
 */
export const searchRecipesByName = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error('Error fetching recipes:', error);
    throw error;
  }
};

/**
 * Fetch a single random recipe
 * @returns {Promise<Object>} Single meal object
 */
export const getRandomRecipe = async () => {
  try {
    const response = await fetch(`${BASE_URL}/random.php`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    console.error('Error fetching random recipe:', error);
    throw error;
  }
};

/**
 * Fetch a recipe by its ID
 * @param {string} id 
 * @returns {Promise<Object>} Single meal object
 */
export const getRecipeById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    console.error('Error fetching recipe by ID:', error);
    throw error;
  }
};
