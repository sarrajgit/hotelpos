import React from 'react'
import Nav from '../../components/header/Nav'
import RoomBox from './room/RoomBox'
import CashBox from './cashbox/CashBox'
import Chart from './chart/Chart'

export default function Dashboard() {
  return (
         <div className='h-[calc(100vh-82px)] w-ful pt-9  py-5 px-3 w-screen bg-[#1f1f1f] flex   gap-2.5 relative  '>
          <div className='h-full w-[70%] overflow-y-auto'>
           <div className='h-fit w-[100%] flex flex-col gap-3 mb-5 '>
            <h1  className='font-semibold text-2xl pl-2 text-white ml-2'>Revenue</h1>
             <CashBox/>
            </div>
            <div className='h-fit w-[100%] flex flex-col gap-3'>
            <h1  className='font-semibold text-2xl pl-2 text-white ml-2'>Room</h1>
            <RoomBox/>
           </div>
           <Chart/>
          </div>
        
          <div className='w-[30%] h-full bg-amber-50'>

          </div>
         
          
          <Nav/>
         </div>


  )
}
