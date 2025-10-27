import {Drivers, Storage} from "@ionic/storage";
import { Haltestelle } from '../model/Haltestelle';

let _storage: Storage | null = null;


const getStorage = async (): Promise<Storage> => {
    if (_storage) {
        console.log("📦 getStorage(): Reuse existing instance");
        return _storage;
    }

    console.log("📦 getStorage(): Creating new storage instance...");
    const storage = new Storage({
        name: "wiener_linien_db",
        driverOrder: [Drivers.IndexedDB, Drivers.LocalStorage],
    });
    try{
        await storage.create();
        const driver = await storage.driver;
        console.log("🚀 Aktiver Storage-Treiber:", driver);
    }catch(error){
        console.error("❌ Fehler beim Storage.create():", error);
        throw error;
    }

    _storage = storage;
    return storage;

};

export const saveStations = async (data : Haltestelle[]) => {
    const storage = await getStorage();
    await storage.set('stations', data);
}

export const loadStations = async () : Promise<Haltestelle[]> => {
    const storage = await getStorage();
    const stations = await storage.get('stations');
    return (stations as Haltestelle[]) || [];
}