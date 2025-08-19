import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDdhlaeWMSK5D5QhhkANNz710GLr0CwfFM",
  authDomain: "hotelmenagment.firebaseapp.com",
  projectId: "hotelmenagment",
  storageBucket: "hotelmenagment.firebasestorage.app",
  messagingSenderId: "495878079549",
  appId: "1:495878079549:web:3951e5e3b75ce32f049654",
  measurementId: "G-NKE8ZFVVR5"
};

initializeApp(firebaseConfig)

const db=getFirestore()

export {db}