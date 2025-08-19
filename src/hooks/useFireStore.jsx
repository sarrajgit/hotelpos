import { addDoc, collection, deleteDoc, doc,  getDoc,  serverTimestamp,  updateDoc } from "firebase/firestore"
import { useState } from "react"
import { db } from "../firebase/config"

export const useFireStore=  (fbCollection)=>{
    const [documents,setDocuments]=useState(null)
    const [error,setError]=useState(null)

    const collectionRef=collection(db,fbCollection)

    const addDocument= async(document)=>{
        
        try{
            const doc=  await addDoc(collectionRef,{...document,createdAt:serverTimestamp()})
            setDocuments(doc)
        }catch(err){
            setError(err)
            
        }
    }
    
    const getById=async (document,id)=>{
        try{
            let coll=doc(db,document,id)
            let doc=  await getDoc(coll)
            setDocuments(doc.data())
        }catch(err){
            setError(err)
        }
    }

    const deleteDocument=async(id)=>{
        const documentRef=doc(db,fbCollection,id)

        try{
            await deleteDoc(documentRef)
        }catch(err){
            setError(err)
        }


    }

    const updateDocument=async(id,document)=>{
         const documentRef=doc(db,fbCollection,id)


         try{
                await updateDoc(documentRef,document)
         }catch(err){
            setError(err)
         }

    }

    return {documents,addDocument,error,deleteDocument,updateDocument,getById}
}