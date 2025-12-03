import React ,{useEffect} from 'react'
import Home from './pages/Home/Home'
import {  Route, Routes, useNavigate} from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRef } from 'react'

const App = () => {

  const toastShown = useRef(false);
  const navigate = useNavigate();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("User is signed in:", user);
        if (!toastShown.current){
          toast.success('Login berhasil!');
          toastShown.current = true;
        }
        navigate('/');
      }else {
        console.log("No user is signed in.");
        toastShown.current = false; // Reset when user logs out
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [])
  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/player/:id' element={<Player/>}/>
      </Routes>
    </div>
  )
}

export default App
