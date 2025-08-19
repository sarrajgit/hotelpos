import React, { useContext, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { IoClose } from "react-icons/io5";





export default function Model({setModel}) {

  

  return (
    <div className='fixed p-5  inset-0 bg-black/60 z-20 flex items-center justify-center overflow-auto'>
      <motion.div
        initial={{opacity:0 ,scale:0.9}}
        animate={{opacity:1,scale:1}}
        exit={{opacity:0,scale:0.9}}
        transition={{duration:0.3,ease:'easeInOut'}}
        className='bg-[#fff] h-fit p-6 rounded-lg shadow-lg min-w-96 '
        >
          <div  className='h-fit w-full flex justify-end'><IoClose onClick={()=>setModel(false)} size={30}/></div>

          <div className='w-full h-fit flex flex-col'>
            {/* Name */}
            <div className='w-full h-fit flex justify-between'>
             <div>
               <h1 className='font-bold text-[1.1rem]'>Mohamed Sarraj</h1>
              <h1 className='text-[0.8rem]'>200220703880</h1>
             </div>
             <h1>Dateeeeee</h1>
            </div>
            {/* COntent */}
            <div>
              
            </div>
          </div>
   

      </motion.div>
    </div>
  )
}
