import React, { useState } from 'react'
import { useFetchCollection } from '../../../hooks/useFetchCollection'
import { FaRegCircleDot } from "react-icons/fa6";


export default function FoodCategory({dot,setDot}) {

  return (
    <div className='h-25% w-full grid grid-cols-4 gap-3 '>
      <div className=' relative cursor-pointer hover:opacity-90  h-[80px] w-full bg-green-600 rounded-lg p-3  font-bold text-white flex items-center justify-center' onClick={()=>setDot('meal')} > 🍜  <span>Meal</span>
     {dot ==='meal' ?  <div className=' absolute h-[15px] w-[15px] rounded-[50%]  flex items-center justify-center right-[12px] top-[12px]'>
        <FaRegCircleDot />
      </div> : null}
      </div>
     <div className=' cursor-pointer hover:opacity-90 relative h-[80px] w-full bg-blue-600 rounded-lg p-3 font-bold text-white flex items-center justify-center' onClick={()=>setDot('drink')}> 🍹 Drink 
      {dot ==='drink' ?  <div className=' absolute h-[15px] w-[15px] rounded-[50%]  flex items-center justify-center right-[12px] top-[12px]'>
        <FaRegCircleDot />
      </div> : null}
     </div>
      <div className=' cursor-pointer hover:opacity-90 relative  h-[80px] w-full bg-lime-600 rounded-lg p-3 font-bold text-white flex items-center justify-center' onClick={()=>setDot('fastfood')} >🍔 Fastfood
        {dot =='fastfood' ?  <div className=' absolute h-[15px] w-[15px] rounded-[50%]  flex items-center justify-center right-[12px] top-[12px]'>
        <FaRegCircleDot />
      </div> : null}
      </div>
      <div className=' cursor-pointer hover:opacity-90 relative h-[80px] w-full bg-rose-600 rounded-lg p-3 font-bold text-white flex items-center justify-center' onClick={()=>setDot('sweet')} >🍰 Sweets
        {dot =='sweet' ?  <div className=' absolute h-[15px] w-[15px] rounded-[50%]  flex items-center justify-center right-[12px] top-[12px]'>
        <FaRegCircleDot />
      </div> : null}
      </div>
    </div>
  )
}
