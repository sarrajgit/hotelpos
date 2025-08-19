import React from 'react'
import { MdRoomService } from "react-icons/md";
import { RiKey2Fill } from "react-icons/ri";
import { GiHouseKeys } from "react-icons/gi";
import { Link, Navigate } from 'react-router-dom';
import { MdDashboard } from "react-icons/md";

export default function Nav({setRoomFood,editMark}) {
 
  return (
    <div className='fixed z-100  bottom-0 left-0 h-14 bg-[#262626] w-full flex justify-between '>
      
            <div className='w-1/3 flex items-center gap-[50px] justify-center'>
              <Link to='/visitors' className='relative px-10 text-white rounded-2xl py-1 bg-[#2b2b2b]'>Visitors
               {/* <div className='h-[10px] w-[10px] bg-orange-400 rounded-2xl  absolute top-[-3px] right-[2px]'></div> */}
              </Link>
              
               <Link to='/booked' className='relative px-10 text-white rounded-2xl py-1 bg-[#2b2b2b]'>Book
        { editMark?  <div className='h-[10px] w-[10px] bg-orange-400 rounded-2xl  absolute top-[-3px] right-[2px]'></div> : null}
               </Link>
            </div>
            <div className='w-1/3  flex items-center justify-center gap-4 relative'>
              <Link to='/'><div onClick={()=>setRoomFood('room')}  className='text-white absolute bottom-5 left-25  shadow-3xl hover:bg-lime-500 bg-lime-500 p-3 cursor-pointer rounded-[50%]'><GiHouseKeys size={30}/></div></Link>
              <Link to='/dashboard'><div onClick={()=>setRoomFood('room')}  className='text-white absolute bottom-5 left-46  shadow-3xl hover:bg-lime-500 bg-lime-500 p-3 cursor-pointer rounded-[50%]'><MdDashboard size={30}/></div></Link>

              <Link to='/foodorder'><div className='text-white absolute bottom-5 right-25 shadow-3xl hover:bg-lime-500 cursor-pointer bg-lime-600 p-3 rounded-[50%]'><MdRoomService size={30}/></div></Link>  
            </div>
            <div className='w-1/3 flex items-center gap-[50px] justify-center'>
              <Link to='/addfood' className='px-10 text-white rounded-2xl py-1 bg-[#2b2b2b]'>Food</Link>
              <Link to='/addroom' className='px-10 text-white rounded-2xl py-1 bg-[#2b2b2b]'>Room</Link>
            </div>
    </div>
  )
}
