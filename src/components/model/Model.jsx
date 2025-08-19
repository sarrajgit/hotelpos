import React, { useContext, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { IoClose } from "react-icons/io5";
import { RiResetLeftFill } from "react-icons/ri";
import { useFetchCollection } from '../../hooks/useFetchCollection';
import { BsFillPersonVcardFill } from "react-icons/bs";
import { FaPlus } from "react-icons/fa";
import { db } from '../../firebase/config';
import {  collection, query, where, getDocs } from "firebase/firestore";
import { useFireStore } from '../../hooks/useFireStore';
import { BookDotNotContext } from '../../App';





export default function Model({setOpenModel,roomId,setAddVisitorModel,rooRef}) {
  const {editMark,setEditMark}=useContext(BookDotNotContext)

  const {addDocument}=useFireStore('book')
  const {updateDocument}=useFireStore('rooms')


  const [proof,setProof]=useState('')
  const [visitor,setVisitor]=useState(null)
  const [showVisitor,setShowVisitore]=useState(null)
  const [show,setShow]=useState('')
  const [date,setDate]=useState('')
  const [bulp,setBulp]=useState(false)
  //! form inputs
  const [countofvisitor,setVisitorCount]=useState('')
  const [checkinDate,setCheckingDate]=useState('')
  const [checkinTime,setCheckingTime]=useState('')
  const [checkoutDate,setCheckOutDate]=useState('')
  const [checkOutTime,setCheckOutTime]=useState('')
  
  
  useEffect(()=>{
    setVisitor('')
 async function fetch(){
     const q = query(collection(db, "visitors"), where("proof", "==", proof));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
    let timestamp=doc.data().createdAt.toDate()
    setDate(timestamp)
    setVisitor(doc.data())
    
  })
    
    
 }
 fetch()
    
  },[proof])

  function handleCheckVisitor(e){
    e.preventDefault()
    setProof(e.target.value)
    setShow(false)
    
  }
  function handleShowVisitor(){
  setShowVisitore(visitor)
  if(!showVisitor){
    setBulp(true)
    setTimeout(() => {
      setBulp(false)
    }, 1000);
    return 
  }
  setShow(true)
  }

  function handleSubmit(e){
    
    
    
    let objj=rooRef
    objj.roomavailable='false'

    
    e.preventDefault()
    
    if(roomId==''||proof ==""||countofvisitor==""||checkinDate=="" ||checkinTime==""||checkoutDate=="" || checkOutTime==""){
      alert('Field Missing' )
    }else{
       if(visitor){
         addDocument({roomId,proof,countofvisitor,checkinDate,checkinTime,checkoutDate,checkOutTime})
         updateDocument(rooRef.id,objj)
        setOpenModel(false)

        setEditMark(true)
     }else{
        console.log('please Register');
        setBulp(true)
        setTimeout(() => {
        setBulp(false)
       }, 1000);
    }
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
        <div className='text-white w-full h-fit flex justify-between '>
           <div>
          <div className='mb-3'>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Room Number
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 w-[150px] bg-[#1f1f1f]'>
              <input type="number" value={roomId} className='bg-transparent h-[20px] flex-1 w-full text-white focus:outline-none' required  />
            </div>
            
           </div>
        </div>
          <div onClick={()=>setOpenModel(false)} className='cursor-pointer opacity-50 hover:opacity-100 text-xl h-fit w-fit'>
            <IoClose /></div>
       
        </div>


        <form action="" className='space-y-4 relative' onSubmit={handleSubmit} >
          <div className='flex gap-2.5 relative'>
           
            <div className=''>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              NIC/Passport/Driving Licence
            </label>
            <div className={`  ${visitor ? 'ring-2 ring-green-600':null} flex items-center relative rounded-lg p-4 px-4 bg-[#1f1f1f]`}>
              <input value={proof} maxLength='13'  onChange={e=>handleCheckVisitor(e)}  type="text" className=' bg-transparent flex-1 text-white focus:outline-none' required  />
              <BsFillPersonVcardFill size={25} className='cursor-pointer absolute right-[16px] text-white' onClick={handleShowVisitor} />
              
            </div>
           
           </div>
         {visitor ? null :    <div className='flex flex-col  justify-between'>
            <p className={` ${bulp ? "opacity-100" : 'opacity-0'}  pl-13 mt-5 font text-amber-300 text-[0.6rem] tracking-tight font-semibold`}>Add Visitor</p>
            <div className={`flex  cursor-pointer items-center relative rounded-lg p-4 px-4 bg-[#1f1f1f] hover:bg-[#1f1f1f]/80 ${bulp ? 'ring-2 ring-amber-300':''} `}> 
            <div  onClick={()=>setAddVisitorModel(true)} className=' cursor-pointer bg-transparent flex-1 flex items-center gap-2 text-white focus:outline-none ' ><FaPlus />Visitor</div>
            </div> 
           </div>}
            
          </div>
         
          <div>
             <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Count of Visitors
            </label>
            <div className='flex items-center w-fit rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input  value={countofvisitor} onChange={(e)=>setVisitorCount(e.target.value)} type="number" className='[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none bg-transparent text-white focus:outline-none' required  />
            </div>
            
           </div>
          </div>
         
           <div className='flex gap-2.5'>
             <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Checkin Date & Time
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="date" value={checkinDate} onChange={e=>setCheckingDate(e.target.value)}  className='bg-transparent flex-1 text-white focus:outline-none' required  />
               <input type="time"  value={checkinTime} onChange={e=>setCheckingTime(e.target.value)}  className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
            <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Checkout Date & Time
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="date"  value={checkoutDate} onChange={e=>setCheckOutDate(e.target.value)}  className='bg-transparent flex-1 text-white focus:outline-none' required  />
               <input type="time"  value={checkOutTime} onChange={e=>setCheckOutTime(e.target.value)}  className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
           {show ?  <VisitorDetails showVisitor={showVisitor} date={date} /> :null}
           </div>
          </div>
          <div className='flex gap-5 mt-10'>
              <button className='w-[50px] h-[50px] flex items-center justify-center  rounded-4xl text-white'><RiResetLeftFill size={25}/></button>
            <button className='btn bg-lime-500 w-[90%] h-[50px] rounded-lg font-extrabold text-[#fbfbfb]' onClick={handleSubmit} >Book</button>
          
          </div>
        
        </form>

      </motion.div>
    </div>
  )
}





// Visitor Details
function VisitorDetails({showVisitor,date}){
  
  return(
      <div className='h-fit mt-[50px] py-5 px-1 rounded-xl w-[270px] absolute top-[-50px] gap-1 text-right right-0 flex flex-col  justify-center bg-[#2b2b2b]/50 shadow-xs'>
              <div className='flex gap-7'>
                <p className='w-[95px] text-[0.8rem] text-white/80 '>Name</p>
                <p className='text-[0.8rem] text-white'>{showVisitor.firstname} {showVisitor.lastname}</p>
              </div>
              <div className='flex gap-7'>
                <p className='w-[95px] text-[0.8rem] text-white/80 '>Nationality</p>
                <p className='text-[0.8rem] text-white'>{showVisitor.nationality}</p>
              </div>
              <div className='flex gap-7'>
                <p className='w-[95px] text-[0.8rem] text-white/80 '>Proof</p>
                <p className='text-[0.8rem] text-white'>{showVisitor.proof}</p>
              </div>
              {/* <div className='flex gap-7'>
                <p className='w-[95px] text-[0.8rem] text-white/80 '>Name</p>
                <p className='text-[0.8rem] text-white'>Stouru Gojo</p>
              </div> */}
              <div className='flex gap-7'>
                <p className='w-[95px] text-[0.8rem] text-white/80 '>Phone Number</p>
                <p className='text-[0.8rem] text-white'>{showVisitor.phonenumber}</p>
              </div>
              <div className='flex gap-7'>
                <p className='w-[95px] text-[0.8rem] text-white/80 '>Email</p>
                <p className='text-[0.8rem] text-white'>{showVisitor.email}</p>
              </div>
              <div className='flex gap-7'>
                <p className='w-[95px] text-[0.8rem] text-white/80 '>Address</p>
                <p className='text-[0.8rem] text-white text-right'>{showVisitor.address}</p>
              </div>
               {/* <div className='flex gap-7'>
                <p className='w-[95px] text-[0.8rem] text-white/80 '>Registered</p>
                 <p className='text-[0.8rem] text-white text-right'>{date}</p>
              </div> */}
          </div>
  )
}
