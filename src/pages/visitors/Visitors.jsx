import React, { useState } from 'react'
import Nav from '../../components/header/Nav'
import Visitor from './Visitor/Visitor'
import { useFetchCollection } from '../../hooks/useFetchCollection'
import { useFireStore } from '../../hooks/useFireStore'
import VisitorEditModel from './Visitor/VisitorEditModel'
import DeleteModel from './Visitor/DeleteModel'
import AddVisitorIcon from '../../components/addVisitorIcon/AddVisitorIcon'
import AddVisitors from '../../components/roombook/addVisitor/AddVisitors'

export default function Visitors() {
    const [deleteModel,setDeleteModel]=useState(false)
    const [deleteId,setDeleteId]=useState('')


    const [addVisitorModel,setAddVisitorModel]=useState(false)

    const [model,setModel]=useState(false)
   const [editModelDetails,setEditModelDetails]=useState('')
    const [visitorId,setVisitorId]=useState('')
    const {documents:visitors}=useFetchCollection('visitors','createdAt')
    const {deleteDocument}=useFireStore('visitors')
    function handleDelete(i){
        // deleteDocument(i)
        setDeleteId(i)
        setDeleteModel(true)
    }

    

  return (
     <div className='h-[calc(100vh-82px)]  py-5 px-3 w-screen bg-[#1f1f1f]   gap-2.5 relative  '>

 <div className='h-full w-full p-2 flex flex-col gap-0.5 '>
            <div className='w-full h-[50px]  bg-[#1a1919]  rounded-[5px] flex gap-1'>
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    
                </div>
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Visitor Name</p>
                </div>
                <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Nationality</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Proof</p>
                </div>
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Phone Number</p>
                </div>
                 {/* <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Email</p>
                </div> */}
                 <div className='w-full h-ful text-[0.8rem] font-semibold flex items-center justify-center text-white 10'>
                    <p>Registered At    </p>
                </div>
                
            </div>

            {/* MAP */}
            {visitors&&
            visitors.map((visitordoc,i)=>{
                return <Visitor
                 setMode={setModel}
                 visitorDoc={visitordoc} 
                 key={i} 
                 id={visitordoc.id} 
                 handleDelete={handleDelete}
                 setVisitorId={setVisitorId}
                 setEditModelDetails={setEditModelDetails}
                 />
            })}
            
        </div>
{model ? <VisitorEditModel 
            setMode={setModel}
            visitorId={visitorId}
            editModelDetails={editModelDetails}
            /> : null}
           { deleteModel ?  <DeleteModel
            setDeleteModel={setDeleteModel}
            deleteId={deleteId} /> : null}
            <AddVisitorIcon setAddVisitorModel={setAddVisitorModel}/>
           {addVisitorModel ? <AddVisitors setAddVisitorModel={setAddVisitorModel} />:null}
        <Nav/>
        
    </div>
  )
}
