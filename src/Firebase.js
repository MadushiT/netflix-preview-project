import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyCyn9ANr-fe7JPPO5YRMgMcDR1tVnJdL_E",
  authDomain: "netflix-preview-project.firebaseapp.com",
  projectId: "netflix-preview-project",
  storageBucket: "netflix-preview-project.firebasestorage.app",
  messagingSenderId: "347982672642",
  appId: "1:347982672642:web:08660cd371eb1599fd081b",
  measurementId: "G-BR3WVE0R6B"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async(name, email, password)=>{
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "users"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });

    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '));

    }
}

const login = async(email,password)=>{
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '));
    }
}

const logout = ()=>{
    signOut(auth);
}

export {auth, db, signup, login, logout};