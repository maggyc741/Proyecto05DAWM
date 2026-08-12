import { useState } from 'react';

export interface FavoriteMeal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

const useFavorites = () => {

  const [favorites, setFavorites] = useState<FavoriteMeal[]>(() => {

    const savedFavorites = localStorage.getItem('umamix-favorites');

    return savedFavorites
      ? JSON.parse(savedFavorites)
      : [];
  });


  const addFavorite = (meal: FavoriteMeal) => {

    const updatedFavorites = [
      ...favorites,
      meal
    ];

    setFavorites(updatedFavorites);

    localStorage.setItem(
      'umamix-favorites',
      JSON.stringify(updatedFavorites)
    );
  };


  const removeFavorite = (idMeal: string) => {

    const updatedFavorites = favorites.filter(
      (meal) => meal.idMeal !== idMeal
    );

    setFavorites(updatedFavorites);

    localStorage.setItem(
      'umamix-favorites',
      JSON.stringify(updatedFavorites)
    );
  };


  const isFavorite = (idMeal: string) => {

    return favorites.some(
      (meal) => meal.idMeal === idMeal
    );

  };


  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
};


export default useFavorites;