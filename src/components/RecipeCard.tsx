import './RecipeCard.css';

import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonImg } from '@ionic/react';

interface RecipeCardProps {
    id: string;
    name: string;
    image: string;
    onClick: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({
    id,
    name,
    image,
    onClick,
}) => {

    return (
        <IonCard 
            className="recipe-card" 
            onClick={onClick}>

            <IonImg
                src={image}
                alt={name}
            />

            <IonCardHeader>
                <IonCardTitle>
                    {name}
                </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
                <p>Descubre esta receta en Umamix.</p>
            </IonCardContent>

        </IonCard>
    );
};

export default RecipeCard;