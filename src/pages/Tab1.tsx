import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonModal,
  IonButton,
} from '@ionic/react';

import useFetchMeals from '../hooks/useFetchMeals';

import useFavorites from '../hooks/useFavorites';

import { useState } from 'react';

import RecipeCard from '../components/RecipeCard';

import useFetchMealDetails from '../hooks/useFetchMealDetails';

import './Tab1.css';

const Tab1: React.FC = () => {

  const [currentPage, setCurrentPage] = useState(1);

  const { meals, loading, error } = useFetchMeals();

  const {
    addFavorite,
    removeFavorite,
    isFavorite
  } = useFavorites();

  const [selectedMealId, setSelectedMealId] = useState<string | null>(null);

  const {
    meal,
    loading: detailLoading,
    error: detailError
  } = useFetchMealDetails(selectedMealId);

  const recipesPerPage = 5;

  const totalPages = Math.ceil(meals.length / recipesPerPage);

  const startIndex = (currentPage - 1) * recipesPerPage;

  const currentMeals = meals.slice(
    startIndex,
    startIndex + recipesPerPage
  );


  return (
    <IonPage>

      <IonHeader>
        <IonToolbar>
          <IonTitle>UMAMIX</IonTitle>
        </IonToolbar>
      </IonHeader>


      <IonContent fullscreen>

        <div className="umamix-header">

          <h1>UMAMIX</h1>

          <p>
            Descubre recetas, explora nuevos sabores
            y encuentra algo delicioso para preparar.
          </p>


          {loading && <p>Cargando recetas...</p>}

          {error && <p>{error}</p>}


          {!loading && !error && (

            <div>

              <p>
                Recetas encontradas: {meals.length}
              </p>


              {/* RECETAS */}

              {currentMeals.map((meal) => (

                <RecipeCard
                  key={meal.idMeal}
                  id={meal.idMeal}
                  name={meal.strMeal}
                  image={meal.strMealThumb}
                  onClick={() => setSelectedMealId(meal.idMeal)}
                />

              ))}


              {/* PAGINACIÓN */}

              <div className="pagination">

                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  ← Anterior
                </button>


                <span>
                  {currentPage} / {totalPages}
                </span>


                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Siguiente →
                </button>

              </div>


              {/* MODAL DE DETALLES */}

              <IonModal
                isOpen={selectedMealId !== null}
                onDidDismiss={() => setSelectedMealId(null)}
              >

                <IonHeader>

                  <IonToolbar>

                    <IonTitle>
                      Detalle de receta
                    </IonTitle>

                  </IonToolbar>

                </IonHeader>


                <IonContent className="ion-padding">

                  {/* Cargando */}

                  {detailLoading && (
                    <p>
                      Cargando detalles de la receta...
                    </p>
                  )}


                  {/* Error */}

                  {detailError && (
                    <p>
                      {detailError}
                    </p>
                  )}


                  {/* INFORMACIÓN DE LA RECETA */}

                  {meal && (

                    <div className="recipe-detail">


                      {/* Imagen */}

                      <img
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        className="recipe-detail-image"
                      />


                      {/* Nombre */}

                      <h2>
                        {meal.strMeal}
                      </h2>


                      {/* Información básica */}

                      <p>
                        <strong>Categoría:</strong>{' '}
                        {meal.strCategory}
                      </p>


                      <p>
                        <strong>Origen:</strong>{' '}
                        {meal.strArea}
                      </p>


                      {/* Ingredientes */}

                      <h3>
                        Ingredientes
                      </h3>


                      <ul>

                        {Array.from(
                          { length: 20 },
                          (_, index) => {

                            const ingredient =
                              meal[`strIngredient${index + 1}`];

                            const measure =
                              meal[`strMeasure${index + 1}`];


                            if (!ingredient) {
                              return null;
                            }


                            return (

                              <li key={index}>

                                {measure}{' '}
                                {ingredient}

                              </li>

                            );

                          }
                        )}

                      </ul>


                      {/* Preparación */}

                      <h3>
                        Preparación
                      </h3>


                      <p className="recipe-instructions">
                        {meal.strInstructions}
                      </p>

                      <IonButton
                        expand="block"
                        onClick={() => {

                          if (isFavorite(meal.idMeal)) {

                            removeFavorite(meal.idMeal);

                          } else {

                            addFavorite({
                              idMeal: meal.idMeal,
                              strMeal: meal.strMeal,
                              strMealThumb: meal.strMealThumb,
                            });

                          }

                        }}
                      >
                        {isFavorite(meal.idMeal)
                          ? '❤️ Quitar de favoritos'
                          : '♡ Guardar en favoritos'
                        }
                      </IonButton>


                      {/* Cerrar */}

                      <IonButton
                        expand="block"
                        onClick={() => setSelectedMealId(null)}
                      >
                        Cerrar
                      </IonButton>


                    </div>

                  )}

                </IonContent>

              </IonModal>


            </div>

          )}

        </div>

      </IonContent>

    </IonPage>
  );
};


export default Tab1;