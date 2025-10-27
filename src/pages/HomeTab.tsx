/* HOME TAB
The Home Tab should display the Wiener Linien stations in a list
Use the .csv file from https://www.wienerlinien.at/ogd_realtime/doku/ogd/wienerlinien-ogd-haltepunkte.csv
Do not copy it to the IDE
Save the data to the device and load it when starting the application
During startup fetch the stations and replace the data
The list should be sortable by name or position
 */

import {
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonPage,
    IonText,
    IonTitle,
    IonToggle,
    IonToolbar
} from '@ionic/react';
import './HomeTab.css';
import {useStations} from "../context/StationsProvider";
import StationsList from "../components/StationsList";
import {useState} from "react";


const HomeTab: React.FC = () => {
    const {stations, isLoading} = useStations();
    const [sorted, setSorted] = useState(false);

    const sortedStations = [...stations];

    if(sorted){
        sortedStations.sort((a, b) => {
            const aName = a.name.split(',')[0].trim();
            const bName = b.name.split(',')[0].trim();
            return aName.localeCompare(bName);
        });
    }

    console.log("Stations aus useStations:", stations.length, stations.slice(0, 5));

    /*
        console.log("Sorted is:", sorted);
        console.log("Station list:", sortedStations.map(s => s.name));

     */

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Home</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <div className="ion-padding">
                    <h1 className="ion-no-margin">Wiener Linien Haltestellen</h1>
                </div>
                {isLoading ? (
                    <IonLabel>Lade Stationen...</IonLabel>
                ) : (
                    <>
                        <IonToggle checked={sorted} onIonChange={(e) => {setSorted(e.detail.checked)}} aria-label="Primary toggle" color="primary" labelPlacement="stacked"
                                   enableOnOffLabels={true}>Alphabetisch </IonToggle>
                        <StationsList stations={sortedStations}></StationsList>
                    </>
                )}
            </IonContent>
        </IonPage>
    );
};

export default HomeTab;
