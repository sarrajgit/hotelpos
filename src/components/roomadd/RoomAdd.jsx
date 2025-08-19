import React, { useState } from 'react'
import AddRoomModel from '../addroommodel/AddRoomModel'
import { FaPencil } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";
import { useFireStore } from '../../hooks/useFireStore';
import EditRoomModel from './addroommodel/EditRoomModel';
import { useFetchCollectionById } from '../../hooks/useFetchCollectionByID';

export default function RoomAdd({rooms,setOpenModel}) {
  const {deleteDocument}=useFireStore('rooms')
  const {documents:editRoom}=useFetchCollectionById('rooms')
  function handleDelete(e,id){
    deleteDocument(id)
    
  }
  const [model,setModel]=useState(false)
const [id,setId]=useState('')
const [editroom,SetEditRoom]=useState('')
  function handleEdit(e,id,g){
    setModel(true)
    setId(id)
    // if(editroom){SetEditRoom(editroom)}
    console.log(g);
    SetEditRoom(g)
  }
  return (
     <div className='w-full h-full p-5 flex flex-wrap content-start gap-5'>
    {
        rooms&&
        rooms.map((room,id)=>{
            return(
   
        <div id={id}   className={`    w-[18%] bg-[#2b2b2b] flex items-center justify-center h-[100px] cursor-pointer hover:bg-[#292828] rounded-xl relative`} >
          <div className=' text-white z-100  absolute top-[5px] flex gap-1.5  right-[10px] '>
            <MdDelete id={room.id}  size={15} className='opacity-50 ' onClick={(e)=>handleDelete(e,room.id)}  />
            <FaPencil size={15} className='opacity-50  ' onClick={(e)=>handleEdit(e,room.id,room)} />
            
          </div>
             <div  >
               
               {room.roomavailable == 'true'? <div className='h-[50px] w-[50px] bg-green-700 flex items-center justify-center rounded-4xl'>
                 <h1 className='text-[#ffffff] font-bold text-xs'>
                    {room.roomid}
                 </h1>
               </div>:<div className='h-[50px] w-[50px] bg-red-700 flex items-center justify-center rounded-4xl cursor-not-allowed '>
                 <h1 className='text-[#ffffff] font-bold text-xs'>
                    {room.roomid}
                 </h1>
               </div>}
                 
               <div  className='h-full w-full opacity-0 bg-amber-50 absolute top-0 left-0'></div>
             </div>
               <div className='text-white absolute bottom-[7px] right-4 opacity-25 hover:opacity-100'></div>
           </div> 
    
            )
        })
    }
    {/* {<AddRoomModel/>} */}
   {model ?  <EditRoomModel
              setModel={setModel}
              id={id}
              editroom={editroom}
              />:null}
    </div>
    
  )
}
