import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRecipeById } from '../api';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';
import { ArrowLeft, Clock, Users, Flame } from 'lucide-react';

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const data = await getRecipeById(id);
        if (data) {
          setRecipe(data);
        } else {
          setError('Recipe not found.');
        }
      } catch (err) {
        setError('Failed to fetch recipe details.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorBanner message={error} />;
  if (!recipe) return <ErrorBanner message="Recipe not found." />;

  // Extract ingredients and measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push({ ingredient, measure });
    }
  }

  // Tags
  const tags = recipe.strTags ? recipe.strTags.split(',') : [];

  return (
    <div className="recipe-details-page">
      <Link to={-1} className="back-link">
        <ArrowLeft size={18} /> Back
      </Link>

      <div className="recipe-details-header">
        <h1 className="recipe-details-title">{recipe.strMeal}</h1>
        <div className="recipe-tags" style={{ marginBottom: '1rem' }}>
          <span className="recipe-tag" style={{ backgroundColor: 'var(--accent-primary)' }}>
            {recipe.strCategory}
          </span>
          <span className="recipe-tag">{recipe.strArea}</span>
          {tags.map(tag => (
            <span key={tag} className="recipe-tag">{tag.trim()}</span>
          ))}
        </div>
      </div>

      <div className="recipe-details-content">
        <div className="recipe-details-main">
          <img 
            src={recipe.strMealThumb} 
            alt={recipe.strMeal} 
            className="recipe-details-img"
          />

          <div className="instructions-section">
            <h2>Instructions</h2>
            <p className="instructions-text">
              {recipe.strInstructions}
            </p>
          </div>
          
          {recipe.strYoutube && (
            <div className="video-section" style={{ marginTop: '3rem' }}>
              <h2>Video Tutorial</h2>
              <div style={{ position: 'relative', paddingTop: '56.25%', marginTop: '1rem' }}>
                <iframe 
                  src={recipe.strYoutube.replace('watch?v=', 'embed/')} 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: 'var(--radius-lg)' }}
                ></iframe>
              </div>
            </div>
          )}
        </div>

        <div className="recipe-details-sidebar">
          <div className="ingredients-section">
            <h2>Ingredients</h2>
            <ul className="ingredients-list">
              {ingredients.map((item, index) => (
                <li key={index} className="ingredient-item">
                  <span className="ingredient-name">{item.ingredient}</span>
                  <span className="ingredient-measure">{item.measure}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
