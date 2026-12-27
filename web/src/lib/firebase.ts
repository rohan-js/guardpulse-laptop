import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getDatabase, type Database } from 'firebase/database';

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  databaseURL: string;
  projectId: string;
  appId?: string;
}

const env = import.meta.env ?? ({} as Record<string, string | undefined>);

export const FIREBASE_CONFIG: FirebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || 'AIzaSyApiJhMKgnDLgJ3SP8GFIgoaq4AyG1SIk0',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'guardpulse-laptop-sg.firebaseapp.com',
  databaseURL:
    env.VITE_FIREBASE_DATABASE_URL ||
    'https://guardpulse-laptop-sg-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'guardpulse-laptop-sg',
  appId: env.VITE_FIREBASE_APP_ID || undefined,
};

export const UPDATE_MANIFEST_URL =
  env.VITE_UPDATE_MANIFEST_URL ||
  'https://github.com/rohan-js/guardpulse-laptop/releases/latest/download/manifest.json';

export const app: FirebaseApp = initializeApp(FIREBASE_CONFIG);
export const auth: Auth = getAuth(app);
export const db: Database = getDatabase(app);
