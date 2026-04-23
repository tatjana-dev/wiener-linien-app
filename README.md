# Wiener Linien App

Cross-Platform App entwickelt mit React, Ionic und Capacitor.

Die App ermöglicht das Anzeigen von Haltestellen der Wiener Linien, inklusive Kartenansicht und Standortfunktion.  
Die Daten werden von einer externen API geladen, verarbeitet und lokal gespeichert, um eine schnelle Nutzung auch bei erneutem Start zu ermöglichen.

Dieses Projekt wurde mit Fokus auf Datenfluss, Kartenintegration und Cross-Platform-Struktur umgesetzt.

---

## Funktionen

- Anzeigen von Haltestellen
- Sortierung der Haltestellenliste
- Kartenansicht mit Marker-Darstellung (Leaflet)
- Anzeige des aktuellen Standorts
- lokale Zwischenspeicherung geladener Daten
- automatische Aktualisierung von API-Daten
- Tab-basierte Navigation

---

## Technologien

- React
- TypeScript
- Ionic (UI Framework)
- Capacitor (Cross-Platform Deployment)
- Leaflet (Kartenintegration)
- React Context (State Management)
- REST API
- Local Storage

---

## Beschreibung

Die App lädt Haltestellendaten aus einer externen API, verarbeitet diese und stellt sie in einer Listen- und Kartenansicht dar. Bereits geladene Daten werden lokal gespeichert und beim erneuten Start wiederverwendet, um eine schnelle Anzeige zu ermöglichen.

Für die Datenverarbeitung wird zwischen API-Struktur (DTO) und internem Datenmodell unterschieden. Ein zentraler Provider verwaltet den App-Zustand und koordiniert das Laden, Aktualisieren und Speichern der Daten.

Die Haltestellen können sowohl in einer Liste als auch auf einer Karte visualisiert werden. Die Integration von Geolocation ermöglicht die Darstellung des eigenen Standorts innerhalb der Kartenansicht.

Die Navigation erfolgt über eine Tab-Bar zwischen Liste, Karte und Profil/Informationen.

---

## Architektur & Datenfluss

Die Anwendung trennt API-Struktur (DTO), internes Datenmodell und UI klar voneinander. API-Daten werden in ein internes Modell überführt und zentral über einen React Context verwaltet.

Beim Start werden zunächst lokal gespeicherte Daten geladen und angezeigt. Anschließend werden aktuelle Daten aus der API abgerufen, verarbeitet und der Zustand aktualisiert. Die neuen Daten werden wiederum lokal gespeichert.

Dieser Ansatz ermöglicht eine klare Datenflussstruktur sowie eine Kombination aus schneller Anzeige und aktuellen Daten.

---

## Projektstruktur

```text
src/
  components/           Wiederverwendbare UI-Komponenten
  context/              Globaler State (StationsProvider)
  dto/                  API-Datenstrukturen
  model/                Interne Datenmodelle
  services/             API- und Storage-Logik
  pages/                Screens (Tabs)
  App.tsx               Einstiegspunkt

android/                Android (Capacitor)
ios/                    iOS (Capacitor)
capacitor.config.ts     Capacitor Konfiguration
```

## Screenshots


<p align="center">
  <b>iOS</b><br/>
  <img src="screenshots/ios/list.png" width="250"/>
<img src="screenshots/ios/map.png" width="250"/>
<img src="screenshots/ios/location.png" width="250"/>
<img src="screenshots/ios/permission.png" width="250"/>
<img src="screenshots/ios/about.png" width="250"/>

<br/><br/>

<b>Android</b><br/>
<img src="screenshots/android/list.png" width="250"/>
<img src="screenshots/android/map.png" width="250"/>
<img src="screenshots/android/info.png" width="250"/>
<img src="screenshots/android/location.png" width="250"/>
<img src="screenshots/android/permission.png" width="250"/>
</p>

---

## Voraussetzungen

- Node.js
- npm
- Ionic CLI
- Android Studio
- Xcode (macOS)

---

## Projekt starten

```bash
npm install
npm run dev
```
## Mobile Deployment

```bash
npm run build
npx cap sync
npx cap open android
# oder
npx cap open ios
```

## Learnings

- Strukturierung von Anwendungen mit klarer Trennung von API, Modell und UI
- Umsetzung eines zentralen State-Managements mit React Context
- Integration von Karten (Leaflet) in eine mobile App
- Umgang mit lokalen Daten und API-Updates  

## Hinweise

- Die App verwendet eine externe API für Haltestellendaten (Wiener Linien / Open Data Wien)
- Kartenintegration basiert auf [Leaflet](https://leafletjs.com/)
- Daten werden lokal zwischengespeichert und bei erneutem Start wiederverwendet
- Kartenansicht und Geolocation benötigen entsprechende Berechtigungen bzw. Gerätesupport
