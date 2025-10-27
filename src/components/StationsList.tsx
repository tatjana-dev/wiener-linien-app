import {IonItem, IonLabel, IonList} from "@ionic/react";
import {Haltestelle} from "../model/Haltestelle";

interface Props {
    stations: Haltestelle[];
}

const StationsList: React.FC<Props> = ({stations}) => {

    return (
        <IonList>
            {stations.map(station => (
                <IonItem key={station.id}>
                    <IonLabel> {station.name}</IonLabel>
                </IonItem>
            ))}

        </IonList>
    )
};

export default StationsList;