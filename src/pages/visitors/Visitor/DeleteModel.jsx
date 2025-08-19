import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useFireStore } from '../../../hooks/useFireStore'





export default function DeleteModel({setDeleteModel,deleteId}) {
 const {deleteDocument}=useFireStore('visitors')

 function handleDelete(){
  deleteDocument(deleteId)
  setDeleteModel(false)
 }
  return (
    <div className='fixed p-5  inset-0 bg-black/60 z-20 flex items-center justify-center overflow-auto'>
      <motion.div
        initial={{opacity:0 ,scale:0.9}}
        animate={{opacity:1,scale:1}}
        exit={{opacity:0,scale:0.9}}
        transition={{duration:0.3,ease:'easeInOut'}}
        className='bg-[#262626] h-fit p-6 rounded-lg shadow-lg min-w-96 '
        >
          <p className='text-xl text-white/80 mb-3'>Are You Sure want to Delete?</p>
          <div className='w-full h-fit flex justify-end gap-3'>
            <button className='px-5 py-2 rounded-lg cursor-pointer hover:bg-orange-300  bg-orange-300/50 text-white text-[0.8rem] font-semibold'
            onClick={()=>setDeleteModel(false)}
            >No</button>
            <button className='px-5 py-2 rounded-lg cursor-pointer hover:bg-red-600  bg-red-600/50 text-white text-[0.8rem] font-semibold ' onClick={handleDelete}  >Yes</button>
          </div>
      </motion.div>
    </div>
  )
}
