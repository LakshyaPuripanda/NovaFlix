// Import the functions you need from the SDKs you need
// import firebase from "./firebase";
import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth";
import "firebase/compat/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFvzoRPVfqq38Hmz-samTFWg-vnexqqtg",
  authDomain: "disneyhotstar2004.firebaseapp.com",
  projectId: "disneyhotstar2004",
  storageBucket: "disneyhotstar2004.firebasestorage.app",
  messagingSenderId: "560443052861",
  appId: "1:560443052861:web:5d1ed1b470e983ed1aeb54",
  measurementId: "G-C7VY8MKG9L",
};

// Initialize Firebase
const firebaseApp = firebase.initializeApp(firebaseConfig);
const db = firebaseApp.firestore();
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();
const storage = firebase.storage();

export { auth, provider, storage };
export default db;
