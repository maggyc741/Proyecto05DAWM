import { useEffect, useState } from 'react';
import type { Meal } from '../types/MealTypes';

const URL =
  'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood';

export default function useFetchMeals() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        setLoading(true);

        const response = await fetch(URL);

        if (!response.ok) {
          throw new Error('No se pudieron obtener las recetas');
        }

        const data = await response.json();

        setMeals(data.meals ?? []);
      } catch (error) {
        setError('Ocurrió un error al obtener las recetas');
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, []);

  return {
    meals,
    loading,
    error,
  };
}