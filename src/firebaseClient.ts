import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInAnonymously, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getFirestore,
  initializeFirestore,
  onSnapshot,
  persistentLocalCache,
  persistentMultipleTabManager,
  setDoc,
  type Firestore,
} from 'firebase/firestore';

const myFirebaseConfig = {
  apiKey: 'AIzaSyD525Z346nu8-g9t8b3yyn8udsk0619Lwg',
  authDomain: 'sgyy-caiwu-xiton.firebaseapp.com',
  projectId: 'sgyy-caiwu-xiton',
  storageBucket: 'sgyy-caiwu-xiton.firebasestorage.app',
  messagingSenderId: '516196490269',
  appId: '1:516196490269:web:adec80957112528fc6faf4',
  measurementId: 'G-5MWZ6YYGTH',
};

const app = initializeApp(myFirebaseConfig);
export const auth = getAuth(app);
export const appId = 'shangu-music-app';

function createDb(): Firestore {
  try {
    return initializeFirestore(app, {
      localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager(),
      }),
    });
  } catch {
    return getFirestore(app);
  }
}

export const db = createDb();

export {
  collection,
  deleteDoc,
  doc,
  onAuthStateChanged,
  onSnapshot,
  setDoc,
  signInAnonymously,
};
export type { User };
