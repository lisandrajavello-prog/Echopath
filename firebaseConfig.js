
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAmR_bSuxX_cDzNTrLG_4b7bXXkER_lmmA",
  authDomain: "cl-goals.firebaseapp.com",
  projectId: "cl-goals",
  storageBucket: "cl-goals.firebasestorage.app",
  messagingSenderId: "323516905803",
  appId: "1:323516905803:web:2796da02dbd10b96f150ce"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app)