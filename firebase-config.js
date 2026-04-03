const { initializeApp } = require('firebase/app');
const { getFirestore, collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, query, where, addDoc } = require('firebase/firestore');

// Your Firebase configuration
// INSTRUCTIONS TO FIND YOUR CONFIG:
// 1. Go to https://console.firebase.google.com
// 2. Select your project: barangay-sanfrancisco
// 3. Click the ⚙️ GEAR icon (Settings) next to "Project Overview"
// 4. Click "Project settings"
// 5. Scroll down to "Your apps" section
// 6. Look for the web app (</> icon)
// 7. Click on it - you'll see the firebaseConfig values
// 8. Copy the values below:

const firebaseConfig = {
    apiKey: "AIzaSyCwEMVMRrYLHTmFYDCNcCGkNE3ftfJLZg",
    authDomain: "barangay-sanfrancisco.firebaseapp.com",
    projectId: "barangay-sanfrancisco",
    storageBucket: "barangay-sanfrancisco.firebasestorage.app",
    messagingSenderId: "776823817699",
    appId: "1:776823817699:web:9dce8c3ab81017bb9d4cd6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

module.exports = { db, collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, query, where, addDoc };
