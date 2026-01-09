import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { DiaryEntry } from '../types';

interface DiaryDB extends DBSchema {
  entries: {
    key: string;
    value: DiaryEntry;
    indexes: { 'by-date': string };
  };
}

const DB_NAME = 'gemini-diary-db';
const STORE_NAME = 'entries';

let dbPromise: Promise<IDBPDatabase<DiaryDB>> | null = null;

const getDB = () => {
  if (!dbPromise) {
    dbPromise = openDB<DiaryDB>(DB_NAME, 1, {
      upgrade(db) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('by-date', 'id');
      },
    });
  }
  return dbPromise;
};

export const saveEntry = async (entry: DiaryEntry): Promise<void> => {
  const db = await getDB();
  await db.put(STORE_NAME, entry);
};

export const getEntry = async (dateId: string): Promise<DiaryEntry | undefined> => {
  const db = await getDB();
  return db.get(STORE_NAME, dateId);
};

export const getAllEntries = async (): Promise<DiaryEntry[]> => {
  const db = await getDB();
  const entries = await db.getAllFromIndex(STORE_NAME, 'by-date');
  // Sort descending by date (newest first) usually, but for a book we might want ascending
  // Let's return sorted by date ascending
  return entries.sort((a, b) => a.id.localeCompare(b.id));
};
