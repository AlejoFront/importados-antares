import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

interface IFirebase {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId: string;
}

export const firebaseConfig: IFirebase = {
  apiKey: "AIzaSyC4jIoRS_U0TocTkkIAzqPKD9hex_Kj7eg",
  authDomain: "importados-antares.firebaseapp.com",
  projectId: "importados-antares",
  storageBucket: "importados-antares.firebasestorage.app",
  messagingSenderId: "996980871027",
  appId: "1:996980871027:web:802c2d576e995c27713f06",
  measurementId: "G-LN6S76XZX6"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);