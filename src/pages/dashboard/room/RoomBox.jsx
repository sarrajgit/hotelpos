import React, { useEffect, useState } from 'react'
import { useFetchCollection } from '../../../hooks/useFetchCollection'
import { abbr } from 'motion/react-client';

export default function RoomBox() {
  const {documents:rooms}=useFetchCollection('rooms','createdAt')
  const [allRoom,setAllRoom]=useState(0)
  const [availableRoom,setAvailableRoom]=useState(0)
  const [bookedRoom,setBookedRoom]=useState(0)
  useEffect(()=>{
    // console.log(rooms);
    if(rooms){
      for(let i=0;i<rooms.length;i++){
        setAllRoom(prev=>prev+1)
        if(rooms[i].roomavailable=='true'){
          setAvailableRoom(prev=>prev+1)
        } 
        if(rooms[i].roomavailable=='false'){
          setBookedRoom(prev=>prev+1)
        }
        
      }
    }
  },[rooms])
  return (
    <div className='h-[120px] w-[100%]  flex gap-3 p-1'>
      <div className="h-full w-full bg-[#2b2b2b] rounded-lg p-1.5 flex flex-col">
        <h1 className='w-fit h-[50px] font-semibold text-white px-2 rounded-lg shadow-2xs  bg-orange-500  text-[1.2rem]'>All Rooms</h1>
        <h1 className='w-full h-full flex items-center justify-end pr-9 text-[2.5rem] text-white font-bold'>0{allRoom}</h1>
      </div>
      <div className="h-full w-full bg-[#2b2b2b] opacity-5 rounded-lg p-1.5 flex flex-col">
        
                <h1 className='w-fit h-[30px] font-semibold text-white px-2 rounded-lg shadow-2xs  bg-blue-500 text-[1.2rem]'>Rooms in Maintain</h1>
        <h1 className='w-full h-full flex items-center justify-end pr-9 text-[2.5rem] text-white font-bold'>05</h1>

      </div>
      <div className="h-full w-full bg-[#2b2b2b] rounded-lg p-1.5 flex flex-col">
        <div className='w-fit h-[30px] font-semibold text-white px-2 rounded-lg shadow-2xs  bg-red-500  text-[1.2rem]'>        <h1>Booked Rooms</h1></div>
        <h1 className='w-full h-full flex items-center justify-end pr-9 text-[2.5rem] text-white font-bold'>0{bookedRoom}</h1>

      </div>
      <div className="h-full w-full bg-[#2b2b2b] rounded-lg p-1.5 flex flex-col">
                <h1 className='w-fit h-[30px] font-semibold text-white px-2 rounded-lg shadow-2xs  bg-green-500  text-[1.2rem]'>Available Rooms</h1>
        <h1 className='w-full h-full flex items-center justify-end pr-9 text-[2.5rem] text-white font-bold'>0{availableRoom}</h1>

      </div>
    </div>
  )
}
