import React, { useState } from 'react'
import Nav from '../../components/header/Nav'
import RoomAdd from '../../components/roomadd/RoomAdd'
import { FaPlus } from "react-icons/fa";
import { useFetchCollection } from '../../hooks/useFetchCollection'
import AddRoomModel from '../../components/addroommodel/AddRoomModel';

export default function Addroom() {
  const {documents:rooms}=useFetchCollection('rooms','roomid')

  const [openModel,setOpenmodel]=useState(false)

  return (
    <>
        <div className='h-[calc(100vh-82px)] w-screen flex  flex-col bg-[#1f1f1f]'>
           <div className='h-fit w-screen flex flex-col bg-[#1f1f1f]'>
                      <div className='h-[50px] w-full p-5'>
                          <button className='w-fit h-fit px-4 py-1 rounded-[5px] flex items-center gap-2 text-sm cursor-pointer  bg-[#2b2b2b] text-white hover:opacity-80' onClick={()=>setOpenmodel(true)}  >Add Room <FaPlus /></button>
                      </div>
                      {/* <div className='h-full w-full '>
                          <Foodbox setEditModel={setEditModel} setEditItem={setEditItem} />
                      </div> */}
          </div>
          <RoomAdd rooms={rooms} setOpenModel={setOpenmodel}/>
        </div>
       {openModel? <AddRoomModel setOpenModel={setOpenmodel}/> : null}
        <Nav/>
        
    </>
  )
}
