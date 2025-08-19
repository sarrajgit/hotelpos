import { useState } from 'react'
import {auth,db} from '../firebase/config' 
import { doc,setDoc } from 'firebase/firestore'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { useAuthContext } from './useAuthContext'

export  const  useAuthentication = ()=>{
  const [error,setError]=useState('')

  // constext
  const {dispatch}= useAuthContext()

  const signup=({email,password,lastname,firstname})=>{
   setError(null)
   createUserWithEmailAndPassword(auth,email,password)
   .then((response)=>{
    const user=response.user
    const docRef = doc(db,"users",user.uid)
    setDoc(docRef,{firstname,lastname})
   })
   .catch((error)=>{
    console.log(error.message);
    setError(error.message)
   })
  }

  // login
    const login=({email,password})=>{
      setError(null)
   
   signInWithEmailAndPassword(auth,email,password)
   .then((response)=>{
    const user=response.user
    console.log(user.uid);
    dispatch({type:'LOGIN',payload:user})
    
   })
   .catch((error)=>{
    console.log(error.message);
    setError(error.message)
   })
  }

  const logout =()=>{
    signOut(auth)
    .then((response)=>{
      console.log('Logouted');
      
    })
    .catch((err)=>{
      console.log(err.message);
      
    })
  }

  return{signup,error,login,logout}
}