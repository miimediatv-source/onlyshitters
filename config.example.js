// Copy this file to config.js and fill in your own values.
// config.js is gitignored — never commit real credentials.

// Cloudinary — for image uploads.
// Get these from https://cloudinary.com after creating an unsigned upload preset.
export const CLOUDINARY_CLOUD = 'your-cloud-name';
export const CLOUDINARY_PRESET = 'your-unsigned-preset';

// Firebase — for database, auth, and hosting.
// Get this object from Firebase Console → Project Settings → Your apps → Web app.
// Note: these values are safe to expose in client-side code; security comes from
// your Firestore security rules, not from hiding this config.
export const firebaseConfig = {
  apiKey: "xxx",
  authDomain: "xxx.firebaseapp.com",
  projectId: "xxx",
  storageBucket: "xxx.firebasestorage.app",
  messagingSenderId: "xxx",
  appId: "xxx"
};
