import { useEffect, useState } from "react"
import { collection, doc, getDoc, onSnapshot, orderBy, query } from "firebase/firestore"
import {db} from '../firebase/config'

export const  useFetchCollectionById=async (fbCollection,id)=>{
    const [documents,setDocuments]=useState(null)

   useEffect(()=>{
    async function fetch(){

    let docRef=doc(db,fbCollection,id)
    const docSnap = await getDoc(docRef);
  
    setDocuments(docSnap.data())
    console.log(docSnap.data());
    
    }
    fetch()
   },[id,fbCollection])
  
   
    return {documents}

}
