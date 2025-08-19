import React from 'react'
import { IoMdSettings } from "react-icons/io";


export default function Room({roomEl,setRoomId,roomcomp,room,id,setOpenModel ,id2 ,setRoomRef}) {
  function handleSetting(){
    console.log('clicked');
    console.log(roomcomp.roomavailable)
  }
  function handleRoom(g){
    if(g=='true'){
    setOpenModel(true)
    setRoomRef(roomEl)
    setRoomId(room)
  }else{
    return
  }
}

  return (
    <div     className={`   w-[18%] bg-[#2b2b2b] flex items-center justify-center h-[100px]  hover:bg-[#292828] rounded-xl relative `} id={id2}>
      
      <div  onClick={()=>handleRoom(roomcomp.roomavailable)}    className={`${roomcomp.roomavailable == 'true' ?'cursor-pointer':'cursor-not-allowed'}`} >
        {/* <h1 className='absolute right-2.5 top-2.5 text-xs text-green-500 font-bold'>available</h1> */}
       {roomcomp.roomavailable == 'true' ? <div className='  h-[50px] w-[50px] bg-green-700 flex items-center justify-center rounded-4xl'>
          <h1 className='text-[#ffffff] font-bold text-xs'>{room}</h1>
        </div>: <div className='h-[50px] w-[50px] bg-red-700 flex items-center justify-center rounded-4xl'>
          <h1 className='text-[#ffffff] font-bold text-xs'>{room}</h1>
        </div> }
        <div id={id} className='h-full w-full opacity-0 bg-amber-50 absolute top-0 left-0'></div>
      </div>
        <div onClick={handleSetting} className='text-white absolute bottom-[7px] right-4 opacity-25 hover:opacity-100'><IoMdSettings /></div>
    </div>
  )
}
