import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

import './Tab2.css';

import useFavorites from '../hooks/useFavorites';

import RecipeCard from '../components/RecipeCard';

const Tab2: React.FC = () => {

  const {
    favorites,
  } = useFavorites();


  return (
    <IonPage>

      <IonHeader>
        <IonToolbar>
          <IonTitle>Mis favoritos</IonTitle>
        </IonToolbar>
      </IonHeader>


      <IonContent fullscreen>

        <div className="favorites-container">

          <h1>❤️ Mis recetas favoritas</h1>

          <p>
            Aquí encontrarás las recetas que has guardado
            en Umamix.
          </p>


          {favorites.length === 0 && (

            <div className="no-favorites">

              <h2>
                Aún no tienes favoritos
              </h2>

              <p>
                Explora nuestras recetas y guarda
                las que más te gusten.
              </p>

            </div>

          )}


          {favorites.length > 0 && (

            <div>

              <p>
                Tienes {favorites.length} receta
                {favorites.length !== 1 ? 's' : ''} guardada
                {favorites.length !== 1 ? 's' : ''}.
              </p>


              {favorites.map((meal) => (

                <RecipeCard
                  key={meal.idMeal}
                  id={meal.idMeal}
                  name={meal.strMeal}
                  image={meal.strMealThumb}
                  onClick={() => {
                    console.log(
                      'Receta seleccionada:',
                      meal.idMeal
                    );
                  }}
                />

              ))}

            </div>

          )}

        </div>

      </IonContent>

    </IonPage>
  );
};


export default Tab2;