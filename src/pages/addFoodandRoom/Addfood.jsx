import React, { useState } from 'react'
import Nav from '../../components/header/Nav'
import { FaPlus } from "react-icons/fa";
import Foodbox from './foodbox/Foodbox';
import AddfoodModel from './models/AddfoodModel';
import EditfoodModel from './models/EditFoodModel';

export default function Addfood() {
    const [openModel,setOpenModel] = useState(false)
    const [editModel,setEditModel] = useState(false)
    const [editeItem,setEditItem]=useState('')
  return (
    <>
           <div className='h-[calc(100vh-82px)] w-screen flex flex-col bg-[#1f1f1f]'>
            <div className='h-[50px] w-full p-5'>
                <button onClick={()=>setOpenModel(true)} className='w-fit h-fit px-4 py-1 rounded-[5px] flex items-center gap-2 text-sm cursor-pointer  bg-[#2b2b2b] text-white hover:opacity-80'>Add Food <FaPlus /></button>
            </div>
            <div className='h-full w-full '>
                <Foodbox setEditModel={setEditModel} setEditItem={setEditItem} />
            </div>
           </div>
           {openModel ? <AddfoodModel setOpenModel={setOpenModel}/> : null}
          {editModel?  <EditfoodModel setEditModel={setEditModel} editeItem={editeItem}/> : null}
           <Nav/>
       </>
  )
}
