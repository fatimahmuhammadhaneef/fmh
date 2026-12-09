/**
 * True when firebase-admin can find credentials — a service account in env, or the default credentials that
 * Firebase App Hosting / Cloud Run provide. Mirrors `getAdminApp` in firebase-admin.ts without loading the SDK,
 * so pages can check it cheaply.
 */
export const firebaseConfigured = () =>
  Boolean(process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) ||
  Boolean(process.env.FIREBASE_CONFIG || process.env.GOOGLE_CLOUD_PROJECT);
