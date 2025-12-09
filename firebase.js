/* firebase.js
   - Loads your Firebase config and initializes Firebase services.
   - Replace the placeholder values with the config from your Firebase Console.
*/

// Firebase config object (replace these with your real project values)
const firebaseConfig = {
    apiKey: "AIzaSyBMoTp7noogsHSyjHEIWDjFrzLUo5AoCIU",
    authDomain: "bidguard.firebaseapp.com",
    projectId: "bidguard",
    storageBucket: "bidguard.firebasestorage.app",
    messagingSenderId: "701465392148",
    appId: "1:701465392148:web:043008599c17551d20a301",
    measurementId: "G-KEQSKJS1B0"              // -> App ID
  };
  
  // Initialize Firebase app using the config above
  firebase.initializeApp(firebaseConfig); // firebase is available via the SDK script included in each HTML page
  
  // Create shorthand references for commonly used Firebase services
  const auth = firebase.auth();           // Firebase Authentication service
  const db = firebase.firestore();        // Cloud Firestore database
  const storage = firebase.storage();     // Firebase Storage (for file uploads)
  


