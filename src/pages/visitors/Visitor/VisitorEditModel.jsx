import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { IoClose } from "react-icons/io5";
import { RiResetLeftFill } from "react-icons/ri";
import { BsFillPersonVcardFill } from "react-icons/bs";
import { FaPlus } from "react-icons/fa";
import { useFireStore } from '../../../hooks/useFireStore';
import { useFetchCollectionById } from '../../../hooks/useFetchCollectionByID';




export default function AddVisitors({editModelDetails,visitorId,setMode}) {
 
    const {updateDocument}=useFireStore('visitors')
    const [nationality,setNationality]=useState('')
    const [proof,setProof]=useState('')
    const [firstname,setFirstname]=useState('')
    const [lastname,setLastname]=useState('')
    const [phonenumber,setPhonenumber]=useState('')
    const [email,setEmail]=useState('')
    const [address,setAddress]=useState('')

  // const [visitor,setVisitor]=useState('')
useEffect(()=>{

  if(visitorId == editModelDetails.id){
   setNationality(editModelDetails.nationality)
      setProof(editModelDetails.proof)
      setFirstname(editModelDetails.firstname)
      setLastname(editModelDetails.lastname)
      setPhonenumber(editModelDetails.phonenumber)
      setEmail(editModelDetails.email)
      setAddress(editModelDetails.address)
      
  }else{
    return
  }


},[])  


  

    function handleSubmit(e){
        e.preventDefault()
        if(nationality==''|| proof=="" || firstname=="" || lastname=="" || phonenumber=="" || email=="" || phonenumber=="" ||address==""){
          alert('Feild Missing')
        }else{
        updateDocument(visitorId,{nationality,proof,firstname,lastname,phonenumber,email,phonenumber,address})
        setNationality('')
        setProof('')
        setFirstname('')
        setLastname('')
        setPhonenumber('')
        setEmail('')
        setAddress('')
        setMode(false)
        }
    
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
      

    
        <form  className='space-y-4 ' onSubmit={handleSubmit}>
              <div className='text-white w-full h-fit flex justify-between '>
           <div className='flex gap-2.5'>
          <div className=''>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Nationality
            </label>
           <div   className='flex  items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              {/* <input type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  /> */}
              <select value={nationality} onChange={(e)=>setNationality(e.target.value)} className='bg-transparent flex-1 w-full text-white focus:outline-none'>
                <option value="">Select Nationality</option>
                 <option value="Local" className='bg-[#1f1f1f]'>Local</option>
                  <option value="Foreing" className='bg-[#1f1f1f]'>Foreing</option>
                 
              </select>
            </div>
            
           </div>
           <div className='mb-3'>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              NIC/PassortNumber/Driving Licence
            </label>
            <div className='flex items-center w-full rounded-lg p-4 px-4  bg-[#1f1f1f]'>
              <input value={proof} onChange={(e)=>setProof(e.target.value)} type="text" className=' [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none    bg-transparent h-[20px] flex-1 w-[350px] text-white focus:outline-none' required  />
            </div>
            
           </div>
        </div>
          <div onClick={()=>setMode(false)} className='cursor-pointer opacity-50 hover:opacity-100 text-xl h-fit w-fit'>
            <IoClose /></div>
       
        </div>
          <div className='flex gap-2.5 relative'>
           
            <div className=''>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              First Name
            </label>
            <div className='flex items-center relative rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input value={firstname} onChange={(e)=>setFirstname(e.target.value)} type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
           
           </div>
             <div className=''>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Last Name
            </label>
            <div className='flex items-center relative rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input value={lastname} onChange={(e)=>setLastname(e.target.value)} type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
           
           </div>
            
          </div>
         
          <div className='flex gap-2.5'>
             <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Phone Number
            </label>
            <div className='flex items-center w-fit rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input value={phonenumber} onChange={(e)=>setPhonenumber(e.target.value)} type="number"  max="10" className='[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none bg-transparent text-white focus:outline-none' required  />
            </div>
            
           </div>
            <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Email
            </label>
            <div className='flex items-center w-fit rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input value={email} onChange={e=>setEmail(e.target.value)}  type="email" className='[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none bg-transparent text-white focus:outline-none' required  />
            </div>
            
           </div>
          </div>
         
           <div className='flex gap-2.5 w-full'>
             <div className='w-full'>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Address
            </label>
            <div className='flex items-center w-full rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <textarea value={address} onChange={e=>setAddress(e.target.value)} type="date" className=' min-h-fit w-full bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
            
          </div>
          <div className='flex gap-5 mt-10'>
              <button className='w-[50px] h-[50px] flex items-center justify-center  rounded-4xl text-white'><RiResetLeftFill size={25}   /></button>
            <button className='btn bg-lime-500 w-[90%] h-[50px] rounded-lg font-extrabold text-[#fbfbfb]' onClick={handleSubmit}>Add Visitors</button>
          
          </div>
        </form>
      
      

      </motion.div>
    </div>
  )
}
