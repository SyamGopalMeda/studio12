
import * as admin from 'firebase-admin';

// This function initializes the admin app, checking first if it's already initialized.
function initializeAdminApp() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // When deployed to Firebase Hosting with a backend, these variables are auto-populated.
  // For local development, they must be set in .env.local
  const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  };
  
  // Check if all required environment variables are present
  if (!serviceAccount.projectId || !serviceAccount.clientEmail || !serviceAccount.privateKey) {
      const errorMessage = "Firebase Admin SDK credentials are not set in .env.local. Please follow the instructions to add them.";
      console.error(errorMessage);
      // Throwing an error is important to stop execution if admin is needed.
      throw new Error(errorMessage);
  }

  try {
    return admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (error) {
    console.error("Firebase Admin SDK initialization error:", error);
    // Re-throw the error to ensure the calling function knows about the failure.
    throw error;
  }
}

let adminApp: admin.App | null = null;
try {
  adminApp = initializeAdminApp();
} catch (error) {
    console.log("Could not initialize Firebase Admin App. Seeding users will fail.", error.message);
}

export const adminDb = adminApp ? admin.firestore() : null;
export const adminAuth = adminApp ? admin.auth() : null;

