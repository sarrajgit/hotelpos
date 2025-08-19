import moment from 'moment'
import React, { useRef } from 'react'
import { RiPencilFill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import { i } from 'motion/react-client';
import randomColor from 'randomcolor';

export default function Visitor({setEditModelDetails,setVisitorId,setMode,visitorDoc,id,handleDelete}) {
    const color=randomColor()
    let firstLetter=(visitorDoc.firstname).split('')
    let lastLetter = (visitorDoc.lastname).split('')
    function handleEdit(e,id,visitorDoc){
        setVisitorId(e.target.id)
       setEditModelDetails(visitorDoc)
        setMode(true)
    }
  return (
    <div  className='w-full h-[50px]   bg-[#1d1c1c]   rounded-[5px] flex gap-1' id={id}>
                
                <div className='w-full h-ful text-[0.8rem]  flex items-center justify-center text-white 10'>
                   <div className={`h-[35px] w-[35px] rounded-[10px] flex items-center justify-center `} style={{backgroundColor:color}}>
                    <p className='text-[1.1rem] font-semibold'>{firstLetter[0]}{lastLetter[0]}</p>
                   </div>
                </div>
                 <div className='w-full h-ful text-[0.8rem]  flex items-center justify-center text-white 10'>
                    <p>{visitorDoc.firstname} {visitorDoc.lastname}</p>
                </div>
                <div className='w-full h-ful text-[0.8rem]  flex items-center justify-center text-white 10'>
                    <p>{visitorDoc.nationality}</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem]  flex items-center justify-center text-white 10'>
                    <p>{visitorDoc.proof}</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem]  flex items-center justify-center text-white 10'>
                    <p>{visitorDoc.phonenumber}</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem] hidden   items-center justify-center text-white 10'>
                    <p>{visitorDoc.email}</p>
                </div>
                  <div className='   w-full h-ful text-[0.8rem]  hidden items-center justify-center text-white 10'>
                    <p>{visitorDoc.address}</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem]  flex items-center justify-center text-white 10  gap-2'>
                    <button className='p-2 cursor-pointer bg-red-500 hover:bg-red-700 rounded-[4px]' onClick={(e)=>handleDelete(e.target.id)} id={id}><MdDelete/></button>
                    <button id={id} className=' relative p-2 cursor-pointer bg-orange-500 hover:bg-orange-700 rounded-[4px]' onClick={(e)=>handleEdit(e,id,visitorDoc)}>
                        <RiPencilFill onClick={(e)=>handleEdit(e,id)}/>
                        <div id={id} className='h-full w-full absolute top-0 left-0 opacity-0 bg-amber-50 ' onClick={handleEdit}></div>
                        </button>
                </div>
                
            </div>
  )
}
