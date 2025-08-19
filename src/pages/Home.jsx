import React, { useState } from 'react'
import Nav from '../components/header/Nav'
import Rooms from '../components/roombook/Rooms'
import FoodOrder from './inhome/FoodOrder'

export default function Home() {
  const[roomFood,setRoomFood]=useState('room')
  return (
    <div className='h-[calc(100vh-82px)] w-screen bg-[#1f1f1f]'>
    {roomFood =='room'? <Rooms/> :null}
    {/* {roomFood == 'food '? <FoodOrder/> : null} */}
    
    <Nav setRoomFood={setRoomFood}/>
    </div>
  )
}
