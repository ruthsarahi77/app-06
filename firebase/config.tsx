// Import the functions you need from the SDKs you need
import { getDatabase } from "@firebase/database";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAl100AeIPsJ1TQLgLpK6HBvVppbLkIPWA",
    authDomain: "app-06-d0472.firebaseapp.com",
    databaseURL: "https://app-06-d0472-default-rtdb.firebaseio.com",
    projectId: "app-06-d0472",
    storageBucket: "app-06-d0472.firebasestorage.app",
    messagingSenderId: "985152279011",
    appId: "1:985152279011:web:777d30da68554d9b3a90d6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase( app);
