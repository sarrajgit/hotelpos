import React, { useContext, useEffect, useState } from 'react'
import Nav from '../../components/header/Nav'
import BookedDetails from './bookedDetails/BookedDetails'
import { useFetchCollection } from '../../hooks/useFetchCollection'
import { BookDotNotContext } from '../../App'


export default function Booked() {
    const {editMark,setEditMark}=useContext(BookDotNotContext)
    const {documents:books} =useFetchCollection('book','createdAt')
    const [bookedDot,setBookedDot]=useState(true)

    useEffect(()=>{

    },[books])
    

  return (
       <div className='h-[calc(100vh-82px)]  py-5 px-3 w-screen bg-[#1f1f1f]   gap-2.5 relative  '>
        <div className='h-full w-full p-2 flex flex-col gap-0.5 '>
            <div className='w-full h-[50px]  bg-[#1a1919]  rounded-[5px] flex gap-1'>
                
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Visitor Name</p>
                </div>
                <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Count OF Visitors</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Room</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Proof</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>CheckIn</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>CheckOut</p>
                </div>
                
            </div>

            {/* MAP */}
            
           { books&&
           books.map((book,i)=>{
            return <BookedDetails book={book} key={i}/>
           })}
        </div>
            


        <Nav 
        editMark={editMark}/>
    </div>
  )
}

