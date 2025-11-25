import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Category.css";


const Category = () => {
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);

  // Fetch all categories
  const loadCategories = async () => {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    const data = await res.json();
    setCategories(data.categories);
  };

  // Fetch meals under selected category
  const getMealsByCategory = async (category) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    const data = await res.json();
    setMeals(data.meals);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <>
      <h1 style={{ textAlign: "center" }}>Browse Categories</h1>

      {/* Category buttons */}
      <div className="category-container">
        {categories.map((item) => (
          <button
            key={item.idCategory}
            className="cat-btn"
            onClick={() => getMealsByCategory(item.strCategory)}
          >
            {item.strCategory}
          </button>
        ))}
      </div>

      {/* Meals list after selecting category */}
      <div className="meal-list">
        {meals.map((m) => (
          <div className="meal-card" key={m.idMeal}>
            <img src={m.strMealThumb} alt={m.strMeal} />
            <h3>{m.strMeal}</h3>
            <NavLink to={`/${m.idMeal}`}>
              <button>Recipe</button>
            </NavLink>
          </div>
        ))}
      </div>
    </>
  );
};

export default Category;
