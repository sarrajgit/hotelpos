import React, { useEffect, useState } from 'react'
import { db } from '../../../firebase/config';
import {  collection, query, where, getDocs } from "firebase/firestore";

export default function BookedDetails({book}) {
    const [visitor,setVisitor]=useState('')
      useEffect(()=>{
        setVisitor('')
     async function fetch(){
         const q = query(collection(db, "visitors"), where("proof", "==", book.proof));
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((doc) => {
        // let timestamp=doc.data().createdAt.toDate()
        // setDate(timestamp)
        setVisitor(doc.data())
       
        
      })
        
        
     }
     fetch()
        
      },[book])
  return (
   <div className='w-full h-[50px]  bg-[#1d1c1c]  rounded-[5px] flex gap-1'>
               
                <div className='w-full text-[0.8rem]  h-ful flex items-center justify-center text-white/80 10'>
                   {visitor && <p>{visitor.firstname} {visitor.lastname}</p>}
                </div>
                 <div className='w-full text-[0.8rem]  h-ful flex items-center justify-center text-white/80 10'>
                    <p>{book.countofvisitor}</p>
                </div>
                 <div className='w-full text-[0.8rem]  h-ful flex items-center justify-center text-white/80 10'>
                    <p>R{book.roomId}</p>
                </div>
                 <div className='w-full text-[0.8rem]  h-ful flex items-center justify-center text-white/80 10'>
                    <p>{book.proof}</p>
                </div>
                 <div className='w-full text-[0.8rem]  h-ful flex items-center justify-center text-white/80 10'>
                    <p>{book.checkinDate} {book.checkOutTime}</p>
                </div>
                 <div className='w-full text-[0.8rem]  h-ful flex items-center justify-center text-white/80 10'>
                    <p>{book.checkoutDate} {book.checkOutTime}</p>
                </div>
                
            </div>
  )
}
