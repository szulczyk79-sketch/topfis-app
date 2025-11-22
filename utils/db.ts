import { GeneratedImage } from '../types';

const DB_NAME = 'GeminiGalleryDB';
const DB_VERSION = 2; // Version erhöht, um Update zu erzwingen
const STORE_NAME = 'images';

export const initDB = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    // Check if IndexedDB is supported
    if (!window.indexedDB) {
        reject('IndexedDB wird von diesem Browser nicht unterstützt.');
        return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
        console.error("IndexedDB Fehler:", (event.target as IDBOpenDBRequest).error);
        reject('Fehler beim Öffnen der Datenbank');
    };

    request.onsuccess = () => {
      resolve();
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
};

export const saveImageToDB = (image: GeneratedImage): Promise<void> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const putRequest = store.put(image);
      
      // Wichtig: Wir warten auf den Abschluss der gesamten Transaktion, nicht nur des Requests
      transaction.oncomplete = () => resolve();
      
      transaction.onerror = (event) => {
          console.error("Transaktionsfehler:", event);
          reject('Fehler beim Schreiben in die Datenbank');
      };
      
      putRequest.onerror = (event) => {
          console.error("Put Fehler:", event);
          reject('Fehler beim Speichern des Bildes');
      };
    };
    
    request.onerror = () => reject('Datenbank konnte nicht geöffnet werden');
  });
};

export const getImagesFromDB = (): Promise<GeneratedImage[]> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onsuccess = () => {
      const db = request.result;
      try {
          const transaction = db.transaction(STORE_NAME, 'readonly');
          const store = transaction.objectStore(STORE_NAME);
          const getAllRequest = store.getAll();

          getAllRequest.onsuccess = () => {
            const items = getAllRequest.result as GeneratedImage[];
            if (items) {
                // Sort by date desc (newest first)
                items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                resolve(items);
            } else {
                resolve([]);
            }
          };
          getAllRequest.onerror = () => reject('Fehler beim Laden der Bilder');
      } catch (e) {
          // Falls der Store nicht existiert (z.B. bei Versionskonflikten)
          console.error(e);
          resolve([]);
      }
    };
    
    request.onerror = (event) => {
        console.error("Fehler beim Öffnen für Lesevorgang:", event);
        reject('Datenbank konnte nicht geöffnet werden');
    };
  });
};

export const deleteImageFromDB = (id: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const deleteRequest = store.delete(id);

      transaction.oncomplete = () => resolve();
      deleteRequest.onerror = () => reject('Fehler beim Löschen');
    };
    request.onerror = () => reject('Datenbank konnte nicht geöffnet werden');
  });
};