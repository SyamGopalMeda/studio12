import * as admin from 'firebase-admin';

// This function initializes the admin app, checking first if it's already initialized.
function initializeAdminApp() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  try {
    // When deployed to Firebase Hosting with a backend, these variables are auto-populated.
    // For local development, they must be set in .env.local
    const serviceAccount = {
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    };
    
    // Check if all required environment variables are present
    if (!serviceAccount.projectId || !serviceAccount.clientEmail || !serviceAccount.privateKey) {
        console.warn("Firebase Admin SDK not initialized. Ensure you have set your service account credentials in .env.local");
        return null;
    }

    return admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (error) {
    console.error("Firebase Admin SDK initialization error:", error);
    return null;
  }
}

const adminApp = initializeAdminApp();
export const adminDb = adminApp ? admin.firestore() : null;
export const adminAuth = adminApp ? admin.auth() : null;
