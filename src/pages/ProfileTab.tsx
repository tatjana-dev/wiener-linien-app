/* PROFILE TAG
Fill the Profile tab with information about the app and the developer
Version from package.json
Read the package.json and do not copy the content
Information about the developer (can be fake data)
Name, address
Address should be shown on a map on the profile tab
 */
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// 🧩 Fix für fehlende Marker-Icons (vor React-Imports!)
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

import {IonContent, IonHeader, IonPage, IonText, IonTitle, IonToolbar, useIonViewDidEnter} from '@ionic/react';
import './ProfileTab.css';
import 'leaflet/dist/leaflet.css';
import packageJson from '../../package.json';
import {Marker, Popup, TileLayer, useMap} from 'react-leaflet'
import { MapContainer } from 'react-leaflet'
import {useEffect, useRef} from "react";

const ProfileTab: React.FC = () => {

    const appAndDeveloperInfo = {
        app: packageJson.name,
        version: packageJson.version,
        developerName: "Tatjana",
        address: "A - 1200 Wien, Höchstädtplatz 6",
        position: [48.23894, 16.37864] as [number, number]
    }

    const ResizeMapOnViewEnter = () => {
        const map = useMap();
        const resizedRef = useRef(false);

        useIonViewDidEnter(() => {
            // Nur einmal ausführen
            if (!resizedRef.current) {
                map.invalidateSize();
                resizedRef.current = true;
            }
        });

        return null;
    };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
        <IonContent fullscreen>
            <IonText>
                <div className="ion-padding">
                    <h1>About</h1>
                    <h2>App: {packageJson.name}</h2>
                    <p>Version: {packageJson.version}</p>
                    <p>Name: {appAndDeveloperInfo.developerName}</p>
                    <p>Adresse: {appAndDeveloperInfo.address}</p>
                </div>
            </IonText>
            <div
                style={{
                    height: "300px",
                    width: "100%",
                    borderRadius: "12px",
                    overflow: "hidden",
                    marginTop: "1rem"
                }}
            >
                <MapContainer
                    center={appAndDeveloperInfo.position}
                    zoom={17}
                    scrollWheelZoom={false}
                    style={{height: "100%", width: "100%"}}
                >
                    <ResizeMapOnViewEnter/>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={appAndDeveloperInfo.position}>
                        <Popup>
                            <strong>Adresse</strong> <br/> {appAndDeveloperInfo.address}
                        </Popup>
                    </Marker>
                </MapContainer>
            </div>
        </IonContent>
    </IonPage>
  );
};

export default ProfileTab;
