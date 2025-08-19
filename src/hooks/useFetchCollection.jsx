import { useEffect, useState } from "react"
import { collection, onSnapshot, orderBy, query } from "firebase/firestore"
import {db} from '../firebase/config'

export const useFetchCollection=(fbCollection,order)=>{
    const [documents,setDocuments]=useState(null)

    useEffect(()=>{
        let collectionRef=collection(db,fbCollection)

        let queryRef=query(collectionRef,orderBy(order,'asc'))

        const unSub=onSnapshot(queryRef,(snapshot)=>{
            let result=[]
            snapshot.docs.forEach(doc=>{
                result.push({...doc.data(),id:doc.id})
            })
            setDocuments(result)
            
        })

        return ()=>unSub()
    },[fbCollection])

    return {documents}

}
