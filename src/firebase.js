import { initializeApp } from "firebase/app";
import { signInWithEmailAndPassword } from "firebase/auth/cordova";
import { createUserWithEmailAndPassword, getAuth, signOut } from "firebase/auth/web-extension";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";
//import { signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDof2MWAX7R18lBzeDvUZum1COcM3jtfb4",
  authDomain: "neflix-clone-da6a9.firebaseapp.com",
  projectId: "neflix-clone-da6a9",
  storageBucket: "neflix-clone-da6a9.firebasestorage.app",
  messagingSenderId: "450900115966",
  appId: "1:450900115966:web:993ee369efec9199fb80af"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    })
  } catch (error) {
    console.log(error)
    toast.error(error.code.split("/")[1].split("-").join(" "))
  }
}

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error)
    toast.error(error.code.split("/")[1].split("-").join(" ")) 
  }
}

const logout = () => {
  signOut(auth);
}

export {auth, db, signup, login, logout}