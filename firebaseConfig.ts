import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCuryrGAaCdzjfgHMIVNKsJtLXXHY842Ok",
  authDomain: "heritagebites-e9323.firebaseapp.com",
  projectId: "heritagebites-e9323",
  storageBucket: "heritagebites-e9323.firebasestorage.app",
  messagingSenderId: "866023629092",
  appId: "1:866023629092:android:0302ed3ab6b8adc24693b1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
