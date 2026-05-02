import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRandomRecipe } from '../api';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';
import { Search, ChefHat, Star } from 'lucide-react';

const Home = () => {
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const recipe = await getRandomRecipe();
        setFeatured(recipe);
        setError(null);
      } catch (err) {
        setError('Failed to load featured recipe.');
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="home-page">
      <section className="hero">
        <h1 className="hero-title">Discover Delicious Recipes</h1>
        <p className="hero-subtitle">
          Find the perfect meal from our extensive collection of recipes from around the world.
        </p>
        
        <form onSubmit={handleSearch} className="search-form">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            className="search-input"
            style={{ padding: '1rem 1rem 1rem 3rem', fontSize: '1.1rem' }}
            placeholder="Search for a meal (e.g. Pasta)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
      </section>

      <section className="featured-recipe-container">
        <h2 className="section-title">
          <Star className="icon" /> Recipe of the Day
        </h2>
        
        {loading && <Loader />}
        {error && <ErrorBanner message={error} />}
        
        {!loading && !error && featured && (
          <div className="featured-recipe">
            <img 
              src={featured.strMealThumb} 
              alt={featured.strMeal} 
              className="featured-recipe-img"
              loading="lazy"
            />
            <div className="featured-recipe-content">
              <span className="recipe-category">{featured.strCategory} • {featured.strArea}</span>
              <h3 className="featured-recipe-title">{featured.strMeal}</h3>
              <p className="featured-recipe-desc">
                {featured.strInstructions}
              </p>
              <Link to={`/recipe/${featured.idMeal}`} className="btn-primary">
                <ChefHat size={18} /> View Recipe
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
