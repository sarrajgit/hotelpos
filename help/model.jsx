import React from 'react'
import { motion } from 'motion/react'

export default function Model() {
  return (
    <div className='fixed inset-0 bg-black/60 z-20'>
      <motion.div
        initial={{opacity:0 ,scale:0.9}}
        animate={{opacity:1,scale:1}}
        exit={{opacity:0,scale:0.9}}
        transition={{duration:0.3,ease:'easeInOut'}}
        className='bg-[#262626] p-6 rounded-lg shadow-lg w-96 '
        >
        

      </motion.div>
    </div>
  )
}
