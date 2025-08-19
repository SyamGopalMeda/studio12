
import * as admin from 'firebase-admin';

// This function initializes the admin app, checking first if it's already initialized.
function initializeAdminApp() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // When deployed to Firebase Hosting with a backend, these variables are often
  // auto-populated. For local development or other environments, they must be set.
  // The service account can be provided as an object or a file path.
  // For many environments (like Cloud Run, Cloud Functions), you don't need to pass any credentials
  // if the service account has the right IAM permissions.
  try {
    console.log("Initializing Firebase Admin SDK...");
    const app = admin.initializeApp();
    console.log("Firebase Admin SDK initialized successfully.");
    return app;
  } catch (error) {
    console.error("Firebase Admin SDK initialization error:", error);
    // Throwing an error is important to stop execution if admin is needed.
    // A clear error message is provided to the user in the action's catch block.
    throw new Error(`Firebase Admin SDK failed to initialize. This is required for creating users. Please ensure your hosting environment has the correct permissions. Original error: ${error.message}`);
  }
}

let adminApp: admin.App | null = null;
try {
  adminApp = initializeAdminApp();
} catch (error) {
    // This error will be caught and displayed on the front-end if seeding is attempted.
    console.error("Could not initialize Firebase Admin App on startup.", error.message);
}

export const adminDb = adminApp ? admin.firestore() : null;
export const adminAuth = adminApp ? admin.auth() : null;
