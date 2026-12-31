import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signOut, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
  );
}

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;
let cachedStorage: FirebaseStorage | null = null;
let cachedAnalytics: Analytics | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase is not configured. Check NEXT_PUBLIC_FIREBASE_* values in .env.local."
    );
  }
  if (!cachedApp) {
    cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }
  return cachedApp;
}

export function getFirebaseAuth(): Auth {
  if (!cachedAuth) {
    cachedAuth = getAuth(getFirebaseApp());
  }
  return cachedAuth;
}

/**
 * Generates a readable temporary password for newly created student/teacher accounts.
 */
export function generateTempPassword(prefix = "Pk"): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}@${digits}`;
}

/**
 * Creates a real Firebase Auth user using a SECONDARY named FirebaseApp instance so
 * the currently signed-in Admin/Teacher session is NEVER logged out or overwritten!
 */
export async function provisionAuthUserWithoutLogout(
  email: string,
  password: string
): Promise<{ uid: string; email: string }> {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured.");
  }
  const existing = getApps().find((a) => a.name === "pk-provisioning");
  const secondaryApp = existing ?? initializeApp(firebaseConfig, "pk-provisioning");
  const secondaryAuth = getAuth(secondaryApp);
  try {
    const cred = await createUserWithEmailAndPassword(secondaryAuth, email.trim(), password);
    return { uid: cred.user.uid, email: cred.user.email ?? email.trim() };
  } finally {
    await signOut(secondaryAuth).catch(() => {});
  }
}

export function getFirebaseDb(): Firestore {
  if (!cachedDb) {
    cachedDb = getFirestore(getFirebaseApp());
  }
  return cachedDb;
}

export function getFirebaseStorage(): FirebaseStorage {
  if (!cachedStorage) {
    cachedStorage = getStorage(getFirebaseApp());
  }
  return cachedStorage;
}

/**
 * Guarded Analytics initializer:
 * - Client-side only (never crashes SSR/build)
 * - Disabled unless NEXT_PUBLIC_ENABLE_PUBLIC_ANALYTICS="true"
 * - Never call on student/teacher/admin portal routes (per spec: no tracking of students)
 */
export async function initPublicAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") return null;
  if (process.env.NEXT_PUBLIC_ENABLE_PUBLIC_ANALYTICS !== "true") return null;
  if (!firebaseConfig.measurementId || !isFirebaseConfigured()) return null;
  if (cachedAnalytics) return cachedAnalytics;

  try {
    const supported = await isSupported();
    if (!supported) return null;
    cachedAnalytics = getAnalytics(getFirebaseApp());
    return cachedAnalytics;
  } catch {
    return null;
  }
}
