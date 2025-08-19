import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { IoClose } from "react-icons/io5";
import { RiResetLeftFill } from "react-icons/ri";
import { useFireStore } from '../../hooks/useFireStore';
import { useFetchCollection } from '../../hooks/useFetchCollection';

export default function AddRoomModel({setOpenModel}) {
    const {addDocument} = useFireStore('rooms')
    const {documents:roomi}=useFetchCollection('rooms','createdAt')
    const [roomavailable,setRoomAvailable] = useState('')
    const [dayPrice,setDayprice] = useState('')
    const [nightPrice,setNightPrice] = useState('')

    const [roomie,setRoomie]=useState([])
    const [roomid,setRoomId]=useState(roomie?.[0] ?? '')

    useEffect(()=>{
      setRoomie([])
      if(roomi){
        for(let i=0;i<roomi.length;i++){
          console.log(roomi[i].roomid);
          setRoomie(prev=>[...prev,Number(roomi[i].roomid)])
          // setRoomId(roomIds[0] ?? '');
        }
        // setRoomId(roomie[roomie.length - 1])
      }
    },[roomi])


    function handleSubmit(e){
       e.preventDefault()
      
        if(roomid==''|| roomavailable==''|| dayPrice==''|| nightPrice==''){
          alert('Field Missing')
          return
        }else{
        console.log({roomid,roomavailable,dayPrice,nightPrice});
        addDocument({roomid,roomavailable,dayPrice,nightPrice})

        setOpenModel(false)
        }
       
      
    }

        

    function handleReset(e){
        // e.preventDefault()

   setRoomId('')
   setRoomAvailable('')
   setDayprice('')
   setNightPrice('')
    }


  return (
    <div className='fixed inset-0 bg-black/60 z-20 flex items-center justify-center overflow-auto'>
      <motion.div
        initial={{opacity:0 ,scale:0.9}}
        animate={{opacity:1,scale:1}}
        exit={{opacity:0,scale:0.9}}
        transition={{duration:0.3,ease:'easeInOut'}}
        className='bg-[#262626] p-6 rounded-lg shadow-lg min-w-96 '
        >
        <div className='text-white w-full h-fit flex justify-end '>
          
          
          <div onClick={()=>setOpenModel(false)} className='cursor-pointer opacity-50 hover:opacity-100 text-xl'>
            <IoClose /></div>
       
        </div>


        <form onSubmit={handleSubmit} className='space-y-4 mt-10'>
          <div className='flex gap-2.5'>
           <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              RoomID
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="text" value={roomid} onChange={(e)=>setRoomId(e.target.value)} className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
            
           <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Category
            </label>
            <div   className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              {/* <input type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  /> */}
              <select value={roomavailable} onChange={(e)=>setRoomAvailable(e.target.value)}   className='bg-transparent flex-1 w-full text-white focus:outline-none'>
                <option value="">Availablity</option>
                <option value='true'  className='bg-[#1f1f1f]'>Available</option>
                 <option value='false' className='bg-[#1f1f1f]'>NotAvialable</option>
               
              </select>
            </div>
            
           </div>
           
          </div>
        
           <div className='flex gap-2.5'>
           <div>
             <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Price Day
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="number" value={dayPrice} onChange={(e)=>setDayprice(e.target.value)} className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
           </div>
           <div>
             <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Price Night
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="number" value={nightPrice} onChange={(e)=>setNightPrice(e.target.value)}className='bg-transparent flex-1 text-white focus:outline-none' required  />
              
            </div>
           </div>
           
            
           </div>
           <div className='flex gap-5 mt-10'>
                        <button  onClick={handleReset}  className=' cursor-pointer w-[50px] h-[50px] flex items-center justify-center  rounded-4xl text-white'><RiResetLeftFill size={25}/></button>
                      <button  onClick={handleSubmit} className=' cursor-pointer btn bg-lime-500/50 w-[90%] h-[50px] rounded-lg font-extrabold text-[#fbfbfb] hover:bg-lime-500/40'>Add</button>
                    
                    </div>
    
        </form>

      </motion.div>
    </div>
  )
}
