import React, { useState } from 'react'
import Room from './room/Room'
// import Model from '../'
import Model from '../model/Model'
import { useFetchCollection } from '../../hooks/useFetchCollection'
import AddVisitors from './addVisitor/AddVisitors';
import AddVisitorIcon from '../addVisitorIcon/AddVisitorIcon';



export default function Rooms() {
  const [openModel,setOpenModel]=useState(false)
  const [addVisitoeModel,setAddVisitorModel]=useState(false)
  const {documents:rooms}=useFetchCollection('rooms','roomid')
  const [roomId,setRoomId]=useState('')
  const [rooRef,setRoomRef]=useState('')

  return (
    <div className='w-full h-full flex  '>
        <div className='mt-2 w-full flex gap-4.5 justify-end pr-5 items-center h-[40px] fixed'>
            <p className='py-1 px-2 bg-orange-700 rounded-[0.2rem] cursor-pointer hover: text-[.8rem] text-white font-bold' >All</p>
            <p className='py-1 px-2 bg-green-700 rounded-[0.2rem] cursor-pointer hover: text-[.8rem] text-white font-bold' >Available</p>
             <p className='py-1 px-2 bg-red-700 rounded-[0.2rem] cursor-pointer hover: text-[.8rem] text-white font-bold' >Booked</p>
            
        </div>
        {/* <Room/> */}
        <div className='w-full h-[calc(100vh-130px)] pb-5 pt-13 flex flex-wrap content-start gap-2.5 pl-4  overflow-auto'>
         {rooms&&
         rooms.map((room,i)=>{
            return <Room 
            room={room.roomid}
            roomcomp={room}
            id={i}
            setOpenModel={setOpenModel} 
            setRoomId={setRoomId}
            key={i}
            id2={room.id}
            setRoomRef={setRoomRef} 
            roomEl={room}/>
         })}
          {openModel ? <Model 
           setAddVisitorModel={setAddVisitorModel} 
            setOpenModel={setOpenModel} 
            roomId={roomId}
            rooRef={rooRef} /> : null}
        </div>
        {/* Add Visitor */}
         {/* <div  className='h-[40px] w-[40px] flex items-center justify-center  bg-orange-500  absolute right-[20px] bottom-[70px] rounded-[50%] text-white hover:bg-orange-400 cursor-pointer hover:scale-105'><IoPersonAddSharp size={18} /></div> */}
         <AddVisitorIcon setAddVisitorModel={setAddVisitorModel}/>

         {addVisitoeModel? <AddVisitors setAddVisitorModel={setAddVisitorModel} /> : null}
    </div>
  )
}
