'use server';
import * as admin from 'firebase-admin';

// This function initializes the Firebase Admin SDK.
// It checks if the app is already initialized to prevent errors.
const initializeAdminApp = () => {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // When running in a Google Cloud environment (like Firebase Hosting with a backend),
  // the SDK can automatically discover credentials.
  // For local development, it relies on the GOOGLE_APPLICATION_CREDENTIALS
  // environment variable or the credentials in .env.local.
  try {
    return admin.initializeApp();
  } catch (error) {
    console.error('Firebase admin initialization error. Ensure you have set your service account credentials correctly in a .env.local file. The server must be restarted after creating/updating the file. Error:', error);
    return null;
  }
};

const adminApp = initializeAdminApp();
export const adminDb = adminApp ? admin.firestore() : null;
export const adminAuth = adminApp ? admin.auth() : null;
