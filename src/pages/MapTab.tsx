import {
    IonButton,
    IonContent,
    IonHeader,
    IonPage,
    IonTitle,
    IonToolbar,
    useIonViewDidEnter,
} from '@ionic/react';
import './MapTab.css';
import { useStations } from '../context/StationsProvider';
import {MapContainer, Marker, Popup, TileLayer} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import {useRef, useState} from 'react';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { Geolocation } from '@capacitor/geolocation';
import type { Map as LeafletMap } from 'leaflet';
import { Circle } from 'react-leaflet';


// 🧩 Marker-Fix für Leaflet in React/Ionic
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});



const DEFAULT_CENTER: [number, number] = [48.2082, 16.3738];

const MapTab: React.FC = () => {
    const { stations, isLoading } = useStations();
    const [viewActive, setViewActive] = useState(false);
    const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
    const mapRef = useRef<LeafletMap | null>(null);

    useIonViewDidEnter(() => {
        setViewActive(true); // wichtig für Ionic Tabs
    });


    const getUserLocation = async () => {

        try {
            const currentPosition = await Geolocation.getCurrentPosition();
            const lat = currentPosition.coords.latitude;
            const lng = currentPosition.coords.longitude;

            setUserLocation([lat, lng]);

            console.log("Current Position:", lat, lng);

            if (mapRef.current){
                mapRef.current.setView([lat, lng], 16);
            }
        }catch (error){
            console.log("Standort konnte nicht ermittelt werden", error);
        }
    };



    const validStations = stations.filter(
        (s) => !isNaN(Number(s.latitude)) && !isNaN(Number(s.longitude))
    );

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Map</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                {!viewActive || isLoading ? (
                    <p className="ion-padding">Lade Haltestellen...</p>
                ) : (
                    <div style={{ height: '90%', width: '100%' }}>
                        <MapContainer
                            center={DEFAULT_CENTER}
                            zoom={13}
                            scrollWheelZoom={false}
                            style={{ height: '100%', width: '100%' }}
                            ref={(mapInstance) => {
                                mapRef.current = mapInstance;
                            }}
                            whenReady={() => {
                                mapRef.current?.invalidateSize(); // Sicherheit bei spätem Render
                            }}
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />

                            {validStations.slice(0, 500).map((s) => (
                                <Marker
                                    key={s.id}
                                    position={[Number(s.latitude), Number(s.longitude)]}
                                >
                                    <Popup>
                                        <strong>Haltestelle</strong>
                                        <br />
                                        {s.name}
                                    </Popup>
                                </Marker>
                            ))}
                            {userLocation && (
                                <>
                                    <Marker position={userLocation}>
                                        <Popup>Du bist hier</Popup>
                                    </Marker>
                                    <Circle
                                        center={userLocation}
                                        radius={50} // Radius in Metern – anpassbar!
                                        pathOptions={{
                                            color: 'blue',
                                            fillColor: 'lightblue',
                                            fillOpacity: 0.4,
                                            weight: 1,
                                        }}
                                    />
                                </>
                            )}

                        </MapContainer>
                    </div>
                )}
                <IonButton onClick={getUserLocation}>
                    Mein Standort
                </IonButton>
            </IonContent>
        </IonPage>
    );
};

export default MapTab;