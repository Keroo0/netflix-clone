
import { initializeApp } from "firebase/app";
import { getAuth,createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore,collection, addDoc } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyCFo4sesV0BP7EW-JnCGdxhXTCH1bneC8k",
  authDomain: "kerflix-22084.firebaseapp.com",
  projectId: "kerflix-22084",
  storageBucket: "kerflix-22084.firebasestorage.app",
  messagingSenderId: "332530415480",
  appId: "1:332530415480:web:14afa78a1ce1d488583a8d"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try{
        const res = await createUserWithEmailAndPassword(auth,email, password);
        const user = res.user;
        await addDoc(collection(db,"users"),{
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    }catch(err){
        console.log(err);
        toast.error(err.code.split("/")[1].replaceAll("-"," "));
    }
};

const login = async (email, password) => {
    try{
      await  signInWithEmailAndPassword(auth,email,password);
    }catch(err){
        console.log(err);
       toast.error(err.code.split("/")[1].replaceAll("-"," "));
    };
}

const logout = () => {
    signOut(auth);
}

export { auth, db, signup, login, logout };

