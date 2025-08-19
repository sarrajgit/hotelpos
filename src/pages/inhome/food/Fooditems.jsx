import React, { useEffect, useState } from 'react'
import { useFetchCollection } from '../../../hooks/useFetchCollection'
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../../firebase/config';
import { FaShoppingCart } from "react-icons/fa";


export default function Fooditems({category,setSelectFood,setRefresh}) {


  const nowTime=new Date().toLocaleTimeString()
  
  
  const [foods,setFoods]=useState(null)
  const [mediumCount,setMediumCount]=useState(0)
  const [largeCount,setLargeCount] = useState(0)
  const [id,setId]=useState('')
  const [largeId,setLargeId]=useState('')
  const [size,setSize]=useState('')
  const [price,setPrice]=useState(0)

  useEffect(()=>{
   
    const fetchFoods=async()=>{
      try{
      const qu=query(
        collection(db,'foods'),
        where('category', '==', category)
      )
      const snapshot= await getDocs(qu)
      const result=await snapshot.docs.map(doc=>({id:doc.id,...doc.data()}))
      setFoods(result)
    }catch(err){
      console.log(err.message);
    }
    }
    fetchFoods()
  },[category])



  function handleIncrease(e,size,price){
    // setMediumCount(null)
     setId(e.target.id)
    setMediumCount(preve=>preve + 1)
    
    setPrice(price)
    setSize(size)
  }





  function handleAdd(i,a,b){
    // if(price === 0|| size=='') 
    let newItem={a,b}
    setSelectFood(prevItems => [...prevItems, newItem]);
    setRefresh(prev=>prev+1)
  }


  return (
    <div className='h-full pb-15 w-full pl-4 pt-4 flex flex-wrap content-start gap-5 overflow-auto'>
      {
        foods &&
        foods.map((food,i)=>{
          return(
        <div className=' hover:opacity-90 h-[50% ] w-[250px] flex flex-col gap-3  bg-[#2b2828] shadow-2xs rounded-lg p-2' key={i}>
        <div className=' text-[0.9rem] text-[#f3e7e7] h-[30%] w-full flex items-center justify-between px-2 '>
          <h1 className='font-bold'>{food.foodname}</h1>
        <p className='text-[#d9d9d9] font-bold'>Rs.{food.pricemedium}.00</p>
        </div>
        <div className='h-[50%] w-full flex flex-col items-end justify-end'>
         
         <button  onClick={()=>handleAdd(i,food.foodname,food.pricemedium)} className=' cursor-pointer rounded-[5px] p-1 bg-[#363333] text-amber-500 hover:opacity-70 w-fit'><FaShoppingCart size={17}/></button>
      </div>
      </div>
          )
        })
      }
   

    </div>
  )
}

      // <div className=' hover:opacity-90 h-[110px] w-[200px]  bg-[#2b2828] shadow-2xs rounded-lg p-1'>
      //   <div className=' text-[0.9rem] text-[#f3e7e7] h-[30%] w-full flex items-center justify-between px-2 '>
      //     <h1 className='font-bold'>{food.foodname}</h1>
      //     <button className=' cursor-pointer rounded-[5px] p-1 bg-[#363333] text-amber-500 hover:opacity-70 '><FaShoppingCart size={17}/></button>
      //   </div>
      //   <div className='h-[70%] w-full '>
      //     <div className='h-1/2 w- flex justify-between items-center'>
      //       <div className='h-full w-full flex flex-col text-[0.7rem]'>
      //         <p className='text-[#d9d9d9] '>medium</p>
      //         <p className='text-[#d9d9d9] font-bold'>Rs.{food.pricemedium}.00</p>
      //       </div>
      //         <div className='w-full h-[calc(100% - 5px)] bg-[#363333] p-1 flex rounded-[5px]'>
      //             <div className='h-full w-1/3  flex items-center justify-center text-[#d9d9d9] font-semibold cursor-pointer hover:opacity-50'>-</div>
      //             <div className='h-full w-1/3 '>
      //             <input type="text" value={mediumCount} className='w-full h-full bg-transparent text-[0.8rem] text-white focus:outline-none text-right'  />
      //             <div className='h-full w-1/3  flex items-center justify-center text-[#d9d9d9] font-semibold cursor-pointer hover:opacity-50 '> + </div>
      //         </div>
      //       </div>
      //       <hr className='text-white/10'/>
      //    <div className='h-1/2 w- flex justify-between items-center'>
      //       <div className='h-full w-full flex flex-col text-[0.7rem]'>
      //         <p className='text-[#d9d9d9] '>Large</p>
      //         <p className='text-[#d9d9d9] font-bold'>Rs.{food.pricelarge}.00</p>
      //       </div>
      //        <div className='w-full h-[calc(100% - 5px)] bg-[#363333] p-1 flex rounded-[5px]'>
      //             <div className='h-full w-1/3  flex items-center justify-center text-[#d9d9d9] font-semibold cursor-pointer hover:opacity-50'>-</div>
      //             <div className='h-full w-1/3 '>
      //             <input type="text" value={largeCount} className=' text-[0.8rem] w-full h-full bg-transparent text-white focus:outline-none text-right' /></div>
      //             <div className='h-full w-1/3  flex items-center justify-center text-[#d9d9d9] font-semibold cursor-pointer hover:opacity-50'>+</div>
      //         </div>
      //       </div>
      //   </div>
      // </div>
      // </div>