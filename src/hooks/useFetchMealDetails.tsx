import { useEffect, useState } from 'react';

interface MealDetail {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  [key: string]: string | null;
}

const useFetchMealDetails = (mealId: string | null) => {
  const [meal, setMeal] = useState<MealDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!mealId) return;

    const fetchMealDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
        );

        if (!response.ok) {
          throw new Error('No se pudieron obtener los detalles de la receta.');
        }

        const data = await response.json();

        setMeal(data.meals ? data.meals[0] : null);
      } catch (err) {
        setError('No se pudieron cargar los detalles de la receta.');
      } finally {
        setLoading(false);
      }
    };

    fetchMealDetails();
  }, [mealId]);

  return { meal, loading, error };
};

export default useFetchMealDetails;