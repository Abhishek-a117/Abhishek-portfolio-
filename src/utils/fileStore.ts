/**
 * Persistent browser IndexedDB storage for user-uploaded images, project files, and Resume PDFs.
 * Keeps large binary files across page reloads without hitting localStorage size limits.
 */

export interface StoredUploadedFile {
  key: string;
  name: string;
  type: string;
  blob: Blob;
  updatedAt: number;
}

const DB_NAME = 'abhishek_portfolio_files_db';
const STORE_NAME = 'files';
const DB_VERSION = 1;

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB is unavailable'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open database'));
  });
}

export async function saveFileToStore(key: string, file: File): Promise<StoredUploadedFile> {
  const db = await openDatabase();
  const record: StoredUploadedFile = {
    key,
    name: file.name,
    type: file.type || 'application/octet-stream',
    blob: file,
    updatedAt: Date.now(),
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(record);
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => reject(tx.error || new Error('Failed to save file'));
  });
}

export async function getAllFilesFromStore(): Promise<StoredUploadedFile[]> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as StoredUploadedFile[]) || []);
      req.onerror = () => reject(req.error || new Error('Failed to read files'));
    });
  } catch {
    return [];
  }
}

export async function deleteFileFromStore(key: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('Failed to delete file'));
    });
  } catch {
    // Ignore cleanup errors cleanly
  }
}

export async function clearAllFilesFromStore(): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('Failed to clear files'));
    });
  } catch {
    // Ignore cleanup errors cleanly
  }
}
