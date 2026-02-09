// src/firebase.js
import { initializeApp } from "firebase/app"
import { getDatabase, ref, push, serverTimestamp } from "firebase/database"

const firebaseConfig = {
  databaseURL: "https://valentin-f463c-default-rtdb.europe-west1.firebasedatabase.app"
}
const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
