import * as admin from 'firebase-admin';

// This function initializes the Firebase Admin SDK.
// It checks if the app is already initialized to prevent errors.
// It is designed to be resilient and will not crash the app if environment
// variables are missing, instead logging a helpful error.
const initializeAdminApp = () => {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    console.error(
`Failed to initialize Firebase Admin SDK.
Ensure that FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY are set in your .env.local file.
Refer to the instructions in the .env file to get these credentials from your Firebase project settings.`
    );
    // Return null or a dummy object to prevent crashing the app.
    // Functions calling this will need to handle the null case.
    return null;
  }

  try {
    return admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        // The private key must be formatted correctly.
        privateKey: privateKey.replace(/\\n/g, '\n'),
      }),
      databaseURL: `https://${projectId}.firebaseio.com`,
    });
  } catch (error) {
    console.error('Firebase admin initialization error:', error.stack);
    return null;
  }
};

const adminApp = initializeAdminApp();

// We check if the adminApp was initialized successfully before trying to use it.
export const adminDb = adminApp ? admin.firestore() : null;
export const adminAuth = adminApp ? admin.auth() : null;
