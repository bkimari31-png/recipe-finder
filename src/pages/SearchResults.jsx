import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchRecipesByName } from '../api';
import RecipeCard from '../components/RecipeCard';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';
import { SearchX } from 'lucide-react';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) {
        setRecipes([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const results = await searchRecipesByName(query);
        setRecipes(results);
        setError(null);
      } catch (err) {
        setError('Failed to fetch search results. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="search-results-page">
      <h2 className="section-title" style={{ marginBottom: '2rem' }}>
        Search Results for "{query}"
      </h2>

      {loading && <Loader />}
      {error && <ErrorBanner message={error} />}

      {!loading && !error && recipes.length === 0 && (
        <div className="empty-state">
          <SearchX className="icon" />
          <h3>No recipes found</h3>
          <p>We couldn't find any recipes matching "{query}". Try another search term.</p>
        </div>
      )}

      {!loading && !error && recipes.length > 0 && (
        <div className="recipe-grid">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
