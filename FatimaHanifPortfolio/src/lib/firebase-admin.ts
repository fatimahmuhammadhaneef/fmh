import "server-only";
import { applicationDefault, cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

function getAdminApp(): App | null {
  const existing = getApps()[0];
  if (existing) return existing;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (projectId && clientEmail && privateKey) {
    return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
  }

  // Firebase App Hosting / Cloud Run expose default credentials and FIREBASE_CONFIG.
  if (process.env.FIREBASE_CONFIG || process.env.GOOGLE_CLOUD_PROJECT) {
    return initializeApp({ credential: applicationDefault() });
  }

  return null;
}

/** Firestore, or null when Firebase isn't configured (the site still works; the form explains). */
export function getDb(): Firestore | null {
  const app = getAdminApp();
  return app ? getFirestore(app) : null;
}
