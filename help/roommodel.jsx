import React from 'react'
import { motion } from 'motion/react'
import { IoClose } from "react-icons/io5";
import { RiResetLeftFill } from "react-icons/ri";
import { useFetchCollection } from '../../hooks/useFetchCollection';



export default function Model({setOpenModel,roomId}) {

  return (
    <div className='fixed p-5 pt-[300px] inset-0 bg-black/60 z-20 flex items-center justify-center overflow-auto'>
      <motion.div
        initial={{opacity:0 ,scale:0.9}}
        animate={{opacity:1,scale:1}}
        exit={{opacity:0,scale:0.9}}
        transition={{duration:0.3,ease:'easeInOut'}}
        className='bg-[#262626] h-fit p-6 rounded-lg shadow-lg min-w-96 '
        >
        <div className='text-white w-full h-fit flex justify-between '>
           <div>
          <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Room Number
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 w-[150px] bg-[#1f1f1f]'>
              <input type="number" value={roomId} className='bg-transparent h-[20px] flex-1 w-full text-white focus:outline-none' required  />
            </div>
            
           </div>
        </div>
          <div onClick={()=>setOpenModel(false)} className='cursor-pointer opacity-50 hover:opacity-100 text-xl'>
            <IoClose /></div>
       
        </div>


        <form action="" className='space-y-4 mt-10'>
          <div className='flex gap-2.5'>
           <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Firstname
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
            <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Lastname
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
           
          </div>
          <div className='flex gap-2.5'>
            <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Phone Number
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="number" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
           <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Email
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="email" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
          </div>
          <div>
             <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Count of Visitors
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="number" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
          </div>
          <div>
             <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Address
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <textarea type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
          </div>
           <div className='flex gap-2.5'>
             <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Checkin Date & Time
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="date" className='bg-transparent flex-1 text-white focus:outline-none' required  />
               <input type="time" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
            <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Checkout Date & Time
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="date" className='bg-transparent flex-1 text-white focus:outline-none' required  />
               <input type="time" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
          </div>
          <div className='flex gap-5 mt-10'>
              <button className='w-[50px] h-[50px] flex items-center justify-center  rounded-4xl text-white'><RiResetLeftFill size={25}/></button>
            <button className='btn bg-lime-500 w-[90%] h-[50px] rounded-lg font-extrabold text-[#fbfbfb]'>Book</button>
          
          </div>
        </form>

      </motion.div>
    </div>
  )
}


 /* <label htmlFor="" className='block text-white mb-2 text-sm font-medium'>
              Name
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>*/