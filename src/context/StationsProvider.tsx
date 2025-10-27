import {Haltestelle} from "../model/Haltestelle";
import {createContext, useContext, useEffect, useState} from "react";
import {fetchStationsFromApi} from "../services/WienerLinienApi";
import {mapDtosToModels} from "../services/HaltestelleMapper";
import {loadStations, saveStations} from "../services/storageService";

type StationContextType = {
    stations: Haltestelle[];
    isLoading: boolean;
    reloadStations: () => Promise<void>;
}

const StationContext = createContext<StationContextType | undefined>(undefined);

export const StationsProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
    const [stations, setStations] = useState<Haltestelle[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const reloadStations = async () => {
        console.log("🔁 reloadStations() gestartet");
        try {
            const dtos = await fetchStationsFromApi();
            console.log("🌐 API erfolgreich, Anzahl DTOs:", dtos.length);
            const models = mapDtosToModels(dtos);
            console.log("🗺️ Mapping erfolgreich, Anzahl Modelle:", models.length);
            setStations(models);
            await saveStations(models);
            console.log("💾 Stationen gespeichert");
        } catch (error) {
            console.error("Fehler beim Aktualisieren der Stationen:", error);
        }
    }

    const init = async () => {
        console.log("🟢 init() gestartet");
        try {
            console.log("⏳ Warte auf Capacitor Storage...");
            await new Promise(r => setTimeout(r, 1000));
            console.log("📦 Lese gespeicherte Stationen...");
            const storedStations = await loadStations();
            console.log("📦 loadStations() erfolgreich, Anzahl:", storedStations.length);

            if (storedStations.length > 0) {
                console.log("✅ Lade gespeicherte Stationen ins State");
                setStations(storedStations);
            }else {
                console.log("Keine bereits gespeicherten Stationen gefunden")
            }
            await reloadStations();
            console.log("✅ reloadStations() abgeschlossen");
        } catch (error) {
            console.error("Fehler beim Initialisieren:", error);
        } finally {
            setIsLoading(false);
            console.log("🏁 init() fertig");
        }
    }

    useEffect(() => {
        console.log("🚀 useEffect() -> init()");
        init();
    }, []);

    console.log("🧩 RENDER StationsProvider:", {
        stationsCount: stations.length,
        isLoading,
    });
    return (
        <StationContext.Provider value={{stations, isLoading, reloadStations}}>
            {children}
        </StationContext.Provider>
    );
}

export const useStations = () => {
    const context = useContext(StationContext);
    if (!context) throw new Error("useStations must be used within StationsProvider");
    return context;
};
