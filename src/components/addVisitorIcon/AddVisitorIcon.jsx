import React from 'react'
import { IoPersonAddSharp } from "react-icons/io5";

export default function AddVisitorIcon({setAddVisitorModel}) {
  return (
    <div onClick={()=>setAddVisitorModel(true)}  className='h-[40px] w-[40px] flex items-center justify-center  bg-orange-500  absolute right-[20px] bottom-[70px] rounded-[50%] text-white hover:bg-orange-400 cursor-pointer hover:scale-105'><IoPersonAddSharp size={18} /></div>
  )
}
