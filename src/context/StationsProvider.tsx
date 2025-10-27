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

        try {
            const dtos = await fetchStationsFromApi();
            const models = mapDtosToModels(dtos);
            setStations(models);
            await saveStations(models);
        } catch (error) {
            console.error("Fehler beim Aktualisieren der Stationen:", error);
        }
    }

    const init = async () => {
        try {
            await new Promise(r => setTimeout(r, 1000));
            const storedStations = await loadStations();

            if (storedStations.length > 0) {
                setStations(storedStations);
            }else {
                console.log("Keine bereits gespeicherten Stationen gefunden")
            }
            await reloadStations();
        } catch (error) {
            console.error("Fehler beim Initialisieren:", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        init();
    }, []);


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
