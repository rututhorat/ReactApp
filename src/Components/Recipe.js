import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import "./Recipe.css";

const Recipe = () => {
    const [data, setData] = useState(null);
    const { mealid } = useParams();

    useEffect(() => {
        const myFun = async () => {
            const get = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`);
            const jsonData = await get.json();
            setData(jsonData.meals[0]);
        };
        myFun();
    }, [mealid]);

    return (
        <>
            {!data ? (
                <p>Loading recipe...</p>
            ) : (
                <div className='msg'>
                    <img src={data.strMealThumb} alt={data.strMeal}/>
                    <div className='info'>
                        <h1>Recipe Details</h1>

                        <button>{data.strMeal}</button>


                        {data.strYoutube && (
                            <a 
                                href={data.strYoutube} 
                                target="_blank" 
                                rel="noopener noreferrer"
                            >
                                <button className="yt-btn">Watch on YouTube</button>
                            </a>
                        )}

                        <h3>Instructions:</h3>
                        <p>{data.strInstructions}</p>
                    </div>
                </div>
            )}
        </>
    );
};

export default Recipe;
