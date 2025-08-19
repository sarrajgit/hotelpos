import React, { use, useEffect, useState } from 'react'
import { useFetchCollection } from '../../../hooks/useFetchCollection'

export default function CashBox() {
  const {documents:orders}=useFetchCollection('orders','createdAt')
 console.log(orders);
let foodTotal2=[]

  if(orders){
    for(let i=0 ; i<orders.length; i++){
    
      if(orders[i].items.finalTotal == undefined){
       return
        
      }else{
          let foodTotal=Number((orders[i].items.finalTotal).split('.')[1])
           foodTotal2.push(foodTotal)
      }
    }
  }else{
    
  }

const fooodtotal=foodTotal2.reduce((sum,value)=>sum+Number(value),0)


  return (
   <div className='h-[110px] w-[100%]  flex gap-2 p-1 mb-2'>
      <div className='w-full h-full bg-[#2b2b2b] rounded-lg flex flex-col'>
        <h1 className='w-full h-full text-white text-xl font-semibold flex items-center pl-5'>Food</h1>
        <div className='w-full h-full flex items-center justify-end pr-8 text-xl text-white font-bold'>
          <h1 className=' bg-gradient-to-r from-amber-300 to-yellow-500 px-3 py-1 rounded-lg'>Rs.{fooodtotal ? fooodtotal : 0  }.00</h1>
        </div>
      </div>
      <div className='w-full h-full bg-[#2b2b2b] rounded-lg flex flex-col'>
        <h1 className='w-full h-full text-white text-xl font-semibold flex items-center pl-5'>Room</h1>
        <div className='w-full h-full flex items-center justify-end pr-8 text-xl text-white font-bold'>
          <h1 className=' bg-gradient-to-r from-red-500 to-orange-500 px-3 py-1 rounded-lg'>Rs.1000.00</h1>
        </div>
      </div>
      <div className='w-full h-full bg-[#2b2b2b] rounded-lg flex flex-col'>
       <h1 className='w-full h-full text-white text-xl font-semibold flex items-center pl-5'>Overall</h1>
        <div className='w-full h-full flex items-center justify-end pr-8 text-xl text-white font-bold'>
          <h1 className=' bg-linear-to-r from-sky-500 to-indigo-500 px-3 py-1 rounded-lg'>Rs.1000.00</h1>
        </div>
      </div>
    </div>
  )
}
