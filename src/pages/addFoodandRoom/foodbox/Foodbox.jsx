import React from 'react'
import { useFetchCollection } from '../../../hooks/useFetchCollection'
import { MdDelete } from "react-icons/md";
import { RiPencilFill } from "react-icons/ri";
import { useFireStore } from '../../../hooks/useFireStore';


export default function Foodbox({setEditModel,setEditItem}) {
    

    const {documents:foods} = useFetchCollection('foods','foodid')
   

  return (
    <div className='h-full w-full p-5 flex flex-wrap content-start gap-5'>
      {foods && 
      foods.map((food,i )=>{
        return <Box food={food} key={i} id={food.id} setEditModel={setEditModel} setEditItem={setEditItem} />
      })}
    </div>
  )
}



// ------------------- Box -------------------------
function Box({food,key,id,setEditModel,setEditItem}){
    const {deleteDocument} = useFireStore('foods')
    function handleDelete(e){
      let id=e.target.id
        deleteDocument(id)
        
    }

    function handleEdit(e){
        setEditModel(true)
        let id=e.target.id
        setEditItem(id)
        
    }

    return(
        <div  className='h-[120px] w-[230px] bg-[#2b2b2b] relative rounded-xl flex flex-col gap-1' id={id}>
            <div className='h-1/2 w-full p-2 flex gap-2 flex-col  bg-[#292828] rounded-xl'>
                <div className='h-[15px] w-full text-white/50  flex gap-2 items-center justify-between' >
                <div>
                    <p>{food.foodid}</p>
                </div>
                <div className='flex items-center gap-2'>
                    <div  className='cursor-pointer relative hover:text-white' onClick={handleDelete} id={id}>
                        <MdDelete size={15} id={id} onClick={handleDelete}/>
                            <div className='w-full h-full absolute bg-amber-200 top-0 opacity-0'  onClick={handleDelete} id={id}></div>
                        </div>
                    <div  className='cursor-pointer relative hover:text-white'>
                        <RiPencilFill size={15} id={id} onClick={()=>setEditModel(true)} />
                        <div onClick={handleEdit} id={id} className='w-full h-full absolute bg-amber-200 top-0 opacity-0 ' ></div>
                    </div>
                </div>
                </div>

                <div className='w-full h-full flex items-center justify-between gap-1 '>
                    <h1 className='text-[#cecece] text-[0.9rem] font-medium'>{food.foodname}</h1>
                    <p className='text-[#cecece] text-[0.6rem]'>{food.availablefrom} PM - {food.availableto} AM</p>
                </div>
                
            </div>
            <div className='h-1/2 w-full p-2'>
                <div className='h-1/2 w-full flex justify-between'>
                    <p className=' font-medium text-[#cecece] text-[0.7rem]'>Price/<span className='font-bold'>mediun</span></p>
                    <p className=' font-medium text-white text-[0.7rem]'>Rs {food.pricemedium}.00</p>
                </div>
                 <div className='h-1/2 w-full flex justify-between'>
                    <p className=' font-medium text-[#cecece] text-[0.7rem]'>Price/<span className='font-bold'>Large</span></p>
                    <p className=' font-medium text-white text-[0.7rem]'>Rs {food.pricelarge}.00</p>
                </div>
            </div>
          
        </div>
    )
}