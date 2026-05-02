import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const RecipeCard = ({ recipe }) => {
  return (
    <Link to={`/recipe/${recipe.idMeal}`} className="recipe-card">
      <div className="recipe-card-img-container">
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal} 
          className="recipe-card-img" 
          loading="lazy"
        />
      </div>
      <div className="recipe-card-content">
        <span className="recipe-category">{recipe.strCategory}</span>
        <h3 className="recipe-title">{recipe.strMeal}</h3>
        <div className="recipe-card-footer">
          <div className="recipe-area">
            <MapPin size={14} />
            {recipe.strArea}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
