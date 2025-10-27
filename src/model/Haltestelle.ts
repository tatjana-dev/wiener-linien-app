export interface Haltestelle {
    id: number;          // StopID aus CSV, als Zahl
    diva: number;        // DIVA aus CSV
    name: string;        // StopText (Name der Station)
    gemeinde: string;    // Municipality (z.B. "Wien")
    longitude: number;         // Longitude (x-Koordinate)
    latitude: number;
}