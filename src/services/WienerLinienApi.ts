import {HaltestelleDto} from "../dto/HaltestelleDto";
import { CapacitorHttp } from '@capacitor/core';


export const fetchStationsFromApi = async () => {
    /*
        const isDev = import.meta.env.MODE === 'development';

        const url = isDev
            ? '/wienerlinien'
            : 'https://www.wienerlinien.at/ogd_realtime/doku/ogd/wienerlinien-ogd-haltepunkte.csv';

        const response = await fetch(url);
        const responseText = await response.text();

        console.log('responseText:', responseText.slice(0, 200));

        const lines = responseText.trim().split('\n');
        const headers = lines[0].split(';');

        const dtos : HaltestelleDto[] = lines.slice(1).map((line) => {
            const values = line.split(';');
            const object : Record<string, string> = {};

            headers.forEach((header, i) => {
                object[header] = values[i];
            });

            return object as unknown as HaltestelleDto;
        });

        console.log('✅ Parsed data:', dtos.slice(0, 3)); // Vorschau: erste 3 Einträge
        return dtos;

     */

    const isDev = import.meta.env.MODE === "development";

    const url = isDev
        ? "/wienerlinien"
        : "https://www.wienerlinien.at/ogd_realtime/doku/ogd/wienerlinien-ogd-haltepunkte.csv";

    try {
        // 🧠 In Entwicklung (Browser - localhost): fetch, auf Gerät: CapacitorHttp
        let responseText: string;

        if (isDev) {
            // Browser (Proxy kann CORS umgehen)
            const response = await fetch(url);
            responseText = await response.text();
        } else {
            // Gerät/Emulator (kein Proxy, daher native HTTP-Anfrage)
            const options = {
                url,
                headers: {
                    Accept: 'text/plain',
                },
            }
            const response = await CapacitorHttp.get(options);
            responseText = response.data
        }



        console.log("responseText:", responseText.slice(0, 200));

        // CSV → Array of Objects
        const lines = responseText.trim().split("\n");
        const headers = lines[0].split(";");

        const dtos: HaltestelleDto[] = lines.slice(1).map((line) => {
            const values = line.split(";");
            const object: Record<string, string> = {};
            headers.forEach((header, i) => (object[header.trim()] = values[i]?.trim()));
            return object as unknown as HaltestelleDto;
        });

        console.log("✅ Parsed data:", dtos.slice(0, 30));
        return dtos;
    } catch (error) {
        console.error("❌ Fehler beim Laden der Stationen:", error);
        return [];
    }


};